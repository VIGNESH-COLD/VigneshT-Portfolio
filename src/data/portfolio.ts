export interface ProjectItem {
  index: string;
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  impact?: string;
  techStack: string[];
  features: string[];
  image: string;
  imageAlt: string;
  linkNote: string;
  liveUrl?: string;
}

export interface ArsenalColumn {
  id: string;
  title: string;
  items: string[];
}

export interface TimelineEntry {
  index: string;
  kind: 'Experience' | 'Education';
  title: string;
  organization: string;
  periodOrBadge: string;
  metric: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  distinction?: string;
  imageSrc?: string;
}

export const PROFILE = {
  brand: 'VIGNESH.',
  firstName: 'VIGNESH',
  lastName: 'T',
  name: 'Vignesh T',
  greeting: "HELLO, I'M VIGNESH",
  headline: 'Building Intelligent Solutions Through Code.',
  roleLine: 'COMPUTER SCIENCE STUDENT · AI & AGENTIC AI · SOFTWARE ENGINEER',
  heroIntro:
    'Computer Science Engineering student at Rajalakshmi Institute of Technology, Chennai, integrating LLMs and Hybrid RAG into full-stack software.',
  navStatus: '200 OK',
  statusIndicator: "B.E. CSE '28 · RIT CHENNAI",
  aboutSummary:
    'I am a Computer Science and Engineering student at Rajalakshmi Institute of Technology with a strong interest in Artificial Intelligence, Agentic AI systems, and software engineering. I integrate Large Language Models and full-stack engineering to solve practical business and educational challenges.',
  aboutLocation: 'Chennai, India',
  aboutStanding: 'B.E. CSE (2024–2028)',
  heroCutoutSrc: '/assets/plates/hero-portrait.png',
  portraitSrc: '/assets/plates/portrait-photo.png',
  portraitAlt: 'Portrait photograph of Vignesh T, Computer Science Engineering student',
  resumeUrl: '/vignesh-t-resume.pdf',
  resumeFilename: 'Vignesh_T_Resume.pdf',
  email: 'vignesht12072007@gmail.com',
  phone: '+91 6369435400',
  phoneHref: 'tel:+916369435400',
  linkedinUrl: 'https://linkedin.com/in/vignesh-t-07r',
  githubUrl: 'https://github.com/VIGNESH-COLD',
  leetcodeUsername: 'VIGNESH_T_07',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_STATS = [
  { label: 'LeetCode Problems', numericTarget: 400, suffix: '+', displayText: '400+' },
  { label: 'SkillRack Problems', numericTarget: 1000, suffix: '+', displayText: '1000+' },
  { label: 'Current CGPA', numericTarget: 8.52, decimals: 2, suffix: '/10', displayText: '8.52/10' },
  { label: 'AI Research Internship', displayText: 'RIT AI Lab', subtext: 'SW-30722/2025-CO' },
] as const;

/* Organized into 4 balanced columns matching reference Technical Arsenal */
export const ARSENAL_COLUMNS: ArsenalColumn[] = [
  {
    id: 'languages-web',
    title: 'Languages & Web',
    items: ['Java', 'Python', 'C', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'aiml',
    title: 'AI & ML',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'LLM Integration',
      'Pandas',
      'NumPy',
    ],
  },
  {
    id: 'db-concepts',
    title: 'Database & Concepts',
    items: [
      'MySQL',
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Postman', 'Linux', 'Docker', 'ComfyUI'],
  },
];

/* Exact 6 resume categories also preserved in structured form */
export const SKILL_CATEGORIES = [
  { title: 'Programming Languages', items: ['Java', 'Python', 'C'] },
  { title: 'Web Technologies', items: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'AI / ML', items: ['Retrieval-Augmented Generation (RAG)', 'LLM Integration', 'Pandas', 'NumPy'] },
  { title: 'Database', items: ['MySQL'] },
  { title: 'Core Concepts', items: ['Data Structures and Algorithms', 'Object-Oriented Programming'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Linux', 'Docker', 'ComfyUI'] },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    id: 'scrucheck-ai',
    category: 'AI SYSTEMS · HYBRID RAG',
    title: 'ScruCheck-AI – Automated Paper Scrutiny System',
    subtitle: 'Copyright Filed · Diary No. SW-30722/2025-CO',
    description:
      'An automated question-paper scrutiny platform using Hybrid RAG and multi-LLM orchestration to reduce faculty review time from approximately 2 hours to under 4 minutes per paper.',
    impact: 'Reduced faculty review time by 96%',
    techStack: [
      'React 19',
      'TypeScript',
      'FastAPI',
      'Python 3.12',
      'pgvector',
      'PostgreSQL',
      'Sentence-Transformers',
    ],
    features: [
      'Reduced faculty review time by 96% (~2 hours down to under 4 minutes per paper)',
      'Automated question-paper scrutiny across syllabus coverage and taxonomy checks',
      'Hybrid RAG retrieval architecture with pgvector and Sentence-Transformers',
      'Multi-LLM orchestration pipeline for verification consistency',
    ],
    image: '/assets/projects/scrucheck-ai.png',
    imageAlt:
      'ScruCheck-AI interface preview showing Q1–Q6 scrutiny matrix and Hybrid RAG verification pipeline',
    linkNote: 'Research software (Copyright Diary No. SW-30722/2025-CO) — live demo available',
    liveUrl: 'https://scru-check-ai.pages.dev/',
  },
  {
    index: '02',
    id: 'ai-lms',
    category: 'FULL-STACK · EDTECH AI',
    title: 'AI-Integrated Learning Management System',
    subtitle: 'Spring Boot + Local Ollama Support',
    description:
      'A full-stack learning management system featuring role-based access, JWT authentication, assessments, analytics, and AI-assisted support.',
    techStack: ['Java', 'Spring Boot', 'React', 'Tailwind CSS', 'MySQL', 'Ollama'],
    features: [
      'Role-based access control backed by stateless JWT authentication',
      'Structured coursework assessments and student progress analytics',
      'Local LLM study assistance integrated with Ollama',
      'Relational persistence layer built on Java Spring Boot and MySQL',
    ],
    image: '/assets/projects/lms-platform.png',
    imageAlt:
      'AI-Integrated Learning Management System preview showing RBAC analytics and Ollama study assistant',
    linkNote: 'Spring Boot + React LMS — live demo available',
    liveUrl: 'https://lms-siyq.onrender.com/login',
  },
  {
    index: '03',
    id: 'suvai-organics',
    category: 'FULL-STACK · E-COMMERCE',
    title: 'Suvai Organics – E-Commerce Web Application',
    subtitle: 'Flask + SQLite',
    description:
      'An e-commerce application for organic products with product management and a responsive shopping interface.',
    techStack: ['HTML', 'Tailwind CSS', 'JavaScript', 'Flask', 'SQLite'],
    features: [
      'Catalog browsing and category filtering across organic products',
      'Product management backed by Flask routes and SQLite storage',
      'Responsive storefront layout styled with Tailwind CSS',
      'Interactive shopping cart and item quantity controls in JavaScript',
    ],
    image: '/assets/projects/suvai-organics.jpg',
    imageAlt:
      'Suvai Organics storefront preview displaying organic product grid and shopping bag summary',
    linkNote: 'Flask + SQLite storefront — live demo available',
    liveUrl: 'https://suvai-organics.onrender.com/',
  },
];

export const EXPERIENCE_AND_EDUCATION: TimelineEntry[] = [
  {
    index: '01',
    kind: 'Experience',
    title: 'AI RESEARCH INTERN',
    organization: 'Centre for Artificial Intelligence, Rajalakshmi Institute of Technology',
    periodOrBadge: 'Copyright Diary No: SW-30722/2025-CO',
    metric: 'ScruCheck-AI',
    description:
      'Worked on ScruCheck-AI, an AI-based scrutiny checker for question papers using Hybrid RAG and multi-LLM orchestration, reducing faculty review time by 96%. Copyright work filed under Diary Number SW-30722/2025-CO.',
  },
  {
    index: '02',
    kind: 'Education',
    title: 'B.E. COMPUTER SCIENCE AND ENGINEERING',
    organization: 'Rajalakshmi Institute of Technology, Chennai',
    periodOrBadge: '2024–2028',
    metric: 'CGPA: 8.52/10',
    description:
      'Undergraduate engineering coursework spanning Data Structures & Algorithms, Object-Oriented Programming, Database Systems, and applied AI engineering.',
  },
  {
    index: '03',
    kind: 'Education',
    title: 'HSC (HIGHER SECONDARY CERTIFICATE)',
    organization: 'Sir Ramaswami Mudaliar Higher Secondary School',
    periodOrBadge: '2023–2024',
    metric: '90.83%',
    description:
      'Completed Higher Secondary education at Sir Ramaswami Mudaliar Higher Secondary School with an aggregate score of 90.83%.',
  },
  {
    index: '04',
    kind: 'Education',
    title: 'SSLC (SECONDARY SCHOOL LEAVING CERTIFICATE)',
    organization: 'Sir Ramaswami Mudaliar Higher Secondary School',
    periodOrBadge: '2021–2022',
    metric: '90.22%',
    description: 'Completed secondary education with consistent academic performance.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Design and Analysis of Algorithms',
    issuer: 'NPTEL',
    year: '2026',
    imageSrc: '/assets/certificates/nptel-daa.png',
  },
  {
    title: 'Python for Data Science',
    issuer: 'NPTEL',
    year: '2025',
    imageSrc: '/assets/certificates/nptel-python-ds.png',
  },
  {
    title: 'Post Graduate Diploma in Computer Applications',
    issuer: 'CSE',
    year: 'Aug 2024',
    distinction: 'Distinction',
    imageSrc: '/assets/certificates/pgdca-cse.jpg',
  },
];

export const PROBLEM_SOLVING = {
  platforms: [
    {
      name: 'LeetCode',
      count: '400+',
      summary:
        '400+ problems solved on LeetCode building core Data Structures and Algorithms problem-solving consistency.',
    },
    {
      name: 'SkillRack',
      count: '1000+',
      summary: '1000+ problems solved reinforcing C, Java, and Python algorithmic fluency.',
    },
  ],
  activities:
    'Active participation in technical workshops, hackathons, and coding competitions.',
};
