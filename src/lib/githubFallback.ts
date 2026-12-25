export interface GitHubUserSummary {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepoSummary {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  size: number;
  fork: boolean;
}

export interface GitHubLanguageShare {
  language: string;
  bytes: number;
  percent: number;
  color: string;
}

export const LANGUAGE_COLORS: Record<string, string> = {
  Dart: '#00B4AB',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  HTML: '#E34C26',
  CSS: '#6C8CFF',
  'C++': '#F34B7D',
  Kotlin: '#A97BFF',
  CMake: '#9AA6BA',
  Swift: '#F05138',
  Python: '#3776AB',
};

/**
 * Verified static snapshot collected directly from the GitHub REST API
 * for `Yashwanth-1140` on 2026-12-24. Used only when offline or rate-limited.
 */
export const GITHUB_VERIFIED_SNAPSHOT: {
  fetchedAt: string;
  user: GitHubUserSummary;
  repos: GitHubRepoSummary[];
  languageBytes: Record<string, number>;
} = {
  fetchedAt: '2026-12-24T08:56:52Z',
  user: {
    login: 'Yashwanth-1140',
    name: 'Yashwanth G',
    avatar_url: 'https://avatars.githubusercontent.com/u/139992429?v=4',
    html_url: 'https://github.com/Yashwanth-1140',
    public_repos: 7,
    followers: 3,
    following: 3,
    created_at: '2023-07-19T15:04:15Z',
  },
  repos: [
    {
      name: 'SpendMate',
      html_url: 'https://github.com/Yashwanth-1140/SpendMate',
      description: 'Offline-first Flutter expense tracker & group splitter.',
      language: 'Dart',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-08-05T15:37:06Z',
      pushed_at: '2026-08-05T15:34:50Z',
      size: 601,
      fork: false,
    },
    {
      name: 'Boblock',
      html_url: 'https://github.com/Yashwanth-1140/Boblock',
      description: null,
      language: null,
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-08-05T15:36:29Z',
      pushed_at: '2026-08-05T15:36:29Z',
      size: 0,
      fork: false,
    },
    {
      name: 'ShopSmart',
      html_url: 'https://github.com/Yashwanth-1140/ShopSmart',
      description: 'Client-side product recommendation storefront.',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-03-25T14:53:54Z',
      pushed_at: '2026-03-25T14:53:50Z',
      size: 97,
      fork: false,
    },
    {
      name: 'Smartstack-impactx',
      html_url: 'https://github.com/Yashwanth-1140/Smartstack-impactx',
      description: 'Next.js 16 + Three.js 3D cargo viewport fork.',
      language: 'TypeScript',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-02-05T10:07:11Z',
      pushed_at: '2026-02-05T09:33:55Z',
      size: 0,
      fork: true,
    },
    {
      name: 'SMARTSTACK',
      html_url: 'https://github.com/Yashwanth-1140/SMARTSTACK',
      description: 'Early Next.js 14 + Three.js config scaffold fork.',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-02-05T09:43:05Z',
      pushed_at: '2026-02-05T05:47:58Z',
      size: 30,
      fork: true,
    },
    {
      name: 'bOBBY',
      html_url: 'https://github.com/Yashwanth-1140/bOBBY',
      description: null,
      language: null,
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-02-05T06:52:46Z',
      pushed_at: '2026-02-05T06:52:46Z',
      size: 0,
      fork: false,
    },
    {
      name: 'fallenhack',
      html_url: 'https://github.com/Yashwanth-1140/fallenhack',
      description: null,
      language: null,
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-02-05T06:02:03Z',
      pushed_at: '2026-02-05T06:02:03Z',
      size: 0,
      fork: false,
    },
  ],
  languageBytes: {
    Dart: 550276,
    HTML: 136321,
    JavaScript: 64300,
    TypeScript: 46058,
    CSS: 27554,
    'C++': 26549,
    CMake: 19884,
    Kotlin: 14244,
    Swift: 2855,
  },
};

export function computeLanguageShares(bytesMap: Record<string, number>): GitHubLanguageShare[] {
  const entries = Object.entries(bytesMap).filter(([, b]) => b > 0);
  const total = entries.reduce((sum, [, b]) => sum + b, 0);
  if (total === 0) return [];
  return entries
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([language, bytes]) => ({
      language,
      bytes,
      percent: Math.round((bytes / total) * 1000) / 10,
      color: LANGUAGE_COLORS[language] ?? '#9AA6BA',
    }));
}
