export interface TeamMember {
  name: string;
  command: string;
  url: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Sakthi',
    command: 'sakthi',
    url: 'https://personal-portfolio-nu-lyart-52.vercel.app/',
  },
  {
    name: 'Srinath',
    command: 'srinath',
    url: 'https://lsrinath46.is-a.dev/',
  },
  {
    name: 'Shrenish',
    command: 'shrenish',
    url: 'https://shrenish-portfolio-delta.vercel.app/',
  },
  {
    name: 'Santhosh',
    command: 'santhosh',
    url: 'https://portfolio-three-drab-tiw5cmxwh5.vercel.app',
  },
  {
    name: 'Aniruth',
    command: 'aniruth',
    url: 'https://personal-portfolio-one-pi-51.vercel.app/',
  },
];

export const TEAM_COMMAND_MAP: Record<string, TeamMember> = Object.fromEntries(
  TEAM_MEMBERS.map((member) => [member.command.toLowerCase(), member])
);
