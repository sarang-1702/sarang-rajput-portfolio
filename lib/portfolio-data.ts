// ---------------------------------------------------------------------------
// Portfolio content for Sarang Rajput.
// Every fact shown on the site lives here so it can be edited in one place.
// `credentialUrl` fields on certifications are optional — add links when you
// have them, and they will render as "Verify" actions automatically.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Sarang Rajput',
  roles: ['Developer', 'Product Builder', 'Technology Explorer'],
  roleLine: 'Developer. Product Builder. Technology Explorer.',
  tagline: 'Turning ambitious ideas into meaningful digital experiences.',
  supportingStatement:
    'I explore technology, engineer software products, experiment with artificial intelligence, and turn ideas into systems designed to solve meaningful problems.',
  heroLine:
    'From software products and intelligent systems to experimental ideas, I enjoy turning possibilities into things people can actually interact with.',
  centralMessage: "I explore what's possible. Then I build it.",
  location: 'Maharashtra, India',
  status: 'Third-year B.Tech Computer Engineering student',
  email: 'sarangrajput1720@gmail.com',
  phone: '+91 7822001367',
  phoneHref: 'tel:+917822001367',
  github: 'https://github.com/sarang-1702',
  githubHandle: 'sarang-1702',
  linkedin: 'https://www.linkedin.com/in/sarang-rajput/',
  linkedinHandle: 'in/sarang-rajput',
} as const

export type Chapter = {
  id: string
  index: string
  label: string
  railLabel: string
}

// The eight chapters of the scroll story. Used by the header, the mobile
// index, and the chapter rail.
export const chapters: Chapter[] = [
  { id: 'top', index: '01', label: 'Intro', railLabel: 'Intro' },
  { id: 'about', index: '02', label: 'About', railLabel: 'About' },
  { id: 'stack', index: '03', label: 'Technology', railLabel: 'Technology' },
  { id: 'work', index: '04', label: 'Projects', railLabel: 'Projects' },
  { id: 'research', index: '05', label: 'Research', railLabel: 'Research' },
  { id: 'achievements', index: '06', label: 'Achievements', railLabel: 'Achievements' },
  { id: 'beyond', index: '07', label: 'Beyond', railLabel: 'Beyond' },
  { id: 'contact', index: '08', label: 'Contact', railLabel: 'Contact' },
]

// Sections that share a chapter with a parent section (for nav highlighting).
export const sectionAliases: Record<string, string> = {
  education: 'about',
  experience: 'about',
  experiments: 'work',
}

export const about = {
  heading: 'Curiosity is where everything begins.',
  lead: 'I am a Computer Engineering student pursuing my B.Tech at K.K. Wagh Institute of Engineering Education and Research.',
  paragraphs: [
    'My journey began with a Diploma in Computer Engineering. Since then, I have explored software development, machine learning, artificial intelligence, and product engineering.',
    'I enjoy understanding problems, designing solutions, experimenting with technology, and building working prototypes.',
    'Beyond academics, I participate in hackathons, innovation challenges, sports activities, and student leadership initiatives.',
    'I am especially interested in developing complete digital systems rather than isolated features.',
  ],
  facts: [
    { label: 'Based in', value: 'Maharashtra, India' },
    { label: 'Studying', value: 'B.Tech Computer Engineering · third year' },
    { label: 'Focus', value: 'Software · AI · Product engineering' },
    { label: 'Building', value: 'Khelyug — active development' },
  ],
}

export type EducationEntry = {
  degree: string
  field: string
  institution: string
  period: string
  status: string
  highlight: { label: string; value: string }
  activities: string[]
}

export const education: EducationEntry[] = [
  {
    degree: 'B.Tech',
    field: 'Computer Engineering',
    institution: 'K.K. Wagh Institute of Engineering Education and Research',
    period: 'August 2025 – June 2028',
    status: 'Pursuing',
    highlight: { label: 'LinkedIn-listed SGPA', value: '8.9' },
    activities: [
      'Health & Sports Co-Chair at Yi KKWIEER',
      'Competed in District Zonal Athletics',
    ],
  },
  {
    degree: 'Diploma',
    field: 'Computer Engineering',
    institution: 'Guru Gobind Singh Polytechnic College, Nashik',
    period: 'September 2022 – May 2025',
    status: 'Completed',
    highlight: { label: 'Final aggregate', value: '91.41%' },
    activities: [
      'Part of the college cricket team — zonals twice and inter-zonals once',
      'Member of the Students Association',
    ],
  },
]

export const experience = {
  role: 'Machine Learning Student Intern',
  organisation: 'R3 Systems India Private Limited',
  duration: '45 days',
  kind: 'Student internship',
  project: 'New York Taxi Fare Prediction',
  domain: 'Machine Learning',
  technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
  description:
    'Worked on a machine learning internship project focused on New York taxi fare prediction, applying Python-based data analysis and machine learning tools.',
}

export type CapabilityGroup = {
  id: 'programming' | 'frontend' | 'ai' | 'tools'
  title: string
  code: string
  blurb: string
  items: string[]
}

