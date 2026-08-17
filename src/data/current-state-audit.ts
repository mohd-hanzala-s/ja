import type { Concept } from './concepts';
import type { Scenario } from './fundamentals-exercises';

// Stage 2 (Current-State Audit) content data.

export const AUDIT_CONCEPTS: Concept[] = [
  {
    id: 'current-state-audit',
    term: 'Current-State Audit',
    short: 'A structured assessment of today’s people architecture to expose what is inconsistent, duplicated, or missing.',
    what: 'The systematic review of the current people architecture — roles, titles, levels, responsibilities, career paths, skills, pay, structure, and critical roles — to establish a factual baseline before designing a future state.',
    why: 'You cannot design a future state you cannot see. The audit turns anecdotal complaints (“titles are a mess”) into a defensible, prioritized list of gaps.',
    when: 'Immediately after discovery, before any framework is designed or changed.',
    inputs: ['Org chart and headcount data', 'Titles and job descriptions', 'Compensation data', 'Leadership interviews', 'Discovery findings'],
    how: [
      'Inventory roles, titles, and levels',
      'Detect duplicates, overlap, and undefined responsibilities',
      'Test leveling and title consistency',
      'Assess career paths, skills, and pay',
      'Review span of control and org layers',
      'Identify critical and hard-to-fill roles',
      'Prioritize gaps against strategy',
    ],
    output: 'A prioritized gap register and a maturity rating, with narrative evidence for each finding.',
    who: ['HR / People architecture lead', 'People analytics', 'Functional leaders', 'Executives'],
    decisions: ['Where the architecture is broken', 'What to fix first', 'How mature the function is today'],
    enablesNext: 'Organization design and job architecture, prioritized by the largest, most strategic gaps.',
    mistakes: ['Auditing titles without the business context', 'Ignoring compensation and career bottlenecks', 'Producing a report with no prioritization'],
  },
  {
    id: 'maturity-model',
    term: 'People Architecture Maturity Model',
    short: 'A five-level scale — Reactive, Emerging, Defined, Integrated, Optimized — for judging how coherent the architecture is.',
    what: 'A model that rates an organization’s people architecture across dimensions (jobs, careers, competencies, skills, capability, governance) from Reactive (ad hoc) to Optimized (governed and data-driven).',
    why: 'A maturity rating gives leaders a single, honest picture of where they are and a target for where to go, rather than a long list of disconnected problems.',
    when: 'During the current-state audit, to summarize findings — and again later to measure progress.',
    inputs: ['Audit findings across all dimensions', 'Scoring anchors per level'],
    how: ['Rate each dimension against level anchors', 'Aggregate into an overall level', 'Narrate what each level means in practice'],
    output: 'An overall maturity level with per-dimension ratings and narrative feedback.',
    who: ['HR leadership', 'Executives', 'People architecture team'],
    decisions: ['How much change is needed', 'Where to sequence investment', 'What “good” looks like'],
    enablesNext: 'A prioritized roadmap from current maturity to target maturity.',
    mistakes: ['Rating generously to look good', 'Scoring without evidence', 'Treating maturity as an end rather than a guide'],
  },
];

export interface AssessDimension {
  id: string;
  title: string;
  description: string;
  signal: string;
}

export const ASSESS_DIMENSIONS: AssessDimension[] = [
  { id: 'duplicate-roles', title: 'Duplicate roles', description: 'Substantially the same work existing under multiple role titles.', signal: 'Product Manager / Product Owner / Solution Manager all doing the same job.' },
  { id: 'inconsistent-titles', title: 'Inconsistent titles', description: 'Titles that do not map to a common, standardized structure.', signal: '“Specialist”, “Lead”, and “Senior” meaning different things per team.' },
  { id: 'role-overlap', title: 'Role overlap', description: 'Two roles sharing responsibility with no clear boundary.', signal: 'Consulting and Implementation both configuring the platform.' },
  { id: 'undefined-responsibilities', title: 'Undefined responsibilities', description: 'Accountability that no role formally owns.', signal: 'No clear owner for first response between Support and Customer Success.' },
  { id: 'level-inconsistencies', title: 'Level inconsistencies', description: 'The same level meaning different scope or authority across teams.', signal: '“Lead” is a manager in Engineering but a senior IC in Sales.' },
  { id: 'career-bottlenecks', title: 'Career bottlenecks', description: 'Limited or blocked progression paths.', signal: 'Engineers must become managers to advance.' },
  { id: 'skill-gaps', title: 'Skill & capability gaps', description: 'Missing skills or organizational capabilities required by strategy.', signal: 'No team owns the strategic “Regulatory Analytics” capability.' },
  { id: 'comp-inconsistencies', title: 'Compensation inconsistencies', description: 'Pay not anchored to consistent levels or bands.', signal: 'Similar work at very different pay points.' },
  { id: 'span-of-control', title: 'Span of control', description: 'The number of direct reports per manager.', signal: 'Managers with two reports next to managers with fifteen.' },
  { id: 'org-layers', title: 'Org layers', description: 'The depth of hierarchy from front-line to executive.', signal: 'Up to eight layers in some functions.' },
  { id: 'critical-roles', title: 'Critical & hard-to-fill roles', description: 'Roles with disproportionate importance or scarcity risk.', signal: 'Head of Regulatory Analytics open for six months.' },
  { id: 'future-capabilities', title: 'Future capability requirements', description: 'Capabilities the strategy will demand that do not yet exist.', signal: 'No roadmap to build future capabilities — reactive hiring.' },
];

