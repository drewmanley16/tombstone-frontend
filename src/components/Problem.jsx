import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  },
})

function Stat({ number, label, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      variants={fadeUp(delay)}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className="flex flex-col gap-2 p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300"
    >
      <span
        className="text-4xl md:text-5xl font-bold tracking-tight"
        style={{
          background: 'linear-gradient(135deg, #d4a853, #f0d080)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {number}
      </span>
      <span className="text-sm text-neutral-400 leading-relaxed">{label}</span>
    </motion.div>
  )
}

export default function Problem() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const problems = [
    {
      icon: '🔑',
      title: 'Keys die with their owners.',
      body: 'A private key is just a string of characters. No heir can recover it. No lawyer can subpoena it. It ceases to exist the moment the person who knew it is gone.',
    },
    {
      icon: '⚖️',
      title: 'Lawyers have no playbook.',
      body: 'Traditional estate attorneys are not equipped to handle crypto. There is no legal framework for transferring a seed phrase — and most firms won\'t touch it.',
    },
    {
      icon: '📉',
      title: 'Families lose everything.',
      body: 'Billions in Bitcoin, Ethereum, and other assets are permanently orphaned every year. Not stolen. Not lost to fraud. Just... forgotten.',
    },
  ]

  return (
    <section
      id="problem"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050505 0%, #080808 100%)' }}
    >
      {/* Red tint accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 600,
          height: 300,
          background: 'radial-gradient(ellipse at center, rgba(180,30,30,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10" ref={ref}>
        {/* Label */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="mb-5 inline-flex items-center gap-2"
        >
          <div className="w-6 h-px bg-red-500/60" />
          <span className="text-xs text-red-400/80 tracking-widest uppercase font-medium">The Problem</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          variants={fadeUp(0.1)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 max-w-3xl leading-tight"
        >
          Your family won't find
          <br />
          <span className="text-neutral-500">your seed phrase.</span>
        </motion.h2>

        <motion.p
          variants={fadeUp(0.15)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="text-neutral-400 text-lg max-w-xl mb-16 leading-relaxed"
        >
          The Great Wealth Transfer is moving $84 trillion in assets over the next two decades.
          Crypto is not prepared. Not even close.
        </motion.p>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          <Stat number="$140B+" label="Estimated value of inaccessible Bitcoin alone" delay={0.2} />
          <Stat number="4M+" label="Bitcoin wallets dormant for 10+ years" delay={0.3} />
          <Stat number="23%" label="Of adults with crypto have no inheritance plan" delay={0.4} />
        </div>

        {/* Problem cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              variants={fadeUp(0.2 + i * 0.1)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="group p-7 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300 cursor-default"
            >
              <div className="text-3xl mb-4">{p.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-3 leading-snug">{p.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Pull quote */}
        <motion.blockquote
          variants={fadeUp(0.5)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="mt-16 border-l-2 border-red-500/40 pl-6 py-2"
        >
          <p className="text-2xl md:text-3xl text-white/70 font-light italic leading-relaxed max-w-2xl">
            "Unlike a bank account, there is no password reset.<br />
            There is no customer service line.<br />
            There is nothing."
          </p>
        </motion.blockquote>
      </div>
    </section>
  )
}
