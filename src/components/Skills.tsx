import { motion } from 'motion/react';
import {
  Code2,
  Cpu,
  Database,
  FileCode2,
  Layout,
  Server,
  Smartphone,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { PRIMARY_EXPERTISE, SUPPORTING_SKILLS } from '../data/portfolio';
import { Container, SECTION_CLASS, SectionHeader } from './ui';

const PRIMARY_ICONS: Record<string, LucideIcon> = {
  'React Native': Smartphone,
  React: Code2,
  TypeScript: FileCode2,
  'Node.js': Server,
  MongoDB: Database,
};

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
    <section id="skills" className={SECTION_CLASS}>
      <Container>
        <SectionHeader
          title="Technical Expertise"
          subtitle="Core stack and supporting technologies used across mobile, web, and backend projects."
        />

        {/* Primary Expertise Strip */}
        <div className="mb-12">
          <p className="mb-4 text-xs font-semibold tracking-wider text-[var(--text-tertiary)] uppercase">
            Primary Stack
          </p>
          <ul className="grid grid-cols-1 divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {PRIMARY_EXPERTISE.map((item) => {
              const Icon = PRIMARY_ICONS[item.name] ?? Code2;
              return (
                <li
                  key={item.name}
                  className="flex items-start gap-3 py-4 sm:px-4 sm:first:pl-0 sm:last:pr-0 lg:py-5"
                >
                  <Icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {item.context}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Supporting Technologies — Clean Editorial Rows */}
        <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
          {SUPPORTING_SKILLS.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Cpu;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.32,
                  delay: idx * 0.03,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex items-center gap-2.5 sm:col-span-4">
                  <Icon
                    className="h-4 w-4 shrink-0 text-[var(--text-tertiary)]"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                </div>

                <p className="text-[0.9375rem] leading-relaxed text-[var(--text-secondary)] sm:col-span-8">
                  {group.items.join(' · ')}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
