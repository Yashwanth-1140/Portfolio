import { useEffect, useState } from 'react';
import {
  GITHUB_VERIFIED_SNAPSHOT,
  computeLanguageShares,
  type GitHubLanguageShare,
  type GitHubRepoSummary,
  type GitHubUserSummary,
} from '../lib/githubFallback';
import { PROFILE } from '../data/profile';

const CACHE_KEY = 'yg-github-cache-v1';
const CACHE_TTL_MS = 30 * 60 * 1000;

export type GitHubDataSource = 'live' | 'cached' | 'snapshot';

interface CachedPayload {
  timestamp: number;
  user: GitHubUserSummary;
  repos: GitHubRepoSummary[];
  languageBytes: Record<string, number>;
}

export interface GitHubState {
  loading: boolean;
  source: GitHubDataSource;
  user: GitHubUserSummary;
  repos: GitHubRepoSummary[];
  languages: GitHubLanguageShare[];
  lastUpdatedLabel: string;
  rateLimited: boolean;
}

function formatDateLabel(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return 'Dec 2026';
  }
}

export function useGitHubData(): GitHubState {
  const [state, setState] = useState<GitHubState>({
    loading: true,
    source: 'snapshot',
    user: GITHUB_VERIFIED_SNAPSHOT.user,
    repos: GITHUB_VERIFIED_SNAPSHOT.repos,
    languages: computeLanguageShares(GITHUB_VERIFIED_SNAPSHOT.languageBytes),
    lastUpdatedLabel: formatDateLabel(GITHUB_VERIFIED_SNAPSHOT.fetchedAt),
    rateLimited: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      // 1. Check cache
      try {
        const raw = window.localStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CachedPayload;
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.user && parsed.repos) {
            if (!cancelled) {
              setState({
                loading: false,
                source: 'cached',
                user: parsed.user,
                repos: parsed.repos,
                languages: computeLanguageShares(parsed.languageBytes),
                lastUpdatedLabel: formatDateLabel(new Date(parsed.timestamp).toISOString()),
                rateLimited: false,
              });
            }
            return;
          }
        }
      } catch {
        // ignore invalid cache
      }

      // 2. Try live GitHub API
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 5000);

      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            headers,
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`, {
            headers,
            signal: controller.signal,
          }),
        ]);
        window.clearTimeout(timeout);

        if (userRes.status === 403 || reposRes.status === 403) {
          if (!cancelled) {
            setState((prev) => ({ ...prev, loading: false, source: 'snapshot', rateLimited: true }));
          }
          return;
        }

        if (!userRes.ok || !reposRes.ok) {
          if (!cancelled) {
            setState((prev) => ({ ...prev, loading: false, source: 'snapshot' }));
          }
          return;
        }

        const user = (await userRes.json()) as GitHubUserSummary;
        const repos = (await reposRes.json()) as GitHubRepoSummary[];

        // Fetch languages only for non-empty repos to conserve API quota
        const activeRepos = repos.filter((r) => r.size > 0 || r.name === 'Smartstack-impactx').slice(0, 6);
        const langMap: Record<string, number> = {};

        const langResponses = await Promise.allSettled(
          activeRepos.map((repo) =>
            fetch(`https://api.github.com/repos/${PROFILE.githubUsername}/${repo.name}/languages`, {
              headers,
            }).then((r) => (r.ok ? r.json() : {}))
          )
        );

        langResponses.forEach((res) => {
          if (res.status === 'fulfilled' && res.value && typeof res.value === 'object') {
            for (const [lang, bytes] of Object.entries(res.value as Record<string, number>)) {
              if (typeof bytes === 'number') {
                langMap[lang] = (langMap[lang] ?? 0) + bytes;
              }
            }
          }
        });

        const finalLangs =
          Object.keys(langMap).length > 0 ? langMap : GITHUB_VERIFIED_SNAPSHOT.languageBytes;

        const payload: CachedPayload = {
          timestamp: Date.now(),
          user,
          repos,
          languageBytes: finalLangs,
        };

        try {
          window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
        } catch {
          // ignore storage quota errors
        }

        if (!cancelled) {
          setState({
            loading: false,
            source: 'live',
            user,
            repos,
            languages: computeLanguageShares(finalLangs),
            lastUpdatedLabel: formatDateLabel(new Date().toISOString()),
            rateLimited: false,
          });
        }
      } catch {
        window.clearTimeout(timeout);
        if (!cancelled) {
          setState((prev) => ({ ...prev, loading: false, source: 'snapshot' }));
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
