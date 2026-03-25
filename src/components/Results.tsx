import { motion } from 'framer-motion'

const METRICS = [
  { value: '+340%', label: 'Average revenue growth\nacross 12-month engagements' },
  { value: '94%', label: 'Client retention rate\nafter first engagement' },
  { value: '87', label: 'Senior leaders coached\nacross 14 industries' },
]

const TESTIMONIALS = [
  {
    quote:
      'Marcus doesn\'t come in with a playbook. He comes in with the right questions — and they\'re devastating in the best way. Within 60 days we had more strategic clarity than we\'d had in three years.',
    name: 'Jennifer Park',
    role: 'CEO, Lattice Technologies',
    initials: 'JP',
  },
  {
    quote:
      'The workshop he ran with our leadership team cracked open a conversation we\'d been avoiding for 18 months. We left with a roadmap and, more importantly, real alignment. That\'s rare.',
    name: 'David Osei',
    role: 'Co-founder & President, Volta Capital',
    initials: 'DO',
  },
  {
    quote:
      'Our Series B was 2x oversubscribed. I attribute a significant part of that to how Marcus helped us sharpen our narrative and stress-test our unit economics story. Invaluable.',
    name: 'Camille Renard',
    role: 'Founder & CEO, Sable Health',
    initials: 'CR',
  },
]

export default function Results() {
  return (
    <section id="results" className="py-28 bg-surface-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20"
        >
          {METRICS.map((metric, i) => (
            <motion.div
              key={metric.value}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-surface-900 border border-white/8 rounded-sm p-8 text-center"
            >
              <div className="font-serif text-5xl font-bold text-gold-400 mb-3">{metric.value}</div>
              <div className="text-xs text-gray-500 leading-relaxed whitespace-pre-line uppercase tracking-wide">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-gold-500" />
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">Client Voices</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-white">What Clients Say</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-surface-200 border border-white/5 hover:border-gold-500/20 rounded-sm p-8 transition-all duration-300 flex flex-col"
            >
              {/* Opening quote mark */}
              <div className="font-serif text-5xl text-gold-500/30 leading-none mb-4 select-none">"</div>

              <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-8">{t.quote}</p>

              <div className="flex items-center gap-3 pt-5 border-t border-white/5">
                <div className="w-10 h-10 rounded-full border border-gold-500/30 bg-surface-50 flex items-center justify-center flex-shrink-0">
                  <span className="font-serif text-xs font-bold text-gold-400">{t.initials}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-gray-600 mt-0.5">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
