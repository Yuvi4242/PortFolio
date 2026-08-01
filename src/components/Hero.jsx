import { useEffect, useState, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './ui/Button'
import { ArrowRight, ExternalLink } from 'lucide-react'

const HeroCanvas = lazy(() => import('./HeroCanvas').then(module => ({ default: module.HeroCanvas })))

const roles = [
  "Full Stack Developer",
  "AI Applications Developer",
  "Software Engineer"
]

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-base">
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center text-secondary font-mono text-xs opacity-50">Loading 3D Visualizer...</div>}>
          <HeroCanvas />
        </Suspense>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full z-10 pointer-events-none flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-24">
        
        {/* Main Content */}
        <div className="flex flex-col items-start text-left max-w-2xl pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-mono text-xs tracking-widest text-orange-accent font-semibold mb-3 block">
              // DESIGNED & ENGINEERED FOR IMPACT
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] mb-4 tracking-tight">
              Yuvraj Singh
            </h1>
          </motion.div>

          <div className="h-10 md:h-12 overflow-hidden mb-6 flex items-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-xl md:text-3xl font-mono text-orange-accent font-bold tracking-tight block"
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="text-base md:text-lg text-secondary max-w-xl mb-8 leading-relaxed font-sans"
          >
            Building scalable web applications with modern technologies, AI integrations, and clean user experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <Button 
              onClick={(e) => {
                e.preventDefault()
                const el = document.getElementById('projects')
                if (el) {
                  window.scrollTo({
                    top: el.offsetTop - 90,
                    behavior: 'smooth'
                  })
                }
              }}
              variant="primary"
            >
              Explore Work <ArrowRight size={16} />
            </Button>
            <Button 
              href="https://drive.google.com/file/d/1VYXmDJADet-IKRUgqszOVNe71F0kXd8j/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              View Resume <ExternalLink size={16} />
            </Button>
          </motion.div>
        </div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="w-64 sm:w-72 md:w-80 xl:w-96 shrink-0 pointer-events-auto relative group"
        >
          {/* Subtle glow behind the card */}
          <div className="absolute -inset-1 bg-gradient-to-tr from-orange-accent/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-50" />
          
          <div className="relative rounded-2xl overflow-hidden border border-border-muted/50 bg-surface/50 p-2 shadow-2xl backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-2 group-hover:border-orange-accent/30">
            <div className="relative rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
              <img 
                src="/profile.jpg" 
                alt="Yuvraj Singh" 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
            </div>
          </div>
        </motion.div>

      </div>

      {/* Minimal Scroll Affordance Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <span className="font-mono text-[10px] tracking-widest text-muted">SCROLL</span>
        <div className="w-[1px] h-10 bg-border-muted relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-3 bg-orange-accent"
            animate={{
              y: [0, 28, 0]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>
    </section>
  )
}
