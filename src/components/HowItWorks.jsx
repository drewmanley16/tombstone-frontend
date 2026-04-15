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

const steps = [
  {
    num: '01',
    title: 'Set Up Your Tombstone',
    body: 'Receive your physical Tombstone device. Connect your wallets using our non-custodial setup. Your Tombstone acts as the hardware anchor for your key shard — it never leaves your possession.',
    accent: 'text-amber-400',
    border: 'border-amber-500/20',
    bg: 'bg-amber-500/[0.04]',
    icon: (
      <svg className="w-7 h-7 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 01.64 10.518a11.956 11.956 0 002.957 7.453A11.956 11.956 0 0112 21.75a11.956 11.956 0 008.403-3.779 11.956 11.956 0 002.957-7.453A11.955 11.955 0 0120.402 6a11.959 11.959 0 00-5.402-2.786" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Assign Your Heirs',
    body: 'Designate beneficiaries and conditions. Specify which assets go to whom — wallets, tokens, NFTs, entire portfolios. Add a cooperating attorney to hold the second shard. They retain partial trust.',
    accent: 'text-blue-400',
    border: 'border-blue-500/20',
    bg: 'bg-blue-500/[0.04]',
    icon: (
      <svg className="w-7 h-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Assets Transfer Automatically',
    body: 'When conditions are verified — inactivity trigger, death certificate, legal confirmation — Tombstone\'s system uses 2-of-3 key reconstruction to execute the transfer on-chain. Automatic. Trustless. Final.',
    accent: 'text-emerald-400',
    border: 'border-emerald-500/20',
    bg: 'bg-emerald-500/[0.04]',
    icon: (
      <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="how-it-works"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050505 0%, #060606 100%)' }}
    >
      {/* subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10" ref={ref}>
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="mb-5 inline-flex items-center gap-2"
          >
            <div className="w-6 h-px bg-white/30" />
            <span className="text-xs text-neutral-400 tracking-widest uppercase font-medium">How It Works</span>
          </motion.div>

          <motion.h2
            variants={fadeUp(0.1)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 leading-tight"
          >
            Three steps.
            <br />
            <span className="text-neutral-500">Permanent peace of mind.</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-[16.5%] right-[16.5%] h-px bg-gradient-to-r from-amber-500/30 via-blue-500/30 to-emerald-500/30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              variants={fadeUp(0.15 + i * 0.12)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className={`relative p-7 rounded-2xl border ${step.border} ${step.bg} hover:brightness-110 transition-all duration-300 cursor-default group`}
            >
              {/* Step number */}
              <div className="flex items-center justify-between mb-6">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${step.border} ${step.bg}`}>
                  {step.icon}
                </div>
                <span className={`text-5xl font-black opacity-[0.07] tabular-nums ${step.accent}`}>
                  {step.num}
                </span>
              </div>

              <h3 className="text-white font-semibold text-lg mb-3 leading-snug">{step.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{step.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Trigger conditions */}
        <motion.div
          variants={fadeUp(0.5)}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="mt-12 p-7 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
        >
          <p className="text-xs text-neutral-500 tracking-widest uppercase mb-4 font-medium">
            Trigger Conditions
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              'Wallet inactivity (configurable period)',
              'Death certificate verification',
              'Legal co-signer confirmation',
              'Multi-party consensus',
              'Time-locked dead man\'s switch',
              'Custom conditions (coming soon)',
            ].map(tag => (
              <span
                key={tag}
                className="px-3 py-1.5 text-xs text-neutral-400 border border-white/[0.07] rounded-full bg-white/[0.03] hover:border-white/[0.12] transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
