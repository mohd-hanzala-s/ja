import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';
import { PEOPLE } from './talent';

// Stage 16 (Succession). Grounded in research/04-analytics-talent-succession.md
// and docs/cheatsheets/talent-review-succession.md. Readiness categories follow
// the prompt: Ready Now, Ready <1 Year, Ready 1–2 Years, Future Pipeline.

export const SUCCESSION_CHAIN = [
  { term: 'Critical role identification', detail: 'Which roles would hurt most if suddenly vacant.' },
  { term: 'Successor identification', detail: 'Who could credibly step into each role.' },
  { term: 'Readiness assessment', detail: 'How soon they could step up, against a standard.' },
  { term: 'Development plan', detail: 'Closing the gaps between current and ready.' },
  { term: 'Experience assignment', detail: 'Stretch roles and exposure that build readiness.' },
  { term: 'Succession review', detail: 'Re-assess bench strength on a regular cadence.' },
];

export interface ReadinessLevel {
  id: string;
  label: string;
  detail: string;
  tone: 'success' | 'info' | 'warning' | 'neutral';
}

export const READINESS_LEVELS: ReadinessLevel[] = [
  { id: 'ready-now', label: 'Ready Now', detail: 'Could step in immediately with minimal risk.', tone: 'success' },
  { id: 'ready-1yr', label: 'Ready <1 Year', detail: 'Can be ready within 12 months with targeted development.', tone: 'info' },
  { id: 'ready-1-2yr', label: 'Ready 1–2 Years', detail: 'Longer horizon; needs planned experience and development.', tone: 'warning' },
  { id: 'future', label: 'Future Pipeline', detail: 'Early-career talent to develop for the longer term.', tone: 'neutral' },
];

export interface CriticalRole {
  id: string;
  title: string;
  reason: string;
}

// RegulaTech's critical roles — the roles identified in the Job Architecture
// stage that carry disproportionate business importance or risk. Used as the
// fallback set for the Succession Heatmap when the learner has not yet tagged
// roles as critical in their own Job Architecture draft.
export const CRITICAL_ROLES: CriticalRole[] = [
  { id: 'head-reg', title: 'Head of Regulatory Reporting', reason: 'Owns the client-facing regulatory authority and rule governance — a single point of failure.' },
  { id: 'head-eng', title: 'Head of Engineering', reason: 'Accountable for platform reliability across every product line.' },
  { id: 'eae', title: 'Enterprise Account Executive', reason: 'Tier-1 bank revenue concentration in a few senior relationships.' },
  { id: 'sr-reg-analyst', title: 'Senior Regulatory Reporting Analyst', reason: 'Scarce XBRL/taxonomy domain expertise that is hard to replace.' },
  { id: 'sr-data-eng', title: 'Senior Data Engineer', reason: 'Owns the data-integrity pipeline that client reporting depends on.' },
];

