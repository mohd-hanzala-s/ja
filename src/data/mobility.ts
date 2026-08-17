import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 18 (Internal Mobility). Grounded in the internal-mobility and
// role-to-skill guidance in research/02-career-architecture-skills.md and the
// canonical chain: Current Role → Skills → Adjacent Skills → Target Role →
// Development Path. The AdjacentRoles tool is powered by the Role-to-Skill maps
// built in Prompt 8 (data/role-mapping.ts).

export const MOBILITY_CHAIN = [
  { term: 'Current Role', detail: 'Where the person is now, with the skills they use today.' },
  { term: 'Skills', detail: 'The specific abilities they hold and their current proficiency.' },
  { term: 'Adjacent Skills', detail: 'The overlapping or neighboring skills that transfer to another role.' },
  { term: 'Target Role', detail: 'The destination role reached through shared skills.' },
  { term: 'Development Path', detail: 'The steps and learning that close the gap to the target.' },
];

export const MOBILITY_NOTE =
  'Internal mobility is retention by design: instead of losing people when they outgrow a role, you move them to an adjacent role through skills they already share. The Role-to-Skill map is what makes “adjacent” measurable — two roles are adjacent when they share a meaningful set of skills, so the path between them is a small, defined gap rather than a leap.';

export interface MobilityTarget {
  role: string;
  family: string;
  sharedSkills: string[];
  missingSkills: string[];
  developmentPath: string[];
}

// Adjacency map keyed by current role (matching the roles in ROLE_SKILL_MAPS).
// Shared skills are skills the person already holds; missing skills are the gap
// the development path closes. Each entry ties to the adjacent roles listed in
// the Prompt 8 role profiles.
export const ADJACENCY_MAP: Record<string, MobilityTarget[]> = {
  'Backend Engineer': [
    {
      role: 'Data Engineer',
      family: 'Technology',
      sharedSkills: ['Backend Development', 'Data Governance'],
      missingSkills: ['Data Engineering'],
      developmentPath: ['Data-pipeline fundamentals', 'Own a data-quality project', 'Shadow a Data Engineer on lineage work'],
    },
    {
      role: 'Platform Engineer',
      family: 'Technology',
      sharedSkills: ['Distributed Systems', 'API Design'],
      missingSkills: ['Cloud Infrastructure'],
      developmentPath: ['Cloud provisioning and IaC', 'Observability and SRE practices', 'Rotate onto infrastructure on-call'],
    },
    {
      role: 'Solutions Architect',
      family: 'Technology',
      sharedSkills: ['API Design', 'Distributed Systems'],
      missingSkills: ['Stakeholder Communication', 'Enterprise Sales'],
      developmentPath: ['Client-facing design workshops', 'Pre-sales shadowing', 'Lead a solution proposal end to end'],
    },
  ],
  'Regulatory Reporting Analyst': [
    {
      role: 'Data Analyst',
      family: 'Technology',
      sharedSkills: ['Data Analysis'],
      missingSkills: ['Data Engineering'],
      developmentPath: ['SQL and analytics tooling', 'Build a reporting dashboard', 'Partner with Data Engineering on a pipeline'],
    },
    {
      role: 'Compliance Specialist',
      family: 'Legal',
      sharedSkills: ['Regulatory Interpretation'],
      missingSkills: ['Compliance Monitoring'],
      developmentPath: ['Controls and monitoring frameworks', 'Run a compliance review', 'Secondment to the Compliance team'],
    },
    {
      role: 'Implementation Consultant',
      family: 'Implementation',
      sharedSkills: ['Stakeholder Communication'],
      missingSkills: ['Customer Success'],
      developmentPath: ['Configuration and onboarding playbooks', 'Support one client go-live', 'Lead a migration workstream'],
    },
  ],
  'Customer Success Manager': [
    {
      role: 'Account Manager',
      family: 'Sales',
      sharedSkills: ['Stakeholder Communication', 'Negotiation'],
      missingSkills: ['Enterprise Sales'],
      developmentPath: ['Commercial and pricing fundamentals', 'Co-own a renewal', 'Run an expansion conversation'],
    },
    {
      role: 'Implementation Consultant',
      family: 'Implementation',
      sharedSkills: ['Stakeholder Communication', 'Customer Success'],
      missingSkills: ['Data Analysis'],
      developmentPath: ['Configuration basics', 'Own a client onboarding milestone', 'Shadow a migration'],
    },
    {
      role: 'Support Lead',
      family: 'Customer Success',
      sharedSkills: ['Customer Success', 'Stakeholder Communication'],
      missingSkills: ['Coaching & Mentoring'],
      developmentPath: ['People-leadership basics', 'Mentor two junior support analysts', 'Lead a support improvement initiative'],
    },
  ],
  'Head of Engineering': [
    {
      role: 'Head of Data',
      family: 'Technology',
      sharedSkills: ['Strategic Planning', 'Distributed Systems'],
      missingSkills: ['Data Engineering'],
      developmentPath: ['Data-platform strategy', 'Own the data roadmap', 'Partner with the Data team on a major initiative'],
    },
    {
      role: 'VP Product',
      family: 'Product',
      sharedSkills: ['Strategic Planning', 'Coaching & Mentoring'],
      missingSkills: ['Product Strategy'],
      developmentPath: ['Product discovery and strategy', 'Co-own a product line', 'Lead a cross-functional product bet'],
    },
    {
      role: 'Head of Consulting',
      family: 'Consulting',
      sharedSkills: ['Strategic Planning'],
      missingSkills: ['Enterprise Sales', 'Customer Success'],
      developmentPath: ['Consulting engagement model', 'Lead an advisory engagement', 'Own a consulting P&L pilot'],
    },
  ],
};

