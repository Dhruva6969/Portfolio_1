export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string[];
  stack: string[];
  highlights: string[];
  note?: string;
  links: {
    live?: string;
    github?: string;
    youtube?: string;
  };
  screenshots?: ProjectScreenshot[];
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
  highlight?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  detail?: string;
  isCurrent?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface AchievementItem {
  title: string;
  description: string;
}

export const ASSETS = {
  portrait: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_01.04.00_e19294f9.jpeg',
  resumePdf: '/assets/aistudio/res_dhruv_5df4959f.pdf',
  cvPdf: '/assets/aistudio/cv_dhruv_206dc03a.pdf',
  trackRailShots: [
    {
      src: '/assets/aistudio/Screenshot_2026-12-13_131334_7fed0034.png',
      alt: 'TrackRail home page showing train number search, popular trains, and recent searches',
      caption: 'Search interface with popular train presets, recent journey lookups, and overview cards.',
      label: '01 / Search & Discovery',
    },
    {
      src: '/assets/aistudio/Screenshot_2026-12-13_131357_69fd5b62.png',
      alt: 'TrackRail live tracking view with interactive MapLibre GL map and station-wise route timeline for Bhopal Shatabdi',
      caption: 'Live GPS map view for 12002 Shatabdi Express with heading, speed, and scrollable 96-stop route timeline.',
      label: '02 / Live Map & Timeline',
    },
    {
      src: '/assets/aistudio/Screenshot_2026-12-13_131518_ffad93e4.png',
      alt: 'TrackRail terrain elevation profile and station delay propagation analytics for Vande Bharat Express',
      caption: 'Ground intelligence view displaying route elevation profile, weather tabs, POIs, and delay propagation.',
      label: '03 / Elevation & Analytics',
    },
  ] as ProjectScreenshot[],
};

export const PERSONAL = {
  name: 'Dhruv Sharma',
  brand: 'DHRUV.DEV',
  role: 'Computer Science Undergraduate | Full-Stack Developer | Exploring AI/ML and Systems',
  headline: 'SOFTWARE DEVELOPER',
  location: 'Greater Noida, Uttar Pradesh, India',
  email: 'dhruvasharma8716@gmail.com',
  phone: '+91 7571934720',
  github: 'https://github.com/Dhruva6969',
  linkedin: 'https://www.linkedin.com/in/dhruv-sharma-4288bb342/',
  codolio: 'https://codolio.com/profile/Dhruva6969',
  summary:
    'Computer Science undergraduate at Galgotias College of Engineering and Technology with a strong foundation in C++, Data Structures and Algorithms, Operating Systems, and Object-Oriented Programming, along with practical web development experience.',
  seeking:
    'Currently looking for internship opportunities to gain hands-on experience with backend systems and infrastructure.',
  aboutParagraphs: [
    'Computer Science undergraduate at Galgotias College of Engineering and Technology with a strong foundation in C++, Data Structures and Algorithms, Operating Systems, and Object-Oriented Programming, along with practical web development experience.',
    'Interested in building efficient software solutions, exploring backend systems and infrastructure, and understanding machine learning systems.',
    'I enjoy learning by building projects, experimenting with technologies, and solving technical problems.',
    'Currently looking for internship opportunities to gain hands-on experience with backend systems and infrastructure.',
  ],
};

