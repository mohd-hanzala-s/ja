import type { Concept } from './concepts';
import type { QuizQuestion } from './fundamentals-exercises';

// Stage 25 (Capstone). The final integrated project: design and govern a
// complete People Architecture. Consolidates every prior stage — the spine runs
// Business Strategy → … → Governance. Grounded in the same research library as
// stages 0-24 (research/sources.json, docs/cheatsheets, docs/sample-documents).

export const CAPSTONE_BRIEF = {
  title: 'Design and govern a complete People Architecture',
  client: 'RegulaTech (the canonical fictional organization) — or your own organization',
  context:
    'RegulaTech is a ~420-person RegTech / enterprise SaaS company. Growth left it with 38 titles for six jobs, manager-driven promotions, no senior technical path, and an unfilled Head of Regulatory Analytics that blocks its top strategic priority. The board has approved a People Architecture programme and expects a governed design that runs end to end.',
  objective:
    'Produce a single, coherent, governed People Architecture — from business strategy through job architecture, evaluation, careers, competencies, skills, capabilities, learning, talent, and workforce planning, to governance and continuous improvement.',
  scope:
    'The full spine. Job Architecture is the central spine; every other framework must consume the one before it. Compensation is out of scope except where job evaluation informs grade/band.',
  successCriteria: [
    'One terminology used consistently across every deliverable (Position, Job, Role, Job Profile, Job Family, Job Level, Career Track, Competency, Skill, Proficiency, Capability).',
    'Every framework traces to at least one source in the research library, and no proprietary scoring table is reproduced.',
    'A single governance charter assigns decision rights, cadence, and a change-request path across the whole spine.',
    'Metrics carry baselines and targets, and each changes a decision.',
    'The whole architecture can be drawn and explained in one line, from strategy to governance.',
  ],
  prompt:
    'Take the fictional organization you transformed throughout the academy (or your own organization) and produce a complete, governed People Architecture: a job catalogue, an evaluation and leveling approach, career tracks, a competency and skills model, role mapping, a capability map and gap analysis, learning pathways, performance and talent definitions, workforce and mobility plans, an employee-experience view, and a governance charter with metrics.',
} as const;

// The nineteen deliverables of the capstone, in spine order. Each carries the
// standard of "what good looks like" so the learner can self-assess readiness.
export const CAPSTONE_DELIVERABLES = [
  { id: 'strategy-map', title: 'Strategy → structure map', good: 'Business strategy translated into people implications, with the case for change.', category: 'Discover' },
  { id: 'current-state', title: 'Current-state audit', good: 'Jobs, levels, and titles inventoried; duplicates, gaps, and risks exposed.', category: 'Diagnose' },
  { id: 'job-catalogue', title: 'Job catalogue', good: 'Families, sub-families, jobs, and levels defined and governed — the central spine.', category: 'Design' },
  { id: 'evaluation-leveling', title: 'Evaluation & leveling approach', good: 'A generic factor-based method (no proprietary tables) that levels jobs consistently.', category: 'Design' },
  { id: 'career-tracks', title: 'Career tracks & ladders', good: 'Dual tracks (IC and manager/expert) with explicit progression criteria.', category: 'Design' },
  { id: 'competency-dictionary', title: 'Competency dictionary', good: 'Definitions plus behavioral indicators by proficiency level, consistently applied.', category: 'Design' },
  { id: 'skills-taxonomy', title: 'Skills taxonomy', good: 'A governed skills taxonomy (selected or adapted from an open standard) with proficiency levels.', category: 'Design' },
  { id: 'role-mapping', title: 'Role mapping', good: 'Roles connected to the skills and competencies they require, producing role profiles.', category: 'Design' },
  { id: 'capability-map', title: 'Capability map', good: 'Capabilities defined and scored against maturity and strategic importance.', category: 'Diagnose' },
  { id: 'capability-gaps', title: 'Capability gap analysis', good: 'The distance between current and required capability, prioritized for investment.', category: 'Diagnose' },
  { id: 'learning-pathways', title: 'Learning pathways & academy', good: 'Gaps turned into sequenced development pathways and an internal academy.', category: 'Implement' },
  { id: 'performance-definitions', title: 'Performance definitions', good: 'Goals, outcomes, and competency alignment; expectations calibrated across roles.', category: 'Implement' },
  { id: 'talent-definitions', title: 'Talent & potential definitions', good: 'Critical roles identified; potential defined separately from performance.', category: 'Implement' },
  { id: 'succession-plan', title: 'Succession plan', good: 'Critical roles mapped to successors, readiness ratings, and development actions.', category: 'Implement' },
  { id: 'workforce-plan', title: 'Workforce plan', good: 'Demand → supply → gap with a sequenced build/buy/borrow response.', category: 'Implement' },
  { id: 'mobility-paths', title: 'Internal mobility paths', good: 'Current role → skills → adjacent skills → target role, with development paths.', category: 'Implement' },
  { id: 'employee-experience', title: 'Employee experience view', good: 'The lifecycle moments where the architecture touches an employee, and how it improves them.', category: 'Adopt' },
  { id: 'analytics-metrics', title: 'Analytics & metrics', good: 'A short list of metrics with baselines and targets, each tied to a decision.', category: 'Govern' },
  { id: 'governance-charter', title: 'Governance charter', good: 'Decision rights, cadence, and a change-request path across the whole spine.', category: 'Govern' },
] as const;

