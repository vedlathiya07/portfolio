import { ArrowUp } from 'lucide-react';
import { SITE_META } from '../data/portfolio';
import { Container } from './ui';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] py-8">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-secondary)]">
          <span className="font-medium text-[var(--text-primary)]">
            &copy; {year} {SITE_META.name}
          </span>
          <span aria-hidden="true" className="text-[var(--border-strong)]">
            ·
          </span>
          <span>{SITE_META.role}</span>
        </div>

        <a
          href="#top"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-text)] hover:text-[var(--accent-text)]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </Container>
    </footer>
  );
}
