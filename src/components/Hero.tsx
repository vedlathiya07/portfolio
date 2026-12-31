import { motion } from 'motion/react';
import { ArrowDownRight, FileDown, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { SITE_META } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="top"
      className="relative border-b border-[var(--border)] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase">
              <span className="inline-flex items-center gap-2 text-[var(--accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                {SITE_META.role}
              </span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                /
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.08em] text-[var(--text-tertiary)]">
                Ahmedabad, IN
              </span>
            </div>

            <h1 className="hero-display text-[var(--text-primary)]">
              {SITE_META.name}
              <span className="block italic text-[var(--text-secondary)]">
                Mobile &amp; Full Stack Engineering.
              </span>
            </h1>

            <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]">
              {SITE_META.heroSummary}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white active:translate-y-0"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {SITE_META.resumeUrl ? (
                <a
                  href={SITE_META.resumeUrl}
                  download
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Get in Touch
                </a>
              )}
            </div>

            {/* Social / Direct Links */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border)] pt-6 text-sm text-[var(--text-secondary)]">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline gap-2 py-1 hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline gap-2 py-1 hover:text-[var(--text-primary)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                className="link-underline gap-2 py-1 hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{SITE_META.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Editorial Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:col-span-5"
          >
            <div className="mx-auto max-w-[280px] sm:max-w-[330px] lg:ml-auto lg:mr-0 lg:max-w-[380px]">
              <figure className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] shadow-[var(--shadow-subtle)]">
                <div className="aspect-[4/4.6] w-full overflow-hidden">
                  <img
                    src="./assets/profile.webp"
                    alt="Portrait of Ved Lathiya"
                    width={380}
                    height={437}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
                  <span className="font-medium text-[var(--text-primary)]">
                    Ved Lathiya
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--text-tertiary)]">
                    B.E. IT · 2023–2027
                  </span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
