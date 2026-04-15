# Tombstone — Frontend

Marketing site for **Tombstone**, an on-chain inheritance protocol. Dark luxury aesthetic, built for vibes.

**Stack:** React 19 · Vite 8 · Tailwind CSS v4 · Framer Motion · Lucide React

---

## Getting Started

### Prerequisites

- Node.js 18+ (check with `node -v`)
- npm (comes with Node)

### Install & Run

```bash
# clone the repo
git clone https://github.com/drewmanley16/tombstone-frontend.git
cd tombstone-frontend

# install deps
npm install

# start the dev server
npm run dev -- --port 3333
```

Then open [http://localhost:3333](http://localhost:3333).

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top nav
│   ├── Hero.jsx            # Landing hero w/ particle field + monolith
│   ├── ParticleField.jsx   # Animated particle background
│   ├── TombstoneMonolith.jsx # Animated SVG centerpiece
│   ├── Problem.jsx         # Problem statement section
│   ├── Solution.jsx        # MPC key diagram section
│   ├── HowItWorks.jsx      # 3-step explainer
│   ├── Product.jsx         # Device spec + parallax SVG
│   ├── Security.jsx        # 6 security pillars
│   ├── ForLawyers.jsx      # Attorney dashboard mockup
│   ├── CTA.jsx             # Email waitlist form
│   └── Footer.jsx          # Footer
├── App.jsx                 # Root component, section ordering
├── main.jsx                # Entry point
└── index.css               # Global styles + Tailwind imports
```

---

## Design System

| Token | Value |
|---|---|
| Background | `#000000` (pure black) |
| Primary text | `#FFFFFF` |
| Accent / gold | `#C9A84C` |
| Secondary text | `#888888` |
| Font | Inter (system stack) |

Tailwind v4 is used — **no `tailwind.config.js`**, config lives in `index.css` via `@theme`.

---

## Codex / AI Vibe Tips

If you're using Codex or another AI coding tool:

- Each section is a **self-contained component** — you can tell the AI "update the Security section" and just point it at `Security.jsx`
- Animations are **Framer Motion** (`motion.div`, `useInView`, `useScroll`) — ask it to match the existing animation patterns
- All icons come from **lucide-react** — `import { IconName } from 'lucide-react'`
- Tailwind classes only — no inline styles except for dynamic values (scroll progress, particle positions)
- The dev server hot-reloads on save, so changes appear instantly

### Common tasks to prompt:

- "Add a new section between Security and ForLawyers following the same dark card pattern"
- "Update the CTA form to also collect a name field"
- "Add a mobile hamburger menu to Navbar.jsx"
- "Make the Hero headline animate in word by word"

---

## Scripts

```bash
npm run dev       # dev server (add -- --port 3333 for consistent port)
npm run build     # production build → dist/
npm run preview   # preview the production build locally
npm run lint      # ESLint
```

---

## Notes

- `dist/` is gitignored — build it yourself before deploying
- No backend — the CTA form currently just captures the email client-side; wire it to your API or a form service when ready
- Tailwind v4 uses the `@tailwindcss/vite` plugin — **not** postcss — so don't add a `postcss.config.js`
