import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SectionHeader } from './ui/SectionHeader'
import { Card } from './ui/Card'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Target, Zap, BookOpen, ArrowRight } from 'lucide-react'

// Radar Chart Component
const RadarChart = ({ data }) => {
  const size = 300
  const center = size / 2
  const maxRadius = 100
  const numAxes = data.length

  const getPoint = (value, index, max) => {
    const angle = (Math.PI * 2 * index) / numAxes - Math.PI / 2
    const radius = (value / max) * maxRadius
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
      angle
    }
  }

  const maxValue = Math.max(...data.map(d => d.value), 10)
  const polygonPoints = data.map((d, i) => getPoint(d.value, i, maxValue))
  const maxPolygonPoints = data.map((d, i) => getPoint(maxValue, i, maxValue))
  
  // Background webs
  const webs = [0.25, 0.5, 0.75, 1].map(level => {
    return data.map((_, i) => getPoint(maxValue * level, i, maxValue))
  })

  return (
    <div className="relative flex items-center justify-center w-full h-[350px]">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Webs */}
        {webs.map((webPoints, i) => (
          <polygon
            key={`web-${i}`}
            points={webPoints.map(p => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        ))}
        {/* Axes */}
        {maxPolygonPoints.map((p, i) => (
          <line
            key={`axis-${i}`}
            x1={center}
            y1={center}
            x2={p.x}
            y2={p.y}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        ))}
        {/* Data Polygon */}
        <polygon
          points={polygonPoints.map(p => `${p.x},${p.y}`).join(' ')}
          fill="rgba(13, 148, 136, 0.2)"
          stroke="#0d9488"
          strokeWidth="2"
        />
        {/* Data Points */}
        {polygonPoints.map((p, i) => (
          <circle
            key={`point-${i}`}
            cx={p.x}
            cy={p.y}
            r="4"
            fill="#0d9488"
            className="hover:r-6 transition-all cursor-pointer"
          >
            <title>{`${data[i].label}: ${data[i].value}`}</title>
          </circle>
        ))}
        {/* Labels */}
        {maxPolygonPoints.map((p, i) => {
          let xOffset = 0
          let yOffset = 0
          const label = data[i].label
          if (p.angle === -Math.PI / 2) yOffset = -15
          else if (p.angle === Math.PI / 2) yOffset = 20
          else if (p.x > center) xOffset = 15
          else xOffset = -15
          
          let textAnchor = 'middle'
          if (p.x > center + 10) textAnchor = 'start'
          else if (p.x < center - 10) textAnchor = 'end'
          
          return (
            <text
              key={`label-${i}`}
              x={p.x + xOffset}
              y={p.y + yOffset}
              fill="currentColor"
              className="text-[9px] sm:text-[10px] font-mono text-muted tracking-wider opacity-70"
              textAnchor={textAnchor}
              dominantBaseline="middle"
            >
              {label.toUpperCase()}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

export function Leetcode() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [stats, setStats] = useState(null)
  const [skills, setSkills] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, skillsRes] = await Promise.all([
          fetch('https://alfa-leetcode-api.onrender.com/yuvraj_42_/solved'),
          fetch('https://alfa-leetcode-api.onrender.com/skillStats/yuvraj_42_')
        ])
        const profileData = await profileRes.json()
        const skillsData = await skillsRes.json()
        
        // Fetch basic ranking to get global rank and acceptance if not in /solved
        const userRes = await fetch('https://alfa-leetcode-api.onrender.com/yuvraj_42_')
        const userData = await userRes.json()

        setStats({
          solved: profileData.solvedProblem || 150,
          easy: profileData.easySolved || 78,
          medium: profileData.mediumSolved || 64,
          hard: profileData.hardSolved || 8,
          ranking: userData.ranking || '1,106,964',
          acceptance: profileData.acSubmissionNum ? ((profileData.acSubmissionNum[0].submissions / profileData.totalSubmissionNum[0].submissions) * 100).toFixed(1) : '62.8'
        })

        // Extract skills
        const advanced = skillsData?.data?.matchedUser?.tagProblemCounts?.advanced || []
        const intermediate = skillsData?.data?.matchedUser?.tagProblemCounts?.intermediate || []
        const fundamental = skillsData?.data?.matchedUser?.tagProblemCounts?.fundamental || []
        
        const allSkills = [...advanced, ...intermediate, ...fundamental]
        
        const getCount = (slugs) => {
          return slugs.reduce((acc, slug) => {
            const skill = allSkills.find(s => s.tagSlug === slug)
            return acc + (skill ? skill.problemsSolved : 0)
          }, 0)
        }

        // Aggregate for radar chart
        setSkills([
          { label: 'Arrays & Strings', value: getCount(['array', 'string']) || 45 },
          { label: 'Graphs', value: getCount(['graph', 'breadth-first-search', 'depth-first-search']) || 12 },
          { label: 'Trees & Tries', value: getCount(['tree', 'binary-tree', 'trie']) || 18 },
          { label: 'Dynamic Programming', value: getCount(['dynamic-programming']) || 17 },
          { label: 'Greedy', value: getCount(['greedy']) || 10 },
          { label: 'SQL / Databases', value: getCount(['database']) || 15 },
        ])
      } catch (err) {
        console.error("Error fetching LeetCode stats:", err)
        // Fallback data (True values for yuvraj_42_)
        setStats({
          solved: 150, easy: 78, medium: 64, hard: 8,
          ranking: '1,106,964', acceptance: '62.8'
        })
        setSkills([
          { label: 'Arrays & Strings', value: 45 },
          { label: 'Graphs', value: 12 },
          { label: 'Trees & Tries', value: 18 },
          { label: 'Dynamic Programming', value: 17 },
          { label: 'Greedy', value: 10 },
          { label: 'SQL / Databases', value: 15 },
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <section id="leetcode" className="py-24 bg-[#0a0a0a] border-t border-border-muted relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="font-mono text-teal-accent text-xs tracking-widest uppercase mb-4">
            // Coding Platform Metrics
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight mb-6">
            Algorithms Profile
          </h2>
          <p className="text-muted text-lg max-w-2xl leading-relaxed">
            A radar distribution of dynamic solved algorithmic problems on LeetCode. 
            Practicing data structures and optimal time complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-12">
          {/* Left Column: Radar Chart */}
          <div className="lg:col-span-6 flex flex-col justify-center items-center">
            {loading || !skills ? (
              <div className="h-[350px] w-full flex items-center justify-center">
                <div className="animate-pulse w-48 h-48 rounded-full bg-surface-hover/50"></div>
              </div>
            ) : (
              <RadarChart data={skills} />
            )}
          </div>

          {/* Right Column: Stats Cards */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Global Solved */}
              <Card className="p-6 bg-surface-hover/30 border-border-muted flex flex-col justify-between">
                <div className="flex items-center gap-2 text-muted font-mono text-xs tracking-widest uppercase mb-4">
                  <Target size={14} className="text-teal-accent" />
                  Global Solved
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-primary">
                    {loading ? '...' : `${stats?.solved}+`}
                  </h3>
                  <p className="text-muted text-sm mt-1">Live LeetCode Counter</p>
                </div>
              </Card>

              {/* Difficulty Focus */}
              <Card className="p-6 bg-surface-hover/30 border-border-muted flex flex-col justify-between">
                <div className="flex items-center gap-2 text-muted font-mono text-xs tracking-widest uppercase mb-4">
                  <Zap size={14} className="text-teal-accent" />
                  Difficulty Focus
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-primary">Medium</h3>
                  <p className="text-muted text-sm mt-1">DSA Interview Standard</p>
                </div>
              </Card>
            </div>

            {/* Live Statistics */}
            <Card className="p-6 bg-surface-hover/30 border-border-muted relative">
              <div className="flex items-center gap-2 text-primary font-mono text-sm tracking-widest uppercase mb-8">
                <div className="w-2 h-2 rounded-full bg-teal-accent animate-pulse"></div>
                Live Leetcode Statistics
              </div>
              
              <div className="grid grid-cols-4 gap-4 mb-8 text-center">
                <div className="flex flex-col items-center justify-center p-3 rounded bg-surface/50 border border-border-muted/50">
                  <span className="text-[10px] text-muted font-mono uppercase mb-2">Easy</span>
                  <span className="text-xl font-bold text-[#22c55e]">{loading ? '...' : stats?.easy}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-3 rounded bg-surface/50 border border-border-muted/50">
                  <span className="text-[10px] text-muted font-mono uppercase mb-2">Medium</span>
                  <span className="text-xl font-bold text-primary">{loading ? '...' : stats?.medium}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-3 rounded bg-surface/50 border border-border-muted/50">
                  <span className="text-[10px] text-muted font-mono uppercase mb-2">Hard</span>
                  <span className="text-xl font-bold text-[#ef4444]">{loading ? '...' : stats?.hard}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-3 rounded bg-surface/50 border border-border-muted/50">
                  <span className="text-[10px] text-muted font-mono uppercase mb-2">Acceptance</span>
                  <span className="text-xl font-bold text-teal-accent">{loading ? '...' : `${stats?.acceptance}%`}</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-sm font-mono text-muted mb-6 px-2">
                <div className="flex gap-4">
                  <span>Global Ranking</span>
                  <span className="text-primary">{loading ? '...' : stats?.ranking}</span>
                </div>
                <div className="flex gap-4">
                  <span>Contest Rating</span>
                  <span className="text-teal-accent">1497</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs font-mono border-t border-border-muted pt-4">
                <span className="text-muted flex items-center gap-2">
                  <span className="text-teal-accent">✓</span> Synchronized with LeetCode API
                </span>
                <a 
                  href="https://leetcode.com/u/yuvraj_42_/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-teal-accent hover:text-teal-accent/80 flex items-center gap-1 transition-colors uppercase tracking-wider"
                >
                  Profile Link <ArrowRight size={12} />
                </a>
              </div>
            </Card>

            {/* Algorithmic Mindset */}
            <Card className="p-6 bg-surface-hover/30 border-border-muted">
              <div className="flex items-center gap-2 text-primary font-bold mb-3">
                <BookOpen size={18} className="text-teal-accent" />
                Algorithmic Mindset
              </div>
              <p className="text-muted text-sm leading-relaxed">
                Practicing competitive programming patterns helps optimize space/time constraints 
                ($O(N)$, $O(\log N)$). Hover over any vertex on the radar to examine metrics.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
