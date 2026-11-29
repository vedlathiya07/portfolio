# Ved Lathiya — Personal Portfolio

A clean, minimal, Figma-inspired personal portfolio website for Ved Lathiya, Full Stack Developer.

## Tech Used

- **HTML5** — Semantic markup (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** — Custom properties, 8px spacing grid, Flexbox/Grid layout, responsive breakpoints (`375px`, `768px`, `1280px+`), and `prefers-reduced-motion` support
- **JavaScript (Vanilla)** — No frameworks, libraries, or build tools

## Features

- **Figma-Styled Hero** — Subtle dot-grid canvas, warm gradient photo frame, 4-handle selection box, and cursor tag
- **Dark Mode Toggle** — Warm dark grey palette persisted in `localStorage`
- **Project Filtering** — Filter projects by `All`, `Full Stack`, or `Machine Learning`
- **Mobile Navigation** — Responsive hamburger menu that closes automatically when a link is clicked
- **Scroll Reveal Animations** — Lightweight `IntersectionObserver` fade-up transitions with graceful fallback if JS is disabled

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/vedlathiya07/portfolio.git
   cd portfolio
   ```
2. Open `index.html` directly in your browser, or serve it with any static server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.