// Categories only — no percentages, scores, or invented proficiency levels.
export const capabilities: CapabilityGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    code: 'LANG',
    blurb: 'The languages I use to think in code.',
    items: ['C++', 'Python', 'JavaScript', 'TypeScript', 'C'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    code: 'WEB',
    blurb: 'Interfaces and experiences built for the modern web.',
    items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    code: 'AIML',
    blurb: 'Where data, language models, and learning meet.',
    items: [
      'Machine Learning',
      'Natural Language Processing',
      'LLM-based applications',
      'Agentic AI concepts',
      'Data analysis',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    code: 'TOOL',
    blurb: 'The everyday environment behind the builds.',
    items: ['Git', 'GitHub', 'Visual Studio Code', 'Google Antigravity'],
  },
]

export type FeaturedProject = {
  id: string
  index: string
  name: string
  category: string
}

export const khelyug = {
  ...({
    id: 'khelyug',
    index: '01',
    name: 'Khelyug',
    category: 'Sports Technology / Sports Operating System',
  } satisfies FeaturedProject),
  tagline: 'One operating system for the whole sporting experience.',
  description:
    'Khelyug is a sports technology platform under active development, designed to unify sports facility operations, business management, match experiences, and sports intelligence — connecting the operational side of sports facilities with the experiences of players and organizers.',
  status: 'Active development · evolving product prototype',
  tech: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
  modules: [
    { name: 'Facility OS', description: 'Bookings, availability, facilities, and operations.' },
    { name: 'Business OS', description: 'Business workflows, collections, management, and administration.' },
    { name: 'Match OS', description: 'Matches, tournaments, formats, and scoring.' },
    { name: 'Intelligence OS', description: 'Operational insights and data-driven decisions.' },
  ],
  concepts: [
    'Owner, manager, customer, scorer, and platform administrator roles',
    'Cricket-first architecture with multi-sport potential',
    'Matches linked to bookings or created independently',
    'Knockout, league, group-plus-knockout, and custom tournament formats',
    'Shared match and scoring engine',
    'Standalone venues and external match locations',
  ],
}

export const ecogrid = {
  ...({
    id: 'ecogrid',
    index: '02',
    name: 'EcoGrid AI',
    category: 'Environmental Intelligence / AI / Sustainability',
  } satisfies FeaturedProject),
  tagline: 'Environmental intelligence for urban climate and renewable-energy planning.',
  description:
    'EcoGrid AI is an integrated environmental intelligence prototype exploring how environmental data, satellite imagery, and optimization techniques can support urban climate and renewable-energy planning.',
  status: 'Working prototype',
  link: { label: 'Open live prototype', href: 'https://ecogrid-ew4a.vercel.app/' },
  concepts: [
    'Environmental data integration',
    'Satellite imagery',
    'Geographic and site-level assessment',
    'Climate and weather context',
    'AI-assisted recommendations',
    'Planning and optimization',
    'Feasibility-oriented analysis',
    'Report generation',
  ],
}

export const agentshield = {
  ...({
    id: 'agentshield',
    index: '03',
    name: 'AgentShield',
    category: 'AI Security / Agentic Systems',
  } satisfies FeaturedProject),
  tagline: 'Runtime security for tool-calling AI agents.',
  description:
    'AgentShield explores a drop-in runtime security layer for existing tool-calling AI agents. The concept tracks the provenance of tool arguments and applies deterministic taint and information-flow checks before a tool is executed.',
  coreIdea:
    'Strengthen tool-calling agent security without requiring a complete redesign of the agent architecture.',
  status: 'Concept development · hackathon project',
  context: { event: 'INCURSION 2027 — Rogue Protocol', track: 'AI & Agentic Systems' },
  concepts: [
    'Runtime security',
    'Tool argument provenance',
    'Taint tracking',
    'Information-flow enforcement',
    'Pre-execution allow/block decisions',
    'Compatibility with existing agent architectures — a design goal',
  ],
}

export const featuredProjects: FeaturedProject[] = [khelyug, ecogrid, agentshield]

export type AcademicProject = {
  id: 'sentiment' | 'plagiarism'
  title: string
  category: string
  technology: string
  description: string
  linkedPaper?: boolean
}

// Only the facts provided — no invented datasets, algorithms, or accuracy.
export const academicProjects: AcademicProject[] = [
  {
    id: 'sentiment',
    title: 'Sentiment Analysis System',
    category: 'Academic Project',
    technology: 'Machine Learning, NLP',
    description:
      'An academic project exploring sentiment analysis of social media content, particularly posts on X (formerly Twitter). The research explores text preprocessing, feature extraction, and sentiment classification.',
    linkedPaper: true,
  },
  {
    id: 'plagiarism',
    title: 'Code Plagiarism Detector',
    category: 'Academic Project',
    technology: 'Machine Learning',
    description:
      'An academic project exploring the application of machine learning concepts to identifying similarities and potential plagiarism in source code.',
  },
]

