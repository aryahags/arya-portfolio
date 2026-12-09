// Content model for the ARYA® MULTIVERSE layer.
// All factual material is derived from the existing portfolio. Aspirations are
// explicitly labelled as future signals, never as accomplishments.

export const WORLDS = [
  {
    id: 'origin',
    index: '01',
    name: 'THE ORIGIN',
    subtitle: 'Where the signal began',
    icon: 'compass',
    accent: '#FF5733',
    summary:
      'An archive of the beginning — education, early fundamentals, and the philosophy that shaped how I build.',
    hint: 'Identity sculpture, learning timeline, principles.',
  },
  {
    id: 'code',
    index: '02',
    name: 'THE CODE DIMENSION',
    subtitle: 'Structure, systems, signals',
    icon: 'terminal',
    accent: '#38BDF8',
    summary:
      'A procedural field of technologies, architecture experiments, and documented build notes.',
    hint: 'Stack map, architecture lab, field archive.',
  },
  {
    id: 'creation',
    index: '03',
    name: 'THE CREATION LAB',
    subtitle: 'Three built exhibitions',
    icon: 'layers',
    accent: '#FF5733',
    summary:
      'MokasCore, eMasjid, and this portfolio — inspected layer by layer as real digital machines.',
    hint: 'Project portals and X-ray disassembly.',
  },
  {
    id: 'void',
    index: '04',
    name: 'THE EXPERIMENTAL VOID',
    subtitle: 'Generative playground',
    icon: 'sparkles',
    accent: '#38BDF8',
    summary:
      'A live generative engine. Thousands of particles, five visual modes, and exportable compositions.',
    hint: 'Particle storm, orbits, liquid grid, constellation, type.',
  },
  {
    id: 'future',
    index: '05',
    name: 'THE FUTURE ARCHIVE',
    subtitle: 'Aspirations, clearly labelled',
    icon: 'radio',
    accent: '#FFB057',
    summary:
      'What exists now versus what I intend to learn next. Nothing here is presented as already achieved.',
    hint: 'Verified present, planned directions.',
  },
]

export const NULL_WORLD = {
  id: 'null',
  index: '000',
  name: 'NULL / 000',
  subtitle: 'Undocumented geometry',
  accent: '#FF2D55',
  summary: 'A hidden composition outside the five documented worlds.',
}

export const GENERATIVE_MODES = [
  { id: 'storm', label: 'PARTICLE STORM', note: 'Turbulent field with pointer pressure.' },
  { id: 'orbit', label: 'GEOMETRIC ORBIT', note: 'Elliptical satellites around a core.' },
  { id: 'grid', label: 'LIQUID GRID', note: 'A lattice deformed by wave interference.' },
  { id: 'constellation', label: 'DIGITAL CONSTELLATION', note: 'Drifting nodes and proximity links.' },
  { id: 'type', label: 'TYPOGRAPHIC EXPLOSION', note: 'Sampled ARYA glyphs reassembling.' },
]

