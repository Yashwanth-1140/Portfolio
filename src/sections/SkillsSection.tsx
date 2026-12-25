import { useMemo, useState } from 'react';
import { ArrowUpRight, Grid3X3, Network } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, type SkillNode } from '../data/skills';
import { PROJECTS } from '../data/projects';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Badge } from '../components/ui/Badge';

interface SkillsSectionProps {
  onOpenProjectById: (id: string) => void;
}

export function SkillsSection({ onOpenProjectById }: SkillsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>('flutter');
  const [viewMode, setViewMode] = useState<'constellation' | 'grid'>('constellation');

  const categoryColor = useMemo(() => {
    const map: Record<string, string> = {};
    SKILL_CATEGORIES.forEach((c) => {
      map[c.id] = c.color;
    });
    return map;
  }, []);

  const skillById = useMemo(() => {
    const map: Record<string, SkillNode> = {};
    SKILLS.forEach((s) => {
      map[s.id] = s;
    });
    return map;
  }, []);

  const selectedSkill = skillById[selectedId] ?? SKILLS[0];

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ a: SkillNode; b: SkillNode; key: string }> = [];
    SKILLS.forEach((skill) => {
      skill.related.forEach((targetId) => {
        const target = skillById[targetId];
        if (!target) return;
        const pairKey = [skill.id, target.id].sort().join('--');
        if (seen.has(pairKey)) return;
        seen.add(pairKey);
        list.push({ a: skill, b: target, key: pairKey });
      });
    });
    return list;
  }, [skillById]);

  const linkedProjects = useMemo(
    () =>
      selectedSkill.projects
        .map((id) => PROJECTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [selectedSkill]
  );

  return (
    <section id="skills" className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Toolkit"
          title="My development toolkit."
          description="An interactive constellation mapping technologies verified from repositories, internship experience, and project architectures—no arbitrary percentage bars."
          action={
            <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--card)] p-1">
              <button
                type="button"
                onClick={() => setViewMode('constellation')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'constellation'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                <Network className="h-3.5 w-3.5" />
                <span>Constellation</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" />
                <span>By Category</span>
              </button>
            </div>
          }
        />

        {viewMode === 'constellation' ? (
          <Reveal className="grid gap-5 lg:grid-cols-12">
            {/* SVG Constellation Map */}
            <div className="surface-card overflow-hidden rounded-2xl p-4 sm:p-5 lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-3 text-[11px]">
                {SKILL_CATEGORIES.map((cat) => (
                  <span
                    key={cat.id}
                    className="inline-flex items-center gap-1.5 font-mono text-[var(--text-secondary)]"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: cat.color }}
                      aria-hidden="true"
                    />
                    {cat.id}
                  </span>
                ))}
              </div>

              <div className="overflow-x-auto">
                <svg
                  viewBox="0 0 1000 560"
                  className="h-auto min-w-[640px] w-full select-none"
                  role="group"
                  aria-label="Interactive technology constellation map"
                >
                  {/* Subtle radial background ring */}
                  <circle
                    cx="500"
                    cy="280"
                    r="230"
                    fill="none"
                    stroke="var(--border)"
                    strokeDasharray="4 8"
                  />
                  <circle
                    cx="500"
                    cy="280"
                    r="130"
                    fill="none"
                    stroke="var(--border)"
                    strokeDasharray="2 8"
                  />

                  {/* Connection lines */}
                  {edges.map(({ a, b, key }) => {
                    const isHighlighted =
                      a.id === selectedId || b.id === selectedId;
                    return (
                      <line
                        key={key}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={
                          isHighlighted
                            ? categoryColor[selectedSkill.category]
                            : 'var(--border-strong)'
                        }
                        strokeOpacity={isHighlighted ? 0.78 : 0.3}
                        strokeWidth={isHighlighted ? 2 : 1}
                      />
                    );
                  })}

                  {/* Nodes */}
                  {SKILLS.map((skill) => {
                    const isSelected = skill.id === selectedId;
                    const isRelated = selectedSkill.related.includes(skill.id);
                    const active = isSelected || isRelated;
                    const color = categoryColor[skill.category];

                    return (
                      <g
                        key={skill.id}
                        transform={`translate(${skill.x}, ${skill.y})`}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${skill.name}`}
                        onClick={() => setSelectedId(skill.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedId(skill.id);
                          }
                        }}
                        style={{ opacity: active ? 1 : 0.42, transition: 'opacity 200ms ease' }}
                      >
                        {isSelected ? (
                          <circle r="28" fill={color} fillOpacity="0.16" />
                        ) : null}
                        <circle
                          r={isSelected ? 12 : isRelated ? 8.5 : 6.5}
                          fill={isSelected ? color : 'var(--bg-secondary)'}
                          stroke={color}
                          strokeWidth={isSelected ? 3 : 2}
                        />
                        <text
                          y={isSelected ? 28 : 22}
                          textAnchor="middle"
                          fontSize={isSelected ? 13 : 11.5}
                          fontWeight={isSelected ? 700 : 500}
                          fill="var(--text)"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {skill.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <p className="mt-2 font-mono text-[10.5px] text-[var(--text-muted)]">
                Tip: Click any node to highlight connected tools and see where it’s applied.
              </p>
            </div>

            {/* Selected Skill Inspector */}
            <aside className="surface-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-4">
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <Badge tone="accent">{selectedSkill.category}</Badge>
                  <Badge
                    tone={
                      selectedSkill.verifiedSource === 'Repository'
                        ? 'emerald'
                        : selectedSkill.verifiedSource === 'Internship'
                        ? 'violet'
                        : 'neutral'
                    }
                  >
                    {selectedSkill.verifiedSource}
                  </Badge>
                </div>

                <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                  {selectedSkill.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedSkill.usage}
                </p>

                {/* Related skills */}
                <div className="mt-5">
                  <div className="mb-2 font-mono text-[10.5px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    Connected Technologies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedSkill.related.map((relId) => {
                      const rel = skillById[relId];
                      if (!rel) return null;
                      return (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => setSelectedId(rel.id)}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--text)]"
                        >
                          {rel.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Associated Projects */}
                {linkedProjects.length > 0 ? (
                  <div className="mt-5">
                    <div className="mb-2 font-mono text-[10.5px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                      Associated Projects
                    </div>
                    <div className="space-y-2">
                      {linkedProjects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => onOpenProjectById(proj.id)}
                          className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 px-3 py-2 text-left transition-colors hover:border-[var(--accent)]/45 hover:bg-[var(--card-hover)]"
                        >
                          <div>
                            <div className="text-xs font-semibold text-[var(--text)]">
                              {proj.title}
                            </div>
                            <div className="text-[10.5px] text-[var(--text-muted)]">
                              {proj.status}
                            </div>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="mt-6 border-t border-[var(--border)] pt-3 font-mono text-[10.5px] text-[var(--text-muted)]">
                Source status clarifies repo-verified code vs. project design concepts.
              </div>
            </aside>
          </Reveal>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((cat) => {
              const items = SKILLS.filter((s) => s.category === cat.id);
              return (
                <Reveal key={cat.id} className="surface-card rounded-2xl p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-base font-semibold text-[var(--text)]">
                      {cat.id}
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/55 p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[var(--text)]">
                            {item.name}
                          </span>
                          <span className="font-mono text-[9.5px] text-[var(--text-muted)]">
                            {item.verifiedSource}
                          </span>
                        </div>
                        <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                          {item.usage}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