export interface ScorecardDimension {
  id: string;
  title: string;
  hint: string;
}

export const SCORECARD_DIMENSIONS: ScorecardDimension[] = [
  { id: 'title-consistency', title: 'Title consistency', hint: 'Do titles map to a common standard?' },
  { id: 'role-clarity', title: 'Role clarity', hint: 'Are roles distinct, with no duplication or overlap?' },
  { id: 'responsibility', title: 'Responsibility definition', hint: 'Is every key accountability clearly owned?' },
  { id: 'leveling', title: 'Leveling consistency', hint: 'Does a level mean the same scope everywhere?' },
  { id: 'career-paths', title: 'Career paths', hint: 'Are progression paths visible and non-blocking?' },
  { id: 'skills', title: 'Skills & capability visibility', hint: 'Can you see what skills and capabilities exist?' },
  { id: 'compensation', title: 'Compensation consistency', hint: 'Is pay anchored to levels and bands?' },
  { id: 'structure', title: 'Structure', hint: 'Are span of control and layers healthy?' },
];

export const SCORECARD_ANCHORS = [
  { score: 1, label: 'Severely inconsistent' },
  { score: 2, label: 'Mostly inconsistent' },
  { score: 3, label: 'Mixed' },
  { score: 4, label: 'Mostly consistent' },
  { score: 5, label: 'Fully consistent' },
];

export interface MaturityLevel {
  level: number;
  name: string;
  blurb: string;
  feedback: string;
}

export const MATURITY_LEVELS: MaturityLevel[] = [
  {
    level: 1,
    name: 'Reactive',
    blurb: 'Ad hoc — every decision made case-by-case.',
    feedback:
      'RegulaTech is operating reactively: titles, levels, and pay are set one decision at a time, with no shared framework. This is exactly the profile of a fast-growing company that hired ahead of its structure. The fix is to establish the spine — standardized jobs and levels — before anything else.',
  },
  {
    level: 2,
    name: 'Emerging',
    blurb: 'Some standardization has started, but it is inconsistent.',
    feedback:
      'There are pockets of standardization, but they do not connect. Some teams have defined levels or competencies while others have none. The next step is to consolidate what exists into one coherent job architecture and agree on design principles.',
  },
  {
    level: 3,
    name: 'Defined',
    blurb: 'Frameworks are documented and applied to most roles.',
    feedback:
      'The core frameworks — job families, levels, tracks, and profiles — exist and are documented. The remaining work is to wire them together so they are used consistently in hiring, pay, and development decisions.',
  },
  {
    level: 4,
    name: 'Integrated',
    blurb: 'Frameworks are connected end-to-end and used in decisions.',
    feedback:
      'The architecture is connected: jobs feed evaluation and careers, skills feed learning and mobility, and decisions consistently reference the frameworks. The focus shifts from building to governing and embedding.',
  },
  {
    level: 5,
    name: 'Optimized',
    blurb: 'Governed, data-driven, and continuously improving.',
    feedback:
      'The architecture is governed, measured, and continuously improved using people analytics. It adapts as the business changes. This is a target state, not a one-time deliverable.',
  },
];

