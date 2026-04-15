import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  },
})

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section
      id="waitlist"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060606 0%, #050505 100%)' }}
    >
      {/* Large radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,168,83,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Subtle border rings */}
      {[1, 2, 3].map(i => (
        <div
          key={i}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03] pointer-events-none"
          style={{ width: 300 + i * 200, height: 200 + i * 130 }}
        />
      ))}

      <div className="max-w-4xl mx-auto px-6 md:px-10 text-center relative z-10" ref={ref}>
        {/* Icon */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="flex justify-center mb-8"
        >
          <div className="w-16 h-16 relative">
            <div
              className="absolute inset-0 opacity-90"
              style={{
                background: 'linear-gradient(135deg, #d4a853, #b8872a)',
                clipPath: 'polygon(20% 0%, 80% 0%, 80% 55%, 100% 55%, 100% 100%, 0% 100%, 0% 55%, 20% 55%)',
              }}
            />
          </div>
        </motion.div>

        <motion.p
          variants={fadeUp(0.05)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="text-xs text-neutral-500 tracking-widest uppercase mb-6 font-medium"
        >
          Don't wait until it's too late
        </motion.p>

        <motion.h2
          variants={fadeUp(0.1)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.05]"
        >
          Don't let your wealth
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #d4a853, #f0d080)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            disappear with you.
          </span>
        </motion.h2>

        <motion.p
          variants={fadeUp(0.15)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="text-lg text-neutral-400 leading-relaxed mb-12 max-w-xl mx-auto"
        >
          Join the waitlist for early access to Tombstone. First-gen devices are limited.
          Be among the first to secure your digital legacy.
        </motion.p>

        {/* Email form */}
        {!submitted ? (
          <motion.form
            variants={fadeUp(0.2)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-8"
          >
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 px-5 py-4 bg-white/[0.05] border border-white/[0.1] rounded-full text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-amber-500/40 focus:bg-white/[0.07] transition-all"
            />
            <button
              type="submit"
              className="px-7 py-4 bg-white text-black font-semibold text-sm rounded-full whitespace-nowrap hover:bg-neutral-100 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] transition-all duration-300 hover:scale-[1.02]"
            >
              Get Early Access
            </button>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 mb-8 text-emerald-400"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">You're on the list. We'll be in touch.</span>
          </motion.div>
        )}

        <motion.p
          variants={fadeUp(0.25)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="text-xs text-neutral-600"
        >
          No spam. No crypto jargon. Just your legacy, secured.
        </motion.p>

        {/* Social proof */}
        <motion.div
          variants={fadeUp(0.3)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="mt-16 flex flex-wrap items-center justify-center gap-8"
        >
          {[
            { val: '2,400+', label: 'Waitlist signups' },
            { val: '$340M+', label: 'Assets to be protected' },
            { val: '14', label: 'Law firms in pilot' },
          ].map(({ val, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-2xl font-bold text-white">{val}</span>
              <span className="text-xs text-neutral-600">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
