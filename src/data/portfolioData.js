export const CHAPTERS = [
  { id: 'introduction', num: '01', short: 'INTRO', title: 'CHAPTER 01 — INTRODUCTION' },
  { id: 'experimentation', num: '02', short: 'PLAYGROUND', title: 'CHAPTER 02 — EXPERIMENTATION' },
  { id: 'selected-works', num: '03', short: 'WORKS', title: 'CHAPTER 03 — SELECTED WORKS' },
  { id: 'my-story', num: '04', short: 'STORY', title: 'CHAPTER 04 — MY STORY' },
  { id: 'technology', num: '05', short: 'SYSTEM', title: 'CHAPTER 05 — TECHNOLOGY' },
  { id: 'contact', num: '06', short: 'CONTACT', title: 'CHAPTER 06 — CONTACT' },
]

export const PROFILE = {
  brand: 'ARYA®',
  name: 'Arya Shafa Akbar',
  firstName: 'Arya',
  role: 'Developer / Digital Creator',
  creativeDirection: 'DESIGNING THE UNEXPECTED.',
  location: 'Magelang, Central Java, Indonesia',
  shortLocation: 'Magelang, Indonesia',
  coordinates: '7.4797° S, 110.2177° E',
  education: 'SMK Negeri 2 Magelang',
  major: 'Pengembangan Perangkat Lunak dan Gim (PPLG)',
  status: 'BUILDING SOMETHING',
  photoUrl: null,
  liveSystem: [
    { label: 'BASED IN', value: 'MAGELANG, ID' },
    { label: 'DISCIPLINE', value: 'DEVELOPMENT' },
    { label: 'STATUS', value: 'BUILDING SOMETHING' },
    { label: 'YEAR', value: '2026' },
  ],
  focusAreas: [
    'Web Development',
    'Frontend Architecture',
    'Backend Systems',
    'Interactive Typography',
    'UI/UX Design',
  ],
  hero: {
    headlineLines: ['NOT JUST', 'ANOTHER', 'DEVELOPER.'],
    subheadline:
      'I build digital experiences, explore ideas, and turn complex problems into meaningful products.',
  },
  about: {
    headline: "I'M NOT HERE TO FOLLOW THE PATTERN.",
    description:
      "I'm a developer who believes technology is more than just writing code. It's a way to explore possibilities, solve problems, and create experiences that people can actually use.",
    secondary:
      'Rooted in Swiss-inspired clarity and contemporary digital engineering, I bridge experimental visual direction with dependable full-stack architecture — from relational data modeling to tactile, high-craft interfaces.',
  },
  principles: [
    {
      index: '01',
      title: 'Stay Curious.',
      note: 'Treat every blank editor as an open laboratory — question defaults, inspect how systems behave, and learn by building.',
    },
    {
      index: '02',
      title: 'Build With Purpose.',
      note: 'Good engineering solves real problems for real people, from dealership ledgers in MokasCore to community hubs in eMasjid.',
    },
    {
      index: '03',
      title: 'Think Beyond Limits.',
      note: 'Refuse flat templates. Combine Swiss typographic discipline, interaction design, and creative technology into something memorable.',
    },
    {
      index: '04',
      title: 'Never Stop Exploring.',
      note: 'Every experiment leaves a trail — document what works, refine what breaks, and carry the craft forward into the next build.',
    },
  ],
  contact: {
    headlineLines: ["LET'S MAKE", 'SOMETHING', 'MATTER.'],
    subheadline:
      'Open for creative web builds, full-stack engineering collaborations, and ambitious digital experiments.',
    email: 'aryashafaakbar@gmail.com',
    emailIsPlaceholder: false,
    githubDisplay: 'github.com/aryahags',
    githubUrl: 'https://github.com/aryahags',
    instagramDisplay: '@aryahags',
    instagramUrl: 'https://instagram.com/aryahags',
    instagramIsPlaceholder: false,
  },
  footer: {
    brand: 'ARYA®',
    lines: ['DESIGNED WITH CURIOSITY.', 'BUILT WITH PURPOSE.'],
  },
}

