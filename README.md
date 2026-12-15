# Tanisha Aamga — Interactive 3D Engineering Portfolio

An editorial, data-driven software engineering portfolio built with **React 19**, **React Three Fiber (Three.js)**, **GSAP ScrollTrigger**, and **Vite**. Designed around a deep-navy ribbed architectural aesthetic (`#0B162C` / `#14213D` / `#F3EBDD` with sparing `#FF6F59` interactive accents), the site pairs an interactive 3D hardware-inspired instrument in the hero with inspectable project panels that clearly separate verified implementation from mock or planned scope.

---

## Key Highlights for Reviewers

- **Single-Source-of-Truth Data Model:** Project metadata, architectural layers, and internship details live in `src/data/` and drive both the 3D instrument modules and the detailed case-study panels below.
- **Lazy-Loaded, On-Demand 3D Stage:** The Three.js / React Three Fiber canvas (`src/components/instrument/`) is code-split via `React.lazy` so hero typography paints first, and renders using `frameloop="demand"`, shared unit geometries, and an instanced ruler plate (`InstancedMesh`) to avoid idle GPU usage.
- **Honest Engineering Scope:** Each project explicitly distinguishes implemented work, test verification, mock-data frontends, and unbuilt roadmap items:
  - **01 · ThreatShield** — FastAPI, PostgreSQL, SQLAlchemy, Alembic, and Redis authentication-hardening backend foundation (Phase 1 verified with 297 passing Pytest tests and clean Ruff checks), paired with an interactive layer inspector and clearly separated planned detection roadmap.
  - **02 · DeltaView** — Geospatial satellite change-detection React/Leaflet dashboard built during the **ISRO RRSC-North** internship (Aug–Oct 2026), featuring an interactive pre/post swipe comparison widget, layer toggles (`Boundary`, `Detections`), and an explicit mock-data scope note.
  - **03 · SafeHer** — Routed React personal safety web prototype with an interactive module matrix and map spotlight highlighting which screens exist on sample data versus unbuilt concepts.
- **Zero-Re-Render Portrait Tilt & Scroll Choreography:** The layered portrait card (`usePortraitTilt.js`) updates CSS variables inside `requestAnimationFrame` without React state updates, while GSAP `ScrollTrigger` handles panel reveals and scrubbed progress rules.
- **Accessibility & Mobile Ergonomics:** Full `prefers-reduced-motion` support across CSS, GSAP (`gsap.matchMedia`), and 3D springs; keyboard-accessible controls (`aria-pressed`, `aria-live`, `Escape` to reset isolated modules); and `OrbitControls` disabled on coarse/compact screens (`touch-action: pan-y`) so page scrolling is never trapped.

---

## Tech Stack

| Layer               | Technologies                                                           |
| ------------------- | ---------------------------------------------------------------------- |
| **Core UI & Build** | React 19, Vite 8, CSS Custom Properties (Design Tokens)                |
| **3D Graphics**     | Three.js, `@react-three/fiber`, `@react-three/drei`                    |
| **Motion & Scroll** | GSAP 3 (`ScrollTrigger`), `@gsap/react`                                |
| **Typography**      | Instrument Sans, Martian Mono                                          |
| **Code Quality**    | ESLint 10 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |

---

## Project Structure

```text
Tanisha-Portfolio/
├── index.html                          # Fonts, metadata, theme-color (#0B162C)
├── package.json                        # Scripts and dependencies
├── vite.config.js                      # Vite + React plugin config
└── src/
    ├── main.jsx                        # App entry point
    ├── App.jsx                         # Top-level section layout & skip link
    ├── index.css                       # Base styles, grid helper, pill buttons, a11y
    ├── styles/
    │   └── tokens.css                  # Design tokens (palette, typography, spacing, motion)
    ├── data/
    │   ├── profile.js                  # Identity, hero spec, nav links, contact channels
    │   ├── projects.js                 # Structured specs & layers for 3D + panels
    │   └── experience.js               # Verified internship details (ISRO RRSC-North)
    └── components/
        ├── Navbar.jsx / Navbar.css     # Centered translucent nav pill with active section tracking
        ├── Hero.jsx / Hero.css         # Hero layout, credential badge, CTAs & 3D stage mount
        ├── useSectionReveal.js         # Reduced-motion-safe GSAP section & rail reveal hook
        ├── about/                      # About section
        ├── experience/                 # Timeline & practical work vs. exposure split
        ├── contact/                    # Direct contact channels (GitHub, LinkedIn, Email)
        ├── portrait/                   # Layered 3D tilt portrait component & rAF hook
        ├── projects/                   # ProjectPanels + ThreatShield, DeltaView & SafeHer panels
        └── instrument/                 # Lazy-loaded 3D R3F scene, BasePlate, Module & DOM overlay
```

---

## Getting Started Locally

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**

### Installation & Commands

```bash
# 1. Clone the repository
git clone https://github.com/tanishaa2509/tanisha-dev-lab.git
cd tanisha-dev-lab

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Other available scripts from `package.json`:

```bash
# Lint all JavaScript and JSX files
npm run lint

# Create a production build in dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Customizing Content & Theme

- **Identity, navigation, and links:** Edit `src/data/profile.js`
- **Projects and 3D layer definitions:** Edit `src/data/projects.js` (consumed by both `src/components/instrument/moduleConfig.js` and `src/components/projects/`)
- **Experience entries:** Edit `src/data/experience.js`
- **Visual palette & tokens:** Keep `src/styles/tokens.css` synchronized with `src/components/instrument/theme.js`

---

## Contact

- **GitHub:** [tanishaa2509](https://github.com/tanishaa2509)
- **LinkedIn:** [Tanisha Aamga](https://www.linkedin.com/in/tanisha-aamga/)
- **Email:** [tanishaaamga@gmail.com](mailto:tanishaaamga@gmail.com)
