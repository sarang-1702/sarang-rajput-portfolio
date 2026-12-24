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
  lead: 'I am a Computer Engineering student pursuing my B.Tech at K.K. Wagh Institute of Engineering Education and Research — drawn to the seam between software systems, artificial intelligence, and real-world products.',
  paragraphs: [
    'My path began with a Diploma in Computer Engineering and grew into building full digital systems across web software, machine learning, and agentic AI.',
    'I approach engineering from the problem outward — studying how pieces fit together, designing clear architectures, and turning ideas into working prototypes rather than isolated demos.',
    'That systems mindset carries into sports technology through Khelyug — The Sports OS, environmental planning in EcoGrid AI, runtime safety in AgentShield, and academic evaluation engineering in LabTrack.',
    'Outside code, hackathons, athletics, cricket, and student leadership keep me grounded in how teams actually coordinate and show up.',
  ],
  facts: [
    { label: 'Based in', value: 'Maharashtra, India' },
    { label: 'Studying', value: 'B.Tech Computer Engineering · third year' },
    { label: 'Focus', value: 'Software · AI · Agentic systems · Product' },
    { label: 'Building', value: 'Khelyug — The Sports OS' },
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
    highlight: { label: 'SGPA', value: '8.45' },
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
    highlight: { label: 'Final Aggregate', value: '89.83%' },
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
  id: 'software' | 'ai' | 'agentic' | 'systems' | 'product' | 'creative' | 'research'
  title: string
  code: string
  blurb: string
  tone: 'copper' | 'silver' | 'titanium'
  items: string[]
  evidence: { label: string; href: string; note: string }[]
}