export const XRAY_DATA = {
  mokascore: {
    tagline: 'Dealership operations platform',
    layers: [
      {
        id: 'interface',
        label: 'Interface Layer',
        kind: 'UI',
        note: 'Shipped showroom modules, rendered with React and Tailwind CSS.',
        items: [
          'Owner dashboard with unit inventory status and recent ledger',
          'Inventory, purchase, inspection, workshop service and booking modules',
          'Sales, cashier, finance and printable invoice surfaces',
          'Public QR unit specification route that hides internal margins',
        ],
      },
      {
        id: 'components',
        label: 'Component Layer',
        kind: 'React',
        note: 'Reusable React + TypeScript surfaces and routing guards.',
        items: [
          'ProtectedRoute boundary separating owner modules from account administration',
          'Recharts cashflow and category-profit visualisations',
          'jsPDF / jspdf-autotable invoice export actions',
          'qrcode.react unit tags linked to the public specification view',
        ],
      },
      {
        id: 'logic',
        label: 'Application Logic',
        kind: 'TypeScript',
        note: 'Verified business rules with a dedicated logic test suite.',
        items: [
          'Capital composition combining purchase price, reconditioning and admin fees',
          'Estimated versus actual margin calculation per unit',
          'Aging stock analysis for slow-moving inventory',
          'Role guards for superadmin, admin and owner access',
          'Automatic local demo fallback when Supabase credentials are absent',
        ],
      },
      {
        id: 'data',
        label: 'Data Layer',
        kind: 'Supabase',
        note: 'Supabase PostgreSQL and authentication behind route-level checks.',
        items: [
          'Relational tables for units, purchases, inspections, service and bookings',
          'Sales invoices, finance records and audit log entries',
          'Supabase Auth sessions mapped to operational roles',
          'Public unit view restricted to non-financial specification fields',
        ],
      },
    ],
    workflow: [
      'Supplier acquisition',
      'Incoming inspection',
      'Workshop service',
      'Customer booking',
      'Sale & invoice',
      'Profit analytics',
    ],
  },
  emasjid: {
    tagline: 'Mosque management platform',
    layers: [
      {
        id: 'interface',
        label: 'Public Portal',
        kind: 'UI',
        note: 'Community-facing information surfaces built during PKL.',
        items: [
          'Automated daily prayer and sunrise (Syuruq) schedule',
          'Infaq / donation progress presented as a transparent ledger',
          'Community programs, news, articles and photo galleries',
        ],
      },
      {
        id: 'components',
        label: 'Theme Layer',
        kind: 'Bootstrap',
        note: 'Modular presentation templates explored during the internship.',
        items: [
          'Responsive Bootstrap layouts with vanilla JavaScript helpers',
          'Swappable theme directory separating presentation from data queries',
          'Reusable navigation, content cards and gallery components',
        ],
      },
      {
        id: 'logic',
        label: 'PHP Modules',
        kind: 'PHP',
        note: 'Server-rendered feature controllers and admin workflows.',
        items: [
          'Prayer schedule and regional data display modules',
          'Donation recording and campaign status updates',
          'Article, program, news and gallery publishing actions',
        ],
      },
      {
        id: 'data',
        label: 'MySQL Data',
        kind: 'MySQL',
        note: 'Relational tables behind the portal and CMS.',
        items: [
          'Donation (infaq) ledger tables',
          'Articles, news, programs and gallery albums',
          'Regional prayer schedule data',
        ],
      },
    ],
    workflow: [
      'Visitor portal',
      'Takmir admin login',
      'Record donation',
      'Publish content',
      'Community sees update',
    ],
  },
  'personal-portfolio': {
    tagline: 'This digital exhibition',
    layers: [
      {
        id: 'interface',
        label: 'Editorial Interface',
        kind: 'UI',
        note: 'Swiss grid discipline across Paper and Obsidian themes.',
        items: [
          'Oversized Manrope display typography with JetBrains Mono telemetry',
          'Hairline rules, tactile paper grain and Electric Orange accents',
          'Responsive chapter layout with keyboard skip link',
        ],
      },
      {
        id: 'components',
        label: 'React Sections',
        kind: 'React',
        note: 'Section components driven by a single data model.',
        items: [
          'Hero, playground, selected works, story, technology and contact chapters',
          'Case-study modal with scroll progress and project navigation',
          'Experience settings for theme, motion intensity and sound',
        ],
      },
      {
        id: 'logic',
        label: 'Interaction OS',
        kind: 'Framer Motion',
        note: 'Keyboard-first exploration and procedural feedback.',
        items: [
          'CMD/CTRL+K command palette and ARYA® digital terminal',
          'Zero-asset Web Audio interface sounds, off by default',
          'Unknown Mode easter egg and section-reactive environment state',
        ],
      },
      {
        id: 'data',
        label: 'Spatial Layer',
        kind: 'Three.js',
        note: 'Procedural graphics, no external 3D models.',
        items: [
          'Pointer-reactive hero sculpture with physical materials',
          'Canvas 2D atmosphere that changes per chapter',
          'Vendor-split Vite build separating Three.js from the critical bundle',
        ],
      },
    ],
    workflow: [
      'Static entry',
      'Lazy 3D scene',
      'Interaction layer',
      'Case study',
      'Contact',
    ],
  },
}

export const FUTURE_SIGNALS = [
  {
    id: 'backend',
    title: 'Deeper Backend Architecture',
    label: 'ASPIRATION',
    note: 'Moving beyond current Supabase and PHP work into API design, service boundaries, caching, and deployment practice.',
    technologies: ['Node.js', 'PostgreSQL', 'Caching'],
  },
  {
    id: 'shaders',
    title: 'Shader & WebGL Craft',
    label: 'ASPIRATION',
    note: 'Studying GLSL and custom render pipelines to build more original procedural visuals than the current Three.js scenes.',
    technologies: ['GLSL', 'Three.js', 'WebGL'],
  },
  {
    id: 'mobile',
    title: 'Mobile Application Development',
    label: 'ASPIRATION',
    note: 'A direction I have not shipped yet — exploring cross-platform application architecture alongside the web stack.',
    technologies: ['React Native', 'API design'],
  },
  {
    id: 'opensource',
    title: 'Open-Source Contribution',
    label: 'ASPIRATION',
    note: 'A goal rather than a record: contributing to tools and libraries I already use, starting with documentation and small fixes.',
    technologies: ['Git', 'GitHub'],
  },
]

export const VERIFIED_NOW = [
  'SMK Negeri 2 Magelang — PPLG major (2024–2027)',
  'PKL industry placement working on eMasjid themes (2025)',
  'MokasCore full-stack dealership system (2026)',
  'eMasjid community portal & admin CMS (2025)',
  'This portfolio — React, Tailwind, Three.js, Framer Motion',
]

export const NULL_MESSAGES = [
  'You were not supposed to render this plane.',
  '000 // NO INDEX. NO ROUTE. NO EXPECTATION.',
  'The best interfaces hide one door without a handle.',
  'Signal recovered from an unfinished experiment.',
  'Return before the geometry notices you.',
]

export const JOURNEY_NOTES = {
  origin: 'You gravitated toward the personal archive — the story behind the builds.',
  code: 'You followed the systems: tools, architecture, and technical notes.',
  creation: 'You spent your time inside the built work. That is the strongest signal.',
  void: 'You came for the experiment, not the résumé. Respect.',
  future: 'You looked forward more than backward.',
  null: 'You found the door without a handle.',
}
