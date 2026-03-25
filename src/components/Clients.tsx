import { motion } from 'framer-motion'

const CLIENTS = [
  'Lattice Technologies',
  'Volta Capital',
  'Sable Health',
  'Arcum Group',
  'Orion Ventures',
  'Fenwick & Moore',
]

export default function Clients() {
  return (
    <section className="py-16 bg-surface-900 border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-xs text-gray-700 uppercase tracking-widest mb-10 font-medium"
        >
          Trusted by leaders at
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-x-14 gap-y-6"
        >
          {CLIENTS.map((client, i) => (
            <motion.span
              key={client}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="font-serif text-base font-semibold text-gray-700 hover:text-gray-400 transition-colors duration-200 tracking-wide cursor-default"
            >
              {client}
            </motion.span>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