export const SUCCESSION_CONCEPTS: Concept[] = [
  {
    id: 'succession-planning',
    term: 'Succession Planning',
    short: 'Making sure critical roles have a bench of ready successors before they are needed.',
    what: 'The process of identifying critical roles, naming potential successors, assessing their readiness, and closing gaps through development and stretch experience — reviewed on a regular cadence.',
    why: 'Critical roles concentrate business risk. When one goes vacant unexpectedly, the cost is far higher than a normal vacancy — so readiness must be built in advance, not improvised.',
    when: 'After talent management (which identifies the people), and continuously — not only when someone resigns.',
    inputs: ['Critical role list', 'Talent review output (performance/potential)', 'Readiness assessment', 'Development plans'],
    how: ['Identify critical roles', 'Identify successors', 'Assess readiness', 'Build development plans', 'Assign stretch experience', 'Review bench regularly'],
    output: 'A succession heatmap: critical roles mapped to successors by readiness, with development plans.',
    who: ['Executives', 'Managers', 'HRBPs', 'Talent COE'],
    decisions: ['Who is the designated successor', 'How ready the bench is', 'What development to fund', 'Where risk is concentrated'],
    enablesNext: 'Development plans, internal mobility, and retention of successors.',
    mistakes: ['Only planning for the top leadership team', 'Naming successors with no development plan', 'Letting the plan go stale between reviews', 'Treating readiness as a promise rather than a status'],
  },
  {
    id: 'critical-role',
    term: 'Critical Role',
    short: 'A role with disproportionate business importance or risk — the focus of succession.',
    what: 'A role whose vacancy or underperformance would cause disproportionate harm to the business — through strategic importance, scarce skills, revenue concentration, or single points of failure. Critical is about the role, not the person in it.',
    why: 'Succession resources are finite, so they must be directed at the roles where failure is most costly — not spread evenly across the whole organization.',
    when: 'During talent and succession reviews, and whenever strategy shifts the relative importance of roles.',
    inputs: ['Business strategy', 'Operating model', 'Risk assessment', 'Skill scarcity data'],
    how: ['Ask which roles would hurt most if vacant', 'Check for single points of failure', 'Assess skill scarcity and time-to-hire', 'Confirm and review the list with leadership'],
    output: 'A short, defensible list of critical roles with reasons.',
    who: ['Executives', 'Managers', 'HRBPs'],
    decisions: ['Where to focus succession', 'Which roles need retention plans', 'Where to cross-train'],
    enablesNext: 'Succession planning, retention, and internal mobility.',
    mistakes: ['Equating critical with senior — a scarce specialist can be more critical than a VP', 'Ignoring the list until a resignation forces it', 'Confusing the critical role with the current incumbent'],
  },
];

export const SUCCESSION_SCENARIOS: Scenario[] = [
  {
    id: 'succ-s1',
    prompt: 'RegulaTech’s Head of Regulatory Reporting resigns unexpectedly. The company had no named successor. What does this reveal?',
    options: [
      { label: 'The role was critical but the bench was not planned — succession must be proactive, not reactive.', correct: true, feedback: 'Correct. Critical roles need a planned bench before the vacancy happens.' },
      { label: 'Succession planning only matters for the C-suite.', correct: false, feedback: 'A critical role can sit anywhere — a scarce specialist is often more critical than a VP.' },
      { label: 'Nothing — resignation always disrupts.', correct: false, feedback: 'Disruption is the point of succession planning: minimize the damage of the inevitable.' },
    ],
  },
  {
    id: 'succ-s2',
    prompt: 'A Senior Regulatory Reporting Analyst is tagged “Ready Now” for a Head-of-Practice role. What must the plan include?',
    options: [
      { label: 'Nothing — “Ready Now” means the plan is done.', correct: false, feedback: 'Readiness is a status, not a promise. The successor still needs exposure and a development plan.' },
      { label: 'A development and experience plan, plus regular review, to keep that readiness current.', correct: true, feedback: 'Correct. Readiness decays without continued stretch experience and review.' },
      { label: 'A promise of promotion within 30 days.', correct: false, feedback: 'Succession is not a guarantee of promotion — it is preparedness, not entitlement.' },
    ],
  },
  {
    id: 'succ-s3',
    prompt: 'Which role is most likely critical even though it is not senior?',
    options: [
      { label: 'A scarce XBRL/taxonomy analyst whose exit would stall client reporting.', correct: true, feedback: 'Correct. Critical is about importance and risk — scarcity can outweigh seniority.' },
      { label: 'The CEO only.', correct: false, feedback: 'Critical roles exist at every level, not only the top.' },
      { label: 'Every role equally.', correct: false, feedback: 'If everything is critical, nothing is — resources must focus on where failure is most costly.' },
    ],
  },
  {
    id: 'succ-s4',
    prompt: 'A succession plan was built two years ago and never revisited. What is the risk?',
    options: [
      { label: 'None — plans do not expire.', correct: false, feedback: 'Roles, people, and strategy shift; a stale plan is a false sense of security.' },
      { label: 'The bench may no longer match the roles or the people — succession needs a review cadence.', correct: true, feedback: 'Correct. Succession is a living process reviewed on a cadence, not a one-off document.' },
      { label: 'Only legal risk.', correct: false, feedback: 'The real risk is operational: being caught without a ready successor.' },
    ],
  },
  {
    id: 'succ-s5',
    prompt: 'A successor is marked “Ready Now”, but when the role opens they decline it. What went wrong?',
    options: [
      { label: 'The plan never confirmed aspiration and personal circumstances — readiness assumed willingness.', correct: true, feedback: 'Correct. Readiness without a conversation about aspiration is a common failure mode.' },
      { label: 'The role was not actually critical.', correct: false, feedback: 'The issue is the successor’s willingness, not the role’s criticality.' },
      { label: 'Succession planning cannot prevent this.', correct: false, feedback: 'A good plan checks aspiration and circumstances, not just capability.' },
    ],
  },
];

