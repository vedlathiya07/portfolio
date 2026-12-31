import type { ReactNode } from 'react';

export const CONTAINER_CLASS = 'mx-auto max-w-[1240px] px-5 sm:px-8';
export const SECTION_CLASS = 'border-b border-[var(--border)] py-16 sm:py-24';

export const BTN_PRIMARY_CLASS =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-[background-color,color,transform] duration-150 hover:bg-[var(--accent)] hover:text-[var(--on-accent)] active:scale-[0.99]';

export const BTN_SECONDARY_CLASS =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-text)] hover:text-[var(--accent-text)] active:bg-[var(--interactive-surface)]';

export const BTN_COMPACT_PRIMARY_CLASS =
  'inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--on-accent)]';

export const BTN_COMPACT_SECONDARY_CLASS =
  'inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-transparent px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-text)] hover:text-[var(--accent-text)]';

export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`${CONTAINER_CLASS} ${className}`}>{children}</div>;
}

export function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-3 sm:mb-12 md:flex-row md:items-end">
      <h2 className="section-display text-[var(--text-primary)]">{title}</h2>
      {subtitle && (
        <p className="max-w-[44ch] text-sm leading-relaxed text-[var(--text-secondary)] md:text-right">
          {subtitle}
        </p>
      )}
    </div>
  );
}
