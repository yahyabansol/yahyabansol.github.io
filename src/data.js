// Single source of truth for site content. Edit here — every section reads from this file.

export const profile = {
  name: 'Muhammad Yahya',
  firstName: 'Muhammad',
  lastName: 'Yahya',
  role: 'Founder of Bansol',
  title: 'Software Engineer',
  architectTitle: 'Digital Product Architect',
  positioning: 'Founder of Bansol · Software Engineer · Digital Product Architect',
  location: 'Abbottabad, Pakistan',
  coords: '34.1688° N, 73.2215° E',
  timezone: 'PKT · UTC+5',
  email: 'useorenta@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhammad-yahya-a91314407',
  github: 'https://github.com/yahyabansol',
  heroStatement:
    'Founder of Bansol — partnering with ambitious businesses to design, architect, and ship web platforms, brand identities, and custom software that earn immediate commercial trust.',
};

export const nav = [
  { index: '01', label: 'Selected Work', href: '#work' },
  { index: '02', label: 'About', href: '#about' },
  { index: '03', label: 'Bansol', href: '#bansol' },
  { index: '04', label: 'Capabilities', href: '#stack' },
  { index: '05', label: 'Principles', href: '#principles' },
  { index: '06', label: 'Contact', href: '#contact' },
];

export const about = {
  kicker: 'Approach & Philosophy',
  headline:
    'Most digital products fail in the gap between how they look and how they are engineered.',
  paragraphs: [
    'Design without engineering discipline becomes fragile the moment real users arrive. Engineering without design sensitivity produces software that works technically yet fails to command trust.',
    'As a software engineer and the founder of Bansol, I treat visual identity, interface architecture, and underlying code as a single continuous system — built to clarify what a business stands for and perform effortlessly across every device.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Product Architecture',
      body: 'Structuring pages, user journeys, and component hierarchies around business outcomes rather than decorative trends.',
    },
    {
      index: '02',
      title: 'Interface Craft',
      body: 'Deliberate typography, balanced proportion, and responsive choreography that make complex digital products feel effortless.',
    },
    {
      index: '03',
      title: 'Engineering Rigor',
      body: 'Clean, maintainable codebases engineered for fast initial rendering, semantic accessibility, and long-term reliability.',
    },
  ],
};

export const bansol = {
  name: 'Bansol',
  tagline: 'Engineering & creative technology venture.',
  summary:
    'Bansol is a full-spectrum digital solutions company. We partner with founders, hospitality brands, and growing enterprises to take digital products from initial direction through design, engineering, and launch — with direct founder accountability on every build.',
  services: [
    {
      index: '01',
      title: 'Web Design & Development',
      body: 'Bespoke marketing websites and interactive web platforms engineered on modern frontend stacks for speed, clarity, and longevity.',
      deliverables: ['Custom Web Platforms', 'Responsive Architecture', 'Interactive Motion'],
    },
    {
      index: '02',
      title: 'Brand Identity & UI/UX',
      body: 'Cohesive design systems, typographic direction, and product interfaces that elevate how a company is perceived at every touchpoint.',
      deliverables: ['Design Systems', 'Interface Design', 'Prototyping'],
    },
    {
      index: '03',
      title: 'Custom Software',
      body: 'Tailored operational software, internal portals, and business tools architected around how your organization actually runs.',
      deliverables: ['Web Applications', 'Operational Dashboards', 'Workflow Systems'],
    },
    {
      index: '04',
      title: 'E-commerce',
      body: 'High-clarity digital storefronts, interactive hospitality menus, and streamlined ordering experiences built to remove friction.',
      deliverables: ['Digital Storefronts', 'Ordering Flows', 'Catalog Architecture'],
    },
    {
      index: '05',
      title: 'Digital Growth',
      body: 'Technical SEO foundations, Core Web Vitals optimization, and launch infrastructure that ensure great work gets discovered.',
      deliverables: ['Performance Tuning', 'Technical SEO', 'Production Deployment'],
    },
  ],
  standards: [
    { label: 'Performance', detail: 'Strict asset & rendering budgets on every release' },
    { label: 'Accessibility', detail: 'Semantic HTML, keyboard navigation & contrast discipline' },
    { label: 'Maintainability', detail: 'Modular components & clean, documented source code' },
    { label: 'Accountability', detail: 'Direct founder leadership from discovery to deployment' },
  ],
};

