import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHeader } from './ui/SectionHeader'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Play, RotateCcw, Shuffle, Send, Terminal, Grid, BarChart3, Radio, Cpu, Square, Bomb, Flag, Trophy, Frown, Crown } from 'lucide-react'

// ==========================================
// 1. PATHFINDING VISUALIZER DEFINITIONS
// ==========================================
const ROWS = 9
const COLS = 16
const START_CELL = { r: 1, c: 1 }
const END_CELL = { r: 7, c: 14 }

function getInitialGrid() {
  const grid = []
  for (let r = 0; r < ROWS; r++) {
    const row = []
    for (let c = 0; c < COLS; c++) {
      row.push({
        r,
        c,
        isStart: r === START_CELL.r && c === START_CELL.c,
        isEnd: r === END_CELL.r && c === END_CELL.c,
        isWall: false,
        isVisited: false,
        isPath: false
      })
    }
    grid.push(row)
  }
  return grid
}

// ==========================================
// 4. GAME OF LIFE DEFINITIONS
// ==========================================
const GOL_ROWS = 12
const GOL_COLS = 20

function getEmptyGolGrid() {
  return Array.from({ length: GOL_ROWS }, () => Array(GOL_COLS).fill(false))
}

function getRandomGolGrid() {
  return Array.from({ length: GOL_ROWS }, () => 
    Array.from({ length: GOL_COLS }, () => Math.random() > 0.7)
  )
}

// ==========================================
// 5. MINESWEEPER DEFINITIONS
// ==========================================
const MINE_ROWS = 10
const MINE_COLS = 15
const TOTAL_MINES = 20

function getEmptyMineGrid() {
  return Array.from({ length: MINE_ROWS }, (_, r) => 
    Array.from({ length: MINE_COLS }, (_, c) => ({
      r, c, isMine: false, isRevealed: false, isFlagged: false, neighborMines: 0
    }))
  )
}

// ==========================================
// 6. N-QUEENS DEFINITIONS
// ==========================================
const N_QUEENS = 8

function getEmptyBoard() {
  return Array.from({ length: N_QUEENS }, () => Array(N_QUEENS).fill(false))
}

