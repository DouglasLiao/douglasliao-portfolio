import type { Messages } from './pt-BR'

export const en: Messages = {
  meta: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    siteTitle: 'Douglas Liao · Software Engineer',
    homeDescription:
      'Portfolio of Douglas Liao, backend and full stack software engineer. Technical case studies on transactional consistency, business rules and operational automation.',
    projectsTitle: 'Projects',
    projectsDescription:
      'Three independent software engineering projects: BemFarma, Quitto and Sentinela.',
    notFoundTitle: 'Page not found'
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
    language: 'Language',
    switchTo: 'View in Portuguese',
    externalLink: '(opens in a new tab)',
    photoAlt: 'Portrait of Douglas Liao',
    breadcrumb: 'Breadcrumb'
  },
  nav: {
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
    skills: 'Skills',
    contact: 'Contact',
    home: 'Home'
  },
  hero: {
    role: 'Software Engineer',
    specialization: 'Backend and Full Stack',
    summary:
      'I build backend and full stack systems with Python and TypeScript. My recent projects study transactional consistency, business-rule modeling and operational automation, with architecture decisions that are documented and tested.',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    resume: 'Resume',
    seeProjects: 'See projects'
  },
  about: {
    title: 'About',
    paragraphs: [
      'I am most interested in how systems behave when things happen at the same time or go wrong: two checkouts competing for the last unit in stock, an event that must leave the database without being lost, a repeated alert that must not open two investigations.',
      'I work with explicit boundaries between domain, application and infrastructure, and I record important decisions as ADRs. I prefer architecture rules that are checked by tests, not only described in documentation.'
    ]
  },
  experience: {
    title: 'Professional experience',
    current: 'present',
    education: 'Education'
  },
  projects: {
    title: 'Projects',
    intro:
      'Three independent projects, each with a different engineering concern. They are study projects under active development; every case study separates what is implemented from what is planned.',
    repository: 'Repository',
    caseStudy: 'Case study',
    viewAll: 'View all projects'
  },
  caseStudy: {
    overview: 'Overview',
    problem: 'Problem',
    objectives: 'Objectives',
    architecture: 'Architecture',
    stack: 'Technology stack',
    features: 'Main functionality',
    decisions: 'Engineering decisions',
    challenges: 'Challenges',
    testing: 'Testing strategy',
    status: 'Current implementation status',
    future: 'Next steps',
    repository: 'Repository',
    repositoryText: 'The full source code, ADRs and roadmap are on GitHub.',
    context: 'Context',
    decision: 'Decision',
    tradeoff: 'Trade-off',
    source: 'Source',
    backToProjects: 'All projects',
    contents: 'On this page',
    legend: 'Legend',
    otherProjects: 'Other projects'
  },
  evidence: {
    verified: 'Verified',
    implemented: 'Implemented',
    documented: 'Documented decision',
    planned: 'Planned',
    legendText:
      '"Implemented" means the code and its tests are in the repository; it does not imply production use.'
  },
  skills: {
    title: 'Skills',
    intro:
      'Grouped by domain. The list reflects the technologies used in the projects on this site.'
  },
  contact: {
    title: 'Contact',
    text: 'For opportunities and technical conversations, the channels below are the best way to reach me.',
    email: 'Email'
  },
  footer: {
    builtWith: 'Built with React, TypeScript and Vite. Source code of this site:',
    source: 'repository'
  },
  notFound: {
    title: 'Page not found',
    text: 'The address you opened does not exist or has moved.',
    back: 'Back to home'
  }
}