export const SYSTEM_MESSAGES = [
  'SYS // DESIGNING THE UNEXPECTED.',
  'SYS // MAGELANG STUDIO ONLINE — 7.4797° S',
  'SYS // PRESS ⌘K FOR COMMAND INTERFACE',
  'SYS // TYPE "ARYA" TO TRIGGER VISUAL OVERRIDE',
  'SYS // CTRL+` LAUNCHES ARYA® DIGITAL TERMINAL',
]

export const PROJECTS = [
  {
    id: 'mokascore',
    index: '01',
    exhibitionCode: '001',
    name: 'MOKASCORE',
    subtitle: 'Motorcycle Business Management System',
    category: 'Full-Stack Business System',
    year: '2026',
    role: 'Full-Stack & System Architecture',
    featured: true,
    description:
      'An end-to-end operational platform designed for pre-owned motorcycle dealerships — managing unit inventory, acquisition & reconditioning costs, booking, sales invoicing, and role-based profit analytics.',
    highlights: [
      'Vehicle unit lifecycle tracking from supplier purchase, inspection, and workshop service to sale',
      'Automated capital composition & margin estimation factoring repair and administrative expenses',
      'Role-based access control (superadmin, admin, owner) with audit logs and public QR unit specs',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Recharts', 'Vite'],
    liveUrl: '',
    repoUrl: 'https://github.com/aryahags',
    repoIsPlaceholder: true,
    caseStudy: {
      introduction:
        'MokasCore is an integrated dealership operations system built to replace fragmented spreadsheets in pre-owned motorcycle showrooms with a single structured workflow.',
      problemStatement:
        'Used motorcycle dealerships routinely track purchase prices, workshop repair bills, document administration (STNK/BPKB), customer bookings, and final sales across disconnected notes — making true net profit per unit difficult to verify accurately.',
      objectives: [
        'Model the complete vehicle lifecycle from supplier acquisition and incoming quality inspection through service, booking, and handover.',
        'Compute capital composition and estimated vs. actual profit margins per unit automatically.',
        'Enforce role-based permissions separating system administration (superadmin/admin) from showroom operations (owner).',
        'Provide a public QR specification view so buyers can inspect unit details without exposing internal financial margins.',
      ],
      processSteps: [
        {
          phase: '01 / Domain Mapping',
          title: 'Dealership Workflow & Role Modeling',
          detail:
            'Mapped real showroom operations into dedicated modules: Inventory, Purchase, Inspection, Service & Workshop, Customer Booking, Sales & Cashier, Finance, Reports, and Audit Log.',
        },
        {
          phase: '02 / Data & Auth',
          title: 'Supabase Schema & Safe Local Fallback',
          detail:
            'Structured relational tables in Supabase PostgreSQL with route-level role protection (ProtectedRoute) and an automatic local demo fallback when environment credentials are absent.',
        },
        {
          phase: '03 / Calculation & Export',
          title: 'Business Logic & Document Generation',
          detail:
            'Implemented verifiable business logic tests covering capital calculation, aging stock, and role checks, paired with jsPDF invoice export and QR tag generation.',
        },
      ],
      implementationDetails: [
        'Protected routing separating owner operational modules from superadmin/admin account management.',
        'Interactive analytics visualizations powered by Recharts for cashflow and category profit breakdowns.',
        'Printable PDF reports and invoices built with jsPDF and jspdf-autotable, plus QR codes via qrcode.react.',
        'Dedicated unit logic test suite (business_logic.test.cjs) validating margin, stock aging, and role guards.',
      ],
      outcome:
        'Delivered a cohesive, testable React + TypeScript + Supabase operational platform covering twelve interconnected showroom modules and a public QR unit inspection experience.',
      views: [
        {
          id: 'primary',
          label: 'Showroom Dashboard',
          caption: 'Live unit inventory status, margin overview, and recent vehicle ledger.',
        },
        {
          id: 'secondary',
          label: 'Profit Analytics',
          caption: 'Category-level breakdown deducting reconditioning and document fees per unit.',
        },
        {
          id: 'qr',
          label: 'Public QR Spec',
          caption: 'Customer-facing unit card hiding internal purchase costs and dealer margins.',
        },
      ],
    },
  },
  {
    id: 'emasjid',
    index: '02',
    exhibitionCode: '002',
    name: 'EMASJID',
    subtitle: 'Mosque Management Platform',
    category: 'Community & CMS Platform',
    year: '2025',
    role: 'Web Developer & Theme Contributor (PKL)',
    featured: false,
    description:
      'A transparent digital hub for mosque communities featuring automated daily prayer & sunrise schedules, donation tracking, community programs, news, photo galleries, articles, and an integrated admin CMS.',
    highlights: [
      'Automated daily prayer & sunrise (Syuruq) schedule module for community visitors',
      'Incoming donation tracking ledger paired with transparent campaign progress',
      'Admin CMS for recording donations and publishing news, programs, articles, and galleries',
    ],
    techStack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML', 'CSS'],
    liveUrl: '',
    repoUrl: 'https://github.com/aryahags',
    repoIsPlaceholder: true,
    caseStudy: {
      introduction:
        'eMasjid brings mosque announcements, prayer schedules, community activities, and financial transparency into an accessible web portal backed by a practical administrator console.',
      problemStatement:
        'Community members often rely on physical notice boards or scattered chat messages for prayer times, upcoming kajian programs, and infaq updates, while mosque administrators need a simple way to keep records updated.',
      objectives: [
        'Present daily prayer times, sunrise schedule, programs, news, articles, and photo galleries in a clean public portal.',
        'Give administrators (takmir) a straightforward backend panel to record incoming donations and publish new content.',
        'Support modular theming so individual mosques can adopt a clear, readable visual identity.',
      ],
      processSteps: [
        {
          phase: '01 / Requirements',
          title: 'Visitor & Admin Feature Separation',
          detail:
            'Defined clear boundaries between public community modules (prayer schedule, donation list, programs, news, gallery, articles) and internal admin workflows.',
        },
        {
          phase: '02 / Server & Schema',
          title: 'PHP & MySQL Module Integration',
          detail:
            'Connected relational MySQL tables for donations, articles, programs, and regional prayer data using server-rendered PHP views and AJAX location helpers.',
        },
        {
          phase: '03 / PKL Theme Study',
          title: 'Custom Theme Exploration',
          detail:
            'Studied eMasjid theme structure during PKL internship to craft cleaner responsive layouts with Bootstrap and vanilla JavaScript.',
        },
      ],
      implementationDetails: [
        'Automated prayer and sunrise schedule display tuned for regional mosque timekeeping.',
        'Admin ledger module for logging incoming infaq/donations and updating campaign statuses.',
        'Unified CMS workflow to publish articles, community programs, news updates, and gallery albums.',
        'Modular theme structure explored and refined during Praktik Kerja Lapangan (PKL).',
      ],
      outcome:
        'Produced a structured community information portal and strengthened practical PHP, MySQL, and theme-architecture skills in a real industry internship context.',
      views: [
        {
          id: 'primary',
          label: 'Community Portal',
          caption: 'Automated daily prayer schedule, infaq progress, and active programs.',
        },
        {
          id: 'secondary',
          label: 'Takmir Admin CMS',
          caption: 'Console for recording incoming donations and publishing articles or galleries.',
        },
      ],
    },
  },
  {
    id: 'personal-portfolio',
    index: '03',
    exhibitionCode: '003',
    name: 'ARYA PORTFOLIO',
    subtitle: 'Personal Digital Experience',
    category: 'Editorial Web Experience',
    year: '2026',
    role: 'Creative Developer & UI/UX Designer',
    featured: false,
    description:
      'An experimental Swiss brutalist digital exhibition for Arya Shafa Akbar — uniting WebGL spatial sculpture, kinetic typography playground, living canvas atmospheres, an OS command palette, and an interactive tech constellation.',
    highlights: [
      'Experimental Swiss grid discipline paired with Three.js procedural sculpture & interactive playground',
      'Keyboard-first CMD/CTRL+K OS Command Palette and interactive ARYA® Digital Terminal',
      'Theme switching, sound synthesis (opt-in), reduced-motion controls, and secret Unknown Mode',
    ],
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'Vite'],
    liveUrl: '',
    repoUrl: 'https://github.com/aryahags/arya-portfolio',
    repoIsPlaceholder: true,
    caseStudy: {
      introduction:
        'Designed and engineered as a signature digital exhibition for Arya Shafa Akbar — proving that Swiss typographic discipline and experimental creative coding can coexist without sacrificing clarity or speed.',
      problemStatement:
        'Standard developer portfolios often feel like interchangeable static templates that fail to demonstrate interactive engineering depth or personal design sensibility.',
      objectives: [
        'Preserve Swiss editorial legibility and paper-and-ink contrast while introducing responsive 3D, kinetic typography, and generative canvas layers.',
        'Offer power-user exploration tools (Command Palette and Digital Terminal) alongside effortless visual storytelling.',
        'Respect accessibility and device constraints with user-controlled motion, sound, and responsive layouts.',
      ],
      processSteps: [
        {
          phase: '01 / Foundation',
          title: 'Swiss Grid & Brutalist Typographic System',
          detail:
            'Established strict hairlines, oversized Manrope display typography, JetBrains Mono technical metadata, and Electric Orange accents across Paper White and Obsidian environments.',
        },
        {
          phase: '02 / Spatial & Playground Layer',
          title: 'Three.js Sculpture & Interactive Lab',
          detail:
            'Engineered a section-aware 2D generative environment, an interactive Three.js PBR sculpture, and a cursor-reactive Digital Playground.',
        },
        {
          phase: '03 / Interaction OS',
          title: 'Command Interface, Terminal & Constellation',
          detail:
            'Built a CMD+K palette, Web Audio synthesizer, interactive tech constellation graph, expandable journey archive, and secret Unknown Mode.',
        },
      ],
      implementationDetails: [
        'Zero-dependency Web Audio API procedural sound engine defaulting strictly to OFF.',
        'IntersectionObserver-driven chapter storytelling across six distinct narrative chapters.',
        'Client-side printable and downloadable HTML Curriculum Vitae generator.',
        'Chunk-split Vite build separating Three.js and Framer Motion vendors for fast initial paint.',
      ],
      outcome:
        'Created an interactive personal web platform that serves both as a credible engineering showcase and an experimental creative playground.',
      views: [
        {
          id: 'primary',
          label: 'Paper Editorial',
          caption: 'Paper White #F3F1EC surface with Electric Orange #FF5733 accents and tactile grain.',
        },
        {
          id: 'secondary',
          label: 'Obsidian Brutalist',
          caption: 'High-contrast #101010 obsidian exhibition view with architectural telemetry.',
        },
      ],
    },
  },
]

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Development',
    subtitle: 'Interface Architecture & Motion',
    description:
      'Crafting accessible, responsive, and typographically crisp user interfaces with strong component discipline.',
    items: [
      { name: 'HTML', level: 'Semantic Markup', iconKey: 'html' },
      { name: 'CSS', level: 'Grid & Layout Systems', iconKey: 'css' },
      { name: 'Tailwind CSS', level: 'Utility Design Systems', iconKey: 'tailwind' },
      { name: 'Bootstrap', level: 'Rapid UI Systems', iconKey: 'bootstrap' },
      { name: 'React', level: 'Component Architecture', iconKey: 'react' },
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Development',
    subtitle: 'APIs, Server Logic & Auth',
    description:
      'Building structured server workflows, authentication guards, and reliable application logic.',
    items: [
      { name: 'Node.js', level: 'Runtime & Tooling', iconKey: 'nodejs' },
      { name: 'PHP', level: 'Server-Side Apps', iconKey: 'php' },
      { name: 'Supabase', level: 'Auth & BaaS Platform', iconKey: 'supabase' },
    ],
  },
  {
    id: 'database',
    index: '03',
    title: 'Database',
    subtitle: 'Relational Schema & Queries',
    description:
      'Modeling normalized schemas, ledgers, and clean data relationships for business and community apps.',
    items: [
      { name: 'MySQL', level: 'Relational Databases', iconKey: 'mysql' },
      { name: 'PostgreSQL', level: 'Supabase Postgres', iconKey: 'postgresql' },
    ],
  },
  {
    id: 'languages',
    index: '04',
    title: 'Programming Languages',
    subtitle: 'Core Syntax & Type Safety',
    description:
      'Writing expressive frontend, backend, and query logic across dynamic and typed languages.',
    items: [
      { name: 'JavaScript', level: 'ES6+ & DOM Logic', iconKey: 'javascript' },
      { name: 'TypeScript', level: 'Typed App Architecture', iconKey: 'typescript' },
      { name: 'SQL', level: 'Relational Queries', iconKey: 'sql' },
    ],
  },
  {
    id: 'dev-tools',
    index: '05',
    title: 'Development Tools',
    subtitle: 'Versioning, Build & Workflow',
    description:
      'Shipping code cleanly with version control, fast bundlers, and structured editor workflows.',
    items: [
      { name: 'Git', level: 'Version Control', iconKey: 'git' },
      { name: 'GitHub', level: 'Code Collaboration', iconKey: 'github' },
      { name: 'VS Code', level: 'Primary IDE', iconKey: 'vscode' },
      { name: 'Vite', level: 'Fast Build Tooling', iconKey: 'vite' },
    ],
  },
  {
    id: 'design-tools',
    index: '06',
    title: 'Design Tools',
    subtitle: 'Wireframes & Visual Craft',
    description:
      'Translating ideas into structured grid layouts, tokens, and interactive prototypes before code.',
    items: [{ name: 'Figma', level: 'UI/UX Prototyping', iconKey: 'figma' }],
  },
]