// ==========================================
// PLAYGROUND MAIN COMPONENT
// ==========================================
export function Playground() {
  const [activeTab, setActiveTab] = useState('pathfinding')

  // --- Pathfinding State ---
  const [grid, setGrid] = useState(getInitialGrid())
  const [isPathfindingRunning, setIsPathfindingRunning] = useState(false)

  // --- Sorting State ---
  const [sortArray, setSortArray] = useState([])
  const [isSortingRunning, setIsSortingRunning] = useState(false)
  const [activeCompareIndices, setActiveCompareIndices] = useState([])
  const [activeSwapIndices, setActiveSwapIndices] = useState([])
  const [sortSpeed, setSortSpeed] = useState(50) // ms delay

  // --- Game of Life State ---
  const [golGrid, setGolGrid] = useState(() => getRandomGolGrid())
  const [isGolRunning, setIsGolRunning] = useState(false)
  const isGolRunningRef = useRef(isGolRunning)
  isGolRunningRef.current = isGolRunning

  // --- API Simulation State ---
  const [apiLogs, setApiLogs] = useState([])
  const [apiStep, setApiStep] = useState(0) // 0: idle, 1: client->server, 2: server->db, 3: db->server, 4: server->client
  const [isApiSimulating, setIsApiSimulating] = useState(false)

  // --- Minesweeper State ---
  const [mineGrid, setMineGrid] = useState([])
  const [mineGameState, setMineGameState] = useState('idle') // idle, playing, won, lost
  const [flagsCount, setFlagsCount] = useState(TOTAL_MINES)

  // --- N-Queens State ---
  const [queenBoard, setQueenBoard] = useState(getEmptyBoard())
  const [isSolvingQueens, setIsSolvingQueens] = useState(false)
  const isSolvingQueensRef = useRef(false)

  useEffect(() => {
    initMinesweeper()
  }, [])

  // ==========================================
  // 1. PATHFINDING LOGIC
  // ==========================================
  const handleCellClick = (r, c) => {
    if (isPathfindingRunning) return
    if ((r === START_CELL.r && c === START_CELL.c) || (r === END_CELL.r && c === END_CELL.c)) return
    const newGrid = [...grid]
    newGrid[r][c].isWall = !newGrid[r][c].isWall
    setGrid(newGrid)
  }

  const runDijkstra = async () => {
    if (isPathfindingRunning) return
    setIsPathfindingRunning(true)

    // Reset visited and path states
    const resetGrid = grid.map((row) =>
      row.map((cell) => ({
        ...cell,
        isVisited: false,
        isPath: false
      }))
    )
    setGrid(resetGrid)

    const parentMap = {}
    const distances = {}
    const key = (r, c) => `${r},${c}`
    
    // Initialize distances
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        distances[key(r, c)] = Infinity
      }
    }
    
    distances[key(START_CELL.r, START_CELL.c)] = 0
    parentMap[key(START_CELL.r, START_CELL.c)] = null
    const visitedSet = new Set()
    
    // Unvisited nodes array serving as our priority queue
    const unvisited = [{ r: START_CELL.r, c: START_CELL.c, dist: 0 }]
    let found = false

    const sleep = (ms) => new Promise((res) => setTimeout(res, ms))

    while (unvisited.length > 0) {
      // Sort to get minimum distance (simulating priority queue)
      unvisited.sort((a, b) => a.dist - b.dist)
      const curr = unvisited.shift()
      
      const currKey = key(curr.r, curr.c)
      if (visitedSet.has(currKey)) continue
      
      visitedSet.add(currKey)
      
      if (curr.r === END_CELL.r && curr.c === END_CELL.c) {
        found = true
        break
      }

      // Mark visited in visual grid
      if (!(curr.r === START_CELL.r && curr.c === START_CELL.c)) {
        resetGrid[curr.r][curr.c].isVisited = true
        setGrid([...resetGrid])
        await sleep(15)
      }

      const neighbors = [
        { r: curr.r - 1, c: curr.c },
        { r: curr.r + 1, c: curr.c },
        { r: curr.r, c: curr.c - 1 },
        { r: curr.r, c: curr.c + 1 }
      ]

      for (const n of neighbors) {
        if (n.r >= 0 && n.r < ROWS && n.c >= 0 && n.c < COLS) {
          if (!resetGrid[n.r][n.c].isWall && !visitedSet.has(key(n.r, n.c))) {
            const nKey = key(n.r, n.c)
            const alt = distances[currKey] + 1 // Weight is 1
            if (alt < distances[nKey]) {
              distances[nKey] = alt
              parentMap[nKey] = curr
              unvisited.push({ r: n.r, c: n.c, dist: alt })
            }
          }
        }
      }
    }

    if (found) {
      // Reconstruct path
      let curr = parentMap[key(END_CELL.r, END_CELL.c)]
      while (curr && !(curr.r === START_CELL.r && curr.c === START_CELL.c)) {
        resetGrid[curr.r][curr.c].isPath = true
        setGrid([...resetGrid])
        await sleep(30)
        curr = parentMap[key(curr.r, curr.c)]
      }
    }

    setIsPathfindingRunning(false)
  }

  const clearPathfinding = () => {
    setGrid(getInitialGrid())
  }

  // ==========================================
  // 2. SORTING VISUALIZER LOGIC
  // ==========================================
  const generateSortArray = () => {
    const arr = []
    for (let i = 0; i < 20; i++) {
      arr.push(Math.floor(Math.random() * 85) + 15)
    }
    setSortArray(arr)
    setActiveCompareIndices([])
    setActiveSwapIndices([])
  }

  useEffect(() => {
    generateSortArray()
  }, [])

  const sleepSort = (ms) => new Promise((res) => setTimeout(res, ms))

  const runBubbleSort = async () => {
    if (isSortingRunning) return
    setIsSortingRunning(true)
    const arr = [...sortArray]
    const n = arr.length

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setActiveCompareIndices([j, j + 1])
        await sleepSort(sortSpeed)

        if (arr[j] > arr[j + 1]) {
          setActiveSwapIndices([j, j + 1])
          const temp = arr[j]
          arr[j] = arr[j + 1]
          arr[j + 1] = temp
          setSortArray([...arr])
          await sleepSort(sortSpeed)
          setActiveSwapIndices([])
        }
      }
    }
    setActiveCompareIndices([])
    setIsSortingRunning(false)
  }

  // ==========================================
  // 3. API SIMULATION LOGIC
  // ==========================================
  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString()
    setApiLogs((prev) => [...prev, `[${timestamp}] ${msg}`])
  }

  const triggerApiRequest = async () => {
    if (isApiSimulating) return
    setIsApiSimulating(true)
    setApiLogs([])

    const sleepApi = (ms) => new Promise((res) => setTimeout(res, ms))

    addLog('Client: POST /api/v1/resume/analyze')
    setApiStep(1)
    await sleepApi(800)

    addLog('Server: Verifying session token via Clerk Authentication')
    setApiStep(2)
    await sleepApi(800)

    addLog('DB Node: Querying comparative resume templates from Supabase')
    setApiStep(3)
    await sleepApi(800)

    addLog('Server: Structuring AI context payload & requesting OpenAI GPT API')
    setApiStep(4)
    await sleepApi(800)

    addLog('Client: Received analysis and ATS score suggestions (200 OK)')
    setApiStep(0)
    setIsApiSimulating(false)
  }

  // ==========================================
  // 4. GAME OF LIFE LOGIC
  // ==========================================
  const runGolSimulation = useCallback(() => {
    if (!isGolRunningRef.current) return

    setGolGrid((g) => {
      let newGrid = getEmptyGolGrid()
      for (let r = 0; r < GOL_ROWS; r++) {
        for (let c = 0; c < GOL_COLS; c++) {
          let neighbors = 0
          const directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1],           [0, 1],
            [1, -1],  [1, 0],  [1, 1]
          ]
          directions.forEach(([dr, dc]) => {
            const nr = r + dr
            const nc = c + dc
            if (nr >= 0 && nr < GOL_ROWS && nc >= 0 && nc < GOL_COLS && g[nr][nc]) {
              neighbors++
            }
          })

          if (g[r][c] && (neighbors === 2 || neighbors === 3)) {
            newGrid[r][c] = true
          } else if (!g[r][c] && neighbors === 3) {
            newGrid[r][c] = true
          }
        }
      }
      return newGrid
    })

    setTimeout(runGolSimulation, 150)
  }, [])

  const toggleGol = () => {
    setIsGolRunning(!isGolRunning)
    if (!isGolRunning) {
      isGolRunningRef.current = true
      runGolSimulation()
    }
  }

  const handleGolCellClick = (r, c) => {
    if (isGolRunning) return
    const newGrid = [...golGrid]
    newGrid[r] = [...newGrid[r]]
    newGrid[r][c] = !newGrid[r][c]
    setGolGrid(newGrid)
  }

  // ==========================================
  // 5. MINESWEEPER LOGIC
  // ==========================================
  const initMinesweeper = () => {
    let newGrid = getEmptyMineGrid()
    let minesPlaced = 0
    while (minesPlaced < TOTAL_MINES) {
      const r = Math.floor(Math.random() * MINE_ROWS)
      const c = Math.floor(Math.random() * MINE_COLS)
      if (!newGrid[r][c].isMine) {
        newGrid[r][c].isMine = true
        minesPlaced++
      }
    }
    
    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1]
    ]

    for (let r = 0; r < MINE_ROWS; r++) {
      for (let c = 0; c < MINE_COLS; c++) {
        if (!newGrid[r][c].isMine) {
          let count = 0
          directions.forEach(([dr, dc]) => {
            const nr = r + dr
            const nc = c + dc
            if (nr >= 0 && nr < MINE_ROWS && nc >= 0 && nc < MINE_COLS && newGrid[nr][nc].isMine) {
              count++
            }
          })
          newGrid[r][c].neighborMines = count
        }
      }
    }
    setMineGrid(newGrid)
    setMineGameState('playing')
    setFlagsCount(TOTAL_MINES)
  }

  const handleMineRightClick = (e, r, c) => {
    e.preventDefault()
    if (mineGameState !== 'playing' || mineGrid[r][c].isRevealed) return
    const newGrid = [...mineGrid]
    newGrid[r] = [...newGrid[r]]
    newGrid[r][c] = { ...newGrid[r][c] }

    if (!newGrid[r][c].isFlagged && flagsCount > 0) {
      newGrid[r][c].isFlagged = true
      setFlagsCount(prev => prev - 1)
    } else if (newGrid[r][c].isFlagged) {
      newGrid[r][c].isFlagged = false
      setFlagsCount(prev => prev + 1)
    }
    setMineGrid(newGrid)
  }

  const revealMineCell = (r, c) => {
    if (mineGameState !== 'playing') return
    if (mineGrid[r][c].isRevealed || mineGrid[r][c].isFlagged) return

    let newGrid = mineGrid.map(row => row.map(cell => ({ ...cell })))
    let didLose = false

    const floodFill = (row, col) => {
      if (row < 0 || row >= MINE_ROWS || col < 0 || col >= MINE_COLS) return
      if (newGrid[row][col].isRevealed || newGrid[row][col].isFlagged) return
      
      newGrid[row][col].isRevealed = true
      
      if (newGrid[row][col].isMine) {
        didLose = true
        return
      }

      if (newGrid[row][col].neighborMines === 0) {
        const directions = [
          [-1, -1], [-1, 0], [-1, 1],
          [0, -1],           [0, 1],
          [1, -1],  [1, 0],  [1, 1]
        ]
        directions.forEach(([dr, dc]) => floodFill(row + dr, col + dc))
      }
    }

    floodFill(r, c)
    setMineGrid(newGrid)

    if (didLose) {
      // Reveal all mines
      setMineGrid(prev => prev.map(row => row.map(cell => cell.isMine ? { ...cell, isRevealed: true } : cell)))
      setMineGameState('lost')
    } else {
      // Check win condition
      let unrevealedSafe = 0
      for (let i = 0; i < MINE_ROWS; i++) {
        for (let j = 0; j < MINE_COLS; j++) {
          if (!newGrid[i][j].isRevealed && !newGrid[i][j].isMine) {
            unrevealedSafe++
          }
        }
      }
      if (unrevealedSafe === 0) setMineGameState('won')
    }
  }

  // ==========================================
  // 6. N-QUEENS LOGIC
  // ==========================================
  const isSquareAttacked = (board, r, c) => {
    for (let i = 0; i < N_QUEENS; i++) {
      for (let j = 0; j < N_QUEENS; j++) {
        if (board[i][j]) {
          if (i === r && j === c) continue
          if (i === r || j === c || Math.abs(i - r) === Math.abs(j - c)) {
            return true
          }
        }
      }
    }
    return false
  }

  const handleQueenClick = (r, c) => {
    if (isSolvingQueens) return
    const newBoard = queenBoard.map(row => [...row])
    newBoard[r][c] = !newBoard[r][c]
    setQueenBoard(newBoard)
  }

  const clearQueens = () => {
    if (isSolvingQueens) return
    setQueenBoard(getEmptyBoard())
  }

  const runNQueensAutoSolve = async () => {
    if (isSolvingQueens) return
    setIsSolvingQueens(true)
    isSolvingQueensRef.current = true
    setQueenBoard(getEmptyBoard())

    const sleep = (ms) => new Promise(res => setTimeout(res, ms))
    
    // We'll mutate a local copy and yield to state for visual updates
    let localBoard = getEmptyBoard()
    
    const solve = async (col) => {
      if (!isSolvingQueensRef.current) return false
      if (col >= N_QUEENS) return true

      for (let i = 0; i < N_QUEENS; i++) {
        if (!isSolvingQueensRef.current) return false

        // Check if safe
        let isSafe = true
        for (let j = 0; j < col; j++) {
          if (localBoard[i][j]) isSafe = false
        }
        for (let i2 = i, j = col; i2 >= 0 && j >= 0; i2--, j--) {
          if (localBoard[i2][j]) isSafe = false
        }
        for (let i2 = i, j = col; i2 < N_QUEENS && j >= 0; i2++, j--) {
          if (localBoard[i2][j]) isSafe = false
        }

        if (isSafe) {
          localBoard[i][col] = true
          setQueenBoard(localBoard.map(row => [...row]))
          await sleep(100)
          
          if (await solve(col + 1)) return true

          // Backtrack
          localBoard[i][col] = false
          setQueenBoard(localBoard.map(row => [...row]))
          await sleep(100)
        }
      }
      return false
    }

    await solve(0)
    setIsSolvingQueens(false)
    isSolvingQueensRef.current = false
  }

  return (
    <section id="playground" className="py-24 bg-base border-t border-border-muted">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          category="Engineering Sandbox"
          title="Engineering Playground"
          subtitle="Explore live, interactive computer science simulations showcasing algorithms, data sorting, and request flows."
        />

        {/* Tab triggers */}
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          <button
            onClick={() => setActiveTab('pathfinding')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-mono font-medium transition-all cursor-pointer ${activeTab === 'pathfinding' ? 'bg-orange-accent text-white border-orange-accent' : 'bg-surface border-border-muted text-secondary hover:text-primary'}`}
          >
            <Grid size={15} /> Pathfinding (Dijkstra)
          </button>
          <button
            onClick={() => setActiveTab('sorting')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-mono font-medium transition-all cursor-pointer ${activeTab === 'sorting' ? 'bg-orange-accent text-white border-orange-accent' : 'bg-surface border-border-muted text-secondary hover:text-primary'}`}
          >
            <BarChart3 size={15} /> Sorting Visualizer
          </button>
          <button
            onClick={() => setActiveTab('api')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-mono font-medium transition-all cursor-pointer ${activeTab === 'api' ? 'bg-orange-accent text-white border-orange-accent' : 'bg-surface border-border-muted text-secondary hover:text-primary'}`}
          >
            <Radio size={15} /> API Flow Simulation
          </button>
          <button
            onClick={() => setActiveTab('gol')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-mono font-medium transition-all cursor-pointer ${activeTab === 'gol' ? 'bg-orange-accent text-white border-orange-accent' : 'bg-surface border-border-muted text-secondary hover:text-primary'}`}
          >
            <Cpu size={15} /> Conway's Game of Life
          </button>
          <button
            onClick={() => setActiveTab('minesweeper')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-mono font-medium transition-all cursor-pointer ${activeTab === 'minesweeper' ? 'bg-orange-accent text-white border-orange-accent' : 'bg-surface border-border-muted text-secondary hover:text-primary'}`}
          >
            <Bomb size={15} /> Logic Sweeper
          </button>
          <button
            onClick={() => setActiveTab('nqueens')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-mono font-medium transition-all cursor-pointer ${activeTab === 'nqueens' ? 'bg-orange-accent text-white border-orange-accent' : 'bg-surface border-border-muted text-secondary hover:text-primary'}`}
          >
            <Crown size={15} /> N-Queens
          </button>
        </div>

        {/* Dynamic Sandbox Windows */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            
            {/* 1. PATHFINDING INTERACTIVE WINDOW */}
            {activeTab === 'pathfinding' && (
              <motion.div
                key="pathfinding"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="p-4 md:p-6 text-center border-border-muted bg-surface-hover/30">
                  <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                    <div className="text-left">
                      <h4 className="text-lg font-bold text-primary">Grid Pathfinding</h4>
                      <p className="text-xs text-muted">Click/tap grid blocks to draw walls and click Run.</p>
                    </div>
                    <div className="flex gap-3">
                      <Button onClick={runDijkstra} variant="primary" className="py-2 px-4 text-xs font-mono" disabled={isPathfindingRunning}>
                        <Play size={12} /> Run Dijkstra
                      </Button>
                      <Button onClick={clearPathfinding} variant="secondary" className="py-2 px-4 text-xs font-mono" disabled={isPathfindingRunning}>
                        <RotateCcw size={12} /> Reset
                      </Button>
                    </div>
                  </div>

                  {/* Grid Renderer */}
                  <div className="flex justify-center overflow-x-auto py-2">
                    <div className="grid grid-cols-16 gap-1 bg-base p-3 rounded-lg border border-border-muted/50 w-fit">
                      {grid.map((row, rIdx) =>
                        row.map((cell, cIdx) => {
                          let cellClass = 'bg-surface border-border-muted/30'
                          if (cell.isStart) cellClass = 'bg-orange-accent border-orange-accent shadow-md shadow-orange-accent/20'
                          else if (cell.isEnd) cellClass = 'bg-rose-600 border-rose-600'
                          else if (cell.isWall) cellClass = 'bg-muted border-muted'
                          else if (cell.isPath) cellClass = 'bg-orange-accent/80 border-orange-accent shadow-sm'
                          else if (cell.isVisited) cellClass = 'bg-orange-accent/20 border-orange-accent/30'

                          return (
                            <div
                              key={`${rIdx}-${cIdx}`}
                              onClick={() => handleCellClick(rIdx, cIdx)}
                              className={`w-6 h-6 md:w-8 md:h-8 rounded-[4px] border cursor-pointer transition-colors duration-150 ${cellClass}`}
                            />
                          )
                        })
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* 2. SORTING VISUALIZER INTERACTIVE WINDOW */}
            {activeTab === 'sorting' && (
              <motion.div
                key="sorting"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="p-4 md:p-6 text-center border-border-muted bg-surface-hover/30">
                  <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                    <div className="text-left">
                      <h4 className="text-lg font-bold text-primary">Sorting Algorithm</h4>
                      <p className="text-xs text-muted">Simulate and visualize comparison indices dynamically.</p>
                    </div>
                    <div className="flex flex-wrap gap-3 items-center">
                      <Button onClick={runBubbleSort} variant="primary" className="py-2 px-4 text-xs font-mono" disabled={isSortingRunning}>
                        <Play size={12} /> Bubble Sort
                      </Button>
                      <Button onClick={generateSortArray} variant="secondary" className="py-2 px-4 text-xs font-mono" disabled={isSortingRunning}>
                        <Shuffle size={12} /> Shuffle
                      </Button>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-muted uppercase">Speed</span>
                        <input
                          type="range"
                          min="10"
                          max="150"
                          value={sortSpeed}
                          onChange={(e) => setSortSpeed(Number(e.target.value))}
                          className="w-20 accent-orange-accent bg-base border border-border-muted rounded-full"
                          disabled={isSortingRunning}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Array Bars Renderer */}
                  <div className="h-48 bg-base rounded-lg border border-border-muted/50 flex items-end justify-center gap-1.5 p-4">
                    {sortArray.map((val, idx) => {
                      const isComparing = activeCompareIndices.includes(idx)
                      const isSwapping = activeSwapIndices.includes(idx)
                      
                      let barColor = 'bg-secondary/40'
                      if (isSwapping) barColor = 'bg-rose-500'
                      else if (isComparing) barColor = 'bg-orange-accent'

                      return (
                        <div
                          key={idx}
                          className={`w-4 rounded-t transition-all ${barColor}`}
                          style={{ height: `${val}%` }}
                        />
                      )
                    })}
                  </div>
                </Card>
              </motion.div>
            )}

            {/* 3. API SEQUENCE FLOW INTERACTIVE WINDOW */}
            {activeTab === 'api' && (
              <motion.div
                key="api"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="p-4 md:p-6 text-center border-border-muted bg-surface-hover/30">
                  <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                    <div className="text-left">
                      <h4 className="text-lg font-bold text-primary">API Sequence Request</h4>
                      <p className="text-xs text-muted">Trace packets travelling across clients, backends, and databases.</p>
                    </div>
                    <div>
                      <Button onClick={triggerApiRequest} variant="primary" className="py-2 px-4 text-xs font-mono" disabled={isApiSimulating}>
                        <Send size={12} /> Send Request
                      </Button>
                    </div>
                  </div>

                  {/* Packet Path SVG */}
                  <div className="relative h-28 bg-base rounded-lg border border-border-muted/50 p-4 mb-6 flex justify-between items-center px-8">
                    
                    {/* Node 1: Client */}
                    <div className="flex flex-col items-center z-10">
                      <div className={`w-10 h-10 rounded-lg border flex items-center justify-center font-mono text-[10px] font-bold ${apiStep === 1 || apiStep === 0 && isApiSimulating ? 'bg-orange-accent border-orange-accent text-white' : 'bg-surface border-border-muted text-secondary'}`}>
                        Client
                      </div>
                    </div>

                    {/* Path 1 -> 2 */}
                    <div className="flex-1 h-[2px] bg-border-muted relative mx-2">
                      {apiStep === 1 && (
                        <motion.div 
                          className="absolute w-3 h-3 bg-orange-accent rounded-full -top-[5px]"
                          animate={{ left: ['0%', '100%'] }}
                          transition={{ duration: 0.8, ease: 'linear', repeat: Infinity }}
                        />
                      )}
                      {apiStep === 4 && (
                        <motion.div 
                          className="absolute w-3 h-3 bg-orange-accent rounded-full -top-[5px]"
                          animate={{ left: ['100%', '0%'] }}
                          transition={{ duration: 0.8, ease: 'linear', repeat: Infinity }}
                        />
                      )}
                    </div>

                    {/* Node 2: Gateway */}
                    <div className="flex flex-col items-center z-10">
                      <div className={`w-10 h-10 rounded-lg border flex items-center justify-center font-mono text-[10px] font-bold ${apiStep === 2 || apiStep === 4 ? 'bg-orange-accent border-orange-accent text-white' : 'bg-surface border-border-muted text-secondary'}`}>
                        Server
                      </div>
                    </div>

                    {/* Path 2 -> 3 */}
                    <div className="flex-1 h-[2px] bg-border-muted relative mx-2">
                      {apiStep === 2 && (
                        <motion.div 
                          className="absolute w-3 h-3 bg-orange-accent rounded-full -top-[5px]"
                          animate={{ left: ['0%', '100%'] }}
                          transition={{ duration: 0.8, ease: 'linear', repeat: Infinity }}
                        />
                      )}
                      {apiStep === 3 && (
                        <motion.div 
                          className="absolute w-3 h-3 bg-orange-accent rounded-full -top-[5px]"
                          animate={{ left: ['100%', '0%'] }}
                          transition={{ duration: 0.8, ease: 'linear', repeat: Infinity }}
                        />
                      )}
                    </div>

                    {/* Node 3: Database */}
                    <div className="flex flex-col items-center z-10">
                      <div className={`w-10 h-10 rounded-lg border flex items-center justify-center font-mono text-[10px] font-bold ${apiStep === 3 ? 'bg-orange-accent border-orange-accent text-white' : 'bg-surface border-border-muted text-secondary'}`}>
                        DB
                      </div>
                    </div>
                  </div>

                  {/* Terminal Console Output */}
                  <div className="bg-[#08090a] rounded-lg border border-border-muted p-4 text-left font-mono text-xs text-emerald-500 overflow-y-auto h-32 flex flex-col gap-1.5 shadow-inner">
                    <div className="text-muted flex items-center gap-1.5 mb-1.5 pb-1.5 border-b border-border-muted/30">
                      <Terminal size={12} /> CONSOLE LOGGER OUTPUT
                    </div>
                    {apiLogs.length === 0 ? (
                      <span className="text-muted">Console idle. Click "Send Request" to trigger simulation logs.</span>
                    ) : (
                      apiLogs.map((log, idx) => <div key={idx}>{log}</div>)
                    )}
                  </div>
                </Card>
              </motion.div>
            )}

            {/* 4. GAME OF LIFE INTERACTIVE WINDOW */}
            {activeTab === 'gol' && (
              <motion.div
                key="gol"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="p-4 md:p-6 text-center border-border-muted bg-surface-hover/30">
                  <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                    <div className="text-left">
                      <h4 className="text-lg font-bold text-primary">Conway's Game of Life</h4>
                      <p className="text-xs text-muted">A cellular automaton. Click cells to toggle them, then hit play.</p>
                    </div>
                    <div className="flex flex-wrap gap-3 items-center">
                      <Button onClick={toggleGol} variant={isGolRunning ? "secondary" : "primary"} className="py-2 px-4 text-xs font-mono">
                        {isGolRunning ? <Square size={12} /> : <Play size={12} />} 
                        {isGolRunning ? ' Stop' : ' Run Life'}
                      </Button>
                      <Button onClick={() => { setIsGolRunning(false); setGolGrid(getRandomGolGrid()); }} variant="secondary" className="py-2 px-4 text-xs font-mono">
                        <Shuffle size={12} /> Random
                      </Button>
                      <Button onClick={() => { setIsGolRunning(false); setGolGrid(getEmptyGolGrid()); }} variant="secondary" className="py-2 px-4 text-xs font-mono">
                        <RotateCcw size={12} /> Clear
                      </Button>
                    </div>
                  </div>

                  {/* GOL Grid Renderer */}
                  <div className="flex justify-center overflow-x-auto py-2">
                    <div className="grid gap-1 bg-base p-3 rounded-lg border border-border-muted/50 w-fit" style={{ gridTemplateColumns: `repeat(${GOL_COLS}, minmax(0, 1fr))` }}>
                      {golGrid.map((row, rIdx) =>
                        row.map((isAlive, cIdx) => (
                          <div
                            key={`${rIdx}-${cIdx}`}
                            onClick={() => handleGolCellClick(rIdx, cIdx)}
                            className={`w-5 h-5 md:w-6 md:h-6 rounded-[3px] border cursor-pointer transition-colors duration-200 ${
                              isAlive 
                                ? 'bg-orange-accent border-orange-accent shadow-md shadow-orange-accent/20' 
                                : 'bg-surface border-border-muted/30 hover:bg-surface-hover'
                            }`}
                          />
                        ))
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* 5. MINESWEEPER INTERACTIVE WINDOW */}
            {activeTab === 'minesweeper' && (
              <motion.div
                key="minesweeper"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="p-4 md:p-6 text-center border-border-muted bg-surface-hover/30">
                  <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                    <div className="text-left">
                      <h4 className="text-lg font-bold text-primary flex items-center gap-2">
                        Logic Sweeper
                        {mineGameState === 'won' && <span className="text-orange-accent flex items-center gap-1 text-xs"><Trophy size={14} /> Victory!</span>}
                        {mineGameState === 'lost' && <span className="text-rose-500 flex items-center gap-1 text-xs"><Frown size={14} /> Game Over</span>}
                      </h4>
                      <p className="text-xs text-muted">Left click to reveal, Right click to flag. Clear all safe cells.</p>
                    </div>
                    <div className="flex flex-wrap gap-3 items-center">
                      <div className="px-3 py-1.5 bg-surface border border-border-muted rounded-md text-sm font-mono text-orange-accent flex items-center gap-2 shadow-sm">
                        <Flag size={14} /> {flagsCount} Flags
                      </div>
                      <Button onClick={initMinesweeper} variant="secondary" className="py-2 px-4 text-xs font-mono">
                        <RotateCcw size={12} /> Restart
                      </Button>
                    </div>
                  </div>

                  {/* Minesweeper Grid Renderer */}
                  <div className="flex justify-center overflow-x-auto py-2">
                    <div 
                      className="grid gap-[2px] bg-border-muted p-1 rounded border border-border-muted w-fit select-none" 
                      style={{ gridTemplateColumns: `repeat(${MINE_COLS}, minmax(0, 1fr))` }}
                      onContextMenu={(e) => e.preventDefault()}
                    >
                      {mineGrid.length > 0 && mineGrid.map((row, rIdx) =>
                        row.map((cell, cIdx) => {
                          const isRevealed = cell.isRevealed
                          
                          let cellClass = 'bg-surface hover:bg-surface-hover cursor-pointer border-t border-l border-t-border border-l-border border-b-border-muted/30 border-r-border-muted/30'
                          let content = ''
                          let contentClass = ''

                          if (isRevealed) {
                            cellClass = 'bg-[#0f1115] cursor-default border-transparent'
                            if (cell.isMine) {
                              cellClass = 'bg-rose-500/20 border border-rose-500/30'
                              content = <Bomb size={14} className="text-rose-500" />
                            } else if (cell.neighborMines > 0) {
                              content = cell.neighborMines
                              const colors = ['text-transparent', 'text-[#3b82f6]', 'text-[#2dd4bf]', 'text-[#f43f5e]', 'text-[#a855f7]', 'text-[#eab308]', 'text-[#06b6d4]', 'text-[#525252]', 'text-[#737373]']
                              contentClass = `${colors[cell.neighborMines]} font-bold font-mono text-xs md:text-sm`
                            }
                          } else if (cell.isFlagged) {
                            content = <Flag size={14} className="text-rose-500" />
                          }

                          return (
                            <div
                              key={`${rIdx}-${cIdx}`}
                              onClick={() => revealMineCell(rIdx, cIdx)}
                              onContextMenu={(e) => handleMineRightClick(e, rIdx, cIdx)}
                              className={`w-7 h-7 md:w-8 md:h-8 transition-none flex items-center justify-center ${cellClass}`}
                            >
                              <span className={contentClass}>{content}</span>
                            </div>
                          )
                        })
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* 6. N-QUEENS INTERACTIVE WINDOW */}
            {activeTab === 'nqueens' && (
              <motion.div
                key="nqueens"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <Card className="p-4 md:p-6 text-center border-border-muted bg-surface-hover/30">
                  <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                    <div className="text-left">
                      <h4 className="text-lg font-bold text-primary flex items-center gap-2">
                        N-Queens Backtracking
                      </h4>
                      <p className="text-xs text-muted max-w-sm">Place 8 queens on the board so no two threaten each other. Or hit Auto-Solve to watch a recursive backtracking algorithm do it.</p>
                    </div>
                    <div className="flex flex-wrap gap-3 items-center">
                      <Button onClick={runNQueensAutoSolve} variant="primary" className="py-2 px-4 text-xs font-mono" disabled={isSolvingQueens}>
                        <Play size={12} /> Auto-Solve
                      </Button>
                      <Button onClick={() => { isSolvingQueensRef.current = false; setIsSolvingQueens(false); clearQueens(); }} variant="secondary" className="py-2 px-4 text-xs font-mono">
                        <RotateCcw size={12} /> Clear
                      </Button>
                    </div>
                  </div>

                  {/* N-Queens Grid Renderer */}
                  <div className="flex justify-center overflow-x-auto py-2">
                    <div 
                      className="grid border-2 border-[#1a1c23] w-fit shadow-lg shadow-black/50" 
                      style={{ gridTemplateColumns: `repeat(${N_QUEENS}, minmax(0, 1fr))` }}
                    >
                      {queenBoard.map((row, rIdx) =>
                        row.map((isQueen, cIdx) => {
                          const isLight = (rIdx + cIdx) % 2 === 0
                          let cellBg = isLight ? 'bg-surface-hover' : 'bg-base'
                          let isAttacked = false
                          
                          // Only calculate attack lines if we are manually playing or it's a visualization extra
                          if (isQueen) {
                            isAttacked = isSquareAttacked(queenBoard, rIdx, cIdx)
                          }
                          
                          if (isAttacked) {
                            cellBg = 'bg-rose-500/30'
                          }

                          return (
                            <div
                              key={`${rIdx}-${cIdx}`}
                              onClick={() => handleQueenClick(rIdx, cIdx)}
                              className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center cursor-pointer transition-colors ${cellBg}`}
                            >
                              {isQueen && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                >
                                  <Crown size={24} className={isAttacked ? "text-rose-500" : "text-orange-accent drop-shadow-[0_0_8px_rgba(45,212,191,0.5)]"} />
                                </motion.div>
                              )}
                            </div>
                          )
                        })
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
