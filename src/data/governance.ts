import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 20 (Governance). Grounded in the change-management (ADKAR, Kotter) and
// RACI/RAPID decision-rights guidance in research/05-learning-employee-experience-od.md
// and docs/cheatsheets/change-management-adkar-kotter.md. Governance is the
// mechanism that keeps the architecture consistent and continuously improves it;
// change management is how you get there and make it stick.

export const CHANGE_CHAIN = [
  { term: 'Stakeholder mapping', detail: 'Identify who is affected, who decides, and who can block.' },
  { term: 'Change impact assessment', detail: 'Work out what changes for each group — process, tooling, and work.' },
  { term: 'Executive sponsorship', detail: 'One credible sponsor who owns the outcome, not just the kickoff.' },
  { term: 'SME & HRBP engagement', detail: 'Co-create with the people who know the work and the business.' },
  { term: 'Communication & pilots', detail: 'Explain the why, then pilot small and learn before scaling.' },
  { term: 'Feedback & adoption', detail: 'Loop feedback into fixes and measure real usage, not just training.' },
  { term: 'Govern', detail: 'Hand the change to a standing model of roles, decisions, and cadence.' },
];

export const GOVERNANCE_ROLES = [
  { id: 'exec-sponsor', role: 'Executive Sponsor', detail: 'Owns the outcome, removes barriers, and approves major changes.' },
  { id: 'hr-leadership', role: 'HR Leadership', detail: 'Sets strategy and owns the framework and its consistency.' },
  { id: 'talent-coe', role: 'Talent COE', detail: 'Designs, maintains, and runs the architecture day to day.' },
  { id: 'od', role: 'OD', detail: 'Connects the architecture to organization design and effectiveness.' },
  { id: 'ld', role: 'L&D', detail: 'Turns gaps into learning and owns the academy and pathways.' },
  { id: 'hrbp', role: 'HRBPs', detail: 'Translate the architecture to the business and gather feedback.' },
  { id: 'business-leader', role: 'Business Leaders', detail: 'Approve how work is grouped and leveled in their function.' },
  { id: 'functional-sme', role: 'Functional SMEs', detail: 'Provide the domain expertise that defines jobs and skills.' },
  { id: 'managers', role: 'Managers', detail: 'Apply the architecture to their people and surface issues.' },
  { id: 'people-analytics', role: 'People Analytics', detail: 'Supply data, metrics, and evidence for decisions and reviews.' },
  { id: 'hr-operations', role: 'HR Operations', detail: 'Operate the system and keep data clean and current.' },
] as const;

export const GOVERNANCE_CADENCE = [
  { id: 'annual', cadence: 'Annual review', detail: 'Full re-validation of families, levels, and the framework against strategy.' },
  { id: 'quarterly', cadence: 'Quarterly', detail: 'Review change requests, data quality, and metric trends.' },
  { id: 'ad-hoc', cadence: 'Change requests', detail: 'Structured requests for any addition or change, routed to the right owner.' },
] as const;

export const RACI_ROLES = [
  { id: 'exec-sponsor', role: 'Executive Sponsor' },
  { id: 'hr-leadership', role: 'HR Leadership' },
  { id: 'talent-coe', role: 'Talent COE' },
  { id: 'business-leader', role: 'Business Leader' },
  { id: 'functional-sme', role: 'Functional SME' },
  { id: 'people-analytics', role: 'People Analytics' },
] as const;

export const RACI_ACTIVITIES = [
  { id: 'approve-family', activity: 'Approve a new Job Family' },
  { id: 'change-level', activity: 'Change a Job Level definition' },
  { id: 'approve-eval', activity: 'Approve a Job Evaluation result' },
  { id: 'add-skill', activity: 'Add a skill to the taxonomy' },
  { id: 'annual-review', activity: 'Approve the annual architecture review' },
] as const;

export type RaciValue = '' | 'R' | 'A' | 'C' | 'I';

export const RACI_RECOMMENDED: Record<string, Record<string, RaciValue>> = {
  'approve-family': {
    'exec-sponsor': 'A',
    'hr-leadership': 'I',
    'talent-coe': 'R',
    'business-leader': 'C',
    'functional-sme': 'C',
    'people-analytics': 'C',
  },
  'change-level': {
    'exec-sponsor': 'I',
    'hr-leadership': 'A',
    'talent-coe': 'R',
    'business-leader': 'C',
    'functional-sme': 'C',
    'people-analytics': 'I',
  },
  'approve-eval': {
    'exec-sponsor': 'I',
    'hr-leadership': 'A',
    'talent-coe': 'R',
    'business-leader': 'C',
    'functional-sme': 'C',
    'people-analytics': 'C',
  },
  'add-skill': {
    'exec-sponsor': 'I',
    'hr-leadership': 'I',
    'talent-coe': 'A',
    'business-leader': 'C',
    'functional-sme': 'R',
    'people-analytics': 'I',
  },
  'annual-review': {
    'exec-sponsor': 'A',
    'hr-leadership': 'R',
    'talent-coe': 'C',
    'business-leader': 'I',
    'functional-sme': 'C',
    'people-analytics': 'C',
  },
};

