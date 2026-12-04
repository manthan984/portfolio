export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  /** Segments allow bold metric highlights without raw HTML strings */
  summary: Array<{ text: string; highlight?: boolean; code?: boolean }>;
  links: Array<{ label: string; url: string; kind: 'code' | 'live' | 'store' }>;
  featured?: boolean;
  metricBadge: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  color: string;
  borderColor: string;
  items: string[];
  tall?: boolean;
  icon: 'brain' | 'code' | 'server' | 'sigma' | 'cpu';
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
}

export const PROFILE = {
  name: 'MANTHAN',
  devanagari: 'मंथन',
  domain: 'manthank.me',
  roleStatus: 'Open to AI/ML & Data Roles',
  headline:
    'Computer Science undergraduate building AI/ML tooling, memory-efficient data pipelines, and algorithmic systems.',
  subline: 'B.Tech CSE · HNBGU (2024–28)',
  email: 'manthankumar984@gmail.com',
  github: 'https://github.com/manthan984',
  linkedin: 'https://linkedin.com/in/manthan984',
  resumeUrl: '/Manthan_Resume.pdf',
  location: 'Srinagar, Uttarakhand, India',
  timezone: 'Asia/Kolkata',
} as const;

export const PROJECTS: Project[] = [
  {
    id: 'model-bench-cli',
    title: 'model-bench-cli',
    subtitle: 'Offline Agentic LLM Cost & Pareto Analysis Engine',
    tags: ['Python', 'SQLite3', 'REST APIs', 'Rich', 'Pytest'],
    featured: true,
    metricBadge: '468+ LLMs · 59+ Providers · 100% Offline',
    summary: [
      {
        text: 'Automated capability-per-dollar Pareto ranking and workload cost simulation across ',
      },
      { text: '468+ LLMs and 59+ providers', highlight: true },
      {
        text: ' with zero API key dependencies. Engineered parameterized SQLite3 simulation engines blending 3:1 input-to-output token ratios, dynamic prompt-cache hit rates (',
      },
      { text: 'COALESCE', code: true },
      { text: ' fallback), and context-window guardrails with 100% offline query execution.' },
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/manthan984/model-bench-cli',
        kind: 'code',
      },
    ],
  },
  {
    id: 'nyc-trip-analytics',
    title: 'NYC Trip Data Analytics',
    subtitle: 'Hardware-Constrained ETL & Memory Optimization',
    tags: ['Python', 'pandas', 'Matplotlib', 'Parquet'],
    metricBadge: '21.9M Rows · 81.9% RAM Cut',
    summary: [
      { text: 'Engineered an ETL and analytics pipeline over ' },
      { text: '21.9M NYC trip records', highlight: true },
      {
        text: ' using dtype downcasting, chunked processing, and compressed Parquet serialization—cutting RAM usage from ',
      },
      { text: '~2.10 GB to ~380 MB (81.9% reduction)', highlight: true },
      {
        text: '. Built a log-scaled density-matrix visualization of trip distance vs. total fare across the full dataset.',
      },
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/manthan984/Trip-Data-Analysis',
        kind: 'code',
      },
    ],
  },
  {
    id: 'algorithmic-chess-engine',
    title: 'Algorithmic Chess Engine',
    subtitle: 'C++ State-Space Search Engine',
    tags: ['C++', 'SFML', 'State-Space Search'],
    metricBadge: '15,000+ pos/sec · Sub-ms Eval',
    summary: [
      {
        text: 'Architected a state-machine chess engine with legal-move generation, heuristic evaluation, and decision-tree state-space search evaluating ',
      },
      { text: '15,000+ positions/sec', highlight: true },
      {
        text: '. Decoupled core engine logic from the SFML rendering layer and optimized heap allocation and pointer mechanics for sub-millisecond evaluation.',
      },
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/manthan984/chess-game-in-cpp',
        kind: 'code',
      },
    ],
  },
  {
    id: 'leetcode-guru',
    title: 'LeetCode Guru',
    subtitle: 'Heuristic Recommendation Web App',
    tags: ['JavaScript', 'GraphQL', 'Vercel'],
    metricBadge: '3,500+ Problems · Rule-Based',
    summary: [
      {
        text: 'State-driven web application with rule-based filtering that evaluates user interaction history and custom difficulty thresholds to recommend sequential problems from a ',
      },
      { text: '3,500+ problem dataset', highlight: true },
      { text: '. Decoupled recommendation logic with fast client-side state management.' },
    ],
    links: [
      {
        label: 'Live',
        url: 'https://leetcodeguru.manthank.me',
        kind: 'live',
      },
      {
        label: 'Code',
        url: 'https://github.com/manthan984/LeetCode_assistant',
        kind: 'code',
      },
    ],
  },
  {
    id: 'yt-live-chat-compressor',
    title: 'YouTube Live Chat Compressor',
    subtitle: 'Published Chrome Extension',
    tags: ['JavaScript', 'Chrome Extension', 'DOM Optimization'],
    metricBadge: 'Chrome Web Store · Real-Time DOM',
    summary: [
      {
        text: 'Published Chrome extension that groups repeated spam messages in real time on any YouTube live stream chat and appends a live frequency counter (',
      },
      { text: '×N', code: true },
      { text: '), letting streamers and viewers read high-velocity chats systematically.' },
    ],
    links: [
      {
        label: 'Chrome Web Store',
        url: 'https://chromewebstore.google.com/detail/youtube-live-chat-compres/blbjbpienoldnkikbgpepnacaeeabakm?authuser=0&hl=en-GB',
        kind: 'store',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    color: '#BAE6FD',
    borderColor: '#7DD3FC',
    icon: 'code',
    items: ['Python', 'C++', 'C', 'JavaScript (ES6+)', 'TypeScript'],
  },
  {
    id: 'backend-systems',
    title: 'Backend & Systems',
    color: '#C7D2FE',
    borderColor: '#A5B4FC',
    icon: 'server',
    items: ['FastAPI', 'pybind11', 'GraphQL', 'REST APIs', 'PostgreSQL', 'Linux (Arch/BTRFS)', 'Git'],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML & Data Science',
    color: '#B5DFCE',
    borderColor: '#86EFAC',
    tall: true,
    icon: 'brain',
    items: [
      'PyTorch',
      'scikit-learn',
      'pandas',
      'NumPy',
      'Matplotlib',
      'GDAL',
      'Feature Matching (LoFTR)',
      'Heuristic & State-Space Search',
    ],
  },
  {
    id: 'math-ml',
    title: 'Mathematics for ML',
    color: '#F7F5C7',
    borderColor: '#FDE047',
    icon: 'sigma',
    items: ['Linear Algebra', 'Probability', 'Statistics', 'Algorithmic Mathematics'],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    color: '#F5A499',
    borderColor: '#FDA4AF',
    icon: 'cpu',
    items: [
      'Data Structures & Algorithms',
      'Memory Management',
      'Database Management Systems',
      'Graph Theory',
    ],
  },
];

export const EXPERIENCE = {
  leadership: {
    badge: 'Leadership',
    role: "Technical Head — Institution's Innovation Council (MoE & AICTE Initiative), HNBGU",
    duration: 'Feb 2025 – Present',
    detail:
      'Co-managing university-level innovation programs with faculty; coordinating student teams on design thinking, IPR, and pre-incubation events.',
  },
  achievement: {
    badge: 'Hackathon Achievement',
    title: 'Semi-Finalist (Top 75 of 387 Teams) — Eat Right Youth Hackathon, Uttarakhand 2026',
    org: 'Govt. of Uttarakhand & GAIN',
    detail:
      'Designed Nutri-Scan, a platform that algorithmically promotes healthier regional Himalayan alternatives to packaged foods.',
  },
  education: {
    badge: 'Education & Certifications',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Hemvati Nandan Bahuguna Garhwal University (HNBGU)',
    duration: '2024–28',
    certifications: [
      { name: 'Data Structures & Algorithms using Python', issuer: 'NPTEL' },
      { name: 'Create Machine Learning Models', issuer: 'Microsoft Learn', date: 'Aug 2026' },
      { name: 'Data Science Essentials with Python', issuer: 'Cisco Networking Academy' },
      { name: 'Introduction to Large Language Models', issuer: 'Google Cloud' },
    ] satisfies Certification[],
  },
};

export const TERMINAL_COMMANDS = [
  'whoami',
  'projects',
  'skills',
  'experience',
  'certs',
  'contact',
  'clear',
] as const;
