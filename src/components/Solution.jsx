import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  },
})

function KeyShard({ label, sublabel, color, delay, icon }) {
  const colors = {
    gold: 'from-amber-500/20 to-amber-700/5 border-amber-500/20 text-amber-400',
    blue: 'from-blue-500/20 to-blue-700/5 border-blue-500/20 text-blue-400',
    green: 'from-emerald-500/20 to-emerald-700/5 border-emerald-500/20 text-emerald-400',
  }
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      variants={fadeUp(delay)}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className={`flex-1 p-6 rounded-2xl bg-gradient-to-b border ${colors[color]} transition-all duration-300 hover:scale-[1.02]`}
    >
      <div className="text-3xl mb-4">{icon}</div>
      <div className={`text-sm font-semibold mb-1 ${colors[color].split(' ').at(-1)}`}>{label}</div>
      <div className="text-neutral-400 text-xs leading-relaxed">{sublabel}</div>
    </motion.div>
  )
}

export default function Solution() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="solution"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #080808 0%, #050505 100%)' }}
    >
      {/* Gold glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: 800,
          height: 400,
          background: 'radial-gradient(ellipse at top, rgba(212,168,83,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left */}
          <div>
            <motion.div
              variants={fadeUp(0)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="mb-5 inline-flex items-center gap-2"
            >
              <div className="w-6 h-px bg-amber-500/60" />
              <span className="text-xs text-amber-400/80 tracking-widest uppercase font-medium">The Solution</span>
            </motion.div>

            <motion.h2
              variants={fadeUp(0.1)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight"
            >
              No custody.
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #d4a853, #f0d080)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                No single point
              </span>
              <br />
              of failure.
            </motion.h2>

            <motion.p
              variants={fadeUp(0.2)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="text-neutral-400 text-base leading-relaxed mb-8 max-w-md"
            >
              Tombstone uses a 2-of-3 multi-party key system. Your assets never leave your
              control. We never hold a complete key. No single party can move funds alone —
              including us.
            </motion.p>

            <motion.ul
              variants={fadeUp(0.25)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="space-y-3 mb-8"
            >
              {[
                'Non-custodial — you always control your assets',
                'MPC / Shamir Secret Sharing (2-of-3)',
                'Hardware-backed trigger via NFC device',
                'On-chain execution, verifiable by anyone',
                'No smart contract admin keys',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-neutral-300">
                  <svg className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </motion.ul>

            <motion.a
              variants={fadeUp(0.3)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              href="#how-it-works"
              className="inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 transition-colors group"
            >
              See how it works
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </div>

          {/* Right: key diagram */}
          <div className="flex flex-col gap-6">
            {/* MPC visualization */}
            <motion.div
              variants={fadeUp(0.15)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
            >
              <p className="text-xs text-neutral-500 tracking-widest uppercase mb-4 font-medium">
                2-of-3 Key System
              </p>

              {/* Visual key split */}
              <div className="flex flex-col gap-3 mb-6">
                <div className="flex items-center gap-4">
                  {/* Full key bar */}
                  <div className="flex-1 h-3 rounded-full overflow-hidden flex">
                    <div className="flex-1 bg-amber-500/60" />
                    <div className="w-px bg-black/80" />
                    <div className="flex-1 bg-blue-500/60" />
                    <div className="w-px bg-black/80" />
                    <div className="flex-1 bg-emerald-500/60" />
                  </div>
                  <span className="text-xs text-neutral-500 shrink-0">Full Key</span>
                </div>
                <div className="text-center text-neutral-600 text-xs">↓ split into 3 shards</div>
                <div className="flex gap-2">
                  {[
                    { color: 'bg-amber-500/60', label: 'You' },
                    { color: 'bg-blue-500/60', label: 'Lawyer' },
                    { color: 'bg-emerald-500/60', label: 'Tombstone' },
                  ].map(({ color, label }) => (
                    <div key={label} className="flex-1 flex flex-col items-center gap-1.5">
                      <div className={`w-full h-3 rounded-full ${color}`} />
                      <span className="text-xs text-neutral-500">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-neutral-500 leading-relaxed">
                Any 2 of the 3 shards can reconstruct the key. This means a single compromised
                party cannot move funds — and no single failure can lock them away forever.
              </p>
            </motion.div>

            {/* Shard holders */}
            <div className="flex flex-col sm:flex-row gap-3">
              <KeyShard
                icon="🧑"
                label="You"
                sublabel="Your shard lives in your Tombstone hardware device. Only you can activate it."
                color="gold"
                delay={0.2}
              />
              <KeyShard
                icon="⚖️"
                label="Your Lawyer"
                sublabel="They hold a shard but never see the full key. Limited liability. No custody."
                color="blue"
                delay={0.25}
              />
              <KeyShard
                icon="🪦"
                label="Tombstone"
                sublabel="Our shard activates only when verified conditions are met. Automated, trustless."
                color="green"
                delay={0.3}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
