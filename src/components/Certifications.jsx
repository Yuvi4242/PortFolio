import { motion } from 'framer-motion'
import { SectionHeader } from './ui/SectionHeader'
import { Card } from './ui/Card'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { ShieldCheck, Award, Layers, ExternalLink } from 'lucide-react'

const credentials = [
  {
    title: 'Full Stack Web Development',
    issuer: 'Coding Blocks, GLA University',
    level: 'Value-Added Course',
    desc: 'Completed an intensive full stack web development course focusing on React.js, Node.js, Express.js, and MongoDB.',
    icon: Layers,
    certificate: 'https://drive.google.com/file/d/1uc9Brt_SPNv8s0UggHevItsTij7D7rFx/view'
  },
  {
    title: 'Virtual Experience Program',
    issuer: 'Deloitte Australia (via Forage)',
    level: 'Data Analytics & Tech',
    desc: 'Completed the Technology and Data Analytics Virtual Experience Program, simulating real-world business problem-solving.',
    icon: ShieldCheck,
    certificate: 'https://drive.google.com/file/d/1TJHlAXAxuS-Awjz6uQTZJMT3yvCE_pMK/view'
  },
  {
    title: 'SQL (Advanced) Certificate',
    issuer: 'HackerRank',
    level: 'Advanced Skill Certification',
    desc: 'Validated advanced SQL skills including query optimization, data modeling, and complex joins.',
    icon: Award,
    certificate: 'https://drive.google.com/file/d/10li869Cnn5_TzKXOFs-8u8oyHdbwb9x3/view?usp=sharing'
  },
  {
    title: 'SQL (Intermediate) Certificate',
    issuer: 'HackerRank',
    level: 'Intermediate Skill Certification',
    desc: 'Demonstrated proficiency in intermediate SQL concepts, data manipulation, and relational database queries.',
    icon: Award,
    certificate: 'https://drive.google.com/file/d/1HFYJNI2W6pF8TW1Ga0XLyls2YtUwOqaJ/view?usp=sharing'
  },
  {
    title: 'SQL (Basic) Certificate',
    issuer: 'HackerRank',
    level: 'Basic Skill Certification',
    desc: 'Verified foundational SQL knowledge, including basic queries, filtering, and aggregations.',
    icon: Award,
    certificate: 'https://drive.google.com/file/d/1WGIW2shW1b_OMwda-7GTlMo3euDtlNRQ/view?usp=sharing'
  },
  {
    title: 'Python (Basic) Certificate',
    issuer: 'HackerRank',
    level: 'Basic Skill Certification',
    desc: 'Demonstrated fundamental Python programming skills, including data structures, algorithms, and core language features.',
    icon: Award,
    certificate: 'https://drive.google.com/file/d/1lRs2scq6hv-_UdeU-WIwqtJ9OlEVOB9R/view?usp=sharing'
  }
]

export function Certifications() {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <section id="certifications" className="py-24 bg-base border-t border-border-muted">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader 
          category="Credentials & Metrics"
          title="Achievements & Certifications"
          subtitle="Academic credentials, professional internship validations, and technical challenges completed."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {credentials.map((cred, idx) => {
            const Icon = cred.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Card className="h-full flex items-start gap-4 border-border-muted hover:border-orange-accent/30 bg-surface-hover/30">
                  <div className="p-3 bg-surface border border-border-muted rounded-lg text-orange-accent shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] tracking-wider uppercase px-2 py-0.5 rounded border border-orange-accent/20 bg-orange-accent/5 text-orange-accent mb-2.5 inline-block">
                      {cred.level}
                    </span>
                    <h3 className="text-lg font-bold text-primary mb-1">
                      {cred.title}
                    </h3>
                    <span className="font-mono text-xs text-secondary mb-3 block">
                      {cred.issuer}
                    </span>
                    <p className="text-xs md:text-sm text-secondary leading-relaxed mb-4">
                      {cred.desc}
                    </p>
                    {cred.certificate && (
                      <a 
                        href={cred.certificate} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 bg-orange-accent/10 text-orange-accent border border-orange-accent/30 rounded-full hover:bg-orange-accent/20 transition-colors"
                      >
                        <ExternalLink size={12} /> View Certificate
                      </a>
                    )}
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
