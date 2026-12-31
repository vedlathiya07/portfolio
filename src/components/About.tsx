import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { ABOUT_INFO } from '../data/portfolio';

export function About() {
  const { bio, education } = ABOUT_INFO;

  return (
    <section id="about" className="border-b border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading + Editorial Bio */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
              03 / About &amp; Education
            </p>
            <h2 className="section-display mt-2 text-[var(--text-primary)]">
              Background
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]">
              {bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="max-w-[60ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Structured Academic Record */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-xs font-medium tracking-wider text-[var(--text-tertiary)] uppercase">
                <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-mono-tech">Education</span>
              </div>

              <h3 className="mt-4 text-lg font-semibold leading-snug text-[var(--text-primary)]">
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
                  <dt className="text-[var(--text-secondary)]">Problem Solving</dt>
                  <dd className="font-mono-tech font-medium text-[var(--text-primary)]">
                    {education.dsa}
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