// Fallback roles for the tool when the learner has not built Role-to-Skill maps
// (mirrors the four canonical role profiles in Prompt 8).
export const MOBILITY_ROLES = [
  'Backend Engineer',
  'Regulatory Reporting Analyst',
  'Customer Success Manager',
  'Head of Engineering',
] as const;

export const MOBILITY_CONCEPTS: Concept[] = [
  {
    id: 'internal-mobility',
    term: 'Internal Mobility',
    short: 'Moving people through adjacent skills into target roles, instead of losing them to the market.',
    what: 'The practice of moving employees from a current role to a target role through the skills the two roles share, supported by a development path that closes the remaining gap.',
    why: 'It retains institutional knowledge, fills roles faster and cheaper than external hiring, and gives people a visible way to grow — all built on the skills map.',
    when: 'When roles are hard to fill externally, when people outgrow their role, and continuously as part of workforce planning.',
    inputs: ['Role-to-skill map', 'Current role skills', 'Target role requirements', 'Development resources'],
    how: ['Map each role’s skills', 'Identify adjacent roles by shared skills', 'Define the gap to the target', 'Build a development path', 'Support the move'],
    output: 'Adjacent-role recommendations and development paths for each person.',
    who: ['Employees', 'Managers', 'HR', 'Talent acquisition'],
    decisions: ['Who can move where', 'What development is needed', 'Which roles to fill internally vs externally'],
    enablesNext: 'Development plans, retention, and workforce planning (the “build” lever).',
    mistakes: ['Treating mobility as lateral free-for-all with no skills logic', 'Ignoring the development gap between adjacent roles', 'No visibility of internal opportunities', 'Hiring externally while internal talent could fill the role'],
  },
];

