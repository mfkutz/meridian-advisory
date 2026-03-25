import { motion } from 'framer-motion'

const STEPS = [
  {
    number: '01',
    title: 'Discovery Call',
    description:
      'A complimentary 30-minute conversation to understand your situation, goals, and whether this is the right fit. No pitch, no pressure.',
    note: 'Free · 30 minutes · Zoom or phone',
  },
  {
    number: '02',
    title: 'Deep Assessment',
    description:
      'A structured diagnostic of your business, team, and leadership — surfacing the root constraints holding you back from your next level of growth.',
    note: '1–2 weeks · includes stakeholder interviews',
  },
  {
    number: '03',
    title: 'Strategic Roadmap',
    description:
      'A tailored 90-day plan built from the assessment findings — clear priorities, decision frameworks, and execution milestones that your team can act on immediately.',
    note: 'Delivered as a working document, not a slide deck',
  },
  {
    number: '04',
    title: 'Implementation & Cadence',
    description:
      'Ongoing support as you execute. Regular check-ins, real-time feedback, and course corrections as conditions evolve. I stay in it with you.',
    note: 'Monthly or bi-weekly rhythm · ongoing access via async channel',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-28 bg-surface-900 relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-gold-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-px bg-gold-500" />
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">How It Works</span>
            <div className="w-8 h-px bg-gold-500" />
          </div>
          <h2 className="font-serif text-4xl font-bold text-white">
            A Clear Path Forward
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative p-8 border-l border-white/5 first:border-l-0 lg:first:border-l-0"
            >
              {/* Step number */}
              <div className="font-serif text-6xl font-bold text-white/4 mb-4 leading-none select-none">
                {step.number}
              </div>

              {/* Gold dot connector */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-2.5 h-2.5 rounded-full bg-gold-500 flex-shrink-0" />
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block flex-1 h-px bg-gradient-to-r from-gold-500/40 to-transparent" />
                )}
              </div>

              <h3 className="font-serif text-lg font-bold text-white mb-3">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">{step.description}</p>
              <p className="text-xs text-gray-700 border-t border-white/5 pt-4 leading-relaxed">{step.note}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