export const SUCCESSION_QUIZ: QuizQuestion[] = [
  {
    id: 'succ-q1',
    question: 'Which is the correct succession chain?',
    options: [
      'Successor → Readiness → Critical role → Development → Review',
      'Critical role identification → Successor identification → Readiness → Development → Experience → Review',
      'Development → Critical role → Review → Successor',
      'Review → Successor → Readiness → Critical role',
    ],
    correctIndex: 1,
    explanation: 'Succession flows from critical roles to successors, readiness, development, experience, and review.',
  },
  {
    id: 'succ-q2',
    question: 'A critical role is defined by…',
    options: [
      'Its seniority',
      'Disproportionate business importance or risk',
      'The incumbent’s tenure',
      'Its headcount',
    ],
    correctIndex: 1,
    explanation: 'Critical is about importance and risk — a scarce specialist can outrank a VP.',
  },
  {
    id: 'succ-q3',
    question: 'What is “bench strength”?',
    options: [
      'How many employees are on the payroll',
      'The readiness and depth of successors for critical roles',
      'The size of the leadership team',
      'The training budget',
    ],
    correctIndex: 1,
    explanation: 'Bench strength is the depth of ready successors available for critical roles.',
  },
  {
    id: 'succ-q4',
    question: '“Ready Now” means the successor…',
    options: [
      'Has been promoted already',
      'Could step in immediately with minimal risk',
      'Will never need development',
      'Is guaranteed the role',
    ],
    correctIndex: 1,
    explanation: 'Ready Now means immediate capability — not a guarantee of promotion.',
  },
  {
    id: 'succ-q5',
    question: 'Why does a succession plan need a review cadence?',
    options: [
      'Plans never change',
      'Roles, people, and strategy shift — a stale plan is false security',
      'To satisfy auditors only',
      'Because HR needs paperwork',
    ],
    correctIndex: 1,
    explanation: 'Succession is a living process, reviewed regularly, not a one-off document.',
  },
  {
    id: 'succ-q6',
    question: 'Readiness is best described as…',
    options: [
      'A permanent label',
      'A current status that must be maintained through development and experience',
      'A promise of promotion',
      'A measure of seniority',
    ],
    correctIndex: 1,
    explanation: 'Readiness reflects current capability and decays without continued development and review.',
  },
];

export interface SuccessionPlan {
  roleId: string;
  successorId: string;
  readiness: string;
  developmentPlan: string;
}

export interface SuccessionDraft {
  plans: SuccessionPlan[];
}

export function emptySuccessionDraft(): SuccessionDraft {
  return { plans: [] };
}

export function readSuccessionDraft(data: unknown): SuccessionDraft {
  if (!data || typeof data !== 'object') return emptySuccessionDraft();
  const d = data as Partial<SuccessionDraft>;
  return { plans: Array.isArray(d.plans) ? d.plans : [] };
}

export { PEOPLE };
