import { motion } from 'framer-motion'
import { Award, TrendingUp, Users } from 'lucide-react'

const STATS = [
  { value: '12+', label: 'Years Advisory' },
  { value: '$2.4B', label: 'Revenue Influenced' },
  { value: '87', label: 'Leaders Coached' },
]

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-surface-900 pt-20 overflow-hidden">

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center w-full">

        {/* Left — Copy */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-px bg-gold-500" />
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">
              Business Strategy & Executive Coaching
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl lg:text-[3.75rem] font-bold text-white leading-[1.1] tracking-tight mb-7"
          >
            Strategy for the<br />
            Company You're<br />
            <span className="text-gold-400">Building to Become.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed mb-10 max-w-[440px]"
          >
            Most companies don't have a strategy problem. They have a clarity problem. I help founders and executives find it — then act on it.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.28 }}
            className="flex gap-4 flex-wrap mb-16"
          >
            <a
              href="#contact"
              className="bg-gold-500 hover:bg-gold-400 text-surface-900 font-semibold text-sm px-8 py-4 rounded-sm transition-all duration-200 tracking-wide"
            >
              Book a Strategy Call
            </a>
            <a
              href="#about"
              className="border border-white/15 hover:border-white/40 text-gray-300 hover:text-white font-medium text-sm px-8 py-4 rounded-sm transition-all duration-200 tracking-wide"
            >
              Learn More
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.36 }}
            className="flex gap-10 pt-8 border-t border-white/8"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-0.5 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Portrait card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:flex relative items-center justify-center"
        >
          <div className="relative w-[400px] h-[500px]">

            {/* Main portrait card */}
            <div className="absolute inset-0 bg-surface-100 border border-white/8 rounded-sm overflow-hidden">
              {/* Top accent bar */}
              <div className="h-1 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />

              {/* Portrait placeholder */}
              <div className="flex-1 h-[340px] flex items-center justify-center bg-surface-200 relative">
                {/* Grid lines */}
                <div className="absolute inset-0 opacity-10">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="absolute top-0 bottom-0 border-r border-white/20" style={{ left: `${(i + 1) * 14.28}%` }} />
                  ))}
                </div>
                {/* Avatar */}
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="w-28 h-28 rounded-full border-2 border-gold-500/40 bg-surface-50 flex items-center justify-center">
                    <span className="font-serif text-4xl font-bold text-gold-400">MV</span>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-semibold text-lg font-serif">Marcus Vance</div>
                    <div className="text-gold-500 text-xs tracking-widest uppercase mt-0.5">Business Strategist</div>
                  </div>
                </div>
              </div>

              {/* Bottom info strip */}
              <div className="p-5 border-t border-white/8">
                <div className="flex gap-3 flex-wrap">
                  {['HBS MBA', 'Former McKinsey', 'HBR Contributor'].map((tag) => (
                    <span key={tag} className="text-xs text-gray-500 border border-white/10 px-2.5 py-1 rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge — Revenue */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-14 top-20 bg-surface-50 border border-white/10 rounded-sm p-4 min-w-[170px] shadow-xl"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <TrendingUp size={14} className="text-gold-500" />
                <span className="text-xs text-gray-400 font-medium">Avg. Client Growth</span>
              </div>
              <div className="font-serif text-2xl font-bold text-white">+340%</div>
              <div className="text-xs text-gray-600 mt-0.5">revenue in 18 months</div>
            </motion.div>

            {/* Floating badge — Award */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              className="absolute -left-16 bottom-32 bg-surface-50 border border-gold-500/20 rounded-sm p-4 min-w-[165px] shadow-xl"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <Award size={14} className="text-gold-500" />
                <span className="text-xs text-gold-500 font-medium">Recognition</span>
              </div>
              <div className="text-sm font-semibold text-white">LinkedIn Top Voice</div>
              <div className="text-xs text-gray-600 mt-0.5">Strategy & Leadership 2024</div>
            </motion.div>

            {/* Floating badge — Clients */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
              className="absolute -right-10 bottom-20 bg-gold-500 rounded-sm p-4 shadow-xl shadow-gold-500/20 min-w-[130px]"
            >
              <div className="flex items-center gap-2 mb-1">
                <Users size={13} className="text-surface-900" />
                <span className="text-xs text-surface-900 font-semibold">Retention</span>
              </div>
              <div className="font-serif text-2xl font-bold text-surface-900">94%</div>
              <div className="text-xs text-surface-900/60 mt-0.5">client retention rate</div>
            </motion.div>

          </div>
        </motion.div>

      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-surface-900 to-transparent pointer-events-none" />
    </section>
  )
}
