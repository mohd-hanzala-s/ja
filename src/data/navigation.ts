import type { PageDef } from './types';

// Primary global navigation.
export const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Learning Journey', to: '/journey' },
  { label: 'Architecture', to: '/architecture' },
  { label: 'Find a Framework', to: '/finder' },
  { label: 'Frameworks', to: '/frameworks' },
  { label: 'Case Simulation', to: '/simulation' },
  { label: 'Tools', to: '/tools' },
  { label: 'Glossary', to: '/glossary' },
  { label: 'Assessments', to: '/assessments' },
  { label: 'Dashboard', to: '/dashboard' },
];

// Full information architecture. Consulting Playbook and Search are
// reachable via Home/footer and the global search bar respectively.
export const PAGES: PageDef[] = [
  {
    route: '/',
    title: 'Home',
    shortTitle: 'Home',
    description: 'The People Architecture Academy — design, implement, and govern an organization’s People Architecture.',
    keywords: ['home', 'academy', 'people architecture', 'overview'],
    inNav: true,
  },
  {
    route: '/journey',
    title: 'Learning Journey',
    shortTitle: 'Journey',
    description: 'The connected path from Business Strategy to Governance, with Job Architecture as the central spine.',
    keywords: ['learning journey', 'path', 'modules', 'curriculum'],
    inNav: true,
  },
  {
    route: '/architecture',
    title: 'Architecture Map',
    shortTitle: 'Architecture',
    description: 'The one connected architecture: Business Strategy → Operating Model → … → Governance.',
    keywords: ['architecture map', 'spine', 'connected architecture', 'diagram'],
    inNav: true,
  },
  {
    route: '/frameworks',
    title: 'Framework Library',
    shortTitle: 'Frameworks',
    description: 'A library of the frameworks and models taught across the academy.',
    keywords: ['framework', 'library', 'models', 'reference'],
    inNav: true,
  },
  {
    route: '/finder',
    title: 'Find a Framework',
    shortTitle: 'Find a Framework',
    description: 'Describe a people problem in plain language and find the framework in the library that solves it.',
    keywords: ['problem solver', 'find a framework', 'recommendation', 'advisor', 'what framework'],
    inNav: true,
  },
  {
    route: '/simulation',
    title: 'Case Simulation',
    shortTitle: 'Simulation',
    description: 'Apply the frameworks to a fictional RegTech/SaaS organization end to end.',
    keywords: ['case simulation', 'scenario', 'apply', 'regtech'],
    inNav: true,
  },
  {
    route: '/consulting',
    title: 'Consulting Playbook',
    shortTitle: 'Playbook',
    description: 'The DISCOVER → DIAGNOSE → DESIGN → VALIDATE → IMPLEMENT → ADOPT → GOVERN → IMPROVE methodology.',
    keywords: ['consulting', 'playbook', 'methodology', 'discover', 'diagnose'],
    inNav: false,
  },
  {
    route: '/tools',
    title: 'Tools & Templates',
    shortTitle: 'Tools',
    description: 'Reusable tools, templates, cheat sheets, and sample documents.',
    keywords: ['tools', 'templates', 'cheat sheets', 'sample documents'],
    inNav: true,
  },
  {
    route: '/glossary',
    title: 'Glossary',
    shortTitle: 'Glossary',
    description: 'Canonical terminology used consistently across the academy.',
    keywords: ['glossary', 'terminology', 'definitions'],
    inNav: true,
  },
  {
    route: '/assessments',
    title: 'Assessments',
    shortTitle: 'Assessments',
    description: 'Three-level assessment — Beginner, Practitioner, Consultant — with a capability scorecard across twelve domains.',
    keywords: ['assessment', 'beginner', 'practitioner', 'consultant', 'scorecard', 'capability'],
    inNav: true,
  },
  {
    route: '/dashboard',
    title: 'Dashboard',
    shortTitle: 'Dashboard',
    description: 'Your progress through the academy, at a glance.',
    keywords: ['dashboard', 'progress', 'tracking'],
    inNav: true,
  },
  {
    route: '/search',
    title: 'Search',
    shortTitle: 'Search',
    description: 'Search the academy for topics, frameworks, and definitions.',
    keywords: ['search', 'find'],
    inNav: false,
  },
];

export function getPage(route: string): PageDef | undefined {
  return PAGES.find((p) => p.route === route);
}