export const work = [
  {
    id: 'qissa-khwani',
    index: '01',
    title: 'Qissa Khwani',
    category: 'Brand & Web Experience',
    role: 'Lead Designer & Frontend Engineer',
    location: 'Abbottabad',
    summary:
      'A complete web experience for Qissa Khwani in Abbottabad — translating traditional culinary storytelling into an atmospheric digital presence with a structured, mobile-first menu built for guests on the move.',
    architectureNote:
      'Designed around rapid mobile menu scanning, warm editorial contrast, and lightweight static delivery.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Netlify'],
    url: 'https://qissakhwaniabtd.netlify.app',
    status: 'Live Deployment',
    cursorLabel: 'OPEN LIVE ↗',
    theme: 'heritage',
  },
  {
    id: 'cladium',
    index: '02',
    title: 'Cladium Café & Resort',
    category: 'Hospitality Web Platform',
    role: 'Product Architect & UI/UX Designer',
    location: 'Abbottabad Hills',
    summary:
      'A serene hospitality platform concept for a hillside café and resort — uniting property atmosphere, curated dining menus, and stay enquiries inside an editorial layout.',
    architectureNote:
      'Structured as a dual-journey interface separating day-dining guests from resort accommodation enquiries.',
    tags: ['UI/UX Architecture', 'Frontend Engineering', 'Responsive Grid', 'Motion Design'],
    url: null,
    status: 'Design & Frontend Concept',
    cursorLabel: 'INSPECT STAGE',
    theme: 'botanical',
  },
  {
    id: 'kfc-redesign',
    index: '03',
    title: 'KFC Website Redesign',
    category: 'UI/UX & Ordering Exploration',
    role: 'Interface Designer & Engineer',
    location: 'Concept Study',
    summary:
      'An independent interface exploration rethinking high-volume food ordering — stripping away visual clutter in favor of bold typographic hierarchy, rapid category switching, and a focused checkout path.',
    architectureNote:
      'Re-engineered information hierarchy to surface core menu categories and cart state without modal interruption.',
    tags: ['UI/UX Redesign', 'Design System', 'Interaction Architecture', 'Responsive Layout'],
    url: null,
    status: 'Interface Exploration',
    cursorLabel: 'INSPECT STAGE',
    theme: 'kinetic',
  },
];

export const stack = [
  {
    index: '01',
    area: 'Frontend Architecture',
    summary: 'Component-driven web applications engineered for predictable state, semantic structure, and instant visual response.',
    concerns: ['Modular component boundaries', 'Zero-layout-shift asset loading', 'Clean single-source data flow'],
    pipeline: ['Design Tokens', 'Component Primitives', 'Page Composition', 'Static / Edge Bundle'],
    tools: ['JavaScript (ES6+)', 'React', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    index: '02',
    area: 'UI/UX Engineering',
    summary: 'Design systems in Figma translated faithfully into fluid layouts, tactile micro-interactions, and accessible interfaces.',
    concerns: ['Fluid clamp() typography across 320px–1920px', 'GPU-composited transform & opacity motion', 'WCAG-aligned focus & reduced-motion support'],
    pipeline: ['Figma System', 'Responsive Breakpoints', 'Motion Choreography', 'Browser QA'],
    tools: ['Figma', 'Responsive Systems', 'Framer Motion', 'Interaction Design', 'Accessibility'],
  },
  {
    index: '03',
    area: 'Backend & Data Foundations',
    summary: 'Structured data modeling, object-oriented domain logic, and low-level systems fundamentals that keep software dependable.',
    concerns: ['Normalized relational schemas', 'Object-oriented encapsulation & modularity', 'Memory-conscious algorithmic thinking'],
    pipeline: ['Domain Model', 'Application Logic', 'Relational Schema', 'Query Layer'],
    tools: ['Java', 'C', 'SQL', 'Relational Databases'],
  },
  {
    index: '04',
    area: 'Workflow & Delivery',
    summary: 'Disciplined version control, AI-accelerated engineering workflows, and repeatable production deployments.',
    concerns: ['Clean commit & branch hygiene', 'AI-assisted iteration with strict human review', 'Fast Vite production builds & edge hosting'],
    pipeline: ['Git Branch', 'Automated Build', 'Visual & Lighthouse Audit', 'Live Release'],
    tools: ['Git', 'GitHub', 'AI-Accelerated Engineering', 'Vite', 'Netlify'],
  },
];

export const principles = [
  {
    index: '01',
    title: 'Precision',
    body: 'Every pixel, typographic ratio, and line of code exists to serve a clear function.',
    practice: 'Grid alignment, optical kerning, zero dead code.',
  },
  {
    index: '02',
    title: 'Discipline',
    body: 'Structured process over guesswork — from Figma architecture through final build verification.',
    practice: 'Design before code, test every breakpoint.',
  },
  {
    index: '03',
    title: 'Reliability',
    body: 'Commit only to what can be delivered at a high standard — then deliver it cleanly.',
    practice: 'Predictable communication and resilient deployments.',
  },
  {
    index: '04',
    title: 'Craft',
    body: 'Details are not surface polish added at the end; they are the substance of the product.',
    practice: 'Tactile hover states, balanced whitespace, clean markup.',
  },
  {
    index: '05',
    title: 'Consistency',
    body: 'Cohesive tokens, repeatable patterns, and steady execution compound into lasting quality.',
    practice: 'Unified design tokens across design and production.',
  },
  {
    index: '06',
    title: 'Integrity',
    body: 'Honest technical counsel, transparent scope, and work that stands up to close inspection.',
    practice: 'Real capabilities, clear architecture, accountable leadership.',
  },
];
