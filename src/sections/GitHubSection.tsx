import { ArrowUpRight, Clock, Code2, GitFork, Github, Users } from 'lucide-react';
import { useGitHubData } from '../hooks/useGitHubData';
import { PROFILE } from '../data/profile';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Badge } from '../components/ui/Badge';

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return iso.slice(0, 10);
  }
}

export function GitHubSection() {
  const gh = useGitHubData();
  const memberSince = gh.user.created_at
    ? new Date(gh.user.created_at).getFullYear()
    : 2023;

  const activeRepos = gh.repos.filter(
    (r) => r.size > 0 || r.name === 'Smartstack-impactx'
  );
  const sortedRepos = [...gh.repos]
    .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
    .slice(0, 6);

  return (
    <section id="github" className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Open Source & Activity"
          title="GitHub snapshot."
          description="Live public profile statistics powered by GitHub's REST API with client-side caching and a verified fallback snapshot when offline or rate-limited."
          action={
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--card)] px-4 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
            >
              <Github className="h-4 w-4" />
              <span>@{gh.user.login}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          }
        />

        <Reveal className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Metrics & Language distribution */}
          <div className="flex h-full flex-col gap-5 lg:col-span-5">
            <div className="surface-card flex flex-col justify-between rounded-2xl p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <img
                    src={gh.user.avatar_url}
                    alt={gh.user.login}
                    width={44}
                    height={44}
                    loading="lazy"
                    className="h-11 w-11 rounded-xl border border-[var(--border-strong)]"
                  />
                  <div>
                    <div className="font-display text-base font-bold text-[var(--text)]">
                      {gh.user.name || gh.user.login}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--text-muted)]">
                      Joined GitHub in {memberSince}
                    </div>
                  </div>
                </div>
                <Badge
                  tone={
                    gh.source === 'live'
                      ? 'emerald'
                      : gh.source === 'cached'
                      ? 'accent'
                      : 'amber'
                  }
                >
                  {gh.loading
                    ? 'Syncing...'
                    : gh.source === 'live'
                    ? 'Live API'
                    : gh.source === 'cached'
                    ? 'Cached'
                    : gh.rateLimited
                    ? 'Snapshot (rate limit)'
                    : 'Verified snapshot'}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-muted)]">
                    <Code2 className="h-3 w-3" />
                    Public Repos
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-[var(--text)]">
                    {gh.user.public_repos}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-muted)]">
                    <GitFork className="h-3 w-3" />
                    Active Code
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-[var(--text)]">
                    {activeRepos.length}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-muted)]">
                    <Users className="h-3 w-3" />
                    Followers
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-[var(--text)]">
                    {gh.user.followers}
                  </div>
                </div>
              </div>

              <p className="mt-4 flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--text-muted)]">
                <Clock className="h-3 w-3" />
                Snapshot date: {gh.lastUpdatedLabel} · Public repos only
              </p>
            </div>

            {/* Language distribution bar */}
            <div className="surface-card flex flex-1 flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold text-[var(--text)]">
                    Language distribution
                  </h3>
                  <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                    By byte share
                  </span>
                </div>

                <div className="mb-5 flex h-3.5 w-full overflow-hidden rounded-full bg-[var(--bg-secondary)]">
                  {gh.languages.map((item) => (
                    <div
                      key={item.language}
                      style={{
                        width: `${item.percent}%`,
                        backgroundColor: item.color,
                      }}
                      title={`${item.language}: ${item.percent}%`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-x-5 gap-y-3 text-xs">
                  {gh.languages.map((item) => (
                    <div key={item.language} className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: item.color }}
                          aria-hidden="true"
                        />
                        {item.language}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                        {item.percent.toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border)] pt-3 font-mono text-[10.5px] text-[var(--text-muted)]">
                Top {gh.languages.length} languages across active public repositories
              </div>
            </div>
          </div>

          {/* Right: Recently Updated Repositories */}
          <div className="surface-card flex h-full flex-col rounded-2xl p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-[var(--text)]">
                Recently updated repositories
              </h3>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                Sorted by push date
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-2.5">
              {sortedRepos.map((repo) => {
                const isEmpty = repo.size === 0 && repo.name !== 'Smartstack-impactx';
                return (
                  <a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/55 px-4 py-3 transition-colors hover:border-[var(--accent)]/45 hover:bg-[var(--card-hover)] sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
                          {repo.name}
                        </span>
                        {repo.fork ? <Badge tone="neutral">Fork</Badge> : null}
                        {isEmpty ? <Badge tone="amber">Empty</Badge> : null}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                        {repo.description ||
                          (isEmpty
                            ? 'Empty repository placeholder — no source committed yet.'
                            : 'Public repository on GitHub.')}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center justify-end gap-3 font-mono text-[11px] text-[var(--text-muted)]">
                      <span className="hidden w-24 text-right text-[var(--text-secondary)] sm:inline-block">
                        {repo.language || '—'}
                      </span>
                      <span className="w-24 text-right tabular-nums">
                        {formatShortDate(repo.pushed_at)}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
