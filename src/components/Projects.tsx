import { useState } from 'react';
import { m } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronUp, Smartphone } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';
import { GitHubIcon } from './Icons';
import { ProjectArtwork } from './ProjectArtwork';
import {
  BTN_COMPACT_PRIMARY_CLASS,
  BTN_COMPACT_SECONDARY_CLASS,
  Container,
  SECTION_CLASS,
  SectionHeader,
} from './ui';

function ProminentProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const hasDetails = Boolean(
    project.capabilities?.length || project.additionalTechnologies?.length
  );

  return (
    <m.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--border-strong)]"
    >
      <div className="border-b border-[var(--border)]">
        <ProjectArtwork id={project.id} />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[var(--text-secondary)]">
              {project.id === 'mafia' && (
                <Smartphone
                  className="h-3.5 w-3.5 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
              )}
              {project.category}
            </span>

            {project.status && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-text)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-text)]"
                  aria-hidden="true"
                />
                {project.status}
              </span>
            )}
          </div>

          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            {project.title}
          </h3>

          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          <p className="mt-4 font-mono-tech text-xs leading-relaxed text-[var(--text-tertiary)]">
            {project.technologies.join(' · ')}
          </p>

          {hasDetails && (
            <div className="mt-5 border-t border-[var(--border)] pt-4">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                aria-controls={`details-${project.id}`}
                className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
              >
                <span>{expanded ? 'Hide project details' : 'Project details'}</span>
                {expanded ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              {expanded && (
                <div
                  id={`details-${project.id}`}
                  className="mt-3 space-y-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-sm"
                >
                  {project.capabilities && (
                    <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {project.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-[0.8125rem] text-[var(--text-secondary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-text)]"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {project.additionalTechnologies && (
                    <p className="border-t border-[var(--border)] pt-2.5 font-mono-tech text-xs text-[var(--text-tertiary)]">
                      Also uses: {project.additionalTechnologies.join(', ')}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${project.title} (opens in a new tab)`}
                className={BTN_COMPACT_PRIMARY_CLASS}
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repository for ${project.title} (opens in a new tab)`}
                className={BTN_COMPACT_SECONDARY_CLASS}
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        )}
      </div>
    </m.article>
  );
}

function CompactProjectRow({ project }: { project: Project }) {
  return (
    <m.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="group grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--border-strong)] md:grid-cols-12"
    >
      <div className="border-b border-[var(--border)] md:col-span-5 md:border-r md:border-b-0">
        <ProjectArtwork id={project.id} />
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
        <div>
          <span className="text-xs font-medium tracking-wide text-[var(--text-secondary)]">
            {project.category}
          </span>

          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            {project.title}
          </h3>

          <p className="mt-2 max-w-[54ch] text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          <p className="mt-4 font-mono-tech text-xs leading-relaxed text-[var(--text-tertiary)]">
            {project.technologies.join(' · ')}
          </p>
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-5 flex flex-wrap items-center gap-3 pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${project.title} (opens in a new tab)`}
                className={BTN_COMPACT_PRIMARY_CLASS}
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repository for ${project.title} (opens in a new tab)`}
                className={BTN_COMPACT_SECONDARY_CLASS}
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        )}
      </div>
    </m.article>
  );
}

export function Projects() {
  const prominent = PROJECTS.slice(0, 2);
  const compact = PROJECTS.slice(2);

  return (
    <section id="projects" className={SECTION_CLASS}>
      <Container>
        <SectionHeader
          title="Selected Work"
          subtitle="Mobile and full-stack applications across React Native, the MERN stack, and Python."
        />

        {/* Prominent 2-column showcase: Mafia: After Dark & DriveEase */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-2">
          {prominent.map((project) => (
            <ProminentProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Compact horizontal rows: Wanderlust & Car Price Predictor */}
        <div className="mt-7 space-y-6">
          {compact.map((project) => (
            <CompactProjectRow key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
