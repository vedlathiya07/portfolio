import { motion } from 'motion/react';
import {
  Cpu,
  Database,
  Layout,
  Server,
  Smartphone,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  mobile: Smartphone,
  frontend: Layout,
  backend: Server,
  databases: Database,
  ml: Cpu,
  tools: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
              02 / Technical Expertise
            </p>
            <h2 className="section-display mt-2 text-[var(--text-primary)]">
              Stack &amp; Capabilities
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] md:col-span-5 md:text-right">
            Technologies used across my React Native mobile work, MERN stack
            applications, and Python machine learning projects.
          </p>
        </div>

        {/* Structured Editorial Rows */}
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Cpu;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                {/* Category Label */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        group.primary
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                      aria-hidden="true"
                    />
                    <h3 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 max-w-[36ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                    {group.summary}
                  </p>
                </div>

                {/* Technology Items */}
                <div className="lg:col-span-8">
                  <ul className="flex flex-wrap gap-x-2.5 gap-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className={`inline-flex items-center rounded-md border px-3 py-1.5 text-[0.8125rem] transition-colors duration-150 ${
                          item.highlight
                            ? 'border-[var(--border-strong)] bg-[var(--surface)] font-semibold text-[var(--text-primary)]'
                            : 'border-[var(--border)] bg-transparent font-normal text-[var(--text-secondary)]'
                        }`}
                      >
                        {item.highlight && (
                          <span
                            aria-hidden="true"
                            className="mr-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                          />
                        )}
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
