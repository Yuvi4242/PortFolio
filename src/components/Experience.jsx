import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHeader } from './ui/SectionHeader'
import { Card } from './ui/Card'
import { Badge } from './ui/Badge'

import { ChevronDown, ChevronUp, CheckCircle } from 'lucide-react'

const experiences = [
  {
    id: 'coding-blocks',
    role: 'Full Stack Web Development (Course)',
    company: 'Coding Blocks, GLA University',
    period: 'JUN 2025 - JUL 2025',
    description: 'Value-Added Course focused on building full-stack applications using the MERN stack, designing RESTful APIs, and utilizing Git for version control and deployment.',
    stats: [
      { label: 'Apps Built', value: 'Multiple' },
      { label: 'Stack Used', value: 'MERN' },
      { label: 'Version Control', value: 'Git' }
    ],
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git'],
    contributions: [
      {
        title: 'Full Stack Development',
        desc: 'Built complete web applications with React.js frontend and Node.js/Express.js backend.'
      },
      {
        title: 'Database Integration',
        desc: 'Designed and implemented data storage solutions using MongoDB.'
      },
      {
        title: 'API Design',
        desc: 'Developed scalable RESTful APIs to handle client-server communication.'
      },
      {
        title: 'Deployment Workflows',
        desc: 'Managed version control with Git and executed deployment workflows.'
      }
    ]
  },
  {
    id: 'deloitte',
    role: 'Virtual Experience Program (Forage)',
    company: 'Deloitte Australia',
    period: '2025 (Remote)',
    description: 'Participated in the Technology / Data Analytics Virtual Experience Program, focusing on real-world business problem-solving and data analysis tasks.',
    stats: [
      { label: 'Focus Area', value: 'Data Analytics' },
      { label: 'Problem Solving', value: 'Business Tech' },
      { label: 'Location', value: 'Remote' }
    ],
    skills: ['Data Analytics', 'Technology Consulting', 'Problem Solving'],
    contributions: [
      {
        title: 'Business Analysis',
        desc: 'Tackled real-world business problems simulating client engagements.'
      },
      {
        title: 'Data Analytics',
        desc: 'Applied data analysis techniques to derive actionable insights.'
      }
    ]
  }
]

export function Experience() {
  const [expandedId, setExpandedId] = useState(null)


  const handleToggle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="experience" className="py-24 bg-base border-t border-border-muted">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          category="Professional Experience"
          title="Experience Showcase"
          subtitle="Direct contributions to live production systems, designing modular layouts and writing optimized interfaces."
        />

        <div className="max-w-3xl mx-auto text-left space-y-6">
          {experiences.map((exp) => {
            const isExpanded = expandedId === exp.id
            return (
              <Card 
                key={exp.id}
                onClick={() => handleToggle(exp.id)}
                className="group relative cursor-pointer overflow-hidden border-border-muted hover:border-teal-accent/50 transition-colors"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                  <div>
                    <span className="font-mono text-xs text-teal-accent font-semibold block mb-1">
                      {exp.period}
                    </span>
                    <h3 className="text-2xl font-bold text-primary group-hover:text-teal-accent transition-colors flex items-center gap-2">
                      {exp.role}
                    </h3>
                    <span className="text-base text-secondary font-mono">
                      {exp.company}
                    </span>
                  </div>
                </div>

                <p className="text-body text-sm mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                  {exp.stats.map((stat, idx) => (
                    <div key={idx} className="bg-surface-hover border border-border-muted/50 p-3 rounded-lg">
                      <span className="text-xs text-muted block mb-1 font-mono uppercase">{stat.label}</span>
                      <span className="text-sm font-bold text-primary font-mono">{stat.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {exp.skills.map((skill, idx) => (
                    <Badge key={idx}>{skill}</Badge>
                  ))}
                </div>

                <div className="flex justify-between items-center border-t border-border-muted/50 pt-4 text-muted hover:text-primary transition-colors text-xs font-mono">
                  <span>{isExpanded ? 'CLICK TO COLLAPSE DETAILS' : 'CLICK TO EXPAND DETAILS'}</span>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ 
                        height: 'auto', 
                        opacity: 1,
                        transition: { height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.3 } }
                      }}
                      exit={{ 
                        height: 0, 
                        opacity: 0,
                        transition: { height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.2 } }
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 border-t border-border-muted/30 mt-4 space-y-4">
                        <h4 className="font-mono text-xs text-teal-accent font-semibold tracking-wider uppercase mb-3">
                          // CORE CONTRIBUTIONS & ARCHITECTURAL IMPACT
                        </h4>
                        
                        <ul className="space-y-3.5 text-sm text-secondary">
                          {exp.contributions.map((ctb, idx) => (
                            <li key={idx} className="flex gap-3">
                              <CheckCircle size={16} className="text-teal-accent shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-primary block font-sans">{ctb.title}</strong>
                                {ctb.desc}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