export const GOVERNANCE_CONCEPTS: Concept[] = [
  {
    id: 'change-management',
    term: 'Change Management',
    short: 'The discipline of moving people from current to future state — and making it stick.',
    what: 'The structured work of preparing, supporting, and embedding a change — through stakeholder mapping, change impact, sponsorship, engagement, communication, pilots, feedback loops, and adoption measurement.',
    why: 'A perfectly designed architecture that nobody uses is worth nothing. Change management turns the design into actual adoption.',
    when: 'Whenever a framework is designed, validated, or changed — and continuously through implementation.',
    inputs: ['Stakeholder map', 'Change impact assessment', 'Sponsor and SME network', 'Communication plan'],
    how: ['Map stakeholders and impact', 'Secure executive sponsorship', 'Engage SMEs and HRBPs', 'Communicate the why', 'Pilot and learn', 'Measure adoption and reinforce'],
    output: 'An adopted framework with a feedback loop and measured usage — not just a delivered document.',
    who: ['Executive sponsor', 'HR and COEs', 'Managers', 'Employees', 'HRBPs'],
    decisions: ['Who to engage and in what order', 'How to communicate the why', 'Where to pilot', 'How to measure adoption'],
    enablesNext: 'Governance — the standing model that keeps the change in place.',
    mistakes: ['Starting with training before people understand why', 'One-way communication', 'No single accountable sponsor', 'Declaring victory too early'],
  },
  {
    id: 'governance-model',
    term: 'Governance Model',
    short: 'The roles, decision rights, and cadence that keep the architecture consistent.',
    what: 'A standing structure of roles (sponsor, COE, SMEs, HRBPs, analytics, operations), clear decision rights for each type of change, a review cadence, a change-request process, and framework/data ownership with version control.',
    why: 'Architectures drift without governance — titles multiply, levels blur, and skills go stale. Governance makes the framework a living, governed asset instead of a one-off project.',
    when: 'Continuously, from the moment the first framework ships, through annual reviews.',
    inputs: ['Framework designs', 'Decision-rights model (RACI/RAPID)', 'Change-request process', 'Review calendar'],
    how: ['Define roles and decision rights', 'Set review cadence', 'Establish the change-request process', 'Assign data and framework ownership', 'Version and audit changes'],
    output: 'A governance charter: roles, decisions, cadence, and a change-request path with version control.',
    who: ['Executive sponsor', 'HR Leadership', 'Talent COE', 'Business leaders', 'Functional SMEs', 'People Analytics'],
    decisions: ['Who decides each change type', 'How often to review', 'How changes are requested and versioned'],
    enablesNext: 'Analytics (metrics to govern) and AI (governance for algorithms), then continuous improvement.',
    mistakes: ['No single Accountable per decision (diffused ownership)', 'No change-request process, so changes happen ad hoc', 'A governance model that never meets or never enforces', 'Confusing data ownership with framework ownership'],
  },
];

