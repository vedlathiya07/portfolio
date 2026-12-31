import { motion } from 'motion/react';
import { ArrowDownRight, FileDown, Mail, MapPin } from 'lucide-react';
import { SITE_META } from '../data/portfolio';
import profileImg from '../../assets/profile.webp';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { BTN_PRIMARY_CLASS, BTN_SECONDARY_CLASS, Container } from './ui';

export function Hero() {
  return (
    <section
      id="top"
      className="border-b border-[var(--border)] pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-semibold tracking-wide text-[var(--accent-text)]">
              {SITE_META.role}
            </p>

            <h1 className="hero-display mt-3 text-[var(--text-primary)]">
              {SITE_META.name}
            </h1>

            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.125rem]">
              {SITE_META.heroSummary}
            </p>

            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-[var(--text-tertiary)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SITE_META.location}</span>
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#projects" className={BTN_PRIMARY_CLASS}>
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {SITE_META.resumeUrl ? (
                <a
                  href={SITE_META.resumeUrl}
                  download
                  className={BTN_SECONDARY_CLASS}
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <a href="#contact" className={BTN_SECONDARY_CLASS}>
                  Contact
                </a>
              )}
            </div>

            {/* Direct Links */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[var(--border)] pt-6 text-sm text-[var(--text-secondary)]">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline min-h-[36px] gap-2 py-1 hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline min-h-[36px] gap-2 py-1 hover:text-[var(--text-primary)]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                className="link-underline min-h-[36px] gap-2 py-1 hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{SITE_META.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Natural Editorial Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[270px] sm:max-w-[320px] lg:ml-auto lg:mr-0 lg:max-w-[360px]">
              {/* Subtle tonal offset backdrop */}
              <div
                aria-hidden="true"
                className="absolute -right-2.5 -bottom-2.5 left-2.5 top-2.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/60"
              />
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl bg-[var(--surface-muted)]">
                <img
                  src={profileImg}
                  alt="Ved Lathiya"
                  width={360}
                  height={414}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
