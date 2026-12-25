export interface EducationEntry {
  level: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface ProfileConfig {
  name: string;
  monogram: string;
  roleLine: string;
  shortRole: string;
  positioning: string;
  careerOverview: string;
  heroHeadline: string;
  heroSubheadline: string;
  availability: string;
  location: string;
  phone: string;
  email: string;
  emailConfigured: boolean;
  photoUrl: string;
  githubUsername: string;
  githubUrl: string;
  githubAvatarUrl: string;
  linkedinUrl: string;
  linkedinConfigured: boolean;
  /**
   * Optional real form endpoint (e.g., Formspree "https://formspree.io/f/xxxxxx"
   * or Web3Forms "https://api.web3forms.com/submit").
   * Leave empty to use the honest mailto / copy-message handoff mode.
   */
  contactFormEndpoint: string;
  education: EducationEntry[];
  resumeSkills: {
    languages: string[];
    tools: string[];
  };
  interests: Array<{
    title: string;
    description: string;
  }>;
  principles: Array<{
    number: string;
    title: string;
    description: string;
  }>;
  beyondCoding: Array<{
    title: string;
    caption: string;
    tag: string;
  }>;
}

export const PROFILE: ProfileConfig = {
  name: 'Yashwanth G.',
  monogram: 'YG.',
  roleLine: 'Full Stack Developer | AI/ML Enthusiast | Software Developer',
  shortRole: 'Full Stack Developer',
  positioning:
    'I build thoughtful digital products by combining engineering, intelligent systems, and creative problem-solving.',
  careerOverview:
    'Full-Stack Developer with a strong interest in building reliable, user-friendly, and scalable web applications. Seeking a full-stack development role where I can apply my technical skills, contribute to meaningful projects, and bring value to the company through continuous learning and problem-solving.',
  heroHeadline: 'Building ideas into digital experiences.',
  heroSubheadline:
    "I'm Yashwanth, a Full Stack Developer passionate about building scalable applications, intelligent systems, and meaningful digital products.",
  availability: 'Open to internships, full-stack roles & collaborations',
  location: 'Chennai, India (IST · UTC+5:30)',
  phone: '+91 9962979794',
  email: 'yashwanth220206@gmail.com',
  emailConfigured: true,
  photoUrl: '/images/yashwanth-photo.jpg',
  githubUsername: 'Yashwanth-1140',
  githubUrl: 'https://github.com/Yashwanth-1140',
  githubAvatarUrl: 'https://avatars.githubusercontent.com/u/139992429?v=4',
  linkedinUrl: 'https://www.linkedin.com/in/',
  linkedinConfigured: false,
  contactFormEndpoint: '',
  education: [
    {
      level: 'Undergraduate',
      degree: 'B.E. Computer Science and Engineering',
      institution: 'Agni College of Technology',
      period: '2023 – 2027',
      score: 'GPA: 7.8 · CGPA: 7.9',
    },
    {
      level: 'Grade XII',
      degree: 'Higher Secondary Certificate',
      institution: 'Anna Gem Science Park School',
      period: '2021 – 2023',
      score: 'Percentage: 75%',
    },
    {
      level: 'Grade X',
      degree: 'Secondary School Certificate',
      institution: 'Hindu Senior Secondary School',
      period: '2008 – 2021',
      score: 'Percentage: 67%',
    },
  ],
  resumeSkills: {
    languages: ['Java', 'Python', 'C', 'C++', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    tools: ['Visual Studio Code', 'Git', 'Unity', 'Flutter', 'Figma'],
  },
  interests: [
    {
      title: 'Full-Stack Web Systems',
      description: 'React, TypeScript, Next.js, MySQL, REST APIs, and responsive UI engineering.',
    },
    {
      title: 'Cross-Platform Mobile',
      description: 'Flutter & Dart offline-first apps, local persistence, and React Native concepts.',
    },
    {
      title: 'Applied AI / ML',
      description: 'Recommendation logic, TensorFlow.js MLP workflows, and physics-aware fallbacks.',
    },
    {
      title: 'Collaborative Product Builds',
      description: 'Hackathon prototyping, Figma-to-code UX, Unity experiments, and Git workflows.',
    },
  ],
  principles: [
    {
      number: '01',
      title: 'Offline-first & resilient',
      description:
        'Products should stay fast and dependable even on spotty networks — reflected in SpendMate’s local SQLite architecture.',
    },
    {
      number: '02',
      title: 'Clean layered architecture',
      description:
        'Separating models, repositories, state providers, and UI makes side projects easy to test, refactor, and grow.',
    },
    {
      number: '03',
      title: 'Practical applied intelligence',
      description:
        'Whether ranking products or scoring cargo stability, ML belongs where it solves a concrete human problem.',
    },
    {
      number: '04',
      title: 'Ship, learn, iterate',
      description:
        'Hackathons and rapid prototypes sharpen judgment — turning ambiguity into working interfaces under real constraints.',
    },
  ],
  beyondCoding: [
    {
      title: 'Game Development',
      caption: 'Exploring Unity mechanics, state loops, and interactive play systems.',
      tag: 'Unity',
    },
    {
      title: 'New Tech Exploration',
      caption: 'Trying modern frameworks, tooling, and architecture patterns hands-on.',
      tag: 'Curiosity',
    },
    {
      title: 'Creative Applications',
      caption: 'Turning everyday annoyances into thoughtful utility apps.',
      tag: 'Building',
    },
    {
      title: 'UI / UX & Figma',
      caption: 'Designing prototypes and testing Neumorphic, Neobrutal, and dark-first UIs.',
      tag: 'Figma',
    },
    {
      title: 'AI-Assisted Development',
      caption: 'Using vault docs, Claude Code, and Antigravity for sharper workflows.',
      tag: 'Workflow',
    },
  ],
};
