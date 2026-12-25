import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Badge } from '../components/ui/Badge';

export function AboutSection() {
  return (
    <section id="about" className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About"
          title="More than just writing code."
          description={PROFILE.positioning}
        />

        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Primary introduction card with portrait */}
          <Reveal className="surface-card flex flex-col justify-center rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              {/* Editorial Portrait Frame */}
              <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl p-[2px] shadow-[0_14px_32px_-12px_rgba(108,140,255,0.45)] sm:h-32 sm:w-28">
                <div
                  aria-hidden="true"
                  className="portrait-ring absolute -inset-4 rounded-2xl opacity-90"
                />
                <div className="relative h-full w-full overflow-hidden rounded-[14px] border border-[var(--bg)] bg-white">
                  <img
                    src={PROFILE.photoUrl}
                    alt="Portrait of Yashwanth G."
                    width={112}
                    height={128}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div>
                <Badge tone="emerald" className="mb-2">
                  B.E. CSE · 2023–2027
                </Badge>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text)]">
                  {PROFILE.name}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                  @{PROFILE.githubUsername} · {PROFILE.location}
                </p>
                <p className="mt-2 font-mono text-[11px] text-[var(--accent)]">
                  Agni College of Technology · CGPA 7.9
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              <p>{PROFILE.careerOverview}</p>
              <p>
                My strongest hands-on codebase on GitHub today is{' '}
                <strong className="font-semibold text-[var(--text)]">SpendMate</strong>—a
                256-file Flutter &amp; SQLite expense tracker and group splitter built with the
                Repository Pattern, Provider state management, native Android notification
                parsing, and unit tests. Alongside mobile, I build interactive React web apps like{' '}
                <strong className="font-semibold text-[var(--text)]">ShopSmart</strong> and
                collaborate on ML, 3D cargo visualization, accessibility wearables, and disaster
                response projects.
              </p>
            </div>
          </Reveal>

          {/* Right column: Education */}
          <Reveal delay={0.08} className="surface-card flex flex-col justify-center rounded-2xl p-6 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[var(--accent-secondary)]" />
                <h3 className="font-display text-base font-semibold text-[var(--text)]">
                  Education
                </h3>
              </div>
              <Badge tone="accent">Verified</Badge>
            </div>

            <ol className="space-y-3.5">
              {PROFILE.education.map((edu, idx) => (
                <li
                  key={edu.institution}
                  className={`rounded-xl border p-3.5 ${
                    idx === 0
                      ? 'border-[var(--accent)]/30 bg-[var(--accent)]/8'
                      : 'border-[var(--border)] bg-[var(--bg-secondary)]/55'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-medium tracking-wider text-[var(--accent)] uppercase">
                      {edu.level}
                    </span>
                    <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[var(--text)]">{edu.degree}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{edu.institution}</p>
                  <p className="mt-1 font-mono text-[11px] font-medium text-[var(--emerald)]">
                    {edu.score}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