export const FEATURED_SKILLS_STRIP = [
  { name: 'C++', group: 'Languages' },
  { name: 'Python', group: 'Languages' },
  { name: 'React 19', group: 'Frontend' },
  { name: 'Node.js', group: 'Backend' },
  { name: 'PostgreSQL', group: 'Databases' },
  { name: 'Git', group: 'Tools' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['C', 'C++', 'Python', 'Java (Basic)', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'React 19', 'Vite', 'Tailwind CSS', 'Lucide React'],
  },
  {
    category: 'Backend Development',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'API Integration',
      'In-memory Caching',
      'TTL-based Caching',
      'Stale-While-Revalidate',
    ],
  },
  {
    category: 'Libraries & Frameworks',
    items: ['PyTorch', 'NumPy', 'TanStack React Query', 'Zustand', 'Recharts', 'MapLibre GL'],
  },
  {
    category: 'Maps & External APIs',
    items: [
      'OpenStreetMap',
      'Overpass API',
      'MapTiler',
      'RailRadar API',
      'OpenWeather API',
      'OpenTopoData API',
    ],
  },
  {
    category: 'Databases',
    items: ['SQL', 'PostgreSQL'],
  },
  {
    category: 'Core Computer Science',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'Computer Organization & Architecture',
      'Memory Management',
    ],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'npm', 'Vercel'],
  },
  {
    category: 'Currently Learning',
    items: ['Docker', 'Linux', 'CI/CD'],
    highlight: true,
  },
  {
    category: 'Soft Skills',
    items: ['Teamwork', 'Leadership', 'Adaptability'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'trackrail',
    title: 'TrackRail',
    category: 'Full-Stack Web Application',
    featured: true,
    shortDescription:
      'A real-time train tracking and journey intelligence platform combining live GPS positioning, interactive MapLibre GL maps, route timelines, weather, elevation profiles, and delay analytics.',
    fullDescription: [
      'A real-time train tracking and journey intelligence platform designed to make railway journeys easier to understand. It combines live train information, interactive maps, route timelines, and contextual journey analytics in one view.',
      'The backend integrates five external APIs (RailRadar, MapTiler, OpenWeather, OpenTopoData, and Overpass) and uses in-memory TTL caching with stale-while-revalidate data handling to manage API freshness and reduce repeated upstream requests.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MapLibre GL',
      'TanStack React Query',
      'Zustand',
      'Recharts',
      'Lucide React',
    ],
    highlights: [
      'Live train GPS position, speed, and delay tracking',
      'Interactive MapLibre GL map with route geometry',
      'Station-wise route timeline with stop status',
      'Journey ETA and delay propagation analytics',
      'Contextual route weather information',
      'Terrain and elevation profiles along track distance',
      'Nearby landmarks and points of interest (POIs)',
      'Five external API integrations (RailRadar, MapTiler, OpenWeather, OpenTopoData, Overpass)',
      'In-memory TTL caching on the backend',
      'Stale-while-revalidate data handling',
      'Shareable journey links',
    ],
    note: 'AI-assisted development tools were used during parts of the development process. Deployed on Vercel.',
    links: {
      live: 'https://track-rail.vercel.app/',
      github: 'https://github.com/Dhruva6969/TrackRail',
      youtube: 'https://youtu.be/k5prvT9tQiY',
    },
    screenshots: ASSETS.trackRailShots,
  },
  {
    id: 'cuda-llm',
    title: 'CUDA-Accelerated LLM Inference Engine',
    category: 'Team Project',
    shortDescription:
      'Explored Transformer implementation and GPU computing through a team project. My contribution focused on the PyTorch/NumPy Transformer reference implementation and multi-head attention projections.',
    fullDescription: [
      'Explored Transformer implementation and GPU computing concepts through a collaborative team project.',
      'My assigned contribution within the team focused on building the PyTorch/NumPy Transformer reference implementation (transformer_reference.py), including multi-head attention projections and working out the underlying mathematical formulation.',
      'Preparation included studying "Attention Is All You Need" (Vaswani et al., 2017) to understand self-attention, multi-head attention, and how Transformer operations relate to CUDA-oriented accelerated inference workflows.',
    ],
    stack: [
      'Python',
      'PyTorch',
      'NumPy',
      'Transformer Architecture',
      'Multi-Head Attention',
      'CUDA Fundamentals',
      'GPU Computing Concepts',
    ],
    highlights: [
      'Built the PyTorch/NumPy Transformer reference implementation (transformer_reference.py)',
      'Implemented multi-head attention projections and mathematical formulation',
      'Gained exposure to CUDA fundamentals and GPU-accelerated LLM inference workflows',
      'Studied "Attention Is All You Need" in preparation for the implementation',
    ],
    note: 'This was a collaborative team effort. My role was specifically the PyTorch/NumPy Transformer reference implementation, not building a standalone production-grade CUDA inference engine.',
    links: {},
  },
  {
    id: 'password-analyzer',
    title: 'Password Strength Analyzer',
    category: 'Python Project · 2nd Year Mini Project',
    shortDescription:
      'A Python-based password analysis tool that evaluates strength using length, character variety, entropy, and pattern detection, storing results in SQL with actionable improvement tips.',
    fullDescription: [
      'A Python-based password analysis tool created as a 2nd-year mini project.',
      'Evaluates password strength across length, character variety, entropy, and common pattern detection, then classifies passwords into Weak, Medium, and Strong categories with practical improvement suggestions.',
      'Stores analysis results in SQL for structured record keeping and review.',
    ],
    stack: ['Python', 'SQL'],
    highlights: [
      'Strength evaluation via length, character variety, entropy, and pattern detection',
      'Classifies passwords into Weak, Medium, and Strong categories',
      'Provides actionable improvement suggestions',
      'Persists analysis results using SQL',
    ],
    links: {},
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Galgotias College of Engineering and Technology (GCET)',
    degree: 'B.Tech in Computer Science and Engineering',
    period: 'September 2024 – August 2028 (Expected)',
    location: 'Greater Noida, India',
    detail: 'Undergraduate student — expected graduation in 2028.',
    isCurrent: true,
  },
  {
    institution: 'Hansraj Modern School',
    degree: 'Class XII — CBSE: 63%',
    period: '2023 – 2024',
    location: 'Jhansi, India',
  },
  {
    institution: 'Rani Laxmibai Public School',
    degree: 'Class X — ICSE: 86%',
    period: '2021 – 2022',
    location: 'Jhansi, India',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Hackathon Runner-Up — First Year',
    description: 'Built and presented a team project under time constraints.',
  },
  {
    title: '250+ DSA Problems Solved',
    description:
      'Practiced problem-solving across arrays, strings, recursion, searching, and related topics.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Database Management System Part - 1',
    issuer: 'Infosys Springboard',
    date: '08 October 2026',
  },
  {
    title: 'Data Structures and Algorithms using Python - Part 2',
    issuer: 'Infosys Springboard',
    date: '08 October 2026',
  },
];

export const INTERESTS = [
  'Transformer Architectures',
  'Efficient Attention',
  'GPU Computing',
  'Machine Learning Systems',
  'Backend Infrastructure',
  'Applied Machine Learning',
];

export const READING_LIST = {
  completed: [
    {
      title: 'Attention Is All You Need',
      authors: 'Vaswani et al. (2017)',
      note: 'Studied self-attention and multi-head attention as preparation for the Transformer reference implementation.',
    },
  ],
  future: [
    { title: 'BERT', year: '2018' },
    { title: 'GPT-2', year: '2019' },
    { title: 'FlashAttention', year: '2022' },
  ],
};
