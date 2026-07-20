import { motion } from 'framer-motion'
import { SectionHeader } from './ui/SectionHeader'
import { Card } from './ui/Card'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { GraduationCap, Briefcase, Award, Code } from 'lucide-react'

const timelineItems = [
  {
    year: 'Aug 2023 - May 2027',
    title: 'B.Tech in Computer Science Engineering',
    institution: 'GLA University, Mathura',
    description: 'Pursuing B.Tech in CSE. Focus on Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, OOPS Concepts, Big Data Analytics, and Web Development. Current CGPA: 7.96.',
    focus: 'Data Structures & Algorithms, Web Development, DBMS, Big Data Analytics',
    icon: GraduationCap,
    category: 'Education'
  },
  {
    year: 'Jun 2025 - Jul 2025',
    title: 'Full Stack Web Development (Course)',
    institution: 'Coding Blocks, GLA University',
    description: 'Value-Added Course focused on building full-stack applications using React.js, Node.js, Express.js, and MongoDB. Gained practical experience with RESTful APIs, Git version control, and deployment workflows.',
    focus: 'MERN Stack, REST APIs, Git, Deployment',
    icon: Briefcase,
    category: 'Training'
  },
  {
    year: '2025',
    title: 'Technology / Data Analytics Virtual Experience',
    institution: 'Deloitte Australia (via Forage)',
    description: 'Participated in a virtual experience program focusing on real-world business problem-solving and data analysis tasks simulating real client engagements.',
    focus: 'Data Analytics, Problem Solving, Technology Consulting',
    icon: Briefcase,
    category: 'Experience'
  }
]

export function Timeline() {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <section id="about" className="py-24 bg-base border-t border-border-muted">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          category="Journey & Credentials"
          title="Interactive Timeline"
          subtitle="Academic milestones, industrial internship role, project achievements, and specialized certificates."
        />

        <div className="relative border-l border-border-muted ml-4 md:ml-12 pl-8 md:pl-16 space-y-12 max-w-4xl text-left">
          
          <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-border-muted" />

          {timelineItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative group animate-reveal"
              >
                <div className="absolute -left-[41px] md:-left-[73px] top-1.5 w-6 h-6 rounded-full bg-surface border border-border-muted flex items-center justify-center transition-colors group-hover:border-teal-accent z-10 shadow-sm">
                  <Icon size={12} className="text-secondary group-hover:text-teal-accent transition-colors" />
                </div>

                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  
                  <div className="md:w-48 flex-shrink-0 pt-1">
                    <span className="font-mono text-xs font-semibold text-teal-accent bg-teal-accent/5 border border-teal-accent/20 px-2.5 py-1 rounded-full uppercase tracking-wider whitespace-nowrap">
                      {item.year}
                    </span>
                  </div>

                  <Card className="flex-1 hover:border-border-muted/80">
                    <span className="font-mono text-[10px] text-muted tracking-widest uppercase block mb-1">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-bold text-primary mb-1">
                      {item.title}
                    </h3>
                    <h4 className="text-sm font-mono text-secondary mb-4">
                      {item.institution}
                    </h4>
                    <p className="text-body text-sm mb-4 leading-relaxed">
                      {item.description}
                    </p>
                    {item.focus && (
                      <div className="border-t border-border-muted/50 pt-3 mt-3">
                        <span className="font-mono text-[10px] text-muted block mb-1.5 uppercase">Focus Areas:</span>
                        <span className="text-xs text-secondary bg-surface-hover border border-border-muted/50 px-2.5 py-1 rounded-md font-sans">
                          {item.focus}
                        </span>
                      </div>
                    )}
                  </Card>

                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
