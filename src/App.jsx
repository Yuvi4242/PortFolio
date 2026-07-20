import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Timeline } from './components/Timeline'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { ArchitectureMap } from './components/ArchitectureMap'
import { Certifications } from './components/Certifications'
import { Playground } from './components/Playground'
import { Contact } from './components/Contact'
import { Leetcode } from './components/Leetcode'

function App() {
  return (
    <div className="bg-base min-h-screen text-primary relative selection:bg-orange-accent selection:text-base font-sans overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Timeline />
        <Experience />
        <Projects />
        <ArchitectureMap />
        <Leetcode />
        <Certifications />
        <Playground />
        <Contact />
      </main>
    </div>
  )
}

export default App
