import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, Clock, Linkedin } from 'lucide-react'

const INQUIRY_TYPES = [
  'Strategy Consulting',
  'Executive Coaching',
  'Team Workshop',
  'Advisory Retainer',
  'Speaking Engagement',
  'Other',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-28 bg-surface-900 relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-gold-500" />
            <span className="text-gold-500 text-sm font-medium tracking-widest uppercase">Get in Touch</span>
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Let's Start With<br />a Conversation.
          </h2>
          <p className="text-gray-500 leading-relaxed">
            Fill out the form and I'll get back to you within two business days. If you prefer, you can also reach me directly at the details below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* Side info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-6">
              {[
                { icon: Mail, label: 'Email', value: 'marcus@meridianadvisory.com' },
                { icon: Clock, label: 'Response time', value: 'Within 2 business days' },
                { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/marcusvance' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                    <item.icon size={14} className="text-gold-500" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-700 uppercase tracking-widest font-medium mb-0.5">{item.label}</div>
                    <div className="text-sm text-gray-300">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Booking note */}
            <div className="bg-surface-100 border border-white/8 rounded-sm p-6">
              <div className="w-1.5 h-1.5 rounded-full bg-gold-500 mb-4" />
              <p className="text-sm text-gray-400 leading-relaxed">
                Discovery calls are complimentary and always 30 minutes or less. I don't do long sales calls. If it's a fit, you'll know quickly.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="bg-surface-100 border border-gold-500/20 rounded-sm p-12 h-full flex flex-col items-center justify-center text-center min-h-[420px]">
                <div className="w-14 h-14 border-2 border-gold-500 rounded-sm flex items-center justify-center mx-auto mb-6">
                  <svg className="w-7 h-7 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-bold text-white mb-3">Message Received</h3>
                <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
                  I'll review your inquiry and respond within two business days.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-surface-100 border border-white/8 rounded-sm p-8 space-y-5"
              >
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'First Name', placeholder: 'Jennifer', type: 'text' },
                    { label: 'Last Name', placeholder: 'Park', type: 'text' },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="text-xs text-gray-600 font-medium uppercase tracking-widest mb-1.5 block">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        className="w-full bg-surface-200 border border-white/8 focus:border-gold-500/50 outline-none text-white rounded-sm px-4 py-3 text-sm transition-colors placeholder:text-gray-700"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="text-xs text-gray-600 font-medium uppercase tracking-widest mb-1.5 block">
                    Company & Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="CEO, Acme Inc."
                    className="w-full bg-surface-200 border border-white/8 focus:border-gold-500/50 outline-none text-white rounded-sm px-4 py-3 text-sm transition-colors placeholder:text-gray-700"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600 font-medium uppercase tracking-widest mb-1.5 block">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jennifer@company.com"
                    className="w-full bg-surface-200 border border-white/8 focus:border-gold-500/50 outline-none text-white rounded-sm px-4 py-3 text-sm transition-colors placeholder:text-gray-700"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600 font-medium uppercase tracking-widest mb-1.5 block">
                    How Can I Help?
                  </label>
                  <select className="w-full bg-surface-200 border border-white/8 focus:border-gold-500/50 outline-none text-white rounded-sm px-4 py-3 text-sm transition-colors">
                    <option value="">Select inquiry type…</option>
                    {INQUIRY_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-gray-600 font-medium uppercase tracking-widest mb-1.5 block">
                    Tell Me About Your Situation
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="What's the challenge you're working through? What would success look like?"
                    className="w-full bg-surface-200 border border-white/8 focus:border-gold-500/50 outline-none text-white rounded-sm px-4 py-3 text-sm transition-colors resize-none placeholder:text-gray-700"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-400 text-surface-900 font-semibold py-4 rounded-sm transition-all duration-200 text-sm tracking-wide"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
