import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 14 (Performance). Grounded in research/04-analytics-talent-succession.md
// (OKR vs KPI vs KRA — Perdoo / academy synthesis) and the standard MBO/SMART
// goal-setting practice. The chain traces from the job profile to the review.

export const PERFORMANCE_CHAIN = [
  { term: 'Job', detail: 'The standardized work, defined by the job profile.' },
  { term: 'Responsibilities', detail: 'What the role is accountable for delivering.' },
  { term: 'Outcomes', detail: 'The results those responsibilities should produce.' },
  { term: 'KRAs', detail: 'Key Result Areas — the broad accountabilities the role owns.' },
  { term: 'KPIs', detail: 'Metrics + targets that measure whether outcomes are met.' },
  { term: 'Goals', detail: 'Objectives (often OKRs) that drive change and improvement.' },
  { term: 'Performance Review', detail: 'The calibration conversation that closes the loop.' },
];

export const MEASUREMENT_TERMS = [
  { name: 'KRA', short: 'Key Result Area', description: 'A broad area of accountability the role exists to deliver — the “what I own”.' },
  { name: 'KPI', short: 'Key Performance Indicator', description: 'A metric plus a target that monitors ongoing health — the “how we measure it”.' },
  { name: 'OKR', short: 'Objective + Key Results', description: 'An aspirational goal plus measurable results that drive change each cycle.' },
] as const;

export const SMART_CRITERIA = [
  { letter: 'S', name: 'Specific', description: 'Names exactly what will be delivered.' },
  { letter: 'M', name: 'Measurable', description: 'Has a number or observable proof.' },
  { letter: 'A', name: 'Achievable', description: 'Ambitious but attainable with effort.' },
  { letter: 'R', name: 'Relevant', description: 'Ties to strategy and the role.' },
  { letter: 'T', name: 'Time-bound', description: 'Has a deadline or cadence.' },
] as const;

export const WEAK_ARCHITECTURE_NOTE =
  'Performance management inherits the architecture it sits on. If jobs are blurred, levels inconsistent, and competencies undefined, then goals, KPIs, and reviews will be vague, unfair, and impossible to calibrate. You cannot run strong performance management on top of weak Job Architecture.';

export const WORKED_GOAL = {
  role: 'Backend Engineer',
  kra: 'Platform data integrity',
  kpi: 'Reduce data-quality incidents by 40% (from 5/month to 3/month)',
  objective: 'Ship automated validation on the reporting data pipeline to cut manual checks and catch errors earlier.',
  behavioral: 'Owns end-to-end quality; raises defects with root-cause context.',
  smart: {
    Specific: true,
    Measurable: true,
    Achievable: true,
    Relevant: true,
    'Time-bound': true,
  },
};

