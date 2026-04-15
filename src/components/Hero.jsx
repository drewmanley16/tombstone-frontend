import { motion } from 'framer-motion'
import ParticleField from './ParticleField'
import TombstoneMonolith from './TombstoneMonolith'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% 20%, rgba(30,30,30,0.8) 0%, #050505 70%)',
      }}
    >
      <ParticleField />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 100% 80% at 50% 110%, rgba(212,168,83,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0 min-h-[calc(100vh-64px)] py-20">

          {/* Left: copy */}
          <div className="flex-1 flex flex-col items-start max-w-2xl">
            {/* Badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.1] backdrop-blur-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-neutral-400 tracking-wide font-medium uppercase">
                On-Chain Inheritance Protocol
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
            >
              <span className="text-white">What Happens</span>
              <br />
              <span className="text-white">to Your Crypto</span>
              <br />
              <span
                className="text-gradient-gold"
              >
                When You Die?
              </span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="text-lg md:text-xl text-neutral-400 leading-relaxed mb-3 max-w-xl"
            >
              Most of it disappears forever.
            </motion.p>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="text-base text-neutral-500 leading-relaxed mb-10 max-w-xl"
            >
              Tombstone is the world's first hardware-backed on-chain inheritance protocol.
              Secure your digital legacy — without trusting a single person, company, or
              institution with your keys.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
            >
              <a
                href="#waitlist"
                className="group relative inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-black font-semibold text-sm rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] hover:scale-[1.02]"
              >
                <span className="relative z-10">Secure Your Legacy</span>
                <svg className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/[0.12] text-white text-sm rounded-full hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300"
              >
                See How It Works
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4"
            >
              {[
                { val: '$140B+', label: 'Lost in inaccessible wallets' },
                { val: '$84T', label: 'Great Wealth Transfer' },
                { val: '100%', label: 'Non-custodial' },
              ].map(({ val, label }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="text-2xl font-bold text-white">{val}</span>
                  <span className="text-xs text-neutral-500">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: monolith */}
          <div className="flex-1 flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <TombstoneMonolith />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-600"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-neutral-600 to-transparent"
        />
      </motion.div>
    </section>
  )
}