export const research = {
  heading: 'Research beyond the classroom.',
  paper: {
    title: 'Sentiment Analysis on X (Formerly Twitter)',
    author: 'Rajput Sarang Sangram',
    journalShort: 'IJARSCT',
    journal:
      'International Journal of Advanced Research in Science, Communication and Technology (IJARSCT)',
    volume: 'Volume 4, Issue 5',
    date: 'November 2024',
    doi: '10.48175/IJARSCT-22490',
    doiUrl: 'https://doi.org/10.48175/IJARSCT-22490',
    pdfUrl: 'https://ijarsct.co.in/Paper22490.pdf',
    areas: [
      'Machine Learning',
      'Natural Language Processing',
      'Social media sentiment analysis',
      'Text preprocessing',
      'Feature extraction',
      'Sentiment classification',
    ],
    inside: [
      { label: 'Collection', text: 'X API-based tweet collection' },
      {
        label: 'Preprocessing',
        text: 'Tokenization, stopword removal, lemmatization, and text cleaning',
      },
      { label: 'Features', text: 'TF-IDF and word embeddings' },
      { label: 'Models', text: 'Naive Bayes, SVM, LSTM, and BERT' },
      { label: 'Evaluation', text: 'Accuracy, precision, recall, and F1-score' },
    ],
    reportedResult: { model: 'BERT', metric: 'accuracy', value: '85%' },
  },
}

export type Hackathon = {
  name: string
  project: string
  team?: string
  achievement: string
  context: string
  pending?: boolean
  scale: {
    value?: string
    count?: number
    suffix?: string
    label: string
    emphasis?: 'numeric' | 'text'
  }[]
}

export const hackathons: Hackathon[] = [
  {
    name: 'VIT CodeApex 3.0',
    project: 'EcoGrid AI',
    team: 'Nexora',
    achievement: 'Finalist',
    context:
      'From more than 800 initial participants to 104 participants in the hackathon — Team Nexora’s EcoGrid AI reached the finalist stage.',
    scale: [
      { count: 800, suffix: '+', label: 'Initial participants', emphasis: 'numeric' },
      { count: 104, label: 'In the hackathon', emphasis: 'numeric' },
      { value: 'Finalist', label: 'Team Nexora', emphasis: 'text' },
    ],
  },
  {
    name: 'SEVA First Innovation Challenge',
    project: 'EcoGrid AI',
    achievement: 'State-level assessment',
    context:
      'EcoGrid AI progressed to the state-level assessment. The final expo result is pending and has not been announced.',
    pending: true,
    scale: [
      { value: 'State level', label: 'Assessment reached', emphasis: 'text' },
      { value: 'Pending', label: 'Final expo result', emphasis: 'text' },
    ],
  },
]

export type Certification = {
  title: string
  provider: string
  issued: string
  skills: string[]
  credentialId?: string
  // Add a verification URL here when available — rendered as a "Verify" link.
  credentialUrl?: string
}

export const certifications: Certification[] = [
  {
    title: 'Data Structures and Algorithms',
    provider: 'NPTEL',
    issued: 'November 2026',
    skills: ['Data Structures', 'Algorithm Analysis'],
  },
  {
    title: 'Machine Learning using Python',
    provider: 'R3 Systems India Private Limited',
    issued: 'July 2024',
    skills: ['Machine Learning', 'Python'],
  },
  {
    title: 'Introduction to IoT',
    provider: 'Simplilearn',
    issued: 'March 2025',
    skills: [],
    credentialId: '8030247',
  },
  {
    title: 'KLiC Certificate Course in C Programming',
    provider: 'Maharashtra Knowledge Corporation Limited (MKCL)',
    issued: 'May 2023',
    skills: [],
    credentialId: '328080902211282',
  },
]

export const beyond = {
  heading: 'Beyond the screen.',
  intro:
    'Sport, student leadership, and teams have taught me as much as any classroom — how to show up, coordinate, and compete.',
  leadership: {
    kind: 'Leadership',
    title: 'Health & Sports Co-Chair',
    org: 'Young Indians — KKWIEER',
    description:
      'Coordinating health and sports initiatives with the Young Indians chapter at KKWIEER — supporting leadership, student participation, and campus-wide health and sports coordination.',
    themes: ['Leadership', 'Student participation', 'Health & sports coordination'],
  },
  athletics: {
    kind: 'Athletics',
    title: 'District Zonal Athletics',
    description: 'Competed in District Zonal Athletics while pursuing B.Tech.',
  },
  cricket: {
    kind: 'Cricket — Diploma years',
    title: 'College Cricket Team',
    org: 'Guru Gobind Singh Polytechnic College',
    description:
      'Represented the college cricket team through the diploma years.',
    stats: [
      { value: '×2', label: 'Zonal participation' },
      { value: '×1', label: 'Inter-zonal participation' },
    ],
  },
  association: {
    kind: 'Community',
    title: 'Member, Students Association',
    org: 'Guru Gobind Singh Polytechnic College',
    description:
      'Member of the Students Association at Guru Gobind Singh Polytechnic College.',
  },
}

export const contact = {
  heading: "Let's build something meaningful.",
  body: "Have an idea, a project, or an interesting problem worth exploring? I'm always open to meaningful conversations, technology collaborations, and opportunities to create.",
}