export const PERFORMANCE_CONCEPTS: Concept[] = [
  {
    id: 'performance-management',
    term: 'Performance Management',
    short: 'Turning the job profile into goals, measures, and reviews that are fair because the architecture is clear.',
    what: 'The system that aligns each role’s responsibilities and outcomes to goals (KRAs, KPIs, OKRs), measures them, and reviews them through calibrated conversations — including competency assessment, development plans, and, where needed, performance improvement plans.',
    why: 'It makes expectations explicit and review defensible, so people know what success looks like and are judged on the work, not on politics.',
    when: 'After job architecture and competencies exist, and continuously through the goal cycle and review cadence.',
    inputs: ['Job profiles', 'Competency model', 'Business goals', 'Performance history'],
    how: ['Translate responsibilities into KRAs', 'Attach KPIs to each KRA', 'Set SMART/OKR goals', 'Add behavioral and competency expectations', 'Calibrate and review'],
    output: 'Role-level goals and measures, plus a calibrated review process.',
    who: ['Managers', 'Employees', 'HR', 'Leadership'],
    decisions: ['What to measure', 'How to calibrate ratings', 'What development follows'],
    enablesNext: 'Talent identification, development plans, and succession.',
    mistakes: ['Goals detached from role expectations', 'Rating the person, not the outcomes', 'No calibration across managers', 'Confusing KPIs with OKRs'],
  },
  {
    id: 'calibration',
    term: 'Calibration',
    short: 'Managers aligning their ratings against shared standards so the review is fair, not luck-of-the-draw.',
    what: 'A facilitated session where managers compare draft ratings for people doing similar work, debate differences against evidence and anchor cases, and agree a consistent standard before reviews are finalized.',
    why: 'Without it, different managers apply different yardsticks — the classic leniency/severity drift — and ratings become meaningless or legally risky.',
    when: 'At the end of each review cycle, before ratings and consequences are finalized.',
    inputs: ['Draft ratings and evidence', 'Anchor cases', 'Competency and KPI definitions'],
    how: ['Agree anchors', 'Compare ratings for similar roles', 'Debate against evidence', 'Adjust to a consistent standard', 'Document rationale'],
    output: 'A calibrated, defensible set of ratings.',
    who: ['Managers', 'HR', 'Leadership'],
    decisions: ['Who is rated what', 'Where ratings drift', 'How to standardize'],
    enablesNext: 'Talent review and development decisions.',
    mistakes: ['Resolving disagreements by seniority', 'No anchor cases', 'Documenting nothing so ratings cannot be defended'],
  },
];

export const PERFORMANCE_SCENARIOS: Scenario[] = [
  {
    id: 'perf-s1',
    prompt: 'A manager writes a goal: “Be a better team player.” What is wrong with it?',
    options: [
      { label: 'It is not SMART — vague, unmeasurable, and not time-bound.', correct: true, feedback: 'Correct. “Better team player” names no specific, measurable outcome. A SMART version would specify a behavior and a measure.' },
      { label: 'It is too specific.', correct: false, feedback: 'The problem is the opposite — it is too vague to measure or review.' },
      { label: 'Nothing — it is a fine goal.', correct: false, feedback: 'Without specificity or measure, the review will be subjective and indefensible.' },
    ],
  },
  {
    id: 'perf-s2',
    prompt: 'RegulaTech wants to monitor steady-state reporting accuracy. Which is the right tool — KPI, KRA, or OKR?',
    options: [
      { label: 'A KPI — a metric plus target that tracks ongoing health.', correct: true, feedback: 'Correct. Monitoring stable operations is a KPI. KRAs define the accountability area; OKRs drive change.' },
      { label: 'An OKR — to set an aspirational stretch target.', correct: false, feedback: 'OKRs drive change and improvement, not steady-state monitoring.' },
      { label: 'A KRA — to list the accountability.', correct: false, feedback: 'A KRA names the area of ownership, not the metric that measures it.' },
    ],
  },
  {
    id: 'perf-s3',
    prompt: 'Two managers rate “Customer Focus” very differently for the same role. What is the fix?',
    options: [
      { label: 'Calibrate — compare against shared behavioral anchors and agree a standard.', correct: true, feedback: 'Correct. Calibration against anchors, not negotiation, is what makes ratings consistent.' },
      { label: 'Let each manager keep their own standard.', correct: false, feedback: 'Inconsistent standards make reviews unfair and legally risky.' },
      { label: 'Average the two ratings.', correct: false, feedback: 'Averaging hides the inconsistency instead of resolving it.' },
    ],
  },
  {
    id: 'perf-s4',
    prompt: 'A review says an engineer “underperformed” because they missed three deadlines — but the job profile never defined their deliverables. What is the root problem?',
    options: [
      { label: 'Weak Job Architecture — without defined responsibilities and outcomes, performance cannot be fairly judged.', correct: true, feedback: 'Correct. You cannot hold someone to expectations that were never defined. Strong performance management starts with a clear job profile.' },
      { label: 'The engineer was lazy.', correct: false, feedback: 'The problem is the missing definition of expectations, not the individual.' },
      { label: 'Deadlines are always optional.', correct: false, feedback: 'Deadlines matter, but they must trace to defined responsibilities and outcomes.' },
    ],
  },
  {
    id: 'perf-s5',
    prompt: 'When should you use an OKR instead of a KPI?',
    options: [
      { label: 'To drive change, improvement, or innovation toward a strategic goal.', correct: true, feedback: 'Correct. OKRs are for change; KPIs monitor the steady state.' },
      { label: 'To monitor monthly churn.', correct: false, feedback: 'Monitoring ongoing health is a KPI, not an OKR.' },
      { label: 'Never — they are identical.', correct: false, feedback: 'They serve different purposes: change vs. steady-state monitoring.' },
    ],
  },
];

