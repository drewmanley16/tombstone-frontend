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

function DashboardMockup() {
  const clients = [
    { name: 'Robert Chen', assets: '$1.2M', status: 'Active', color: 'bg-emerald-500' },
    { name: 'Sarah Williams', assets: '$340K', status: 'Active', color: 'bg-emerald-500' },
    { name: 'James Morrison', assets: '$2.8M', status: 'Pending', color: 'bg-amber-500' },
    { name: 'Priya Kapoor', assets: '$780K', status: 'Active', color: 'bg-emerald-500' },
  ]

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0e0e0e] overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.05]">
        <div className="flex items-center gap-2">
          <span className="text-xs text-white font-medium">Tombstone for Law Firms</span>
          <span className="text-[10px] text-emerald-400 border border-emerald-500/30 rounded-full px-2 py-0.5">Attorney Dashboard</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 border-b border-white/[0.05]">
        {[
          { label: 'Active Clients', val: '23' },
          { label: 'Assets Covered', val: '$18.4M' },
          { label: 'Your Shard Access', val: '0 full keys' },
        ].map(({ label, val }) => (
          <div key={label} className="p-4 border-r border-white/[0.04] last:border-r-0">
            <div className="text-lg font-bold text-white mb-0.5">{val}</div>
            <div className="text-[11px] text-neutral-600">{label}</div>
          </div>
        ))}
      </div>

      {/* Client list */}
      <div className="p-4">
        <p className="text-[11px] text-neutral-600 mb-3 uppercase tracking-wider">Recent Clients</p>
        <div className="space-y-2">
          {clients.map(c => (
            <div key={c.name} className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-1.5 h-1.5 rounded-full ${c.color}`} />
                <span className="text-sm text-neutral-300">{c.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-neutral-500">{c.assets}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                  c.status === 'Active'
                    ? 'text-emerald-400 border-emerald-500/30'
                    : 'text-amber-400 border-amber-500/30'
                }`}>
                  {c.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key access note */}
      <div className="mx-4 mb-4 p-3 rounded-lg bg-blue-500/[0.05] border border-blue-500/[0.15]">
        <div className="flex items-start gap-2">
          <svg className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
          <p className="text-[11px] text-blue-400/80 leading-relaxed">
            You hold Shard B only. Full key reconstruction requires client or Tombstone. You have zero liability for fund access.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function ForLawyers() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const benefits = [
    {
      title: 'Stop turning away crypto clients',
      body: 'Estate attorneys lose business daily to the complexity of crypto assets. Tombstone gives you the infrastructure to serve this growing market — without becoming a crypto expert.',
    },
    {
      title: 'Zero custody. Zero liability.',
      body: 'You hold only one shard — not enough to access funds alone. You are a co-signer in the protocol, not a custodian. Your liability profile doesn\'t change.',
    },
    {
      title: 'Dashboard built for attorneys',
      body: 'See all client vaults, monitor inactivity statuses, receive alerts, and co-sign succession events — all from a purpose-built legal interface. No blockchain knowledge required.',
    },
    {
      title: 'Revenue-share for referrals',
      body: 'Attorneys who bring clients to Tombstone receive a share of the annual protocol fee. Turn crypto estate planning into a new revenue stream for your firm.',
    },
  ]

  return (
    <section
      id="for-lawyers"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #070707 0%, #060606 100%)' }}
    >
      {/* Blue tint */}
      <div
        className="absolute top-1/2 right-0 -translate-y-1/2 pointer-events-none"
        style={{
          width: 500,
          height: 500,
          background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <div>
            <motion.div
              variants={fadeUp(0)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="mb-5 inline-flex items-center gap-2"
            >
              <div className="w-6 h-px bg-blue-500/60" />
              <span className="text-xs text-blue-400/80 tracking-widest uppercase font-medium">For Estate Lawyers</span>
            </motion.div>

            <motion.h2
              variants={fadeUp(0.1)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5 leading-tight"
            >
              Stop turning away
              <br />
              <span className="text-neutral-500">crypto clients.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp(0.15)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="text-neutral-400 text-base leading-relaxed mb-10 max-w-md"
            >
              Crypto estate planning is a $140B+ market with almost no legal infrastructure.
              Tombstone bridges that gap — giving attorneys the tools to serve it without
              technical complexity or legal exposure.
            </motion.p>

            <div className="space-y-5">
              {benefits.map((b, i) => (
                <motion.div
                  key={b.title}
                  variants={fadeUp(0.2 + i * 0.08)}
                  initial="hidden"
                  animate={inView ? 'show' : 'hidden'}
                  className="flex gap-4 group"
                >
                  <div className="shrink-0 w-5 h-5 rounded-full border border-blue-500/40 bg-blue-500/[0.08] flex items-center justify-center mt-0.5">
                    <svg className="w-2.5 h-2.5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white mb-1">{b.title}</p>
                    <p className="text-sm text-neutral-500 leading-relaxed">{b.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              variants={fadeUp(0.5)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="mt-10"
            >
              <a
                href="#waitlist"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 text-white text-sm font-medium rounded-full hover:bg-blue-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]"
              >
                Apply for Law Firm Access
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </div>

          {/* Right: dashboard */}
          <motion.div
            variants={fadeUp(0.2)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
          >
            <DashboardMockup />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