export const MATURITY_DIMENSIONS: ScorecardDimension[] = [
  { id: 'job-arch', title: 'Job Architecture', hint: 'Families, jobs, levels, tracks, and profiles.' },
  { id: 'career-arch', title: 'Career Architecture', hint: 'Pathways, ladders, and promotion criteria.' },
  { id: 'competencies', title: 'Competencies', hint: 'Defined behaviors and proficiency levels.' },
  { id: 'skills', title: 'Skills', hint: 'A governed taxonomy and role mapping.' },
  { id: 'capability', title: 'Capability', hint: 'Organizational capabilities and gaps.' },
  { id: 'governance', title: 'Governance & Analytics', hint: 'Decision rights, cadence, and measurement.' },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

// PRACTICE scenarios: classify the symptom into the right audit dimension.
export const AUDIT_SCENARIOS: Scenario[] = [
  {
    id: 'as1',
    prompt: 'Two roles both own client onboarding, with no agreed boundary between them. This is a signal of…',
    options: [
      { label: 'Role overlap', correct: true, feedback: 'Correct. Two roles sharing responsibility with no clear boundary is role overlap.' },
      { label: 'Span of control', correct: false, feedback: 'Span of control is about the number of direct reports per manager.' },
      { label: 'Org layers', correct: false, feedback: 'Org layers describe the depth of hierarchy, not shared responsibilities.' },
    ],
  },
  {
    id: 'as2',
    prompt: '“Specialist”, “Lead”, and “Senior” mean different things in every team. This signals…',
    options: [
      { label: 'Career bottlenecks', correct: false, feedback: 'Career bottlenecks are about blocked progression, not naming.' },
      { label: 'Inconsistent titles', correct: true, feedback: 'Correct. Titles that do not map to a common standard are inconsistent.' },
      { label: 'Critical roles', correct: false, feedback: 'Critical roles are about disproportionate importance or scarcity.' },
    ],
  },
  {
    id: 'as3',
    prompt: 'Some managers have two direct reports while others have fifteen. This is a…',
    options: [
      { label: 'Span of control problem', correct: true, feedback: 'Correct. Wide variance in direct reports is a span-of-control issue.' },
      { label: 'Compensation inconsistency', correct: false, feedback: 'Pay is not the issue here — it is the number of reports per manager.' },
      { label: 'Duplicate roles', correct: false, feedback: 'Duplicate roles are about the same work under multiple titles.' },
    ],
  },
  {
    id: 'as4',
    prompt: 'Engineers can only advance by becoming people managers. This is a…',
    options: [
      { label: 'Career bottleneck', correct: true, feedback: 'Correct. A blocked or single-path progression is a career bottleneck.' },
      { label: 'Level inconsistency', correct: false, feedback: 'Level inconsistency is about the same level meaning different things.' },
      { label: 'Undefined responsibility', correct: false, feedback: 'Undefined responsibility is about no owner for a key accountability.' },
    ],
  },
  {
    id: 'as5',
    prompt: '“Lead” is a people manager in Engineering but a senior individual contributor in Sales. This is a…',
    options: [
      { label: 'Level inconsistency', correct: true, feedback: 'Correct. The same level meaning different scope or authority across teams.' },
      { label: 'Role overlap', correct: false, feedback: 'Role overlap is about shared responsibilities, not level meaning.' },
      { label: 'Org layer issue', correct: false, feedback: 'Org layers describe hierarchy depth, not level meaning.' },
    ],
  },
];

export const AUDIT_QUIZ: QuizQuestion[] = [
  {
    id: 'a-q1',
    question: 'What is the primary purpose of a current-state audit?',
    options: [
      'To justify a headcount reduction',
      'To establish a factual baseline before designing a future state',
      'To standardize titles immediately',
      'To benchmark pay against competitors',
    ],
    correctIndex: 1,
    explanation: 'The audit turns anecdote into a defensible, prioritized baseline of gaps before any design work.',
  },
  {
    id: 'a-q2',
    question: '“Product Manager”, “Product Owner”, and “Solution Manager” doing the same work is a signal of…',
    options: ['Span of control issues', 'Duplicate roles', 'Career bottlenecks', 'Org layers'],
    correctIndex: 1,
    explanation: 'Substantially the same work under multiple titles indicates duplicate roles.',
  },
  {
    id: 'a-q3',
    question: '“Lead” meaning a people manager in Engineering but a senior individual contributor in Sales is a…',
    options: ['Level inconsistency', 'Compensation issue', 'Customer segment issue', 'Delivery model issue'],
    correctIndex: 0,
    explanation: 'The same level meaning different scope or authority across teams is a level inconsistency.',
  },
  {
    id: 'a-q4',
    question: 'What does span of control refer to?',
    options: [
      'The number of organizational layers',
      'The number of direct reports per manager',
      'The breadth of a role’s responsibilities',
      'The size of the budget a manager controls',
    ],
    correctIndex: 1,
    explanation: 'Span of control is the number of direct reports a manager has — too wide or too narrow both cause problems.',
  },
  {
    id: 'a-q5',
    question: 'What is the correct order of the five maturity levels?',
    options: [
      'Reactive → Emerging → Defined → Integrated → Optimized',
      'Emerging → Reactive → Defined → Optimized → Integrated',
      'Defined → Integrated → Optimized → Reactive → Emerging',
      'Reactive → Defined → Emerging → Optimized → Integrated',
    ],
    correctIndex: 0,
    explanation: 'The model progresses from Reactive through Emerging, Defined, and Integrated to Optimized.',
  },
  {
    id: 'a-q6',
    question: 'An organization rated “Defined” has…',
    options: [
      'No frameworks at all',
      'Frameworks documented and applied to most roles, but not yet connected end-to-end',
      'A fully governed, data-driven architecture',
      'Only a compensation band',
    ],
    correctIndex: 1,
    explanation: '“Defined” means the frameworks exist and are documented; “Integrated” is the next step where they connect end-to-end.',
  },
];
