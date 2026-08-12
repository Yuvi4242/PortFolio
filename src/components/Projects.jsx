import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHeader } from './ui/SectionHeader'
import { Card } from './ui/Card'
import { Badge } from './ui/Badge'
import { Button } from './ui/Button'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { ExternalLink, X, ArrowRight, HelpCircle } from 'lucide-react'
import { GithubIcon } from './ui/Icons'

import vaultImg from '../assets/projects/vault.png'
import regadgetImg from '../assets/projects/regadgets.png'
import resumeBuilderImg from '../assets/projects/resumebuilder.png'
import matiksImg from '../assets/projects/matiks.png'
import greenCartImg from '../assets/projects/greencart.png'
import airplaneToggleImg from '../assets/projects/airplanetoggle.png'

const projects = [
  {
    id: 'airplanetoggle',
    title: 'Airplane Mode - 3D Toggle',
    tagline: '3D Toggle Switch with Takeoff Dynamics',
    status: 'Verified',
    shortDesc: 'An interactive 3D UI component featuring a realistic airplane takeoff sequence, WebGL rendering, custom flight camera paths, and sound effects built in Three.js.',
    problem: 'Standard web UI toggles are static and flat, missing opportunities for memorable, high-impact micro-interactions.',
    solution: 'Engineered an immersive 3D toggle component with Three.js WebGL rendering, custom 3D mesh geometry, flight camera physics, and state-driven animations.',
    features: [
      'Interactive 3D airplane mode switch powered by Three.js & WebGL',
      'Realistic takeoff & landing animation with synchronized flight camera path',
      'Custom lighting, reflection maps, and dynamic shadow rendering',
      'Responsive design with interactive state transitions and sound feedback'
    ],
    tech: ['Three.js', 'React.js', 'WebGL', 'Tailwind CSS', 'JavaScript'],
    live: 'https://airplanetoggle.netlify.app/',
    architecture: 'airplanetoggle',
    image: airplaneToggleImg
  },
  {
    id: 'passwordui',
    title: 'Vault - Password & Signup UI',
    tagline: 'Interactive Account Signup & Password UI',
    status: 'Verified',
    shortDesc: 'A modern, motion-enhanced signup card and password UI featuring fluid micro-interactions, real-time input feedback, and sleek dark mode design.',
    problem: 'Traditional signup cards often lack interactive feedback, visual polish, and engaging motion dynamics during user onboarding.',
    solution: 'Designed and built a responsive signup and password UI card with smooth motion animations, dynamic state transitions, and real-time input feedback.',
    features: [
      'Interactive signup & password card with Framer Motion UI',
      'Real-time input visual feedback and dynamic state handling',
      'Sleek glassmorphism card layout with dark mode aesthetics',
      'Fully responsive across mobile and desktop viewports'
    ],
    tech: ['React.js', 'Framer Motion', 'Tailwind CSS', 'JavaScript'],
    live: 'https://passworduix.netlify.app/',
    architecture: 'passwordui',
    image: vaultImg
  },
  {
    id: 'regadget',
    title: 'Re-Gadgets',
    tagline: 'Electronics Repair Marketplace (In Progress)',
    status: 'In Progress',
    shortDesc: 'Full-stack platform connecting users with electronics repair services with booking, real-time tracking, and streamlined communication.',
    problem: 'Connecting users with reliable electronics repair vendors is often fragmented and lacks transparency.',
    solution: 'Developing a startup-ready marketplace with scalable backend APIs, secure authentication, and vendor onboarding capabilities.',
    features: [
      'Scalable backend APIs using Node.js/Express.js',
      'Service request management and tracking',
      'Secure authentication',
      'Responsive React.js frontend (deployed on Vercel)'
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/yuvi4242/re-gadgets',
    live: 'https://re-gadgets.vercel.app/',
    architecture: 'regadget',
    image: regadgetImg
  },
  {
    id: 'resumebuilder',
    title: 'AI-Powered Resume Builder',
    tagline: 'AI-Assisted Resume Creation Platform',
    status: 'Verified',
    shortDesc: 'Full-stack app for creating, managing, and improving resumes via an AI-assisted workflow with OTP verification and JWT access control.',
    problem: 'Job seekers need intelligent assistance and robust management tools to craft effective resumes without tedious formatting.',
    solution: 'Built a MERN stack application featuring AI-powered resume assistance, comprehensive profile management, and secure email-based OTP verification.',
    features: [
      'AI-powered resume assistance and profile management',
      'OTP-based signup verification via Resend API',
      'Robust JWT access control and authentication flows',
      'Frontend on Vercel and backend on Render'
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Resend API'],
    github: 'https://github.com/yuvi4242/resume-builder',
    live: 'https://ai-powered-resume-builder-wine.vercel.app/',
    architecture: 'careercraft',
    image: resumeBuilderImg
  },
  {
    id: 'matiks',
    title: 'Matiks_Score',
    tagline: 'Animated Score Reveal UI',
    status: 'Verified',
    shortDesc: 'A production-quality animated post-game result screen built using React Native and Reanimated 3 with smooth, high-performance animations.',
    problem: 'Creating engaging and fluid post-game result screens with complex synchronized animations is often challenging in mobile development.',
    solution: 'Implemented a staged animation sequence using Reanimated shared values, featuring an overshoot score counter, bouncing combo badge, and shimmering interactive buttons.',
    features: [
      'Smooth score counter with overshoot and spring settle effect',
      'Combo streak badge with bounce entry and continuous flame pulse',
      'Delayed slide-up rank reveal animation',
      'Interactive share result button with looping shimmer/glint effect'
    ],
    tech: ['React Native', 'Expo', 'Reanimated 3', 'JavaScript'],
    github: 'https://github.com/Yuvi4242/Matiks_Task',
    live: 'https://drive.google.com/file/d/1ovDt_pdl3QIwhKEjhj6jDPsMkecUA5bI/view?usp=drivesdk',
    architecture: 'pending',
    image: matiksImg
  },
  {
    id: 'greencart',
    title: 'GreenCart',
    tagline: 'Full-Stack E-Commerce Platform',
    status: 'Contributor',
    shortDesc: 'A comprehensive grocery e-commerce platform. Contributed to the core UI/UX by implementing a dynamic light/dark mode and a fully responsive search engine.',
    problem: 'The application lacked accessibility features like a dark mode theme and needed an efficient, seamless way for users to search products across devices.',
    solution: 'Engineered a robust theme-switching system and developed a highly optimized, fully responsive search bar component for real-time querying to enhance UX.',
    features: [
      'Implemented full light and dark mode theming functionality',
      'Created a fully responsive, real-time search bar engine',
      'Collaborated seamlessly on an open-source MERN stack codebase',
      'Improved overall accessibility and user navigation experience'
    ],
    tech: ['React.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/9140ayush/GREENCART',
    live: 'https://greencart-six-pi.vercel.app/',
    architecture: 'greencart',
    image: greenCartImg
  }
]

function ArchitectureDiagram({ type }) {
  if (type === 'airplanetoggle') {
    return (
      <svg className="w-full max-w-lg mx-auto bg-surface-hover/50 border border-border-muted rounded-lg p-4 my-4" viewBox="0 0 400 200" fill="none" stroke="currentColor">
        <rect x="20" y="80" width="90" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#0d9488" strokeWidth="1.5" />
        <text x="65" y="105" fill="#f6f6f7" fontSize="10" fontFamily="monospace" textAnchor="middle">React Toggle UI</text>
        
        <rect x="160" y="80" width="90" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#0d9488" strokeWidth="1.5" />
        <text x="205" y="105" fill="#f6f6f7" fontSize="10" fontFamily="monospace" textAnchor="middle">Three.js Engine</text>

        <rect x="300" y="30" width="80" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="55" fill="#a2a6aa" fontSize="10" fontFamily="monospace" textAnchor="middle">WebGL 3D Mesh</text>

        <rect x="300" y="130" width="80" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="155" fill="#a2a6aa" fontSize="10" fontFamily="monospace" textAnchor="middle">Camera & Audio</text>

        <path d="M110 100 H160" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4" className="pulse-subtle" />
        <path d="M250 100 L300 50" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
        <path d="M250 100 L300 150" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
      </svg>
    )
  }
  if (type === 'passwordui') {
    return (
      <svg className="w-full max-w-lg mx-auto bg-surface-hover/50 border border-border-muted rounded-lg p-4 my-4" viewBox="0 0 400 200" fill="none" stroke="currentColor">
        <rect x="20" y="80" width="90" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#0d9488" strokeWidth="1.5" />
        <text x="65" y="105" fill="#f6f6f7" fontSize="10" fontFamily="monospace" textAnchor="middle">React Card UI</text>
        
        <rect x="160" y="80" width="90" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#0d9488" strokeWidth="1.5" />
        <text x="205" y="105" fill="#f6f6f7" fontSize="10" fontFamily="monospace" textAnchor="middle">Framer Motion</text>

        <rect x="300" y="30" width="80" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="55" fill="#a2a6aa" fontSize="10" fontFamily="monospace" textAnchor="middle">State Engine</text>

        <rect x="300" y="130" width="80" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="155" fill="#a2a6aa" fontSize="10" fontFamily="monospace" textAnchor="middle">Netlify CDN</text>

        <path d="M110 100 H160" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4" className="pulse-subtle" />
        <path d="M250 100 L300 50" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
        <path d="M250 100 L300 150" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
      </svg>
    )
  }
  if (type === 'careercraft') {
    return (
      <svg className="w-full max-w-lg mx-auto bg-surface-hover/50 border border-border-muted rounded-lg p-4 my-4" viewBox="0 0 400 200" fill="none" stroke="currentColor">
        <rect x="20" y="80" width="90" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#0d9488" strokeWidth="1.5" />
        <text x="65" y="105" fill="#f6f6f7" fontSize="10" fontFamily="monospace" textAnchor="middle">Next.js Client</text>
        
        <rect x="160" y="80" width="90" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#0d9488" strokeWidth="1.5" />
        <text x="205" y="105" fill="#f6f6f7" fontSize="10" fontFamily="monospace" textAnchor="middle">Serverless API</text>

        <rect x="300" y="30" width="80" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="55" fill="#a2a6aa" fontSize="10" fontFamily="monospace" textAnchor="middle">OpenAI API</text>

        <rect x="300" y="130" width="80" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="155" fill="#a2a6aa" fontSize="10" fontFamily="monospace" textAnchor="middle">Supabase DB</text>

        <path d="M110 100 H160" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4" className="pulse-subtle" />
        <path d="M250 100 L300 50" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
        <path d="M250 100 L300 150" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
      </svg>
    )
  }

  if (type === 'regadget') {
    return (
      <svg className="w-full max-w-lg mx-auto bg-surface-hover/50 border border-border-muted rounded-lg p-4 my-4" viewBox="0 0 400 200" fill="none" stroke="currentColor">
        <rect x="15" y="80" width="80" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#0d9488" strokeWidth="1.5" />
        <text x="55" y="105" fill="#f6f6f7" fontSize="10" fontFamily="monospace" textAnchor="middle">React SPA</text>

        <rect x="145" y="80" width="95" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#0d9488" strokeWidth="1.5" />
        <text x="192.5" y="105" fill="#f6f6f7" fontSize="10" fontFamily="monospace" textAnchor="middle">Express Backend</text>

        <rect x="295" y="25" width="90" height="35" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="47" fill="#a2a6aa" fontSize="9" fontFamily="monospace" textAnchor="middle">Gemini AI</text>

        <rect x="295" y="82" width="90" height="35" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="104" fill="#a2a6aa" fontSize="9" fontFamily="monospace" textAnchor="middle">Firebase Auth</text>

        <rect x="295" y="140" width="90" height="35" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="162" fill="#a2a6aa" fontSize="9" fontFamily="monospace" textAnchor="middle">MongoDB</text>

        <path d="M95 100 H145" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4" className="pulse-subtle" />
        <path d="M240 100 L295 42" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
        <path d="M240 100 L295 100" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
        <path d="M240 100 L295 157" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
      </svg>
    )
  }

  if (type === 'greencart') {
    return (
      <svg className="w-full max-w-lg mx-auto bg-surface-hover/50 border border-border-muted rounded-lg p-4 my-4" viewBox="0 0 400 200" fill="none" stroke="currentColor">
        <rect x="20" y="80" width="90" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#0d9488" strokeWidth="1.5" />
        <text x="65" y="105" fill="#f6f6f7" fontSize="10" fontFamily="monospace" textAnchor="middle">React & Redux</text>
        
        <rect x="160" y="80" width="90" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#0d9488" strokeWidth="1.5" />
        <text x="205" y="105" fill="#f6f6f7" fontSize="10" fontFamily="monospace" textAnchor="middle">Express Server</text>

        <rect x="300" y="30" width="80" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="55" fill="#a2a6aa" fontSize="10" fontFamily="monospace" textAnchor="middle">Stripe API</text>

        <rect x="300" y="130" width="80" height="40" rx="6" fill="currentColor" fillOpacity="0.05" stroke="#26292c" strokeWidth="1" />
        <text x="340" y="155" fill="#a2a6aa" fontSize="10" fontFamily="monospace" textAnchor="middle">MongoDB</text>

        <path d="M110 100 H160" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4" className="pulse-subtle" />
        <path d="M250 100 L300 50" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
        <path d="M250 100 L300 150" stroke="#a2a6aa" strokeWidth="1" strokeDasharray="3" />
      </svg>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-surface-hover/50 border border-border-muted rounded-lg my-4 text-muted text-xs font-mono gap-2">
      <HelpCircle size={20} />
      <span>SPECIFICATIONS OUTLINE PENDING VERIFICATION</span>
    </div>
  )
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <section id="projects" className="py-24 bg-base border-t border-border-muted">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          category="Featured Work"
          title="Project Showcase"
          subtitle="Explore verified builds covering full-stack apps, automated systems, and deep learning pipelines."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {projects.map((project) => {
            const isPlaceholder = project.status === 'Incoming'
            return (
              <Card 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`animated-border flex flex-col h-full cursor-pointer !p-0 overflow-hidden group hover:border-orange-accent/40 transition-all duration-300 ${isPlaceholder ? 'opacity-70 hover:opacity-90' : ''}`}
              >
                {/* Project Preview Image */}
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-base border-b border-border-muted/50">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />
                </div>

                {/* Card Content Details */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-center mb-3">
                    <span className={`font-mono text-[9px] tracking-wider font-semibold uppercase px-2 py-0.5 rounded border ${isPlaceholder ? 'text-muted border-border-muted bg-surface-hover' : 'text-orange-accent border-orange-accent/30 bg-orange-accent/5'}`}>
                      {project.status}
                    </span>
                    {!isPlaceholder && (
                      <div className="flex items-center gap-3">
                        {project.live && (
                          <a 
                            href={project.live} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1.5 text-xs font-mono px-2 py-0.5 bg-orange-accent/10 text-orange-accent border border-orange-accent/20 rounded hover:bg-orange-accent/20 hover:border-orange-accent/40 transition-colors z-10"
                          >
                            <ExternalLink size={10} /> Live
                          </a>
                        )}
                        <span className="text-xs font-mono text-muted flex items-center gap-1 group-hover:text-primary transition-colors">
                          Details <ArrowRight size={12} />
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-primary mb-1 group-hover:text-orange-accent transition-colors">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-secondary mb-3 block">
                    {project.tagline}
                  </span>
                  
                  <p className="text-body text-xs leading-relaxed mb-6 flex-grow">
                    {project.shortDesc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border-muted/50">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="font-mono text-[10px] text-muted bg-surface-hover px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Premium Slide-over Side Drawer */}
        <AnimatePresence>
          {selectedProject && (
            <>
              {/* Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 bg-black z-50 backdrop-blur-sm cursor-pointer"
              />

              {/* Drawer Container */}
              <motion.div 
                initial={{ x: prefersReducedMotion ? 0 : '100%', opacity: prefersReducedMotion ? 0 : 1 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: prefersReducedMotion ? 0 : '100%', opacity: prefersReducedMotion ? 0 : 0 }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed top-0 right-0 h-full w-full max-w-xl bg-surface border-l border-border-muted z-50 p-6 md:p-8 overflow-y-auto text-left shadow-2xl"
              >
                <div className="flex justify-between items-center mb-6">
                  <span className={`font-mono text-[9px] tracking-wider uppercase px-2 py-0.5 rounded border ${selectedProject.status === 'Incoming' ? 'text-muted border-border-muted' : 'text-orange-accent border-orange-accent/30 bg-orange-accent/5'}`}>
                    {selectedProject.status} Project
                  </span>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="p-2 text-secondary hover:text-primary bg-surface-hover border border-border-muted rounded-full transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Project Image Banner in Drawer */}
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-6 border border-border-muted/60 bg-base shadow-md">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/60 via-transparent to-transparent" />
                </div>

                <h3 className="text-3xl font-bold text-primary mb-1">
                  {selectedProject.title}
                </h3>
                <span className="font-mono text-sm text-orange-accent block mb-6">
                  {selectedProject.tagline}
                </span>

                <div className="space-y-6">
                  {/* Problem & Solution block */}
                  <div>
                    <h4 className="font-mono text-xs text-muted tracking-wider uppercase mb-2">// The Challenge</h4>
                    <p className="text-sm text-secondary leading-relaxed bg-base p-4 rounded-lg border border-border-muted/50">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs text-muted tracking-wider uppercase mb-2">// The Solution</h4>
                    <p className="text-sm text-secondary leading-relaxed bg-base p-4 rounded-lg border border-border-muted/50">
                      {selectedProject.solution}
                    </p>
                  </div>

                  {/* Architecture Diagram */}
                  <div>
                    <h4 className="font-mono text-xs text-muted tracking-wider uppercase mb-2">// System Architecture</h4>
                    <ArchitectureDiagram type={selectedProject.architecture} />
                  </div>

                  {/* Key Scope / Features */}
                  <div>
                    <h4 className="font-mono text-xs text-muted tracking-wider uppercase mb-3">// Technical Scope & Features</h4>
                    <ul className="space-y-2.5">
                      {selectedProject.features.map((feature, idx) => (
                        <li key={idx} className="flex gap-2.5 text-sm text-secondary">
                          <span className="text-orange-accent font-semibold font-mono">→</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack badges */}
                  <div>
                    <h4 className="font-mono text-xs text-muted tracking-wider uppercase mb-3">// Integration Layer Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t, idx) => (
                        <Badge key={idx}>{t}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* External Links */}
                  {(selectedProject.github || selectedProject.live) && (
                    <div className="flex flex-wrap gap-4 pt-6 border-t border-border-muted/50">
                      {selectedProject.github && (
                        <Button href={selectedProject.github} variant="secondary" className="flex-1 py-2.5">
                          <GithubIcon size={14} /> Repository
                        </Button>
                      )}
                      {selectedProject.live && (
                        <Button href={selectedProject.live} variant="primary" className="flex-1 py-2.5">
                          <ExternalLink size={14} /> Live Release
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

