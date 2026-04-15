import { motion } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()

  const links = {
    Product: ['How It Works', 'Security', 'The Device', 'Pricing'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
    Developers: ['Documentation', 'API Reference', 'GitHub', 'Audit Reports'],
  }

  return (
    <footer className="relative border-t border-white/[0.05] bg-[#040404]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-6 h-6 bg-white"
                style={{ clipPath: 'polygon(20% 0%, 80% 0%, 80% 60%, 100% 60%, 100% 100%, 0% 100%, 0% 60%, 20% 60%)' }}
              />
              <span className="text-white font-semibold">Tombstone</span>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed max-w-xs mb-4">
              The on-chain inheritance protocol. Secure your digital legacy without trusting
              any single party with your keys.
            </p>
            <p
              className="text-xs font-medium"
              style={{
                background: 'linear-gradient(135deg, #d4a853, #f0d080)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Rest in Peace. Not in Poverty.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="text-xs text-neutral-500 font-medium uppercase tracking-wider mb-3">{category}</p>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.04]">
          <p className="text-xs text-neutral-700">
            © {year} Tombstone Protocol, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-neutral-700">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