// The evaluation rubric — five dimensions, each scored across four levels. Used
// to grade a capstone (your own or a peer's) with the standard the academy sets.
export interface RubricLevel {
  level: string;
  description: string;
}

export interface RubricDimension {
  dimension: string;
  question: string;
  levels: RubricLevel[];
}

const RUBRIC_LEVELS: RubricLevel[] = [
  { level: 'Exemplary', description: 'Fully met, connected to the surrounding frameworks, and defensible.' },
  { level: 'Proficient', description: 'Met, with minor gaps or rough edges.' },
  { level: 'Developing', description: 'Partially met — present but inconsistent or incomplete.' },
  { level: 'Not evident', description: 'Missing or disconnected from the spine.' },
];

export const CAPSTONE_RUBRIC: RubricDimension[] = [
  {
    dimension: 'Spine integrity',
    question: 'Does each framework consume the one before it, in spine order, as one connected system?',
    levels: RUBRIC_LEVELS,
  },
  {
    dimension: 'Consistency',
    question: 'Is one terminology and one method used across every deliverable, without contradiction?',
    levels: RUBRIC_LEVELS,
  },
  {
    dimension: 'Evidence & sourcing',
    question: 'Does each methodology claim trace to the research library, with proprietary scoring tables avoided?',
    levels: RUBRIC_LEVELS,
  },
  {
    dimension: 'Governance',
    question: 'Do decision rights, cadence, and a change-request path cover the whole spine, with metrics?',
    levels: RUBRIC_LEVELS,
  },
  {
    dimension: 'Communication',
    question: 'Can the whole architecture be explained in one line, and translated for executives?',
    levels: RUBRIC_LEVELS,
  },
];

export const CAPSTONE_CONCEPTS: Concept[] = [
  {
    id: 'integrated-design',
    term: 'Integrated Design',
    short: 'Designing the whole spine as one connected system, not nineteen separate projects.',
    what: 'The discipline of producing a complete People Architecture in spine order — each framework consuming the one before it — so that a change in one place is consistent everywhere.',
    why: 'Frameworks built in isolation conflict. An integrated design is what makes the architecture trustworthy to employees, managers, and leadership.',
    when: 'As the final consolidation of everything learned, before handing the system to governance.',
    inputs: ['Every prior stage’s outputs', 'The consulting methodology', 'The governance model'],
    how: ['Confirm strategy and current state', 'Design the spine in order', 'Validate with SMEs and leaders', 'Stand up governance and metrics', 'Sign off and hand over'],
    output: 'A single, coherent, governed People Architecture.',
    who: ['The practitioner (you)', 'Business leaders', 'HR and COEs', 'Functional SMEs'],
    decisions: ['What to build, in what order', 'How to keep it consistent', 'How to govern and improve it'],
    enablesNext: 'Continuous improvement — the architecture as a living, governed asset.',
    mistakes: ['Designing in isolation', 'Skipping governance', 'Producing artifacts without the thinking behind them'],
  },
  {
    id: 'governance-of-the-whole',
    term: 'Governance of the Whole',
    short: 'One decision-rights model and cadence that covers every framework, not just titles.',
    what: 'Extending the governance model across the entire spine — jobs, levels, competencies, skills, capabilities, learning, talent, and workforce — with a single charter, a single change-request path, and a single set of metrics.',
    why: 'Each framework drifts on its own if governed separately. One charter keeps the whole system consistent and continuously improving.',
    when: 'At the handover of the capstone — governance is what makes the design last.',
    inputs: ['The integrated design', 'Decision-rights model (RACI/RAPID)', 'Metrics and baselines'],
    how: ['Assign decision rights across the spine', 'Set review cadence', 'Establish the change-request path', 'Define metrics with baselines and targets', 'Version and audit'],
    output: 'A single governance charter covering the whole architecture.',
    who: ['Executive sponsor', 'HR Leadership', 'Talent COE', 'Business leaders', 'People Analytics'],
    decisions: ['Who owns each change type', 'How often to review', 'What to measure'],
    enablesNext: 'A living, governed system that improves over time.',
    mistakes: ['A governance model that only covers titles', 'No metrics to prove the system works', 'No version control on the frameworks'],
  },
];

