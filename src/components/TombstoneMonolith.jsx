import { motion, useAnimation } from 'framer-motion'
import { useEffect } from 'react'

export default function TombstoneMonolith() {
  const controls = useAnimation()

  useEffect(() => {
    controls.start({
      y: [0, -12, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    })
  }, [controls])

  return (
    <motion.div
      animate={controls}
      className="relative flex items-center justify-center select-none"
      style={{ width: 220, height: 320 }}
    >
      {/* Ambient glow base */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: 180,
          height: 40,
          background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.25) 0%, transparent 70%)',
          filter: 'blur(16px)',
          borderRadius: '50%',
        }}
      />

      {/* Main monolith */}
      <motion.svg
        viewBox="0 0 180 280"
        width={180}
        height={280}
        className="relative z-10"
        style={{ filter: 'drop-shadow(0 0 40px rgba(212,168,83,0.15))' }}
      >
        <defs>
          <linearGradient id="stoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2a2a2a" />
            <stop offset="40%" stopColor="#1a1a1a" />
            <stop offset="100%" stopColor="#0d0d0d" />
          </linearGradient>
          <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="topGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(212,168,83,0)" />
            <stop offset="50%" stopColor="rgba(212,168,83,0.8)" />
            <stop offset="100%" stopColor="rgba(212,168,83,0)" />
          </linearGradient>
          <filter id="innerGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Shadow/base */}
        <ellipse cx="90" cy="272" rx="60" ry="8" fill="rgba(0,0,0,0.6)" />

        {/* Main body - tombstone shape */}
        <path
          d="M 30 80 Q 30 20 90 20 Q 150 20 150 80 L 150 260 Q 150 268 142 268 L 38 268 Q 30 268 30 260 Z"
          fill="url(#stoneGrad)"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="0.5"
        />

        {/* Left highlight edge */}
        <path
          d="M 30 80 Q 30 20 90 20 L 40 20 Q 32 20 30 80 Z"
          fill="url(#edgeGrad)"
        />

        {/* Top curved highlight */}
        <path
          d="M 40 78 Q 40 30 90 30 Q 140 30 140 78 L 140 70 Q 140 24 90 24 Q 40 24 40 70 Z"
          fill="url(#topGrad)"
          opacity="0.5"
        />

        {/* Gold accent line */}
        <line x1="30" y1="165" x2="150" y2="165" stroke="url(#goldLine)" strokeWidth="0.8" />

        {/* T symbol - cross */}
        <rect x="82" y="95" width="16" height="60" rx="2" fill="rgba(212,168,83,0.7)" filter="url(#innerGlow)" />
        <rect x="62" y="95" width="56" height="14" rx="2" fill="rgba(212,168,83,0.7)" filter="url(#innerGlow)" />

        {/* NFC chip detail */}
        <rect x="72" y="190" width="36" height="24" rx="4" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
        <rect x="76" y="194" width="28" height="16" rx="2" fill="rgba(255,255,255,0.04)" />
        {/* Chip lines */}
        <line x1="80" y1="194" x2="80" y2="210" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
        <line x1="84" y1="194" x2="84" y2="210" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
        <line x1="88" y1="194" x2="88" y2="210" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
        <line x1="92" y1="194" x2="92" y2="210" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
        <line x1="96" y1="194" x2="96" y2="210" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
        <line x1="100" y1="194" x2="100" y2="210" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />

        {/* Surface texture lines */}
        <line x1="45" y1="230" x2="135" y2="230" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
        <line x1="45" y1="240" x2="135" y2="240" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
        <line x1="45" y1="250" x2="135" y2="250" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
      </motion.svg>

      {/* Outer ring glow pulses */}
      {[1, 2].map(i => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full pointer-events-none"
          animate={{
            scale: [1, 1.4],
            opacity: [0.15, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 1.5,
            ease: 'easeOut',
          }}
          style={{
            background: 'radial-gradient(circle at center, rgba(212,168,83,0.2) 0%, transparent 60%)',
          }}
        />
      ))}
    </motion.div>
  )
}
