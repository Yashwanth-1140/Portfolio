export type TimelineKind = 'Work' | 'Hackathon' | 'Certification';

export interface TimelineEntry {
  id: string;
  title: string;
  organization: string;
  period: string;
  kind: TimelineKind;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'digioptimized',
    title: 'Frontend Development Intern',
    organization: 'Digioptimized',
    period: '06 June 2026 – 03 July 2026 (1 Month)',
    kind: 'Work',
    summary:
      'Designed and developed responsive user interfaces with reusable UI components, cross-browser compatibility, and collaborative Git workflows.',
    highlights: [
      'Designed and developed responsive user interfaces using HTML, CSS, and JavaScript.',
      'Worked on reusable UI components, cross-browser compatibility, and frontend debugging.',
      'Converted UI designs into functional web pages while following responsive design principles.',
      'Used Git/GitHub for version control and collaborated on assigned development tasks.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Git & GitHub'],
  },
  {
    id: 'capgemini-aura',
    title: 'Semifinalist — AURA Accessibility Innovation',
    organization: 'Capgemini Tech4Positive Future',
    period: 'Hackathon Semifinal',
    kind: 'Hackathon',
    summary:
      'Reached the semifinal stage presenting AURA (Adaptive Unified Response Assistant), an AI and IoT wearable concept assisting individuals with Sensory Processing Disorder.',
    highlights: [
      'Focused on accessibility and disability-centered technology innovation.',
      'Designed sound, temperature, and heart-rate monitoring flows with calm alert UX.',
      'Outlined caregiver notification workflows paired with a React Native companion concept.',
    ],
    tags: ['Accessibility', 'AI / ML', 'IoT', 'React Native'],
  },
  {
    id: 'solvix-26',
    title: 'Hackathon Participant',
    organization: "Solvix'26 — Jeppiaar Engineering College",
    period: '2026',
    kind: 'Hackathon',
    summary:
      'Collaborated in a team-based hackathon environment tackling practical software and disaster-management challenges under tight time constraints.',
    highlights: [
      'Worked collaboratively on problem framing, architecture, and interface prototyping.',
      'Explored disaster-response and geospatial workflow concepts.',
    ],
    tags: ['Teamwork', 'Rapid Prototyping', 'Disaster Management'],
  },
  {
    id: 'omkar-staffing',
    title: 'Data Entry Operator',
    organization: 'OMKAR Staffing Solutions',
    period: '2023 (2 Months)',
    kind: 'Work',
    summary:
      'Entered, verified, and maintained accurate records across company databases and spreadsheets.',
    highlights: [
      'Entered and updated data accurately in company databases and spreadsheets.',
      'Verified records and corrected errors to maintain data quality.',
      'Developed skills in Microsoft Excel, data management, and documentation.',
    ],
    tags: ['Microsoft Excel', 'Data Management', 'Documentation'],
  },
  {
    id: 'skillrack-java',
    title: 'Java Basics – Programming Course (Hands-On)',
    organization: 'SkillRack',
    period: 'Certificate',
    kind: 'Certification',
    summary:
      'Hands-on programming certification covering Java fundamentals, control structures, and problem-solving exercises.',
    highlights: ['Completed practical hands-on Java programming exercises on SkillRack.'],
    tags: ['Java', 'Programming', 'SkillRack'],
  },
  {
    id: 'skillrack-c-ds',
    title: 'Data Structure – C – Course (Hands-On)',
    organization: 'SkillRack',
    period: 'Certificate',
    kind: 'Certification',
    summary:
      'Hands-on certification focused on implementing core data structures in C.',
    highlights: ['Completed practical C data structure coding labs on SkillRack.'],
    tags: ['C', 'Data Structures', 'SkillRack'],
  },
];