export const CAPSTONE_QUIZ: QuizQuestion[] = [
  {
    id: 'cap-q1',
    question: 'What is the central spine of the whole People Architecture?',
    options: ['Learning', 'Job Architecture', 'Compensation', 'Employee Experience'],
    correctIndex: 1,
    explanation: 'Job Architecture is the central spine — every other framework hangs off it.',
  },
  {
    id: 'cap-q2',
    question: 'A Position is best defined as…',
    options: ['A standardized grouping of similar work', 'A specific approved or occupied headcount slot', 'A competency', 'A capability'],
    correctIndex: 1,
    explanation: 'A Position is a headcount slot; a Job is the standardized grouping of similar work.',
  },
  {
    id: 'cap-q3',
    question: 'Job Levels should be defined by…',
    options: ['Years of experience', 'Scope, complexity, accountability, autonomy, impact', 'Reporting line', 'Salary band'],
    correctIndex: 1,
    explanation: 'Levels describe the work — scope, complexity, and accountability — never tenure.',
  },
  {
    id: 'cap-q4',
    question: 'Which distinguishes a Competency from a Skill?',
    options: [
      'A competency combines knowledge, behavior, and ability; a skill is a specific learned ability',
      'They are the same thing',
      'A skill is broader',
      'A competency is a headcount slot',
    ],
    correctIndex: 0,
    explanation: 'Competencies combine knowledge, behavior, and ability; skills are specific learned abilities.',
  },
  {
    id: 'cap-q5',
    question: 'A Capability is…',
    options: [
      'An individual attribute',
      'An organizational ability to consistently produce a desired business outcome',
      'A job title',
      'A proficiency level',
    ],
    correctIndex: 1,
    explanation: 'Capabilities are organizational, not individual.',
  },
  {
    id: 'cap-q6',
    question: 'Workforce planning closes a gap by…',
    options: ['Hiring only', 'Build, buy, or borrow', 'Waiting', 'Reducing demand only'],
    correctIndex: 1,
    explanation: 'The levers are build, buy, or borrow — after demand → supply → gap.',
  },
  {
    id: 'cap-q7',
    question: 'Internal mobility moves people…',
    options: [
      'Only through management',
      'From a current role, through adjacent skills, to a target role',
      'By external hiring',
      'Only at promotion time',
    ],
    correctIndex: 1,
    explanation: 'Mobility is current role → skills → adjacent skills → target role → development path.',
  },
  {
    id: 'cap-q8',
    question: 'In RACI, how many roles are Accountable for a given decision?',
    options: ['As many as needed', 'Exactly one', 'Two', 'None'],
    correctIndex: 1,
    explanation: 'Exactly one Accountable per decision — diffused ownership means no ownership.',
  },
  {
    id: 'cap-q9',
    question: 'A metric becomes evidence when…',
    options: [
      'It is a big number',
      'It has a baseline, a target, and changes a decision',
      'It is reported monthly',
      'It uses a dashboard',
    ],
    correctIndex: 1,
    explanation: 'A baseline and target turn data into evidence; a metric only matters if it changes a decision.',
  },
  {
    id: 'cap-q10',
    question: 'What keeps the architecture from drifting after launch?',
    options: [
      'A one-off training session',
      'Governance — decision rights, cadence, and a change-request path',
      'A policy memo',
      'Locking the files',
    ],
    correctIndex: 1,
    explanation: 'Governance is what keeps the architecture consistent and continuously improving.',
  },
];

export interface CapstoneItem {
  id: string;
  state: CapstoneItemState;
}

export type CapstoneItemState = 'ready' | 'needs-work';

export interface CapstoneDraft {
  items: CapstoneItem[];
}

export function emptyCapstoneDraft(): CapstoneDraft {
  return { items: [] };
}

export function readCapstoneDraft(data: unknown): CapstoneDraft {
  if (!data || typeof data !== 'object') return emptyCapstoneDraft();
  const d = data as Partial<CapstoneDraft>;
  return { items: Array.isArray(d.items) ? d.items : [] };
}
