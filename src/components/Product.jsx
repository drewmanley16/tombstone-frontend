import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  },
})

function ProductVisual() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotateY = useTransform(scrollYProgress, [0, 1], [-5, 5])
  const rotateX = useTransform(scrollYProgress, [0, 1], [3, -3])

  return (
    <div ref={ref} className="relative flex items-center justify-center py-12">
      {/* Ambient bg glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(212,168,83,0.08) 0%, transparent 70%)',
        }}
      />

      <motion.div
        style={{ rotateY, rotateX, perspective: 1000 }}
        className="relative"
      >
        {/* Device shadow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4"
          style={{
            width: 260,
            height: 30,
            background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.7) 0%, transparent 70%)',
            filter: 'blur(12px)',
          }}
        />

        {/* Main device body */}
        <svg viewBox="0 0 280 400" width={280} height={400} style={{ filter: 'drop-shadow(0 20px 60px rgba(212,168,83,0.12)) drop-shadow(0 0 40px rgba(212,168,83,0.06))' }}>
          <defs>
            <linearGradient id="deviceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2c2c2c" />
              <stop offset="35%" stopColor="#1e1e1e" />
              <stop offset="100%" stopColor="#0e0e0e" />
            </linearGradient>
            <linearGradient id="deviceEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.04)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
            </linearGradient>
            <linearGradient id="deviceTop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
            <linearGradient id="nfcGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(57,255,20,0.4)" />
              <stop offset="100%" stopColor="rgba(0,212,170,0.2)" />
            </linearGradient>
            <linearGradient id="goldAccent" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(212,168,83,0)" />
              <stop offset="50%" stopColor="rgba(212,168,83,0.9)" />
              <stop offset="100%" stopColor="rgba(212,168,83,0)" />
            </linearGradient>
          </defs>

          {/* Shadow on surface */}
          <ellipse cx="140" cy="393" rx="90" ry="7" fill="rgba(0,0,0,0.5)" />

          {/* Device outline — tombstone arch shape */}
          <path
            d="M 40 120 Q 40 20 140 20 Q 240 20 240 120 L 240 370 Q 240 385 225 385 L 55 385 Q 40 385 40 370 Z"
            fill="url(#deviceGrad)"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="0.8"
          />

          {/* Top highlight */}
          <path
            d="M 50 118 Q 50 32 140 32 Q 230 32 230 118 L 230 110 Q 230 28 140 28 Q 50 28 50 110 Z"
            fill="url(#deviceTop)"
          />

          {/* Left edge highlight */}
          <path
            d="M 40 120 Q 40 20 100 20 L 58 20 Q 40 20 40 120 Z"
            fill="url(#deviceEdge)"
            opacity="0.4"
          />

          {/* Gold separator line */}
          <line x1="40" y1="200" x2="240" y2="200" stroke="url(#goldAccent)" strokeWidth="0.7" />

          {/* Cross emblem */}
          <rect x="128" y="70" width="24" height="80" rx="3" fill="rgba(212,168,83,0.65)" />
          <rect x="100" y="70" width="80" height="22" rx="3" fill="rgba(212,168,83,0.65)" />

          {/* NFC chip */}
          <rect x="105" y="230" width="70" height="48" rx="6" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
          <rect x="111" y="236" width="58" height="36" rx="3" fill="rgba(255,255,255,0.03)" />
          {[0, 1, 2, 3, 4, 5, 6].map(i => (
            <line
              key={i}
              x1={115 + i * 8}
              y1="236"
              x2={115 + i * 8}
              y2="272"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.6"
            />
          ))}

          {/* NFC indicator */}
          <circle cx="140" cy="320" r="3" fill="rgba(57,255,20,0.8)" />
          <circle cx="140" cy="320" r="6" fill="none" stroke="rgba(57,255,20,0.3)" strokeWidth="0.8" />
          <circle cx="140" cy="320" r="10" fill="none" stroke="rgba(57,255,20,0.15)" strokeWidth="0.6" />

          {/* Model text */}
          <text x="140" y="355" textAnchor="middle" fill="rgba(255,255,255,0.18)" fontSize="9" fontFamily="monospace" letterSpacing="3">
            TOMBSTONE
          </text>
          <text x="140" y="368" textAnchor="middle" fill="rgba(255,255,255,0.1)" fontSize="7" fontFamily="monospace" letterSpacing="1.5">
            GEN-1 • NFC
          </text>
        </svg>

        {/* Floating spec badges */}
        {[
          { x: -80, y: 80, label: 'NFC Tap', sub: 'Hardware trigger' },
          { x: 290, y: 160, label: 'EAL6+', sub: 'Secure element' },
          { x: -90, y: 280, label: 'Air-gapped', sub: 'No WiFi/BT' },
        ].map(({ x, y, label, sub }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute hidden lg:flex flex-col items-start gap-0.5 px-3 py-2 rounded-lg border border-white/[0.08] bg-black/60 backdrop-blur-sm"
            style={{ left: x, top: y }}
          >
            <span className="text-xs font-semibold text-white">{label}</span>
            <span className="text-xs text-neutral-500">{sub}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default function Product() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const specs = [
    { label: 'Form Factor', value: 'Polished black monolith, brushed metal inlay' },
    { label: 'Interface', value: 'NFC tap activation (ISO/IEC 14443)' },
    { label: 'Security', value: 'EAL6+ secure element, tamper-evident enclosure' },
    { label: 'Connectivity', value: 'Air-gapped — no WiFi, no Bluetooth' },
    { label: 'Compatibility', value: 'Ethereum, Bitcoin, EVM chains, ERC-20 / NFTs' },
    { label: 'Dimensions', value: '68 × 44 × 8mm (credit-card size, thicker)' },
  ]

  return (
    <section
      id="product"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060606 0%, #050505 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: product visual */}
          <motion.div
            variants={fadeUp(0.1)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <ProductVisual />
          </motion.div>

          {/* Right: copy */}
          <div>
            <motion.div
              variants={fadeUp(0)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="mb-5 inline-flex items-center gap-2"
            >
              <div className="w-6 h-px bg-amber-500/60" />
              <span className="text-xs text-amber-400/80 tracking-widest uppercase font-medium">The Device</span>
            </motion.div>

            <motion.h2
              variants={fadeUp(0.1)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5 leading-tight"
            >
              Not a gadget.
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #d4a853, #f0d080)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                An heirloom.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp(0.15)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="text-neutral-400 text-base leading-relaxed mb-8 max-w-md"
            >
              The Tombstone device is a physical manifestation of your digital legacy. Heavy,
              precise, and built to outlast you. It holds your key shard using military-grade
              secure element hardware — air-gapped from the internet by design.
            </motion.p>

            {/* Specs */}
            <motion.div
              variants={fadeUp(0.2)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="space-y-0 border border-white/[0.06] rounded-2xl overflow-hidden mb-8"
            >
              {specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className={`flex gap-4 px-5 py-3.5 ${i !== specs.length - 1 ? 'border-b border-white/[0.04]' : ''} hover:bg-white/[0.03] transition-colors`}
                >
                  <span className="text-xs text-neutral-600 min-w-[110px] font-medium pt-px">{spec.label}</span>
                  <span className="text-xs text-neutral-300 leading-relaxed">{spec.value}</span>
                </div>
              ))}
            </motion.div>

            <motion.a
              variants={fadeUp(0.3)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              href="#waitlist"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/[0.06] border border-white/[0.1] text-white text-sm rounded-full hover:bg-white/[0.1] hover:border-white/[0.2] transition-all duration-300"
            >
              Reserve Yours
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}
