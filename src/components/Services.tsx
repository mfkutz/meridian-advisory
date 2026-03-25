import { motion } from 'framer-motion'
import { BarChart3, Brain, Users, Handshake } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Service {
  icon: LucideIcon
  title: string
  subtitle: string
  description: string
  detail: string
  featured?: boolean
}

const SERVICES: Service[] = [
  {
    icon: BarChart3,
    title: 'Strategy Consulting',
    subtitle: 'For executives & boards',
    description:
      'Deep-dive engagements that surface the real constraints on your growth — then build the roadmap to move past them.',
    detail: 'Engagements from 6 weeks · market positioning, competitive analysis, growth architecture',
    featured: true,
  },
  {
    icon: Brain,
    title: 'Executive Coaching',
    subtitle: 'For CEOs & senior leaders',
    description:
      '6-month 1:1 coaching programs that sharpen decision-making, communication, and leadership presence at the highest level.',
    detail: 'Bi-weekly sessions · 360° assessment · customized development arc',
  },
  {
    icon: Users,
    title: 'Team Workshops',
    subtitle: 'For leadership teams',
    description:
      'High-impact half-day and full-day sessions that align your senior team around vision, priorities, and execution rhythm.',
    detail: 'On-site or virtual · 6–24 participants · pre-work and post-session action plan included',
  },
  {
    icon: Handshake,
    title: 'Advisory Retainer',
    subtitle: 'For founders & investors',
    description:
      'Ongoing strategic partnership — available monthly as a thought partner, sounding board, and fractional strategy lead.',
    detail: 'Rolling monthly · priority access · board meeting preparation available',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 bg-surface-100">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-gold-500" />
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">How I Can Help</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-serif text-4xl font-bold text-white leading-tight">
              Four Ways to Work<br />Together
            </h2>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
              Each engagement is scoped to your specific situation. No two clients get the same program.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.09 }}
              className={`group relative p-8 rounded-sm border transition-all duration-300 ${
                service.featured
                  ? 'bg-surface-900 border-gold-500/30 hover:border-gold-500/60'
                  : 'bg-surface-200 border-white/5 hover:border-white/15'
              }`}
            >
              {service.featured && (
                <div className="absolute top-5 right-5">
                  <span className="text-xs text-gold-500 border border-gold-500/40 px-2.5 py-1 rounded-sm tracking-wide">
                    Most Popular
                  </span>
                </div>
              )}

              <div className={`w-11 h-11 rounded-sm flex items-center justify-center mb-6 transition-colors duration-200 ${
                service.featured
                  ? 'bg-gold-500/15 group-hover:bg-gold-500/25'
                  : 'bg-white/5 group-hover:bg-white/10'
              }`}>
                <service.icon
                  size={19}
                  className={service.featured ? 'text-gold-400' : 'text-gray-400'}
                  strokeWidth={1.75}
                />
              </div>

              <div className="text-xs text-gray-600 uppercase tracking-widest mb-2 font-medium">
                {service.subtitle}
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-5">{service.description}</p>

              <div className="pt-5 border-t border-white/5">
                <p className="text-xs text-gray-600 leading-relaxed">{service.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
