# Ved Lathiya — Personal Portfolio

Personal developer portfolio for **Ved Lathiya**, Full Stack & React Native Developer.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (configured with `base: './'` for root or subdirectory static hosting)
- **Tailwind CSS v4**
- **Motion for React** (with `prefers-reduced-motion` support)
- **Lucide React**

## Features

- **Editorial Design System** — Warm light (`#F8F7F4`) and dark (`#101110`) themes with system preference detection, `localStorage` persistence, and pre-paint initialization to prevent theme flash.
- **Responsive Navigation** — Sticky header with active section tracking, accessible mobile drawer, Escape/outside-click dismissal, and skip-to-content link.
- **Selected Projects** — Original SVG cover artwork and structured summaries for *Mafia: After Dark* (React Native, In Development), *DriveEase*, *Wanderlust*, and *Car Price Predictor*.
- **Technical Expertise** — Structured capability breakdown across Mobile, Frontend, Backend, Databases & Services, Programming & ML, and Tools.
- **Contact & Accessibility** — Direct email, one-click clipboard copy with screen-reader confirmation, keyboard focus management, and semantic HTML.

## Local Development

```bash
npm install
npm run dev
```

## Build & Verification

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

The production build outputs static files to `dist/`.