export const MOBILITY_SCENARIOS: Scenario[] = [
  {
    id: 'mob-s1',
    prompt: 'Two roles are called “adjacent.” What makes them adjacent?',
    options: [
      { label: 'They share a meaningful set of skills, so the gap between them is small and defined.', correct: true, feedback: 'Correct. Adjacency is measured by shared skills, not by being near each other on an org chart.' },
      { label: 'They sit next to each other on the org chart.', correct: false, feedback: 'Physical or hierarchical proximity is not skill adjacency.' },
      { label: 'They have the same salary band.', correct: false, feedback: 'Pay bands do not measure skill overlap.' },
    ],
  },
  {
    id: 'mob-s2',
    prompt: 'A Support Analyst wants to become a Data Analyst. They share “Data Analysis” but lack “Data Engineering”. What is the right plan?',
    options: [
      { label: 'A development path that closes the gap — pipeline fundamentals, a project, and shadowing.', correct: true, feedback: 'Correct. The shared skill makes them adjacent; the development path closes the missing skill.' },
      { label: 'Promote them immediately — they are close enough.', correct: false, feedback: 'Missing skills still need a defined development path before the move.' },
      { label: 'Tell them to apply externally first.', correct: false, feedback: 'Internal mobility exists precisely to develop this person rather than lose them.' },
    ],
  },
  {
    id: 'mob-s3',
    prompt: 'RegulaTech has a critical Data Engineer gap and a strong Backend Engineer bench. What does the skills map suggest?',
    options: [
      { label: 'Build — move Backend Engineers into Data Engineering through shared skills (Backend Development, Data Governance).', correct: true, feedback: 'Correct. This is internal mobility feeding workforce planning’s “build” lever.' },
      { label: 'Hire every Data Engineer externally.', correct: false, feedback: 'The adjacent internal bench can fill much of the gap faster and cheaper.' },
      { label: 'Do nothing — the roles are unrelated.', correct: false, feedback: 'They share skills (Backend Development, Data Governance), making them adjacent.' },
    ],
  },
  {
    id: 'mob-s4',
    prompt: 'Why does internal mobility improve retention?',
    options: [
      { label: 'It gives people a visible path to grow without leaving.', correct: true, feedback: 'Correct. People stay when they can see a next role and a way to reach it.' },
      { label: 'It guarantees promotions.', correct: false, feedback: 'Mobility is about opportunity and development, not guaranteed promotion.' },
      { label: 'It reduces headcount.', correct: false, feedback: 'Mobility reallocates talent; it is not a reduction lever.' },
    ],
  },
  {
    id: 'mob-s5',
    prompt: 'A manager blocks an internal move because “the team needs them.” What is the systemic fix?',
    options: [
      { label: 'Make mobility a governed, supported process — not a hostage negotiation between managers.', correct: true, feedback: 'Correct. Clear mobility policy and visible opportunities prevent talent-hoarding.' },
      { label: 'Let every manager veto all moves.', correct: false, feedback: 'Veto power is exactly what turns mobility into retention failure.' },
      { label: 'Cancel internal mobility.', correct: false, feedback: 'The answer is better governance, not abandoning mobility.' },
    ],
  },
];

export const MOBILITY_QUIZ: QuizQuestion[] = [
  {
    id: 'mob-q1',
    question: 'The internal mobility chain is…',
    options: [
      'Current Role → Skills → Adjacent Skills → Target Role → Development Path',
      'Target Role → Development Path → Current Role → Skills',
      'Skills → Target Role → Current Role → Development Path',
      'Development Path → Current Role → Adjacent Skills → Target Role',
    ],
    correctIndex: 0,
    explanation: 'Mobility chains Current Role → Skills → Adjacent Skills → Target Role → Development Path.',
  },
  {
    id: 'mob-q2',
    question: 'What makes two roles adjacent?',
    options: [
      'Shared, meaningful skills',
      'Same department',
      'Same manager',
      'Same building',
    ],
    correctIndex: 0,
    explanation: 'Adjacency is measured by shared skills, not org proximity.',
  },
  {
    id: 'mob-q3',
    question: 'The development path in a mobility plan exists to…',
    options: [
      'Close the gap between shared and missing skills',
      'Delay the move',
      'Document the person’s current salary',
      'Replace the job profile',
    ],
    correctIndex: 0,
    explanation: 'The path closes the gap between the skills they have and the target role’s requirements.',
  },
  {
    id: 'mob-q4',
    question: 'Internal mobility directly supports which workforce-planning lever?',
    options: ['Buy', 'Build', 'Borrow', 'Freeze'],
    correctIndex: 1,
    explanation: 'Mobility is a core “build” lever — developing internal people into needed roles.',
  },
  {
    id: 'mob-q5',
    question: 'Which data powers the “find my adjacent roles” tool?',
    options: [
      'The payroll register',
      'The Role-to-Skill map',
      'The office floor plan',
      'The holiday calendar',
    ],
    correctIndex: 1,
    explanation: 'The Role-to-Skill map defines skills per role, enabling shared-skill adjacency.',
  },
  {
    id: 'mob-q6',
    question: 'The primary business benefit of internal mobility is…',
    options: [
      'Fewer meetings',
      'Retention plus faster, cheaper filling of roles with known, developed talent',
      'Lower salaries',
      'More job titles',
    ],
    correctIndex: 1,
    explanation: 'Mobility retains knowledge and fills roles faster and cheaper than external hiring.',
  },
];

export interface MobilitySelection {
  currentRole: string;
  targetRole: string;
}

export interface MobilityDraft {
  selections: MobilitySelection[];
}

export function emptyMobilityDraft(): MobilityDraft {
  return { selections: [] };
}

export function readMobilityDraft(data: unknown): MobilityDraft {
  if (!data || typeof data !== 'object') return emptyMobilityDraft();
  const d = data as Partial<MobilityDraft>;
  return { selections: Array.isArray(d.selections) ? d.selections : [] };
}
