export type ProjectCategory =
  | 'All'
  | 'Full Stack'
  | 'AI/ML'
  | 'Mobile'
  | 'Web'
  | 'Experiments';

export type ProjectStatus =
  | 'Completed v1'
  | 'Active / Working'
  | 'Hackathon Prototype'
  | 'Concept · Semifinalist'
  | 'Concept'
  | 'Starter Scaffold'
  | 'Empty Repository';

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: string;
  detail: string;
  tech: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filters: ProjectCategory[];
  featured: boolean;
  repoName?: string;
  repoType?: 'original' | 'fork' | 'concept';
  githubUrl?: string;
  liveUrl?: string;
  status: ProjectStatus;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  personalContribution: string;
  techStack: string[];
  features: string[];
  implementationHighlights: string[];
  challengesAndLearnings: string[];
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
    note: string;
  };
  architecture: ArchitectureNode[];
  verificationNote: string;
  mockupType: 'spendmate' | 'smartstack' | 'aura' | 'meetpu' | 'shopsmart' | 'scaffold';
}

export interface ArchiveRepo {
  name: string;
  url: string;
  status: 'Empty' | 'Starter' | 'Inaccessible';
  pushedAt: string;
  note: string;
}

export const PROJECT_FILTERS: ProjectCategory[] = [
  'All',
  'Full Stack',
  'AI/ML',
  'Mobile',
  'Web',
  'Experiments',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'spendmate',
    title: 'SpendMate',
    subtitle: 'Offline-First Expense Tracker & Group Splitter',
    categoryLabel: 'Mobile Application · FinTech',
    filters: ['Mobile', 'Full Stack'],
    featured: true,
    repoName: 'SpendMate',
    repoType: 'original',
    githubUrl: 'https://github.com/Yashwanth-1140/SpendMate',
    status: 'Completed v1',
    year: '2026',
    summary:
      'A privacy-focused Flutter application for Indian users combining personal expense tracking, UPI/SMS detection, visual analytics, and Splitwise-style group settlements on top of local SQLite storage.',
    problem:
      'Many everyday expense apps rely on cloud accounts, slow network sync, or manual entry for small Cash and UPI spends, making quick personal and group tracking frustrating and privacy-invasive.',
    solution:
      'Designed a completely offline-first Flutter architecture using SQLite (`sqflite`) and the Repository Pattern, with automatic Android notification/SMS transaction parsing, QR/UPI deep-links, charting via `fl_chart`, CSV/JSON portability, and greedy minimum-transaction debt simplification.',
    personalContribution:
      'Sole repository author (`Yashwanth-1140/SpendMate`, 256 files). Built the layered models, SQLite database helper, repositories, 12 Provider state managers, Kotlin NotificationListenerService integration, adaptive theming presets, unit tests, and `.vault/` architecture documentation.',
    techStack: [
      'Flutter',
      'Dart',
      'SQLite',
      'Provider',
      'Material 3',
      'fl_chart',
      'Kotlin',
      'CSV / JSON',
    ],
    features: [
      'Personal expense tracking across Cash, UPI, and card payment methods (INR formatting via `intl`).',
      'Visual analytics with category pie charts and income/expense bar charts using `fl_chart`.',
      'Group expense splitting with equal, percentage, and custom exact-share calculators.',
      'Greedy settlement algorithm reducing group repayments to the minimum number of transfers.',
      'Android `IncomeNotificationService.kt` + SMS parser to detect incoming transaction alerts.',
      'QR scanner (`mobile_scanner`) and `upi://` intent launcher for quick payment flows.',
      'Bank statement import service (CSV/PDF) and full CSV export (`csv_exporter.dart`).',
      'Validated JSON backup and restore manager (`backup_manager.dart`) covering 7 SQLite entities.',
      'Multi-preset adaptive theme engine (Adaptive Fusion, Midnight Glass, Candy Brutalism) with Neumorphic & Neobrutal widgets.',
      'Unit test suite covering budget math, currency formatting, notification parsing, splits, settlements, and statistics.',
    ],
    implementationHighlights: [
      'Strict Repository Pattern decoupling `screens/` -> `providers/` -> `repositories/` -> `DatabaseHelper` (`sqflite`).',
      'Structured `.vault/` knowledge base documenting architecture, database schema, providers, services, and UI language.',
      'Uses `flutter_secure_storage` alongside `shared_preferences` for safer local settings handling.',
    ],
    challengesAndLearnings: [
      'Keeping group split rounding errors from drifting out of balance required a dedicated tolerance check inside `SettlementAlgorithm`.',
      'Balancing customizable design presets (Neumorphic vs. Neobrutal) taught the value of centralized theme tokens over hardcoded widget styles.',
      'Wiring Kotlin `NotificationListenerService` cleanly into Dart state reinforced how platform channels bridge native Android capabilities.',
    ],
    codeSnippet: {
      filename: 'lib/utils/settlement_algorithm.dart',
      language: 'dart',
      note: 'Verified excerpt from github.com/Yashwanth-1140/SpendMate',
      code: `// Matches largest debtor with largest creditor until within tolerance
while (remaining.isNotEmpty) {
  final largestDebtor =
      debtors.entries.reduce((a, b) => a.value < b.value ? a : b).key;
  final largestCreditor =
      creditors.entries.reduce((a, b) => a.value > b.value ? a : b).key;

  final debtAmount = remaining[largestDebtor]!.abs();
  final creditAmount = remaining[largestCreditor]!;
  final transferAmount =
      debtAmount < creditAmount ? debtAmount : creditAmount;

  final rounded = double.parse(transferAmount.toStringAsFixed(2));
  suggestions.add(SettlementSuggestion(
    fromUserId: largestDebtor,
    toUserId: largestCreditor,
    amount: rounded,
  ));
  remaining[largestDebtor] = remaining[largestDebtor]! + rounded;
  remaining[largestCreditor] = remaining[largestCreditor]! - rounded;
  remaining.removeWhere((_, v) => v.abs() < tolerance);
}`,
    },
    architecture: [
      {
        id: 'ui',
        label: 'Flutter UI',
        layer: 'Presentation',
        detail: 'Feature screens (Dashboard, Groups, Budget, QR Scanner, UPI) plus adaptive Neumorphic/Neobrutal theme widgets.',
        tech: 'Flutter · Material 3 · fl_chart',
      },
      {
        id: 'state',
        label: 'Providers',
        layer: 'State',
        detail: '12 ChangeNotifier providers (`ExpenseProvider`, `GroupProvider`, `AnalyticsProvider`, `ThemeProvider`, etc.) cache state and notify UI.',
        tech: 'Provider',
      },
      {
        id: 'services',
        label: 'Services & Utils',
        layer: 'Domain Logic',
        detail: 'SMS/notification parsing, statement imports, split math, greedy settlement algorithm, CSV export, and JSON backup validation.',
        tech: 'Dart · Kotlin Service',
      },
      {
        id: 'repo',
        label: 'Repositories',
        layer: 'Data Access',
        detail: '10 dedicated repositories abstracting CRUD queries away from UI and business logic.',
        tech: 'Repository Pattern',
      },
      {
        id: 'db',
        label: 'SQLite',
        layer: 'Local Storage',
        detail: 'Singleton `DatabaseHelper` managing offline persistence for users, expenses, groups, members, splits, settlements, and budgets.',
        tech: 'sqflite · Secure Storage',
      },
    ],
    verificationNote: 'Verified directly from Yashwanth-1140/SpendMate (256 files, pushed Aug 2026).',
    mockupType: 'spendmate',
  },
  {
    id: 'smart-stack',
    title: 'Smart Stack',
    subtitle: '3D Cargo Loading UI & ML Stability Architecture',
    categoryLabel: 'Artificial Intelligence · Machine Learning',
    filters: ['AI/ML', 'Full Stack', 'Web'],
    featured: true,
    repoName: 'Smartstack-impactx',
    repoType: 'fork',
    githubUrl: 'https://github.com/Yashwanth-1140/Smartstack-impactx',
    status: 'Hackathon Prototype',
    year: '2026',
    summary:
      'An ML-assisted cargo stability prediction system (May 2026 – Jul 2026) combining a TensorFlow.js MLP model with a physics-based fallback, paired with a Next.js 16 + Three.js 3D container viewport fork.',
    problem:
      'Poorly distributed cargo inside shipping containers creates wasted volume, tipping hazards, and costly transit damage—especially when planners rely on static spreadsheets instead of spatial simulation.',
    solution:
      'Built a hybrid cargo stability engine using a TensorFlow.js MLP model with a deterministic physics-based fallback, trained on 10,000+ synthetic packing datasets in Python with 30 normalized stability features and converted from Keras for under-10 ms inference—alongside a Next.js 16 + Three.js frontend fork.',
    personalContribution:
      'Developed the ML stability architecture, synthetic dataset pipeline, and Firebase/Firestore workflow integration (May 2026 – Jul 2026), and collaborated on the team’s public Next.js/Three.js frontend forks (`Smartstack-impactx` and `SMARTSTACK`).',
    techStack: [
      'Node.js',
      'TensorFlow.js',
      'Python',
      'TensorFlow / Keras',
      'NumPy',
      'Firebase / Firestore',
      'Next.js 16',
      'TypeScript',
      'Three.js',
      'React Three Fiber',
      'Tailwind CSS',
    ],
    features: [
      'Hybrid cargo stability engine combining a TensorFlow.js MLP model with a physics-based fallback system.',
      'Generated 10,000+ synthetic packing datasets in Python using 30 normalized stability features (center of gravity, support ratio, overhang).',
      'Converted Keras models into optimized TensorFlow.js format enabling low-latency inference under 10 ms.',
      'Integrated Firebase and Firestore to manage cargo designs, dispatch workflows, driver routes, and real-time status updates.',
      'Interactive Three.js cargo viewport (`ThreeJSViewport.tsx`) in the public fork with orbit controls, grid toggle, wireframe walls, and contact shadows.',
      'Dashboard route architecture covering `(auth)`, `(dashboard)` analytics/optimization/team views, and `(marketing)` demo pages.',
    ],
    implementationHighlights: [
      'Resume-documented ML pipeline: 10,000+ synthetic Python datasets → 30 normalized stability features → Keras → TF.js (<10 ms inference) + physics fallback.',
      'Public repo `Smartstack-impactx` contains the Next.js 16, React 19, Radix UI, Zustand, Recharts, MapLibre GL, Clerk, Supabase, and Three.js frontend (41 files, team fork).',
      'Companion fork `SMARTSTACK` preserves the earlier Next.js 14 + Three.js configuration baseline (8 config files).',
    ],
    challengesAndLearnings: [
      'Translating abstract 3D stacking constraints into readable visual geometry with edge-highlighted cargo boxes.',
      'Designing ML safety nets: relying purely on neural predictions without a deterministic physics fallback risks unrealistic load approvals.',
      'Structuring multi-route Next.js app groups cleanly while coordinating rapid hackathon forks across teammates.',
    ],
    codeSnippet: {
      filename: 'smartstack-pro/components/visualization/ThreeJSViewport.tsx',
      language: 'tsx',
      note: 'Verified excerpt from github.com/Yashwanth-1140/Smartstack-impactx',
      code: `function ContainerFrame({ width = 2.4, height = 2.6, length = 12, wireframe = false }) {
  return (
    <group>
      <mesh position={[0, -height / 2 + 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, length]} />
        <meshStandardMaterial color="#334155" roughness={0.8} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(width, height, length)]} />
        <lineBasicMaterial color="#94a3b8" />
      </lineSegments>
    </group>
  );
}`,
    },
    architecture: [
      {
        id: 'viewport',
        label: '3D Viewport',
        layer: 'Frontend (Repo)',
        detail: 'Verified `ThreeJSViewport.tsx` using React Three Fiber & Drei for container bounds, cargo meshes, orbit controls, and grid overlays.',
        tech: 'Next.js 16 · Three.js',
      },
      {
        id: 'features',
        label: 'Feature Vector',
        layer: 'System Design',
        detail: 'Planned 30-feature packing representation capturing mass distribution, center of gravity, support ratios, and overhang geometry.',
        tech: 'Python · NumPy',
      },
      {
        id: 'model',
        label: 'ML Predictor',
        layer: 'System Design',
        detail: 'Conceptual neural network trained on simulated packing data with model export for browser or Node.js inference.',
        tech: 'TensorFlow · Keras · TF.js',
      },
      {
        id: 'fallback',
        label: 'Physics Fallback',
        layer: 'Safety Layer',
        detail: 'Deterministic center-of-gravity and support verification rules backing up ML predictions when confidence is low.',
        tech: 'Node.js · Rules',
      },
      {
        id: 'store',
        label: 'Persistence',
        layer: 'Data Layer',
        detail: 'Designed integration with Firestore/Supabase (Supabase & Clerk packages present in `package.json`).',
        tech: 'Firestore / Supabase',
      },
    ],
    verificationNote:
      'Frontend fork verified from Yashwanth-1140/Smartstack-impactx. ML pipeline metrics (10,000+ datasets, 30 features, <10 ms TF.js inference) sourced from your uploaded resume.',
    mockupType: 'smartstack',
  },
  {
    id: 'aura',
    title: 'AURA',
    subtitle: 'Adaptive Unified Response Assistant',
    categoryLabel: 'AI · IoT · Accessibility Technology',
    filters: ['AI/ML', 'Mobile', 'Experiments'],
    featured: true,
    repoType: 'concept',
    status: 'Concept · Semifinalist',
    year: '2026',
    summary:
      'An AI and IoT-assisted wearable concept built for the Capgemini Tech4Positive Future hackathon to help individuals with Sensory Processing Disorder anticipate potential sensory overload early.',
    problem:
      'Individuals with Sensory Processing Disorder (SPD) often face sudden sensory overload in noisy or unpredictable environments, leaving little warning time for calming interventions or caregiver support.',
    solution:
      'Proposed a wearable sensing loop combining ambient sound, temperature, and heart-rate monitoring with adaptive response prediction, discreet user alerts, caregiver notifications, and a calm accessibility-first companion interface.',
    personalContribution:
      'Co-developed the accessibility solution, user alert flows, and companion interface concept during the Capgemini Tech4Positive Future hackathon semifinal stage.',
    techStack: ['React Native', 'AI / ML', 'IoT Sensors', 'Hardware Integration', 'Accessibility UX'],
    features: [
      'Continuous ambient sound-level monitoring concept.',
      'Skin/ambient temperature anomaly tracking.',
      'Heart-rate trend monitoring as a physiological stress indicator.',
      'Sensory overload risk prediction workflow.',
      'Low-friction, non-overwhelming user alert patterns.',
      'Optional caregiver notification dispatch during elevated alerts.',
      'High-contrast, calm accessibility-focused mobile companion UI.',
    ],
    implementationHighlights: [
      'Semifinalist project in Capgemini Tech4Positive Future.',
      'Designed specifically around reducing sensory friction in the alert UI itself (gentle states over harsh alarms).',
      'No public source repository is linked; card mockup illustrates the wearable signal loop conceptually.',
    ],
    challengesAndLearnings: [
      'Designing alerts for sensory-sensitive users means avoiding loud visual clutter or jarring notifications.',
      'Thinking through false positives when combining environmental noise with physiological signals like heart rate.',
      'Balancing wearable battery/comfort constraints against real-time monitoring frequency.',
    ],
    architecture: [
      {
        id: 'sensors',
        label: 'Wearable Sensors',
        layer: 'IoT Hardware',
        detail: 'Sound-level microphone, temperature sensor, and optical heart-rate module collecting contextual signals.',
        tech: 'IoT · Embedded',
      },
      {
        id: 'ml',
        label: 'Response Model',
        layer: 'AI / ML',
        detail: 'Evaluates combined sensory triggers against baseline comfort thresholds to detect overload patterns early.',
        tech: 'AI / ML Pipeline',
      },
      {
        id: 'app',
        label: 'Companion App',
        layer: 'Mobile UI',
        detail: 'Calm, accessible React Native interface presenting sensory status, grounding cues, and alert preferences.',
        tech: 'React Native',
      },
      {
        id: 'notify',
        label: 'Alert Layer',
        layer: 'Response',
        detail: 'Discreet haptic/visual prompts for the user with optional caregiver notification routing.',
        tech: 'Push / Caregiver Flow',
      },
    ],
    verificationNote:
      'Hackathon semifinalist concept (Capgemini Tech4Positive Future) — no live clinical hardware claims.',
    mockupType: 'aura',
  },
  {
    id: 'meetpu',
    title: 'Meetpu',
    subtitle: 'Geotagged Disaster Response & Relief Coordination',
    categoryLabel: 'Disaster Management · Geospatial',
    filters: ['Web', 'Full Stack', 'Experiments'],
    featured: true,
    repoType: 'concept',
    status: 'Concept',
    year: '2026',
    summary:
      'A disaster-response software concept focused on geotagged damage reporting, flood map visualization, citizen evidence records, and structured relief tracking workflows.',
    problem:
      'During floods and local emergencies, critical ground-truth updates scatter across unstructured chat threads, making it difficult for responders to locate verified damage and track relief coverage.',
    solution:
      'Outlined a geospatial reporting workflow uniting location-pinned citizen reports, flood-map overlays, structured damage documentation, and a relief tracking lifecycle from submission to resolution.',
    personalContribution:
      'Designed the disaster-response reporting flow and geospatial interface concepts during collaborative hackathon ideation.',
    techStack: ['Geospatial Data', 'Flood Mapping', 'Web Interface', 'Location Services'],
    features: [
      'Flood map integration concept highlighting affected zones.',
      'Geotagged damage reporting tied to exact location coordinates.',
      'Citizen evidence documentation and severity notes.',
      'Structured location-based incident records.',
      'End-to-end relief tracking status workflow (Reported -> Verified -> Dispatched -> Resolved).',
    ],
    implementationHighlights: [
      'Focused on practical triage UX so citizens and coordinators can submit and scan critical records quickly.',
      'Intentionally keeps tech stack strictly to confirmed concepts without fabricating unverified third-party APIs.',
    ],
    challengesAndLearnings: [
      'Structuring emergency forms to collect essential location and severity metadata with minimal user effort.',
      'Visualizing overlapping flood zones and pins cleanly without overwhelming coordinators on smaller screens.',
    ],
    architecture: [
      {
        id: 'citizen',
        label: 'Citizen Report',
        layer: 'Input',
        detail: 'Structured damage entry capturing geolocation pin, category, severity, and field evidence.',
        tech: 'Geotagged Form',
      },
      {
        id: 'map',
        label: 'Flood Map',
        layer: 'Geospatial',
        detail: 'Map layer displaying hazard boundaries alongside clustered incident pins.',
        tech: 'Geospatial Data',
      },
      {
        id: 'records',
        label: 'Incident Log',
        layer: 'Workflow',
        detail: 'Location-indexed record keeping for verification and deduplication.',
        tech: 'Structured Records',
      },
      {
        id: 'relief',
        label: 'Relief Tracker',
        layer: 'Coordination',
        detail: 'Status pipeline helping teams follow open needs through to relief completion.',
        tech: 'Triage Workflow',
      },
    ],
    verificationNote:
      'Hackathon disaster-management concept with no public repository linked. Visual map preview is an illustrative wireframe.',
    mockupType: 'meetpu',
  },
  {
    id: 'shopsmart',
    title: 'ShopSmart',
    subtitle: 'AI-Inspired Product Recommendation Storefront',
    categoryLabel: 'Web Application · E-Commerce',
    filters: ['Web', 'AI/ML', 'Experiments'],
    featured: false,
    repoName: 'ShopSmart',
    repoType: 'original',
    githubUrl: 'https://github.com/Yashwanth-1140/ShopSmart',
    status: 'Active / Working',
    year: '2026',
    summary:
      'A React 19 + Vite storefront showcasing a client-side recommendation engine combining content-based filtering, simulated collaborative filtering, and hybrid ranking with persistent browsing history.',
    problem:
      'Static product grids treat every shopper identically. Demonstrating recommendation mechanics usually requires heavy backend ML services.',
    solution:
      'Implemented a transparent client-side recommendation engine (`src/engine/recommendations.js`) that tracks viewed products, ratings, category affinity, and purchases in `localStorage` to compute personalized suggestions on the fly.',
    personalContribution:
      'Sole repository author (`Yashwanth-1140/ShopSmart`, 28 files). Built all React pages, reusable storefront components, cart state, INR product catalog, and recommendation algorithms.',
    techStack: ['React 19', 'JavaScript', 'Vite 8', 'React Router 7', 'CSS3', 'localStorage'],
    features: [
      'Content-based filtering scoring unseen items by tag frequency overlap, category affinity, and rating.',
      'Collaborative filtering matching active browsing history against simulated user profiles.',
      'Hybrid ranking pipeline powering personalized discovery.',
      'Multi-page storefront: Home, Search, Product Detail, Cart, and Login views.',
      'Full cart management (add, remove, quantity update, clear) persisted in `localStorage`.',
      'INR-priced product catalog across Electronics, Home & Kitchen, Fashion, and Sports & Outdoors.',
    ],
    implementationHighlights: [
      'Zero external ML backend required—great for interactively demonstrating recommendation concepts in the browser.',
      'Clean separation between catalog data (`src/data/products.js`), engine (`src/engine/recommendations.js`), and UI pages.',
    ],
    challengesAndLearnings: [
      'Handling cold-start states cleanly when a brand-new visitor has zero recorded views or ratings.',
      'Tuning weights across tag overlap, category boosts, and product ratings so recommendations feel varied yet relevant.',
    ],
    codeSnippet: {
      filename: 'src/engine/recommendations.js',
      language: 'javascript',
      note: 'Verified excerpt from github.com/Yashwanth-1140/ShopSmart',
      code: `const scored = unseenProducts.map(product => {
  let score = 0;
  product.tags.forEach(tag => {
    if (tagFreq[tag]) score += tagFreq[tag];
  });
  if (profile.categories[product.category]) {
    score += profile.categories[product.category] * 0.5;
  }
  score += product.rating * 0.3;
  return { ...product, score };
});
scored.sort((a, b) => b.score - a.score);`,
    },
    architecture: [
      {
        id: 'pages',
        label: 'Storefront UI',
        layer: 'React Pages',
        detail: 'Home, Search, ProductDetail, Cart, and Login pages wired via React Router v7.',
        tech: 'React 19 · Router 7',
      },
      {
        id: 'tracker',
        label: 'Signal Tracker',
        layer: 'Behavior',
        detail: 'Records views, ratings, purchases, and cart actions inside `localStorage`.',
        tech: 'Web Storage API',
      },
      {
        id: 'engine',
        label: 'Rec Engine',
        layer: 'Scoring',
        detail: 'Computes content-based, collaborative, and hybrid scores over the INR product catalog.',
        tech: 'Vanilla JS Engine',
      },
    ],
    verificationNote: 'Verified directly from Yashwanth-1140/ShopSmart (28 files, pushed Mar 2026).',
    mockupType: 'shopsmart',
  },
  {
    id: 'smartstack-scaffold',
    title: 'SMARTSTACK (Early Scaffold)',
    subtitle: 'Initial Next.js 14 + Three.js Configuration Fork',
    categoryLabel: 'Configuration · Experiment',
    filters: ['Experiments', 'Web'],
    featured: false,
    repoName: 'SMARTSTACK',
    repoType: 'fork',
    githubUrl: 'https://github.com/Yashwanth-1140/SMARTSTACK',
    status: 'Starter Scaffold',
    year: '2026',
    summary:
      'An early forked Next.js 14 configuration baseline prepared for 3D cargo visualization experiments with Three.js, React Three Fiber, Zustand, jsPDF, and html2canvas.',
    problem:
      'Establishing a shared baseline dependency set before splitting out the fuller Next.js 16 dashboard prototype.',
    solution:
      'Uploaded core Next.js, TypeScript, Tailwind CSS, and PostCSS configuration files (8 files total). No `app/` or `src/` pages are committed in this fork.',
    personalContribution:
      'Forked collaborative starter setup prior to the newer `Smartstack-impactx` iteration.',
    techStack: ['Next.js 14', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Zustand', 'jsPDF'],
    features: [
      'Configured Next.js 14 + TypeScript strict mode baseline.',
      'Pre-declared `@react-three/fiber`, `@react-three/drei`, `three`, `zustand`, `html2canvas`, and `jspdf` dependencies.',
    ],
    implementationHighlights: [
      'Transparently labeled as a configuration scaffold rather than a runnable application.',
    ],
    challengesAndLearnings: [
      'Migrating cleanly from Next.js 14 + React 18 to Next.js 16 + React 19 in the subsequent `Smartstack-impactx` fork.',
    ],
    architecture: [
      {
        id: 'cfg',
        label: 'Config Layer',
        layer: 'Starter',
        detail: 'Contains `package.json`, `tsconfig.json`, `next.config.js`, `tailwind.config.js`, and `postcss.config.js`.',
        tech: 'Next.js 14 · TS',
      },
    ],
    verificationNote: 'Verified from Yashwanth-1140/SMARTSTACK (8 config files only, fork).',
    mockupType: 'scaffold',
  },
];

export const REPO_ARCHIVE: ArchiveRepo[] = [
  {
    name: 'Boblock',
    url: 'https://github.com/Yashwanth-1140/Boblock',
    status: 'Empty',
    pushedAt: '2026-08-05',
    note: 'Empty repository placeholder (0 KB). No source files committed yet.',
  },
  {
    name: 'bOBBY',
    url: 'https://github.com/Yashwanth-1140/bOBBY',
    status: 'Empty',
    pushedAt: '2026-02-05',
    note: 'Empty repository placeholder (0 KB). No source files committed yet.',
  },
  {
    name: 'fallenhack',
    url: 'https://github.com/Yashwanth-1140/fallenhack',
    status: 'Empty',
    pushedAt: '2026-02-05',
    note: 'Empty repository placeholder (0 KB). No source files committed yet.',
  },
  {
    name: 'UNO-',
    url: 'https://github.com/Yashwanth-1140/UNO-',
    status: 'Inaccessible',
    pushedAt: 'N/A',
    note: 'Returned HTTP 404 during inspection (may be private, renamed, or deleted).',
  },
];