export const GOVERNANCE_SCENARIOS: Scenario[] = [
  {
    id: 'gov-s1',
    prompt: 'Two managers each approve the creation of their own job titles, and within a year the catalog has 40 duplicate titles. What is missing?',
    options: [
      { label: 'Governance — a single Accountable for title changes and a change-request process.', correct: true, feedback: 'Correct. Without decision rights and a change-request path, the architecture drifts.' },
      { label: 'More training for managers.', correct: false, feedback: 'The issue is decision rights, not knowledge. Training cannot fix diffused ownership.' },
      { label: 'A longer job catalog.', correct: false, feedback: 'Adding more titles is the symptom, not the fix.' },
    ],
  },
  {
    id: 'gov-s2',
    prompt: 'RegulaTech launches a new Job Architecture with a big training rollout, but adoption stays near zero. What was skipped?',
    options: [
      { label: 'The why — awareness and desire before knowledge (training came first).', correct: true, feedback: 'Correct. Starting with training before people understand why the change matters produces low adoption.' },
      { label: 'The technology stack.', correct: false, feedback: 'Technology is not the root cause — the change was not led.' },
      { label: 'The salary review.', correct: false, feedback: 'Pay is downstream; the issue is change leadership, not compensation.' },
    ],
  },
  {
    id: 'gov-s3',
    prompt: 'A Job Evaluation result is disputed. Which role should be Accountable for the final decision?',
    options: [
      { label: 'One owner (e.g., HR Leadership) — a single A, with SMEs Consulted.', correct: true, feedback: 'Correct. The RACI rule is a single Accountable per decision, with input from others.' },
      { label: 'Everyone in the committee equally.', correct: false, feedback: 'Equal ownership means no ownership — a decision with no single A never resolves.' },
      { label: 'The job holder.', correct: false, feedback: 'The incumbent has a voice (Consulted/Informed) but does not own the evaluation outcome.' },
    ],
  },
  {
    id: 'gov-s4',
    prompt: 'A governance committee meets annually but never enforces anything in between. What is the flaw?',
    options: [
      { label: 'No operating cadence and no change-request process for the time between reviews.', correct: true, feedback: 'Correct. Governance needs a cadence and a live change-request path, not one annual meeting.' },
      { label: 'The members are unqualified.', correct: false, feedback: 'The flaw is structural — no cadence or request path — not the people.' },
      { label: 'Annual reviews are too frequent.', correct: false, feedback: 'Annual is fine for full review; the problem is nothing between reviews.' },
    ],
  },
  {
    id: 'gov-s5',
    prompt: 'A skill is added to the taxonomy by whoever asks for it, with no version control. What breaks?',
    options: [
      { label: 'Data integrity and consistency — no single owner or versioning means the taxonomy goes stale and conflicted.', correct: true, feedback: 'Correct. Skills need governed ownership and version control like any data asset.' },
      { label: 'Nothing — flexibility is good.', correct: false, feedback: 'Uncontrolled additions create duplicates and conflicts that undermine the whole taxonomy.' },
      { label: 'Only the search function.', correct: false, feedback: 'The impact is far broader — role mapping, learning, and analytics all depend on a governed taxonomy.' },
    ],
  },
];

export const GOVERNANCE_QUIZ: QuizQuestion[] = [
  {
    id: 'gov-q1',
    question: 'In RACI, which role owns the outcome with exactly one person per task?',
    options: ['Responsible (R)', 'Accountable (A)', 'Consulted (C)', 'Informed (I)'],
    correctIndex: 1,
    explanation: 'Accountable owns the outcome — and there must be exactly one A per deliverable.',
  },
  {
    id: 'gov-q2',
    question: 'The first step of effective change management is…',
    options: [
      'Rolling out training',
      'Building awareness of why the change is needed',
      'Writing the governance charter',
      'Updating the HR system',
    ],
    correctIndex: 1,
    explanation: 'People must understand why (awareness) before training (knowledge) can work.',
  },
  {
    id: 'gov-q3',
    question: 'What does the governance model’s change-request process enable?',
    options: [
      'Ad hoc title creation',
      'Structured, routed, and versioned changes to the framework',
      'Faster duplicate titles',
      'Removing all review',
    ],
    correctIndex: 1,
    explanation: 'A change-request process routes changes to the right owner and keeps a versioned record.',
  },
  {
    id: 'gov-q4',
    question: 'Why does an architecture drift without governance?',
    options: [
      'Nothing changes',
      'Titles, levels, and skills change ad hoc without decision rights or version control',
      'Governance is optional',
      'Employees prefer chaos',
    ],
    correctIndex: 1,
    explanation: 'Without decision rights and version control, local changes accumulate and the framework drifts.',
  },
  {
    id: 'gov-q5',
    question: 'Which is the correct cadence structure?',
    options: [
      'Annual review only',
      'Annual full review, quarterly change/data review, and a live change-request path',
      'Daily review of everything',
      'No cadence needed',
    ],
    correctIndex: 1,
    explanation: 'Governance combines an annual full review with a quarterly cadence and a live change-request path.',
  },
  {
    id: 'gov-q6',
    question: 'Executive sponsorship matters because…',
    options: [
      'The sponsor attends the kickoff',
      'The sponsor owns the outcome and removes barriers beyond the kickoff',
      'Sponsors write the code',
      'It is a formality',
    ],
    correctIndex: 1,
    explanation: 'A sponsor must own the outcome and remove barriers throughout — not just appear at launch.',
  },
];

export interface RaciAssignment {
  activityId: string;
  roleId: string;
  value: RaciValue;
}

export interface GovernanceDraft {
  assignments: RaciAssignment[];
}

export function emptyGovernanceDraft(): GovernanceDraft {
  return { assignments: [] };
}

export function readGovernanceDraft(data: unknown): GovernanceDraft {
  if (!data || typeof data !== 'object') return emptyGovernanceDraft();
  const d = data as Partial<GovernanceDraft>;
  return { assignments: Array.isArray(d.assignments) ? d.assignments : [] };
}
