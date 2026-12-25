import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { Badge } from '../ui/Badge';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  useEffect(() => {
    if (!project) return;
    setSelectedNodeId(project.architecture[0]?.id ?? null);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const activeNode =
    project?.architecture.find((n) => n.id === selectedNodeId) ??
    project?.architecture[0] ??
    null;

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.article
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-4 w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-secondary)]/92 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="min-w-0">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <Badge tone="accent">{project.categoryLabel}</Badge>
                  <Badge
                    tone={
                      project.status.includes('Completed') || project.status.includes('Active')
                        ? 'emerald'
                        : project.status.includes('Semifinalist')
                        ? 'violet'
                        : 'amber'
                    }
                  >
                    {project.status}
                  </Badge>
                  {project.repoType === 'fork' ? <Badge tone="neutral">Team Fork</Badge> : null}
                  {project.repoType === 'concept' ? <Badge tone="neutral">Concept</Badge> : null}
                </div>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 p-5 sm:p-7">
              {/* Overview & links */}
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                <h3 className="mb-2 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
                  Overview
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-xs font-semibold text-white transition-all hover:brightness-110"
                    >
                      <Github className="h-3.5 w-3.5" />
                      View on GitHub
                    </a>
                  ) : (
                    <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-3 text-xs text-[var(--text-muted)]">
                      No public repository linked
                    </span>
                  )}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)]/50"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Verification transparency notice */}
              <div className="flex items-start gap-2.5 rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/8 px-4 py-3 text-xs text-[var(--text-secondary)]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{project.verificationNote}</span>
              </div>

              {/* Problem & Solution */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                  <h3 className="mb-2 font-mono text-[11px] font-medium tracking-[0.12em] text-rose-400 uppercase">
                    01 · Problem Statement
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                  <h3 className="mb-2 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--emerald)] uppercase">
                    02 · Solution Approach
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Interactive Architecture Diagram */}
              {project.architecture.length > 0 ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-[var(--accent)]" />
                      <h3 className="font-display text-base font-semibold text-[var(--text)]">
                        Interactive Architecture Flow
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      Click any layer to inspect
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.architecture.map((node, idx) => {
                      const isSelected = activeNode?.id === node.id;
                      return (
                        <div key={node.id} className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedNodeId(node.id)}
                            className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                              isSelected
                                ? 'border-[var(--accent)] bg-[var(--accent)]/15 shadow-sm'
                                : 'border-[var(--border)] bg-[var(--bg-secondary)]/70 hover:border-[var(--border-strong)]'
                            }`}
                          >
                            <div className="font-mono text-[9.5px] tracking-wider text-[var(--text-muted)] uppercase">
                              {node.layer}
                            </div>
                            <div className="mt-0.5 text-xs font-semibold text-[var(--text)]">
                              {node.label}
                            </div>
                          </button>
                          {idx < project.architecture.length - 1 ? (
                            <ArrowRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]"
                            />
                          ) : null}
                        </div>
                      );
                    })}
                  </div>

                  {activeNode ? (
                    <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]/70 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[var(--text)]">
                          {activeNode.label} — {activeNode.layer}
                        </span>
                        <Badge tone="violet">{activeNode.tech}</Badge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {activeNode.detail}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* Tech Stack */}
              <div>
                <h3 className="mb-3 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 font-mono text-xs text-[var(--text)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Implemented Features */}
              <div>
                <h3 className="mb-3 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  Key Features &amp; Capabilities
                </h3>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)]/70 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--emerald)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified Code Snippet */}
              {project.codeSnippet ? (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0A0F1A]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 bg-[#12192A] px-4 py-2.5 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-2 text-[#F5F7FF]">
                      <Code2 className="h-3.5 w-3.5 text-[#6C8CFF]" />
                      {project.codeSnippet.filename}
                    </span>
                    <span className="text-[10px] text-[#9AA6BA]">{project.codeSnippet.note}</span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-[11.5px] leading-relaxed text-[#CBD5E1]">
                    <code>{project.codeSnippet.code}</code>
                  </pre>
                </div>
              ) : null}

              {/* Implementation details & Challenges */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                  <h3 className="mb-3 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] uppercase">
                    Implementation Highlights
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.implementationHighlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-[var(--accent)]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                  <h3 className="mb-3 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--accent-secondary)] uppercase">
                    Challenges &amp; Learnings
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.challengesAndLearnings.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-[var(--accent-secondary)]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
