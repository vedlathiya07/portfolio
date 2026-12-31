import { motion } from 'motion/react';
import { ABOUT_INFO } from '../data/portfolio';
import { Container, SECTION_CLASS } from './ui';

export function About() {
  const { bio, education } = ABOUT_INFO;

  return (
    <section id="about" className={SECTION_CLASS}>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Personal Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="section-display text-[var(--text-primary)]">
              About
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]">
              {bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="max-w-[58ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Secondary Education Ledger */}
          <motion.aside
            aria-label="Education"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[var(--border)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
          >
            <p className="text-xs font-semibold tracking-wider text-[var(--text-tertiary)] uppercase">
              Education
            </p>
            <h3 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
              {education.degree}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {education.institution}
            </p>

            <dl className="mt-6 divide-y divide-[var(--border)] border-t border-[var(--border)] text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-[var(--text-secondary)]">Duration</dt>
                <dd className="font-mono-tech font-medium text-[var(--text-primary)]">
                  {education.duration}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[var(--text-secondary)]">CGPA</dt>
                <dd className="font-mono-tech font-medium text-[var(--text-primary)]">
                  {education.cgpa}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[var(--text-secondary)]">DSA Practice</dt>
                <dd className="font-mono-tech font-medium text-[var(--text-primary)]">
                  {education.dsa}
                </dd>
              </div>
            </dl>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
