import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { SITE_META } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { CONTAINER_CLASS } from './ui';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu when resizing to desktop breakpoint
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

  // Escape key & outside click dismissal for mobile menu
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(target)
      ) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    requestAnimationFrame(() => firstMobileLinkRef.current?.focus());

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md'
          : 'border-b border-transparent bg-[var(--bg)]/90 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`${CONTAINER_CLASS} flex h-16 items-center justify-between`}
      >
        {/* Brand Monogram + Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[var(--text-primary)]"
          aria-label="Ved Lathiya — Back to top"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] font-mono-tech text-xs font-medium tracking-tight transition-colors duration-150 group-hover:border-[var(--accent-text)]"
          >
            <span className="text-[var(--text-primary)]">V</span>
            <span className="text-[var(--accent-text)]">L</span>
          </span>
          <span className="text-[0.9375rem] font-semibold tracking-tight">
            {SITE_META.name}
          </span>
        </a>

        {/* Desktop Nav Links + Actions */}
        <div className="flex items-center gap-2 sm:gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative py-1.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--accent-text)]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {SITE_META.resumeUrl && (
            <a
              href={SITE_META.resumeUrl}
              download
              className="hidden items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-text)] hover:text-[var(--accent-text)] md:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          )}

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            aria-pressed={theme === 'dark'}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--interactive-surface)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          ref={menuRef}
          className="border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[var(--border)]">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    ref={idx === 0 ? firstMobileLinkRef : undefined}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between py-2.5 text-[0.9375rem] font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--accent-text)]'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-xs text-[var(--text-tertiary)]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          {SITE_META.resumeUrl && (
            <div className="mt-3 border-t border-[var(--border)] pt-3">
              <a
                href={SITE_META.resumeUrl}
                download
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-muted)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
