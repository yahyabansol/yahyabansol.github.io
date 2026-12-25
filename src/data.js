// Single source of truth for portfolio content — zero placeholders, short punchy lines.

export const profile = {
  name: 'Muhammad Yahya',
  short: 'Yahya',
  studio: 'Bansol',
  brandLine: 'Problems in. Systems out.',
  location: 'Abbottabad, PK',
  timezone: 'Asia/Karachi',
  linkedin: 'https://www.linkedin.com/in/muhammad-yahya-a91314407',
  github: 'https://github.com/yahyabansol',
};

export const contact = {
  email: 'useorenta@gmail.com',
  whatsapp: '923316265176',
  whatsappDisplay: '+92 331 6265176',
  whatsappUrl: 'https://wa.me/923316265176',
};

export const nav = [
  { label: 'Hero', id: 'hero' },
  { label: 'Index', id: 'index' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export const hero = {
  lineOne: 'Problems *in.*',
  lineTwo: 'Systems *out.*',
  intro:
    'Software engineering student in Abbottabad. I build systems for restaurants, cafés and local businesses through Bansol.',
  cta: 'Explore Problem Index',
};

// Live deployed projects shown in the Hero Real Work Showcase marquee
export const showcase = [
  {
    id: 'ember',
    name: 'EMBER Charcoal Kitchen',
    tag: 'Restaurant',
    domain: 'ember-charcoal-kitchen.vercel.app',
    href: 'https://ember-charcoal-kitchen.vercel.app',
    screenshot: '/screenshots/ember-charcoal-kitchen.webp',
  },
  {
    id: 'hazara-bites-card',
    name: 'Hazara Bites',
    tag: 'Paid Client',
    domain: 'hazara-bites.vercel.app',
    href: 'https://hazara-bites.vercel.app',
    screenshot: '/screenshots/hazara-bites.webp',
  },
  {
    id: 'urban-cafe',
    name: 'Urban Cafe',
    tag: 'Café',
    domain: 'urban-cafe-website.vercel.app',
    href: 'https://urban-cafe-website.vercel.app',
    screenshot: '/screenshots/urban-cafe.webp',
  },
  {
    id: 'afghan-kitchen',
    name: 'Afghan Kitchen',
    tag: 'Restaurant',
    domain: 'afghan-kitchen-website.vercel.app',
    href: 'https://afghan-kitchen-website.vercel.app',
    screenshot: '/screenshots/afghan-kitchen.webp',
  },
  {
    id: 'food-planet',
    name: 'Food Planet',
    tag: 'Fast Food',
    domain: 'food-planet-bansol.vercel.app',
    href: 'https://food-planet-bansol.vercel.app',
    screenshot: '/screenshots/food-planet.webp',
  },
  {
    id: 'gen-z-hub',
    name: 'Gen Z Student Hub',
    tag: 'Student App',
    domain: 'gen-z-student-hub.vercel.app',
    href: 'https://gen-z-student-hub.vercel.app',
    screenshot: '/screenshots/gen-z-student-hub.webp',
  },
];

export const stats = [
  '50+ business websites built',
  'Paid client platform delivered',
  'Abbottabad + UK businesses',
];

export const services = [
  {
    title: 'Websites',
    line: 'Fast mobile-first sites and digital menus built to turn visits into orders.',
  },
  {
    title: 'POS & ordering systems',
    line: 'Counter billing, kitchen order queues and recipe-linked inventory.',
  },
  {
    title: 'Business dashboards',
    line: 'Clear owner views for daily sales, menu control and stock.',
  },
];

export const index = {
  title: 'The Problem *Index.*',
};

export const statusMeta = {
  delivered: { label: 'Delivered — paid client', className: 'st-live' },
  live: { label: 'Live', className: 'st-live' },
  progress: { label: 'In progress', className: 'st-progress' },
  active: { label: 'Active studio', className: 'st-active' },
};

export const projects = [
  {
    id: 'hazara-bites',
    no: '01',
    problem: 'A busy restaurant losing orders with no online menu or direct ordering.',
    solution: 'Built and delivered a fast mobile ordering website for a paying client.',
    name: 'Hazara Bites',
    status: 'delivered',
    fruit: ['berry'],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    link: { href: 'https://hazara-bites.vercel.app', label: 'hazara-bites.vercel.app' },
    screenshot: '/screenshots/hazara-bites.webp',
    diagram: {
      nodes: [
        { id: 'c', label: 'Customer', level: 0, kind: 'user' },
        { id: 'menu', label: 'Live Menu', level: 1, kind: 'app' },
        { id: 'ord', label: 'Order Flow', level: 2, kind: 'module' },
        { id: 'k', label: 'Kitchen', level: 3, kind: 'user' },
      ],
      edges: [['c', 'menu'], ['menu', 'ord'], ['ord', 'k']],
    },
  },
  {
    id: 'lcs',
    no: '02',
    problem: 'A café running its counter, stock and menu on guesswork.',
    solution: 'Shipped a public menu, counter POS and recipe-deducted Postgres inventory.',
    name: 'LCS | Coffee & Art',
    status: 'live',
    fruit: ['mango'],
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind v4', 'Supabase', 'Vitest'],
    link: { href: 'https://lcs-coffee-and-art-e9co.vercel.app', label: 'lcs-coffee-and-art-e9co.vercel.app' },
    screenshot: '/screenshots/lcs-coffee-and-art.webp',
    diagram: {
      nodes: [
        { id: 'cust', label: 'Customer', level: 0, kind: 'user' },
        { id: 'bar', label: 'Barista', level: 0, kind: 'user' },
        { id: 'pub', label: 'Public site', level: 1, kind: 'app' },
        { id: 'pos', label: 'POS', level: 1, kind: 'app' },
        { id: 'rules', label: 'Recipe rules', level: 2, kind: 'module' },
        { id: 'db', label: 'Supabase RLS', level: 3, kind: 'data' },
      ],
      edges: [
        ['cust', 'pub'], ['bar', 'pos'],
        ['pub', 'rules'], ['pos', 'rules'],
        ['rules', 'db'],
      ],
    },
  },
  {
    id: 'qissa-khwani',
    no: '03',
    problem: 'Great food and heritage story with no proper home online.',
    solution: 'Shipped an instant-loading mobile menu and story site on Netlify.',
    name: 'Qissa Khwani Restaurant',
    status: 'live',
    fruit: ['lemon'],
    tech: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    link: { href: 'https://qissakhwaniabtd.netlify.app', label: 'qissakhwaniabtd.netlify.app' },
    screenshot: '/screenshots/qissa-khwani.webp',
    diagram: {
      nodes: [
        { id: 'g', label: 'Guest', level: 0, kind: 'user' },
        { id: 'cdn', label: 'Netlify CDN', level: 1, kind: 'data' },
        { id: 'site', label: 'Static site', level: 2, kind: 'app' },
        { id: 'menu', label: 'Mobile menu', level: 3, kind: 'module' },
      ],
      edges: [['g', 'cdn'], ['cdn', 'site'], ['site', 'menu']],
    },
  },
  {
    id: 'bansol',
    no: '04',
    problem: 'Local businesses needing custom software without agency bloat.',
    solution: 'Bansol — my studio turning counter headaches into shipped web systems.',
    name: 'Bansol',
    status: 'active',
    fruit: ['lemon'],
    tech: ['Figma', 'React', 'Next.js', 'TypeScript', 'Supabase', 'Vercel'],
    link: { href: 'https://food-planet-bansol.vercel.app', label: 'food-planet-bansol.vercel.app' },
    screenshot: '/screenshots/food-planet.webp',
    diagram: {
      nodes: [
        { id: 'p', label: 'Problem', level: 0, kind: 'user' },
        { id: 'd', label: 'Figma', level: 1, kind: 'module' },
        { id: 'b', label: 'React / Next', level: 2, kind: 'app' },
        { id: 's', label: 'Live System', level: 3, kind: 'data' },
      ],
      edges: [['p', 'd'], ['d', 'b'], ['b', 's']],
    },
  },
  {
    id: 'businessos',
    no: '05',
    problem: 'Counters juggling separate apps for billing, stock and staff.',
    solution: 'Multi-tenant SaaS uniting POS, recipe costing and live owner dashboards.',
    name: 'BusinessOS',
    status: 'progress',
    fruit: ['mango'],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Zod', 'Supabase'],
    link: null,
    screenshot: null,
    diagram: {
      nodes: [
        { id: 'owner', label: 'Owner', level: 0, kind: 'user' },
        { id: 'core', label: 'BusinessOS', level: 1, kind: 'app' },
        { id: 'pos', label: 'POS & Stock', level: 2, kind: 'module' },
        { id: 'db', label: 'Postgres RLS', level: 3, kind: 'draft' },
      ],
      edges: [['owner', 'core'], ['core', 'pos'], ['pos', 'db']],
    },
  },
  {
    id: 'tendril',
    no: '06',
    problem: 'University answers disappearing inside fifty noisy group chats.',
    solution: 'Moderated campus Q&A platform built around answer quality, not clout.',
    name: 'Tendril',
    status: 'progress',
    fruit: ['berry'],
    tech: ['Next.js', 'TypeScript', 'Radix UI', 'Supabase', 'Vercel'],
    link: null,
    screenshot: null,
    diagram: {
      nodes: [
        { id: 'st', label: 'Student', level: 0, kind: 'user' },
        { id: 'app', label: 'Next.js', level: 1, kind: 'app' },
        { id: 'qa', label: 'Q&A + Mod', level: 2, kind: 'module' },
        { id: 'pg', label: 'Postgres RLS', level: 3, kind: 'data' },
      ],
      edges: [['st', 'app'], ['app', 'qa'], ['qa', 'pg']],
    },
  },
];

export const about = {
  title: 'Student by day. *Builder* by night.',
  lines: [
    'CS lectures in Abbottabad in the morning; shipping real software for restaurants, cafés and local businesses at night.',
    'Fast menus on mobile data, counters that never drop an order, and direct founder support through Bansol.',
  ],
};

export const contactCopy = {
  title: 'Ready to build *something?*',
  intro: 'Send the problem — WhatsApp gets the fastest reply.',
};
