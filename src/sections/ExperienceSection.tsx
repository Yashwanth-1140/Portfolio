import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, Trophy } from 'lucide-react';
import { TIMELINE_ENTRIES, type TimelineKind } from '../data/experience';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/ui/Reveal';

type FilterOption = 'All' | TimelineKind;

const FILTERS: FilterOption[] = ['All', 'Work', 'Hackathon', 'Certification'];

function getKindIcon(kind: TimelineKind) {
  switch (kind) {
    case 'Work':
      return Briefcase;
    case 'Hackathon':
      return Trophy;
    case 'Certification':
      return Award;
  }
}

function getKindTone(kind: TimelineKind): 'accent' | 'violet' | 'emerald' {
  switch (kind) {
    case 'Work':
      return 'accent';
    case 'Hackathon':
      return 'violet';
    case 'Certification':
      return 'emerald';
  }
}

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterOption>('All');

  const items =
    filter === 'All'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.kind === filter);

  return (
    <section id="experience" className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Journey"
          title="Experience & milestones."
          description="Confirmed internships, collaborative hackathon participation, and certifications—listed with accurate dates and roles."
          action={
            <div className="flex flex-wrap gap-1.5">
              {FILTERS.map((opt) => {
                const active = filter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFilter(opt)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[var(--accent)] text-white'
                        : 'border border-[var(--border)] bg-[var(--card)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="relative ml-2 border-l border-[var(--border-strong)] pl-6 sm:ml-4 sm:pl-9">
          <div className="space-y-6">
            {items.map((entry, idx) => {
              const Icon = getKindIcon(entry.kind);
              const tone = getKindTone(entry.kind);

              return (
                <Reveal key={entry.id} delay={idx * 0.05} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[37px] top-5 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg)] sm:-left-[49px]"
                  >
                    <Icon className="h-3 w-3 text-[var(--accent)]" />
                  </span>

                  <motion.article
                    layout
                    className="surface-card rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="mb-1.5 flex flex-wrap items-center gap-2">
                          <Badge tone={tone}>{entry.kind}</Badge>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                            <Calendar className="h-3 w-3" />
                            {entry.period}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[var(--text)] sm:text-xl">
                          {entry.title}
                        </h3>
                        <p className="text-sm font-medium text-[var(--accent)]">
                          {entry.organization}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {entry.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span className="text-[var(--accent)]">→</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)]/80 px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
