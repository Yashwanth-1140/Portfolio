import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Github,
} from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  REPO_ARCHIVE,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/ui/Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [showArchive, setShowArchive] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.filters.includes(activeFilter));
  }, [activeFilter]);

  const featured = filteredProjects.filter((p) => p.featured);
  const additional = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work. Real engineering."
          description="Every project below separates verified GitHub code from hackathon concepts—zero fabricated users, metrics, or imaginary repositories."
          action={
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`relative isolate rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'border border-[var(--border)] bg-[var(--card)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-lg bg-[var(--accent)]"
                      />
                    ) : null}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Featured spotlight cards */}
        <motion.div layout className="grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {featured.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                aria-label={`Open case study for ${project.title}`}
                className="surface-card surface-card-interactive group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl p-5 sm:p-6"
              >
                {/* Subtle accent top sheen on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Meta */}
                <div className="flex flex-1 flex-col">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-[var(--accent)]">
                      {project.categoryLabel}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Badge
                        tone={
                          project.status.includes('Completed')
                            ? 'emerald'
                            : project.status.includes('Semifinalist')
                            ? 'violet'
                            : 'amber'
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  {/* Tech tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)]/80 px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 6 ? (
                      <span className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)]/80 px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]">
                        +{project.techStack.length - 6}
                      </span>
                    ) : null}
                  </div>

                  {/* Card footer actions */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                      Read engineering case study
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} on GitHub`}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Repo</span>
                      </a>
                    ) : (
                      <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                        Concept
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Additional verified projects */}
        {additional.length > 0 ? (
          <div className="mt-10">
            <div className="mb-4 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase">
              Additional Verified Repositories
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {additional.map((project) => (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="surface-card surface-card-interactive group flex cursor-pointer flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[var(--accent-secondary)]">
                        {project.categoryLabel}
                      </span>
                      <Badge
                        tone={project.status.includes('Active') ? 'emerald' : 'amber'}
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded border border-[var(--border)] bg-[var(--bg-secondary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                      Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {/* Empty / Unavailable GitHub Repositories (honest expandable archive) */}
        <Reveal className="mt-10">
          <div className="surface-card overflow-hidden rounded-2xl">
            <button
              type="button"
              onClick={() => setShowArchive((s) => !s)}
              aria-expanded={showArchive}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-[var(--card-hover)]"
            >
              <div className="flex items-center gap-3">
                <FolderGit2 className="h-4 w-4 text-[var(--text-muted)]" />
                <div>
                  <div className="text-sm font-semibold text-[var(--text)]">
                    Repository Transparency Log
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    Empty placeholders &amp; inaccessible repos (`Boblock`, `bOBBY`, `fallenhack`, `UNO-`)
                  </div>
                </div>
              </div>
              {showArchive ? (
                <ChevronUp className="h-4 w-4 text-[var(--text-muted)]" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
              )}
            </button>

            <AnimatePresence initial={false}>
              {showArchive ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="overflow-hidden border-t border-[var(--border)]"
                >
                  <div className="grid gap-3 p-5 sm:grid-cols-2">
                    {REPO_ARCHIVE.map((repo) => (
                      <div
                        key={repo.name}
                        className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/60 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[var(--text)]">
                            {repo.name}
                          </span>
                          <Badge tone={repo.status === 'Inaccessible' ? 'neutral' : 'amber'}>
                            {repo.status}
                          </Badge>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {repo.note}
                        </p>
                        <div className="mt-2.5 flex items-center justify-between font-mono text-[10.5px] text-[var(--text-muted)]">
                          <span>Updated: {repo.pushedAt}</span>
                          {repo.status !== 'Inaccessible' ? (
                            <a
                              href={repo.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                            >
                              GitHub <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
