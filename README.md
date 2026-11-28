# Muhammad Yahya × Bansol — Portfolio

Executive personal portfolio and venture showcase for **Muhammad Yahya** — Founder of **Bansol**, Software Engineer, and Digital Product Architect.

- **Live Website:** [https://yahyabansol.github.io](https://yahyabansol.github.io)
- **Design System & Responsive Artboards (Figma):** [Architectural Monograph — Figma File](https://www.figma.com/design/z6QhKgl3XCWdV9eQPz1JLr)

---

## Architecture & Stack

| Layer | Implementation |
| :--- | :--- |
| **Framework** | React 19 + Vite 8 |
| **Styling & Tokens** | Tailwind CSS v4 (`@theme` CSS custom properties aligned 1:1 with Figma Variables) |
| **Motion System** | Framer Motion (`MotionConfig reducedMotion="user"`, line-mask reveals, sticky venture split, desktop context cursor, subtle magnetic CTAs) |
| **Typography** | `Inter` (Display & UI), `Instrument Serif` (Editorial Counter-Axis), `JetBrains Mono` (Telemetry & Indices) |
| **Static Analysis & CI/CD** | `oxlint` (`0` warnings / `0` errors) + GitHub Actions automated deployment to GitHub Pages |

---

## Project Structure

```text
src/
├── assets/                 # Studio-optimized WebP & JPEG portrait assets
├── components/
│   ├── Header.jsx          # Sticky structural bar, active-section observer & mobile drawer
│   ├── Hero.jsx            # Split-axis display composition, live PKT telemetry & portrait monolith
│   ├── About.jsx           # Editorial approach & 3 architectural pillars
│   ├── Bansol.jsx          # Sticky venture spotlight, 5 service disciplines & engineering standards
│   ├── Work.jsx            # Case-study stages (Qissa Khwani, Cladium Café & Resort, KFC Redesign)
│   ├── Stack.jsx           # Interactive 4-discipline architectural capability blueprint
│   ├── Principles.jsx      # Kinetic typographic index (01 Precision – 06 Integrity)
│   ├── Contact.jsx         # Direct enquiry desk & verified social channels
│   ├── Footer.jsx          # Viewport-spanning colophon
│   ├── CustomCursor.jsx    # Desktop-only context-sensitive pointer follower
│   └── MotionPrimitives.jsx# Opening shutter, LineMask, Reveal, Magnetic & LivePKTClock
├── data.js                 # Single centralized source of truth for all site copy & metadata
├── motionConfig.js         # Shared cubic-bezier easing constants
└── index.css               # Tokenized palette, blueprint grid utilities & reduced-motion rules
```

---

## Local Development

```bash
npm install
npm run dev      # Start local dev server at http://localhost:5173
npm run lint     # Run oxlint static analysis
npm run build    # Build production bundle into ./dist
```

---

© 2026 Muhammad Yahya · Founder of Bansol