export const CONSTELLATION_CATEGORIES = [
  { id: 'all', label: 'All Nodes' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'languages', label: 'Languages' },
  { id: 'dev-tools', label: 'Dev Tools' },
  { id: 'design-tools', label: 'Design' },
]

export const CONSTELLATION_NODES = [
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    iconKey: 'react',
    x: 24,
    y: 28,
    summary: 'Component-driven UI library used as the primary frontend engine for MokasCore and this portfolio.',
    related: ['typescript', 'javascript', 'tailwind', 'vite', 'supabase'],
    projects: ['mokascore', 'personal-portfolio'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    iconKey: 'tailwind',
    x: 14,
    y: 50,
    summary: 'Utility-first CSS architecture enabling strict Swiss spacing tokens, dark mode, and responsive grids.',
    related: ['css', 'react', 'vite', 'figma'],
    projects: ['mokascore', 'personal-portfolio'],
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    iconKey: 'html',
    x: 10,
    y: 18,
    summary: 'Accessible semantic document structure forming the foundation of every web interface.',
    related: ['css', 'javascript', 'bootstrap'],
    projects: ['emasjid', 'personal-portfolio'],
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    iconKey: 'css',
    x: 26,
    y: 12,
    summary: 'Custom properties, Flexbox, CSS Grid, and hardware-accelerated transitions for tactile UI craft.',
    related: ['html', 'tailwind', 'bootstrap'],
    projects: ['emasjid', 'personal-portfolio'],
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    iconKey: 'bootstrap',
    x: 18,
    y: 74,
    summary: 'Responsive layout and UI component framework used in community portals and rapid theme builds.',
    related: ['html', 'css', 'php', 'javascript'],
    projects: ['emasjid'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages',
    categoryLabel: 'Programming Languages',
    iconKey: 'javascript',
    x: 43,
    y: 24,
    summary: 'Core browser and runtime language powering interactive DOM logic, Canvas graphics, and Three.js.',
    related: ['react', 'typescript', 'nodejs', 'html'],
    projects: ['emasjid', 'personal-portfolio'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'languages',
    categoryLabel: 'Programming Languages',
    iconKey: 'typescript',
    x: 42,
    y: 48,
    summary: 'Static typing layer used in MokasCore to keep complex dealership financial models predictable.',
    related: ['javascript', 'react', 'vite', 'supabase'],
    projects: ['mokascore'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    categoryLabel: 'Backend Development',
    iconKey: 'nodejs',
    x: 58,
    y: 22,
    summary: 'JavaScript runtime supporting local tooling, business-logic test scripts, and backend APIs.',
    related: ['javascript', 'vite', 'mysql', 'git'],
    projects: ['mokascore', 'personal-portfolio'],
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'backend',
    categoryLabel: 'Backend Development',
    iconKey: 'php',
    x: 62,
    y: 72,
    summary: 'Server-side web language powering eMasjid routes, admin CMS modules, and regional data endpoints.',
    related: ['mysql', 'bootstrap', 'sql'],
    projects: ['emasjid'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'backend',
    categoryLabel: 'Backend Development',
    iconKey: 'supabase',
    x: 58,
    y: 48,
    summary: 'Authentication and hosted PostgreSQL backend powering role-based dealership workflows in MokasCore.',
    related: ['postgresql', 'react', 'typescript', 'sql'],
    projects: ['mokascore'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    categoryLabel: 'Database',
    iconKey: 'mysql',
    x: 78,
    y: 66,
    summary: 'Relational database engine used for structured donation ledgers, articles, and application tables.',
    related: ['php', 'sql', 'nodejs'],
    projects: ['emasjid', 'mokascore'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    categoryLabel: 'Database',
    iconKey: 'postgresql',
    x: 76,
    y: 42,
    summary: 'Advanced relational database behind Supabase migrations, audit logs, and unit financial records.',
    related: ['supabase', 'sql', 'typescript'],
    projects: ['mokascore'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'languages',
    categoryLabel: 'Programming Languages',
    iconKey: 'sql',
    x: 88,
    y: 54,
    summary: 'Structured query language for designing schemas, joins, migrations, and reporting queries.',
    related: ['mysql', 'postgresql', 'php', 'supabase'],
    projects: ['mokascore', 'emasjid'],
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'dev-tools',
    categoryLabel: 'Development Tools',
    iconKey: 'vite',
    x: 34,
    y: 72,
    summary: 'Modern frontend build tool delivering instant HMR and optimized vendor-split production bundles.',
    related: ['react', 'tailwind', 'typescript', 'nodejs'],
    projects: ['mokascore', 'personal-portfolio'],
  },
  {
    id: 'git',
    name: 'Git',
    category: 'dev-tools',
    categoryLabel: 'Development Tools',
    iconKey: 'git',
    x: 74,
    y: 16,
    summary: 'Distributed version control for tracking feature branches, experiments, and clean commit history.',
    related: ['github', 'vscode', 'nodejs'],
    projects: ['mokascore', 'emasjid', 'personal-portfolio'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'dev-tools',
    categoryLabel: 'Development Tools',
    iconKey: 'github',
    x: 88,
    y: 22,
    summary: 'Code hosting and collaboration hub at github.com/aryahags for repositories and project tracking.',
    related: ['git', 'vscode'],
    projects: ['mokascore', 'emasjid', 'personal-portfolio'],
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'dev-tools',
    categoryLabel: 'Development Tools',
    iconKey: 'vscode',
    x: 50,
    y: 84,
    summary: 'Primary development environment for full-stack TypeScript, React, PHP, and database work.',
    related: ['git', 'github', 'vite'],
    projects: ['mokascore', 'emasjid', 'personal-portfolio'],
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'design-tools',
    categoryLabel: 'Design Tools',
    iconKey: 'figma',
    x: 30,
    y: 88,
    summary: 'Interface design and layout exploration tool for wireframing grids, hierarchy, and flows.',
    related: ['tailwind', 'css', 'react'],
    projects: ['personal-portfolio', 'mokascore'],
  },
]

export const CONSTELLATION_EDGES = [
  ['html', 'css'],
  ['html', 'javascript'],
  ['css', 'tailwind'],
  ['css', 'bootstrap'],
  ['tailwind', 'react'],
  ['tailwind', 'figma'],
  ['react', 'javascript'],
  ['react', 'typescript'],
  ['react', 'vite'],
  ['javascript', 'typescript'],
  ['javascript', 'nodejs'],
  ['typescript', 'supabase'],
  ['typescript', 'vite'],
  ['nodejs', 'vite'],
  ['nodejs', 'git'],
  ['supabase', 'postgresql'],
  ['postgresql', 'sql'],
  ['mysql', 'sql'],
  ['php', 'mysql'],
  ['php', 'bootstrap'],
  ['php', 'sql'],
  ['git', 'github'],
  ['git', 'vscode'],
  ['vscode', 'vite'],
  ['figma', 'react'],
]

export const TIMELINE = [
  {
    index: '01',
    period: '2025 — Present',
    tag: 'FIELD EXPERIENCE · PKL',
    category: 'Field Experience',
    title: 'Internship / Praktik Kerja Lapangan (PKL)',
    organization: 'Industry Software Engineering Placement',
    location: 'Magelang, Central Java',
    description:
      'Applying software engineering principles in a live team environment — collaborating on web feature delivery, studying and crafting themes for the eMasjid website, debugging issues, and refining UI/UX implementation.',
    highlights: ['Real-World Delivery', 'eMasjid Theming', 'Team Workflow'],
    technologies: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'Git'],
    details:
      'During PKL, focused on understanding production web architectures and learning how to design and build modular website themes for eMasjid over structured multi-week sprints.',
  },
  {
    index: '02',
    period: '2026',
    tag: 'FLAGSHIP APPLICATION',
    category: 'Engineering',
    title: 'Developing MokasCore',
    organization: 'Full-Stack Dealership System',
    location: 'Independent Build',
    description:
      'Designed and built MokasCore — a comprehensive React, TypeScript, and Supabase system covering motorcycle inventory, purchase costs, inspection, workshop service, booking, sales invoicing, and role-based analytics.',
    highlights: ['12+ Modules', 'Role-Based Auth', 'PDF & QR Export'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Recharts', 'Vite'],
    details:
      'Structured domain logic with unit tests for margin estimation, capital composition, aging stock, and role access guards alongside an automatic local demo fallback.',
  },
  {
    index: '03',
    period: '2025',
    tag: 'REAL-WORLD APPLICATION',
    category: 'Engineering',
    title: 'Building eMasjid Community Platform',
    organization: 'Mosque Management & CMS Website',
    location: 'Community Web Project',
    description:
      'Built a community-centered mosque portal uniting daily prayer & sunrise schedules, transparent donation tracking, programs, news, galleries, and an admin CMS for takmir management.',
    highlights: ['Prayer Schedules', 'Donation Ledger', 'Admin CMS'],
    technologies: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    details:
      'Separated public community views from administrative publishing workflows so mosque staff can record donations and publish news, programs, and articles cleanly.',
  },
  {
    index: '04',
    period: '2024 — Present',
    tag: 'CONTINUOUS PRACTICE',
    category: 'Engineering',
    title: 'Exploring Frontend & Backend Development',
    organization: 'Independent Study & Project Building',
    location: 'Self-Directed',
    description:
      'Deepening full-stack engineering fundamentals — progressing from semantic HTML, CSS, and JavaScript fundamentals into React component architecture, PHP/Node.js server logic, and relational database design.',
    highlights: ['Frontend Craft', 'Backend Logic', 'Database Design'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MySQL'],
    details:
      'Focused on bridging design clarity (Swiss grids, responsive typography, interactive motion) with dependable data modeling and clean version control habits.',
  },
  {
    index: '05',
    period: '2024 — 2027',
    tag: 'EDUCATION & FUNDAMENTALS',
    category: 'Education',
    title: 'SMK Negeri 2 Magelang — PPLG',
    organization: 'Pengembangan Perangkat Lunak dan Gim',
    location: 'Magelang, Central Java, Indonesia',
    description:
      'Beginning formal software development education in the PPLG vocational major — learning programming fundamentals, algorithms, object-oriented concepts, web engineering, and database systems.',
    highlights: ['Programming Fundamentals', 'PPLG Major', 'Project-Based Learning'],
    technologies: ['Algorithms', 'OOP', 'Web Engineering', 'SQL', 'Git'],
    details:
      'Establishing technical discipline and collaborative problem-solving habits through vocational coursework, team builds, and real community software initiatives.',
  },
]

export const ARCHIVE_ENTRIES = [
  {
    id: 'exp-swiss-grid',
    index: 'LOG 01',
    category: 'UI/UX Exploration',
    badge: 'Build Note',
    date: '2026',
    title: 'Swiss 12-Column Discipline Meets Interactive Canvas',
    summary:
      'Balancing strict editorial hairlines and paper grain with a living generative Canvas 2D layer that stays legible in both Light and Dark themes.',
    tags: ['Swiss Grid', 'Canvas 2D', 'CSS Tokens'],
    content:
      'The core design constraint was ensuring the background never competes with typography. By using low-alpha geometric hairlines and section-aware state transitions (particles in Hero, structural grid in Projects, interconnected nodes in Skills), the canvas reinforces each section’s purpose while remaining subtle.',
    snippet: `// Section-aware atmosphere mapping
const ATMOSPHERES = {
  introduction: 'particles + crosshairs',
  experimentation: 'interactive cursor matrix',
  'selected-works': 'architectural perspective grid',
  technology: 'interconnected node constellation',
  contact: 'orbital horizon field',
}`,
  },
  {
    id: 'exp-mokascore-margin',
    index: 'LOG 02',
    category: 'Development Experiment',
    badge: 'Real Architecture',
    date: '2026',
    title: 'Unit Margin & Reconditioning Ledger Logic in MokasCore',
    summary:
      'How MokasCore calculates true dealership net profit by combining purchase price, workshop repairs, and document administration fees.',
    tags: ['TypeScript', 'Business Logic', 'Testing'],
    content:
      'In used motorcycle sales, sticker profit is misleading if repair bills and STNK/BPKB admin costs are tracked separately. MokasCore models every expense as part of unit capital composition and verifies the math with automated Node test assertions.',
    snippet: `// Capital composition formula
const totalCapital =
  unit.purchasePrice +
  unit.reconditioningCost +
  unit.adminFee;
const estimatedMargin = unit.askingPrice - totalCapital;`,
  },
  {
    id: 'exp-emasjid-theming',
    index: 'LOG 03',
    category: 'Technical Note',
    badge: 'PKL Journal',
    date: '2025',
    title: 'Modular Website Theming Exploration for eMasjid',
    summary:
      'Notes from PKL on separating core PHP/MySQL mosque data modules from interchangeable frontend theme templates.',
    tags: ['PHP', 'Bootstrap', 'PKL'],
    content:
      'During PKL, exploring eMasjid’s theme directory showed how keeping prayer time schedules, donation records, and news queries decoupled from layout templates allows a mosque portal to change its visual skin without touching core business logic.',
    snippet: `// Decoupled theme pattern
website/
├── model/      // Data queries (donasi, jadwal, berita)
├── module/     // Feature controllers
└── theme/      // Swappable presentation templates`,
  },
  {
    id: 'exp-threejs-sculpture',
    index: 'LOG 04',
    category: 'Coding Experiment',
    badge: 'WebGL Lab',
    date: '2026',
    title: 'Physical Clearcoat Materials & Pointer-Reactive Lighting',
    summary:
      'Tuning Three.js RoomEnvironment reflections and ACES Filmic tone mapping so obsidian and brushed chrome materials look sharp on paper backgrounds.',
    tags: ['Three.js', 'WebGL', 'Lighting'],
    content:
      'Standard Phong materials look flat against a warm #F3F1EC editorial page. Using MeshPhysicalMaterial with clearcoat, subtle iridescence, and an internal RoomEnvironment PMREM texture gives crisp specular highlights while keeping triangle counts mobile-friendly.',
    snippet: `const knotMat = new THREE.MeshPhysicalMaterial({
  color: 0x101010,
  metalness: 0.85,
  roughness: 0.16,
  clearcoat: 1.0,
  iridescence: 0.35,
});`,
  },
  {
    id: 'exp-webaudio-synth',
    index: 'LOG 05',
    category: 'Discovery',
    badge: 'Sample Lab',
    date: '2026',
    title: 'Zero-Asset Mechanical UI Audio via Web Audio API',
    summary:
      'Synthesizing subtle tactile clicks, terminal keystrokes, and ambient chords mathematically without loading external MP3/WAV files.',
    tags: ['Web Audio', 'Accessibility', 'Zero Bloat'],
    content:
      'Instead of shipping audio assets that inflate bundle size, short exponential gain envelopes on sine and triangle oscillators produce crisp mechanical feedback in ~2 KB of JavaScript — strictly gated behind an OFF-by-default toggle.',
    snippet: `osc.frequency.setValueAtTime(680, now);
osc.frequency.exponentialRampToValueAtTime(740, now + 0.028);
vol.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);`,
  },
]
