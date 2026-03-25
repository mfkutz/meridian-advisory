import { motion } from 'framer-motion'

const CREDENTIALS = [
  { label: 'Education', value: 'MBA · Harvard Business School' },
  { label: 'Former', value: 'Partner · McKinsey & Company' },
  { label: 'Published', value: 'Harvard Business Review Contributor' },
  { label: 'Recognition', value: 'LinkedIn Top Voice — Strategy & Leadership' },
  { label: 'Experience', value: '12+ years · Fortune 500 & growth-stage companies' },
]

export default function About() {
  return (
    <section id="about" className="py-28 bg-surface-900 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

        {/* Left — Portrait + credentials */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Portrait card */}
          <div className="bg-surface-100 border border-white/8 rounded-sm overflow-hidden mb-8">
            <div className="h-2 w-full bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
            <div className="h-64 bg-surface-200 flex items-center justify-center relative">
              <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.3) 39px, rgba(255,255,255,0.3) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.3) 39px, rgba(255,255,255,0.3) 40px)',
              }} />
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-24 h-24 rounded-full border-2 border-gold-500/50 bg-surface-50 flex items-center justify-center">
                  <span className="font-serif text-3xl font-bold text-gold-400">MV</span>
                </div>
                <div className="text-center">
                  <div className="text-white font-semibold font-serif">Marcus Vance</div>
                  <div className="text-gold-500 text-xs tracking-widest uppercase mt-0.5">Business Strategist & Coach</div>
                </div>
              </div>
            </div>
          </div>

          {/* Credentials list */}
          <div className="space-y-4">
            {CREDENTIALS.map((cred, i) => (
              <motion.div
                key={cred.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex gap-4 items-start"
              >
                <div className="w-1 h-1 rounded-full bg-gold-500 mt-2 flex-shrink-0" />
                <div>
                  <span className="text-xs text-gray-600 uppercase tracking-widest font-medium">{cred.label} — </span>
                  <span className="text-sm text-gray-300">{cred.value}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right — Story */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="pt-4"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-6 h-px bg-gold-500" />
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">The Philosophy</span>
          </div>

          <h2 className="font-serif text-4xl font-bold text-white mb-6 leading-tight">
            Clarity Before<br />Strategy. Always.
          </h2>

          {/* Pull quote */}
          <blockquote className="border-l-2 border-gold-500 pl-6 mb-8">
            <p className="font-serif text-xl text-gray-300 italic leading-relaxed">
              "The most expensive thing a company can do is execute a strategy that was never right to begin with."
            </p>
          </blockquote>

          <div className="space-y-5 text-gray-400 text-sm leading-relaxed">
            <p>
              I spent a decade inside McKinsey helping Fortune 500 companies solve their hardest strategic challenges. What I found consistently: the companies that struggled weren't lacking talent or capital. They were operating without a shared understanding of where they were going and why.
            </p>
            <p>
              In 2014, I left to build Meridian Advisory — a boutique practice focused exclusively on founders, CEOs, and senior leadership teams who are ready to grow with intention. Not just faster. Better.
            </p>
            <p>
              My work sits at the intersection of strategy, leadership, and organizational design. Every engagement is built around the specific context of your business — not a generic framework applied from the outside in.
            </p>
          </div>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-3 text-gold-400 hover:text-gold-300 font-medium text-sm tracking-wide transition-colors group"
          >
            Start with a conversation
            <span className="w-6 h-px bg-gold-400 group-hover:w-10 transition-all duration-300" />
          </a>
        </motion.div>

      </div>
    </section>
  )
}
