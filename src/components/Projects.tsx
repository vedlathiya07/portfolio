import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronUp, Smartphone } from 'lucide-react';
import { GitHubIcon } from './Icons';
import { PROJECTS, type Project } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

function ProjectCard({
  project,
  featuredLayout = false,
}: {
  project: Project;
  featuredLayout?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasDetails = Boolean(project.capabilities?.length || project.additionalTechnologies?.length);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--border-strong)] ${
        featuredLayout ? 'lg:col-span-6' : 'lg:col-span-6'
      }`}
    >
      {/* Bespoke Project Cover Artwork */}
      <div className="border-b border-[var(--border)]">
        <ProjectArtwork id={project.id} />
      </div>

      {/* Project Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          {/* Metadata Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--text-secondary)]">
              <span className="font-mono-tech text-[var(--text-tertiary)]">
                {project.index}
              </span>
              <span aria-hidden="true" className="text-[var(--border-strong)]">
                /
              </span>
              <span className="inline-flex items-center gap-1.5 tracking-wide uppercase">
                {project.id === 'mafia' && (
                  <Smartphone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                )}
                {project.category}
              </span>
            </div>

            {project.status && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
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

          {/* Primary Technologies */}
          <ul
            aria-label={`${project.title} technologies`}
            className="mt-5 flex flex-wrap gap-2"
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text-primary)]"
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* Expandable Architecture & Capabilities for Mafia: After Dark */}
          {hasDetails && (
            <div className="mt-5 border-t border-[var(--border)] pt-4">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                aria-controls={`details-${project.id}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-primary)] uppercase transition-colors hover:text-[var(--accent)]"
              >
                <span>{expanded ? 'Hide Architecture & Capabilities' : 'Architecture & Capabilities'}</span>
                {expanded ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              {expanded && (
                <div
                  id={`details-${project.id}`}
                  className="mt-3 space-y-4 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-sm"
                >
                  {project.capabilities && (
                    <div>
                      <p className="font-mono-tech text-[11px] font-medium tracking-wider text-[var(--text-tertiary)] uppercase">
                        Implemented Capabilities
                      </p>
                      <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {project.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-[0.8125rem] text-[var(--text-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.additionalTechnologies && (
                    <div>
                      <p className="font-mono-tech text-[11px] font-medium tracking-wider text-[var(--text-tertiary)] uppercase">
                        Supporting Stack
                      </p>
                      <p className="mt-1.5 font-mono-tech text-xs text-[var(--text-secondary)]">
                        {project.additionalTechnologies.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions Footer */}
        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-white"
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
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-transparent px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-b border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section Heading — Editorial Split */}
        <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono-tech text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
              01 / Selected Work
            </p>
            <h2 className="section-display mt-2 text-[var(--text-primary)]">
              Mobile &amp; Full Stack Projects
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] md:col-span-5 md:text-right">
            Four applications spanning real-time React Native mobile multiplayer,
            MERN web platforms, and a Flask machine learning API.
          </p>
        </div>

        {/* Featured Row: Mafia: After Dark + DriveEase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} featuredLayout />
          ))}
        </div>

        {/* Secondary Row: Wanderlust + Car Price Predictor */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-7 lg:grid-cols-12 lg:gap-7">
          {secondary.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