export const PERFORMANCE_QUIZ: QuizQuestion[] = [
  {
    id: 'perf-q1',
    question: 'Which sequence traces from the job profile to the review?',
    options: [
      'Goals → Job → KPIs → Review',
      'Job → Responsibilities → Outcomes → KRAs → KPIs → Goals → Review',
      'Review → Job → KRAs → KPIs',
      'KPIs → KRAs → Job → Outcomes',
    ],
    correctIndex: 1,
    explanation: 'The chain flows from the job and its responsibilities, to outcomes, KRAs, KPIs, goals, and finally the review.',
  },
  {
    id: 'perf-q2',
    question: 'A KRA is best described as…',
    options: [
      'A metric with a target',
      'A broad area of accountability the role owns',
      'An aspirational change goal',
      'A pay band',
    ],
    correctIndex: 1,
    explanation: 'A KRA is the “what I own”; a KPI is the measure inside it; an OKR drives change.',
  },
  {
    id: 'perf-q3',
    question: 'What does the “M” in SMART stand for?',
    options: ['Meaningful', 'Measurable', 'Mandatory', 'Managerial'],
    correctIndex: 1,
    explanation: 'SMART = Specific, Measurable, Achievable, Relevant, Time-bound.',
  },
  {
    id: 'perf-q4',
    question: 'Why does weak Job Architecture produce weak performance management?',
    options: [
      'Because salaries are confidential',
      'Because you cannot hold people to expectations that were never defined',
      'Because reviews are annual',
      'Because KPIs are hard to calculate',
    ],
    correctIndex: 1,
    explanation: 'Unclear jobs, levels, and competencies mean vague, unfair, uncalibratable expectations.',
  },
  {
    id: 'perf-q5',
    question: 'What is calibration in performance management?',
    options: [
      'Adjusting ratings so every team has equal distributions',
      'Aligning manager ratings against shared standards and anchor cases',
      'Re-running the numbers in a spreadsheet',
      'Interviewing employees about their managers',
    ],
    correctIndex: 1,
    explanation: 'Calibration aligns managers to a common yardstick, so ratings are consistent and defensible.',
  },
  {
    id: 'perf-q6',
    question: 'Which is the correct pairing?',
    options: [
      'KPI = change goal; OKR = steady-state metric',
      'OKR = change/improvement goal; KPI = steady-state metric with target',
      'KRA = metric; KPI = accountability area',
      'OKR and KPI are synonyms',
    ],
    correctIndex: 1,
    explanation: 'OKRs drive change; KPIs monitor ongoing health; KRAs define accountabilities.',
  },
];

export interface GoalDraft {
  role: string;
  kra: string;
  kpi: string;
  objective: string;
  behavioral: string;
  smart: Record<string, boolean>;
}

export interface PerformanceDraft {
  goals: GoalDraft[];
}

export function emptyPerformanceDraft(): PerformanceDraft {
  return { goals: [] };
}

export function readPerformanceDraft(data: unknown): PerformanceDraft {
  if (!data || typeof data !== 'object') return emptyPerformanceDraft();
  const d = data as Partial<PerformanceDraft>;
  return { goals: Array.isArray(d.goals) ? d.goals : [] };
}
