// Mark document as JS-enabled so reveal animations only run when JS works
document.documentElement.classList.add('js-ready');

// ==========================================================================
// 1. Dark Mode Toggle (saved in localStorage)
// ==========================================================================
const themeToggle = document.getElementById('theme-toggle');
const THEME_KEY = 'portfolio-theme';

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
  }
}

// Load saved theme on startup, defaulting to light
const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });
}

// ==========================================================================
// 2. Mobile Navigation Toggle (closes when a link is clicked)
// ==========================================================================
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

function closeMobileNav() {
  if (!navLinks || !navToggle) return;
  navLinks.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the mobile menu after clicking any navigation link
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });
}

// ==========================================================================
// 3. Project Category Filter (All / Full Stack / Machine Learning)
// ==========================================================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.getAttribute('data-filter');

    // Update active button state
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    // Show matching project cards and hide others
    projectCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      const shouldShow = selected === 'all' || category === selected;
      card.classList.toggle('is-hidden', !shouldShow);
    });
  });
});

// ==========================================================================
// 4. Scroll Reveal with IntersectionObserver
// ==========================================================================
const revealElements = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  // Show all elements immediately if reduced motion is preferred or unsupported
  revealElements.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
}