// Capability Atlas — strictly tied to verified tools, projects, and research.
// No percentages, scores, or invented proficiency levels.
export const capabilities: CapabilityGroup[] = [
  {
    id: 'software',
    title: 'Software Engineering',
    code: 'SWE',
    blurb: 'Languages and application stacks used to ship complete interfaces and APIs.',
    tone: 'silver',
    items: ['C++', 'Python', 'JavaScript', 'TypeScript', 'C', 'React', 'Next.js', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    evidence: [
      { label: 'Khelyug — The Sports OS', href: '#work', note: 'Next.js · TypeScript · React' },
      { label: 'LabTrack', href: '#work', note: 'React · Express · MySQL' },
      { label: 'Code Plagiarism Detector', href: '#experiments', note: 'Academic study' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Intelligent Systems',
    code: 'AIML',
    blurb: 'Applied machine learning, language processing, and data-driven planning workflows.',
    tone: 'copper',
    items: ['Machine Learning', 'Natural Language Processing', 'LLM-based applications', 'Data analysis', 'Pandas', 'NumPy', 'Scikit-learn'],
    evidence: [
      { label: 'EcoGrid AI', href: '#work', note: 'Environmental intelligence prototype' },
      { label: 'IJARSCT Paper (Nov 2024)', href: '#research', note: 'Sentiment analysis on X' },
      { label: 'R3 Systems Internship', href: '#experience', note: 'Taxi fare prediction' },
    ],
  },
  {
    id: 'agentic',
    title: 'Agentic Systems',
    code: 'AGNT',
    blurb: 'Exploring how tool-calling agents stay grounded, transparent, and bounded at runtime.',
    tone: 'copper',
    items: ['Agentic AI concepts', 'Tool argument provenance', 'Taint & flow enforcement', 'Pre-execution gates', 'Socratic AI guardrails'],
    evidence: [
      { label: 'AgentShield', href: '#work', note: 'Runtime security concept' },
      { label: 'LabTrack', href: '#work', note: 'Declared Socratic AI assistance' },
    ],
  },
  {
    id: 'systems',
    title: 'Systems & Architecture',
    code: 'SYST',
    blurb: 'Clear boundaries, role models, isolated execution, and auditable persistence.',
    tone: 'titanium',
    items: ['Role-based access control', 'Judge0 sandbox isolation', 'Winnowing similarity', 'Shared scoring engines', 'Docker', 'Git / GitHub'],
    evidence: [
      { label: 'LabTrack v1.0.0', href: '#work', note: 'Sandbox · MySQL · Tests' },
      { label: 'Khelyug — The Sports OS', href: '#work', note: '4-OS modular architecture' },
      { label: 'AgentShield', href: '#work', note: 'Trust-boundary design' },
    ],
  },
  {
    id: 'product',
    title: 'Product Thinking',
    code: 'PROD',
    blurb: 'Connecting technical architecture to real operator, learner, and player workflows.',
    tone: 'silver',
    items: ['Multi-role workflows', 'Domain modeling', 'Feasibility planning', 'Rubric & ledger design'],
    evidence: [
      { label: 'Khelyug — The Sports OS', href: '#work', note: 'Facility · Business · Match · Intel' },
      { label: 'EcoGrid AI', href: '#work', note: 'Planning & report generation' },
      { label: 'LabTrack', href: '#work', note: 'Evaluation & moderation' },
    ],
  },
  {
    id: 'creative',
    title: 'Creative Technology',
    code: 'CTEC',
    blurb: 'Spatial storytelling, interactive architecture diagrams, and choreographed web motion.',
    tone: 'titanium',
    items: ['GSAP & ScrollTrigger', 'Motion', 'Lenis', 'Three.js / R3F', 'VS Code', 'Google Antigravity'],
    evidence: [
      { label: 'Khelyug — The Sports OS', href: '#work', note: 'GSAP · Framer Motion' },
      { label: 'Portfolio Exhibition', href: '#top', note: 'WebGL chrome sculpture' },
    ],
  },
  {
    id: 'research',
    title: 'Research & Experimentation',
    code: 'RSRH',
    blurb: 'Structured problem framing, text preprocessing, evaluation, and technical writing.',
    tone: 'copper',
    items: ['Text preprocessing', 'Feature extraction', 'Sentiment classification', 'Data Structures & Algorithms', 'Playwright & Node.js tests'],
    evidence: [
      { label: 'IJARSCT Paper', href: '#research', note: 'DOI 10.48175/IJARSCT-22490' },
      { label: 'SIH Cattle Breed Recognition', href: '#experiments', note: 'Previous-year SIH project' },
      { label: 'NPTEL DSA', href: '#achievements', note: 'Certification · Nov 2026' },
    ],
  },
]

export type FeaturedProject = {
  id: 'khelyug' | 'ecogrid' | 'agentshield' | 'labtrack'
  index: string
  name: string
  category: string
}

export type CaseStudySection = {
  id: string
  title: string
  body?: string
  items?: string[]
  note?: string
}

export type CaseStudy = {
  projectId: FeaturedProject['id']
  index: string
  name: string
  category: string
  status: string
  summary: string
  sections: CaseStudySection[]
  stack: string[]
  links: { label: string; href: string }[]
}

export const khelyug = {
  ...({
    id: 'khelyug',
    index: '01',
    name: 'Khelyug — The Sports OS',
    category: 'Sports Technology / The Sports OS',
  } satisfies FeaturedProject),
  tagline: 'The Sports OS — one operating system for the whole sporting experience.',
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

export const labtrack = {
  ...({
    id: 'labtrack',
    index: '04',
    name: 'LabTrack',
    category: 'Academic Engineering / DSA Evaluation Platform',
  } satisfies FeaturedProject),
  tagline: 'Integrated DSA assignment and evaluation platform with responsible AI assistance.',
  description:
    'LabTrack combines role-based assignment workflows, sandboxed code execution via Judge0, structured similarity review, multi-component rubric scoring, and optional Socratic generative AI assistance — engineered with MySQL persistence and auditability.',
  status: 'v1.0.0 completed',
  tech: [
    'React',
    'Vite',
    'Tailwind CSS',
    'Node.js',
    'Express',
    'MySQL',
    'Judge0',
    'Node.js tests',
    'Playwright',
    'Docker',
  ],
  highlights: [
    'Student & teacher auth with role-based access control',
    'Judge0 sandbox execution — isolated from host process',
    'Winnowing token similarity with boilerplate suppression',
    'Multi-component rubric scoring & moderation ledgers',
    'Constructive AI-use declarations & conceptual logic defense',
    'Optional Socratic AI guidance with rate limits & attribution',
  ],
  boundaryNote:
    'The faculty-registration prototype is a separate vanilla localStorage demo using demo data and is not integrated with the authenticated MySQL application. LabTrack does not perform AI detection.',
  pipeline: [
    {
      step: '01',
      label: 'Assignment & Workspace',
      detail: 'Role-gated student dashboard, code workspace, annotations, and AI-use declaration.',
    },
    {
      step: '02',
      label: 'Judge0 Sandbox',
      detail: 'Student code executes inside an isolated Judge0 container — never in the host app process.',
    },
    {
      step: '03',
      label: 'Similarity & Defense',
      detail: 'Structure-aware token winnowing with boilerplate suppression and conceptual logic defense.',
    },
    {
      step: '04',
      label: 'Rubric & Ledger',
      detail: 'Multi-component scoring, provisional marks, cohort histograms, RFC 4180 CSV & print ledgers.',
    },
  ],
  safeguards: [
    {
      title: 'Execution isolation',
      detail: 'Untrusted submissions execute exclusively in the Judge0 sandbox rather than the Node.js host process.',
    },
    {
      title: 'Pedagogical AI guardrails',
      detail: 'Optional declared generative AI assistance enforces Socratic hints, rate limiting, and explicit attribution — not automated AI detection.',
    },
    {
      title: 'Persistence & auditability',
      detail: 'Authenticated platform state, submission history, and rubrics persist in MySQL with release hardening, Node.js tests, and Playwright checks.',
    },
    {
      title: 'Prototype boundary',
      detail: 'A separate vanilla faculty-registration prototype uses localStorage and demo data and is not wired into the authenticated application.',
    },
  ],
}

export const featuredProjects: FeaturedProject[] = [khelyug, ecogrid, agentshield, labtrack]

export const projectCaseStudies: Record<FeaturedProject['id'], CaseStudy> = {
  khelyug: {
    projectId: 'khelyug',
    index: '01',
    name: 'Khelyug — The Sports OS',
    category: 'Sports Technology / The Sports OS',
    status: khelyug.status,
    summary: khelyug.description,
    stack: khelyug.tech,
    links: [],
    sections: [
      {
        id: 'problem',
        title: 'Problem',
        body: 'Sports facilities, business operations, match scheduling, and scoring workflows frequently live in disconnected tools. Khelyug — The Sports OS explores unifying the operator and player experience inside one coherent system.',
      },
      {
        id: 'approach',
        title: 'Concept & Approach',
        body: 'The platform is structured into four interconnected operating layers — Facility OS, Business OS, Match OS, and Intelligence OS — designed cricket-first with multi-sport extensibility.',
      },
      {
        id: 'architecture',
        title: 'System Architecture',
        items: [
          'Facility OS: bookings, availability, venue management, and day-to-day operations.',
          'Business OS: collections, administrative workflows, and business management.',
          'Match OS: knockout, league, group-plus-knockout, and custom tournament formats with a shared scoring engine.',
          'Intelligence OS: operational insights supporting data-driven venue and match decisions.',
        ],
      },
      {
        id: 'implementation',
        title: 'Implementation & Roles',
        items: [
          'Role-aware design covering owner, manager, customer, scorer, and platform administrator views.',
          'Supports matches linked directly to venue bookings or created independently at standalone locations.',
          'Interface prototypes built with Next.js, TypeScript, React, Tailwind CSS, GSAP, and Framer Motion.',
        ],
      },
      {
        id: 'decisions',
        title: 'Technical Decisions & Trade-offs',
        items: [
          'Cricket-first domain model validates complex ball-by-ball scoring before broadening to additional sports.',
          'Shared scoring engine avoids duplicating state logic across booking-linked and external matches.',
        ],
      },
      {
        id: 'status',
        title: 'Status & Lessons',
        body: 'Active development as an evolving product prototype. No public deployment URL, user metrics, or external adoption claims are attached at this stage.',
      },
    ],
  },
  ecogrid: {
    projectId: 'ecogrid',
    index: '02',
    name: 'EcoGrid AI',
    category: 'Environmental Intelligence / AI / Sustainability',
    status: ecogrid.status,
    summary: ecogrid.description,
    stack: [],
    links: [{ label: ecogrid.link.label, href: ecogrid.link.href }],
    sections: [
      {
        id: 'problem',
        title: 'Problem',
        body: 'Urban climate and renewable-energy planning require combining fragmented environmental, weather, and spatial signals before site feasibility can be evaluated.',
      },
      {
        id: 'approach',
        title: 'Concept & Approach',
        body: 'EcoGrid AI brings environmental data inputs, satellite imagery context, and planning-oriented optimization together into one feasibility workflow.',
      },
      {
        id: 'architecture',
        title: 'Architecture & Data Flow',
        items: [
          'Inputs: environmental datasets, weather/climate context, and satellite imagery.',
          'Spatial assessment: geographic and site-level evaluation layered across target zones.',
          'Intelligence & optimization: AI-assisted recommendations and planning-oriented analysis.',
          'Outputs: feasibility-oriented assessments and structured report generation.',
        ],
      },
      {
        id: 'implementation',
        title: 'Implemented Modules',
        items: ecogrid.concepts,
      },
      {
        id: 'decisions',
        title: 'Engineering Trade-offs',
        body: 'Designed as an integrated decision-support prototype rather than claiming live grid control or real-time sensor telemetry. The portfolio preview overlay is explicitly illustrative.',
      },
      {
        id: 'status',
        title: 'Status & Outcome',
        body: 'Working prototype with a live demonstration available. No external customer, revenue, or commercial validation claims are made.',
      },
    ],
  },
  agentshield: {
    projectId: 'agentshield',
    index: '03',
    name: 'AgentShield',
    category: 'AI Security / Agentic Systems',
    status: agentshield.status,
    summary: agentshield.description,
    stack: [],
    links: [],
    sections: [
      {
        id: 'problem',
        title: 'Problem',
        body: 'Tool-calling AI agents can inadvertently pass untrusted content (such as text scraped from external web pages) into sensitive tool arguments, creating indirect prompt-injection and data-exfiltration risk.',
      },
      {
        id: 'approach',
        title: 'Concept & Approach',
        body: 'Place a lightweight, drop-in runtime security boundary in front of tool execution to enforce deterministic checks without redesigning the core agent architecture.',
      },
      {
        id: 'architecture',
        title: 'Runtime Architecture',
        items: [
          'Trust boundary: distinguishes trusted user prompt provenance from untrusted external context.',
          'Provenance tracking: tags tool arguments according to origin before invocation.',
          'Taint & information-flow enforcement: evaluates whether tainted values cross into sensitive tool parameters.',
          'Deterministic pre-execution gate: returns allow or block prior to executing the tool.',
        ],
      },
      {
        id: 'mvp',
        title: 'MVP Scope & Limitations',
        items: [
          'Concept developed for INCURSION 2027 — Rogue Protocol (AI & Agentic Systems track).',
          'Focuses on deterministic pre-execution allow/block checks and compatibility with existing agent designs.',
          'Human-in-the-loop approval workflows, production benchmarks, and deployment integrations are not claimed as completed.',
        ],
      },
      {
        id: 'status',
        title: 'Status & Lessons',
        body: 'Concept development stage (hackathon project). The interactive pipeline in the exhibition illustrates the trust-boundary flow conceptually rather than showing live runtime logs.',
      },
    ],
  },
  labtrack: {
    projectId: 'labtrack',
    index: '04',
    name: 'LabTrack',
    category: 'Academic Engineering / DSA Evaluation Platform',
    status: labtrack.status,
    summary: labtrack.description,
    stack: labtrack.tech,
    links: [],
    sections: [
      {
        id: 'problem',
        title: 'Problem',
        body: 'Managing data-structures-and-algorithms assignments at course scale involves disconnected workflows for code execution, similarity triage, rubric grading, auditability, and responsible AI use.',
      },
      {
        id: 'approach',
        title: 'Concept & Approach',
        body: 'Unify assignment delivery, sandboxed code execution, constructive AI-use declarations, winnowing similarity reviews, and rubric-based moderation inside one role-based academic platform.',
      },
      {
        id: 'architecture',
        title: 'System Architecture',
        items: [
          'Frontend: React, Vite, and Tailwind CSS powering teacher dashboards, evaluation workbenches, and student code workspaces.',
          'Backend & Persistence: Node.js and Express API backed by MySQL for authenticated accounts, assignments, submissions, rubrics, and history.',
          'Execution Boundary: Judge0 sandbox executes student code in isolation — never inside the host application process.',
          'Verification & Packaging: Node.js tests, Playwright end-to-end checks, and Docker containerization.',
        ],
      },
      {
        id: 'implementation',
        title: 'Implemented Capabilities (v1.0.0)',
        items: [
          'Student and teacher authentication with role-based access control.',
          'Teacher assignment management and student assignment dashboard.',
          'Code workspace with Judge0 sandbox execution, code annotations, and submission history.',
          'Constructive AI-use declarations and conceptual logic defense.',
          'Structure-aware token-based similarity reviews using winnowing and boilerplate suppression.',
          'Teacher evaluation workbench with multi-component rubric scoring, provisional marks, and student scorecards.',
          'Cohort analytics, score distribution histograms, RFC 4180 CSV exports, and print-ready moderation ledgers.',
          'Optional declared generative AI assistance with Socratic pedagogical guardrails, rate limiting, and explicit attribution.',
        ],
      },
      {
        id: 'decisions',
        title: 'Engineering Decisions & Boundaries',
        items: [
          'Executing submissions in Judge0 isolates untrusted code from the host Node.js/Express process.',
          'AI guidance emphasizes Socratic scaffolding and transparent declaration rather than claiming automated AI detection.',
          'A separate vanilla faculty-registration prototype uses localStorage and demo data and is intentionally NOT integrated with the authenticated MySQL platform.',
        ],
      },
      {
        id: 'status',
        title: 'Status & Outcome',
        body: 'v1.0.0 completed with auditability, release hardening, automated Node.js tests, and Playwright verification. No user counts, institutional deployment, or commercial validation claims are made.',
      },
    ],
  },
}

export type ArchiveProject = {
  id: 'emergency' | 'cattle' | 'sentiment' | 'plagiarism'
  title: string
  subtitle?: string
  category: string
  group: 'research-ml' | 'systems-applied'
  statusLabel: string
  technology?: string
  description: string
  motif: 'pashunet' | 'emergency' | 'sentiment' | 'plagiarism'
  linkedPaper?: boolean
  note?: string
  tags?: string[]
  links?: { label: string; href: string }[]
}

// Secondary archive entries — consolidated SIH Cattle Breed Recognition into PashuNet.
// Only verified facts and user-confirmed descriptions; no fabricated metrics, rankings, or deployments.
export const archiveProjects: ArchiveProject[] = [
  {
    id: 'cattle',
    title: 'PashuNet',
    subtitle: 'AI-Based Livestock Assessment',
    category: 'Agriculture, FoodTech & Rural Development · SIH25005',
    group: 'research-ml',
    statusLabel: 'SIH 2025 · PROPOSED SOLUTION',
    description:
      'PashuNet is a proposed AI-powered livestock assessment solution designed to modernize the classification of cattle and buffaloes through smartphone-based image analysis. The concept combines computer vision-based animal classification and physical-trait assessment with AR-assisted image capture guidance, explainable trait indicators, multilingual access and offline-friendly field workflows. It also proposes integration with the Bharat Pashudhan ecosystem to support more consistent livestock assessment.',
    motif: 'pashunet',
    tags: [
      'Computer Vision',
      'AR Capture Guide',
      'Explainable Traits',
      'Multilingual',
      'Offline-Friendly',
      'Bharat Pashudhan (Proposed)',
    ],
    note: 'Consolidated from the earlier SIH Cattle Breed Recognition archive entry. Proposed concept for Smart India Hackathon 2025 (SIH25005) — not a deployed or officially integrated product.',
  },
  {
    id: 'emergency',
    title: 'Smart Emergency Command Center',
    category: 'Intelligent Systems · Algorithmic Coordination',
    group: 'systems-applied',
    statusLabel: 'INTERACTIVE PROTOTYPE',
    description:
      'Smart Emergency Command Center is an interactive prototype exploring how intelligent systems and algorithmic decision-making can support coordinated emergency response. Its command-center concept brings together emergency information, priority-driven request handling and resource-allocation workflows, using graph-based operations and structured data management to model response coordination.',
    motif: 'emergency',
    tags: [
      'Priority Dispatch',
      'Graph-Based Operations',
      'Resource Allocation',
      'Structured Data',
    ],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/sarang-1702/smart-emergency-command-center/tree/main',
      },
      {
        label: 'Live prototype',
        href: 'https://smart-emergency-command-center.vercel.app/',
      },
    ],
    note: 'Interactive prototype modeling coordinated emergency response — no real-world emergency-service deployment or live operations claimed.',
  },
  {
    id: 'sentiment',
    title: 'Sentiment Analysis System',
    category: 'Academic Project · Research-Linked',
    group: 'research-ml',
    statusLabel: 'IJARSCT · NOV 2024',
    technology: 'Machine Learning, NLP',
    description:
      'An academic project exploring sentiment analysis of social media content, particularly posts on X (formerly Twitter). The research explores text preprocessing, feature extraction, and sentiment classification.',
    motif: 'sentiment',
    linkedPaper: true,
    note: 'Sentiment Analysis on X (Formerly Twitter) — IJARSCT, November 2024 · DOI: 10.48175/IJARSCT-22490',
  },
  {
    id: 'plagiarism',
    title: 'Code Plagiarism Detector',
    category: 'Academic Project',
    group: 'systems-applied',
    statusLabel: 'ACADEMIC STUDY',
    technology: 'Machine Learning',
    description:
      'An academic project exploring the application of machine learning concepts to identifying similarities and potential plagiarism in source code.',
    motif: 'plagiarism',
  },
]

export type AcademicProject = {
  id: 'sentiment' | 'plagiarism'
  title: string
  category: string
  technology: string
  description: string
  linkedPaper?: boolean
}

// Kept for backward compatibility if referenced elsewhere.
export const academicProjects: AcademicProject[] = archiveProjects
  .filter((item): item is ArchiveProject & { id: 'sentiment' | 'plagiarism'; technology: string } =>
    item.id === 'sentiment' || item.id === 'plagiarism',
  )
  .map(({ id, title, category, technology, description, linkedPaper }) => ({
    id,
    title,
    category,
    technology,
    description,
    linkedPaper,
  }))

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

export const milestones = [
  { period: '2024', label: 'Published Research', detail: 'IJARSCT Vol. 4, Issue 5 — Sentiment Analysis on X' },
  { period: '2024', label: 'Industry Internship', detail: 'R3 Systems India — ML Student Intern (45 days)' },
  { period: '2025', label: 'Diploma Completed', detail: 'Computer Engineering — GGSP Nashik' },
  { period: '2025–28', label: 'B.Tech & Leadership', detail: 'KKWIEER · Health & Sports Co-Chair, Yi' },
  { period: 'v1.0.0', label: 'LabTrack Completed', detail: 'DSA evaluation platform with Judge0 & MySQL' },
  { period: 'Active', label: 'Khelyug — The Sports OS', detail: '4-module sports technology ecosystem' },
] as const

export const contact = {
  heading: 'Bring a problem worth solving.',
  body: "If you are working on a thoughtful software system, an AI or agentic engineering problem, a research question, or a sports-tech idea, I'd be glad to hear about it.",
}
