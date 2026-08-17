import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage: Job Evaluation + Leveling. Grounded in the Job Architecture & Job
// Evaluation research (research/01-job-architecture-evaluation.md). The factor
// model and weights here are an ORIGINAL SYNTHESIS for teaching the mechanics
// of point-factor evaluation — not a reproduction of any licensed methodology
// (Hay, Mercer IPE, WTW GGS point tables are intentionally not reproduced).

export interface EvaluationFactor {
  id: string;
  name: string;
  short: string; // one-line definition
  degrees: string[]; // 5 anchors, index 0..4 = degree 1..5
  defaultWeight: number; // percentage
}

export const EVALUATION_FACTORS: EvaluationFactor[] = [
  {
    id: 'knowledge',
    name: 'Knowledge & expertise',
    short: 'The depth and breadth of specialized knowledge the job requires.',
    degrees: [
      'Applies basic, routine procedures under instruction.',
      'Applies established professional knowledge to own work.',
      'Broad, deep knowledge of a domain, applied independently.',
      'Recognized expert; guides others and resolves hard problems.',
      'Defines the field — enterprise-wide thought leadership.',
    ],
    defaultWeight: 20,
  },
  {
    id: 'complexity',
    name: 'Complexity & problem-solving',
    short: 'How novel and difficult the thinking and problems are.',
    degrees: [
      'Routine, clearly defined tasks with known answers.',
      'Some variety; selects among standard solutions.',
      'Moderately complex; analysis and judgment required.',
      'Complex, novel problems with no standard answer.',
      'Transformational, unprecedented problems across the business.',
    ],
    defaultWeight: 15,
  },
  {
    id: 'accountability',
    name: 'Accountability',
    short: 'What the job is answerable for — tasks, outcomes, or results.',
    degrees: [
      'Answerable for own assigned tasks.',
      'Answerable for own deliverables and their quality.',
      'Answerable for the outcomes of a workstream or team.',
      'Answerable for a function or domain’s results.',
      'Answerable for enterprise-level results.',
    ],
    defaultWeight: 15,
  },
  {
    id: 'decision-making',
    name: 'Decision-making & autonomy',
    short: 'How much freedom the job has to decide without approval.',
    degrees: [
      'Closely supervised; decisions are prescribed.',
      'Guidance available for most decisions.',
      'Acts independently within policy and process.',
      'Sets direction and policy within a domain.',
      'Sets enterprise strategy and direction.',
    ],
    defaultWeight: 10,
  },
  {
    id: 'impact',
    name: 'Business & financial impact',
    short: 'The effect of the job’s outcomes on the business.',
    degrees: [
      'Task-level output with limited ripple.',
      'Team-level output affecting immediate colleagues.',
      'Department-level results affecting cost or service.',
      'Function or business-unit results affecting revenue or risk.',
      'Enterprise or market-level influence on the whole business.',
    ],
    defaultWeight: 20,
  },
  {
    id: 'leadership',
    name: 'Leadership',
    short: 'Whether the job leads people, projects, or a discipline.',
    degrees: [
      'No leadership — individual contribution.',
      'Coaches or mentors colleagues informally.',
      'Leads a team and its delivery.',
      'Leads multiple teams or managers.',
      'Leads a function or the business.',
    ],
    defaultWeight: 5,
  },
  {
    id: 'communication',
    name: 'Communication & influence',
    short: 'The nature and breadth of interaction required.',
    degrees: [
      'Exchanges information with immediate colleagues.',
      'Explains work and options to the team.',
      'Influences peers, partners, and stakeholders.',
      'Influences executives and key clients.',
      'Shapes external and market perception.',
    ],
    defaultWeight: 10,
  },
  {
    id: 'risk',
    name: 'Risk',
    short: 'The level of risk the job manages or is exposed to.',
    degrees: [
      'Minimal risk exposure.',
      'Operational errors with limited consequence.',
      'Financial, compliance, or client risk.',
      'Significant business or reputational risk.',
      'Enterprise-critical or regulatory-critical risk.',
    ],
    defaultWeight: 5,
  },
];

export interface LevelBand {
  min: number; // inclusive
  max: number; // inclusive
  level: string;
  note: string;
}

// Score scale is normalized to 100–500 (degree 1–5 × 100 weight). Bands map the
// weighted score back to the five levels defined in the Job Architecture stage.
export const LEVEL_BANDS: LevelBand[] = [
  { min: 100, max: 179, level: 'Associate', note: 'Performs well-defined work under supervision.' },
  { min: 180, max: 259, level: 'Professional', note: 'Independently delivers work in a defined area.' },
  { min: 260, max: 339, level: 'Senior', note: 'Leads workstreams and solves complex problems.' },
  { min: 340, max: 419, level: 'Principal', note: 'Sets direction for a domain; deep expertise.' },
  { min: 420, max: 500, level: 'Director', note: 'Shapes strategy and organization-wide outcomes.' },
];

export interface EvaluationRole {
  title: string;
  family: string;
  subFamily: string;
  summary: string;
}

// Anchor roles from RegulaTech's Job Architecture (Stage 3). Used as the
// fallback when the learner has not yet built profiles in the Job Architecture
// stage; otherwise the learner's own saved profiles are offered instead.
export const EVALUATION_ROLES: EvaluationRole[] = [
  {
    title: 'Backend Engineer',
    family: 'Technology',
    subFamily: 'Software Engineering',
    summary: 'Designs and operates platform services that process client regulatory data. Owns delivery of well-defined services and technical decisions within them.',
  },
  {
    title: 'Regulatory Reporting Analyst',
    family: 'Regulatory Reporting',
    subFamily: 'Regulatory Analysis',
    summary: 'Interprets regulatory regimes, maintains reporting rules, and validates client outputs. Owns a regulatory domain end to end.',
  },
  {
    title: 'Customer Success Manager',
    family: 'Customer Success',
    subFamily: 'Customer Success',
    summary: 'Drives adoption and retention across an assigned client portfolio. Owns portfolio health and growth, not people.',
  },
  {
    title: 'Head of Engineering',
    family: 'Technology',
    subFamily: 'Software Engineering',
    summary: 'Sets technical direction for the platform, manages engineering managers, and is accountable for reliability and delivery across all product lines.',
  },
  {
    title: 'Head of Regulatory Reporting',
    family: 'Regulatory Reporting',
    subFamily: 'Regulatory Analysis',
    summary: 'Owns the regulatory reporting practice: domain strategy, rule governance, and the client-facing regulatory authority position.',
  },
  {
    title: 'Enterprise Account Executive',
    family: 'Sales',
    subFamily: 'Enterprise Sales',
    summary: 'Owns complex enterprise sales cycles with Tier-1 banks; accountable for revenue and executive relationships.',
  },
];

export interface EvaluationResult {
  role: string;
  family: string;
  score: number;
  level: string;
  weights: { name: string; weight: number }[];
  degrees: { name: string; degree: number }[];
  evaluatedAt: string;
}

export interface EvaluationDraft {
  evaluations: EvaluationResult[];
}

export function emptyEvaluationDraft(): EvaluationDraft {
  return { evaluations: [] };
}

export function readEvaluationDraft(data: unknown): EvaluationDraft {
  if (!data || typeof data !== 'object') return emptyEvaluationDraft();
  const d = data as Partial<EvaluationDraft>;
  return { evaluations: Array.isArray(d.evaluations) ? d.evaluations : [] };
}

export function computeScore(weights: number[], degrees: number[]): number {
  const totalWeight = weights.reduce((s, w) => s + w, 0);
  if (totalWeight <= 0) return 100;
  const normalized = weights.map((w) => (w / totalWeight) * 100);
  const score = normalized.reduce((s, w, i) => s + w * (degrees[i] + 1), 0);
  return Math.round(score);
}

export function scoreToLevel(score: number): LevelBand {
  const clamped = Math.max(100, Math.min(500, score));
  return LEVEL_BANDS.find((b) => clamped >= b.min && clamped <= b.max) ?? LEVEL_BANDS[0];
}

export const EVALUATION_CHAIN = [
  { term: 'Job Evaluation', detail: 'Score the job against factors — the job, not the person.' },
  { term: 'Relative Job Size', detail: 'A defensible total that ranks jobs against each other.' },
  { term: 'Level', detail: 'Map the size to a standardized level in the job architecture.' },
  { term: 'Career Architecture', detail: 'The level slots into a track and ladder with progression criteria.' },
  { term: 'Compensation & Banding', detail: 'Levels feed grades/bands — the last step, not the purpose.' },
];

export interface GovernanceItem {
  heading: string;
  body: string;
}

export const EVALUATION_GOVERNANCE: GovernanceItem[] = [
  {
    heading: 'Who owns evaluation',
    body: 'A standing Job Evaluation Committee chaired by a senior reward/HR lead, with compensation specialists, the HR business partners of the units being evaluated, and line managers who can describe the actual work. Many organizations add a legal or DEI reviewer and a certified facilitator for calibration.',
  },
  {
    heading: 'Evaluate the role, never the person',
    body: 'The committee scores the job’s requirements from the role description — not the incumbent’s performance, credentials, or current salary. If a committee member starts describing the person in the seat, the chair redirects to the work.',
  },
  {
    heading: 'Calibration is the core discipline',
    body: 'Benchmark anchor jobs are scored first and agreed. Every later job is evaluated against those anchors, not against the last job reviewed. This is what keeps factor interpretation consistent across families.',
  },
  {
    heading: 'How disputes are resolved',
    body: 'Disagreements are resolved by re-examining the work — scope, complexity, and accountability — never by negotiation or by the incumbent’s pay. The chair documents the rationale for every grade so it is defensible under pay-transparency and equal-pay scrutiny.',
  },
  {
    heading: 'Consistency across families',
    body: 'One central register is the single source of truth. New and changed roles flow through the same committee using the same anchors, and the committee reviews the register periodically (new roles, restructures, promotions).',
  },
];

export const EVALUATION_CONCEPTS: Concept[] = [
  {
    id: 'job-evaluation',
    term: 'Job Evaluation',
    short: 'Measuring the relative size of a job — the job, not the person in it.',
    what: 'A systematic, defensible method of measuring the relative size of a job by scoring it against a fixed set of factors such as knowledge, complexity, accountability, impact, and risk.',
    why: 'It turns vague comparisons (“this role feels bigger”) into a consistent, auditable ranking that levels and pay can be built on — and that survives equal-pay and pay-transparency scrutiny.',
    when: 'After job architecture, when jobs must be leveled and graded consistently — and whenever new roles, restructures, or promotions arise.',
    inputs: ['Job architecture (families, sub-families, profiles)', 'Evaluation factors and degree anchors', 'Anchor/benchmark jobs'],
    how: ['Agree the factors and degree anchors', 'Evaluate anchor jobs first for calibration', 'Score each job against the factors', 'Sum to a relative size', 'Map size to a level and grade'],
    output: 'A relative size and level for every job, with documented rationale.',
    who: ['Job evaluation committee', 'Compensation', 'HR business partners', 'Functional leaders'],
    decisions: ['What level a job sits at', 'Which grade/band it maps to', 'How jobs rank relative to each other'],
    enablesNext: 'Career architecture, compensation and banding, and consistent progression.',
    mistakes: ['Evaluating the incumbent, not the job', 'Title-driven grades', 'Level inflation to justify raises', 'Inconsistent factor interpretation across units'],
  },
  {
    id: 'job-leveling',
    term: 'Job Leveling',
    short: 'Turning a measured job size into a standardized level — and the guardrail against tenure-based levels.',
    what: 'The step that converts a job’s relative size into a standardized level defined by scope, complexity, accountability, autonomy, impact, and influence.',
    why: 'Levels are the shared vocabulary that careers, pay, and development reference — so they must describe the work, never years of experience.',
    when: 'Continuously — but especially when defining the level ladder and when new jobs are created or existing ones change.',
    inputs: ['Job evaluation output (relative size)', 'Level ladder and definitions', 'Career tracks'],
    how: ['Define the level ladder by work, not tenure', 'Map relative size bands to levels', 'Validate levels across families and tracks', 'Document and govern'],
    output: 'Every job assigned to a defensible, consistent level.',
    who: ['Job evaluation committee', 'Job architecture team', 'Managers', 'Employees'],
    decisions: ['How many levels to use', 'What distinguishes adjacent levels', 'Where each job sits'],
    enablesNext: 'Career architecture, compensation and banding, and performance expectations.',
    mistakes: ['Defining levels by years of experience', 'Too many levels that blur together', 'One-size-fits-all structures ignoring family differences'],
  },
];

export const EVALUATION_SCENARIOS: Scenario[] = [
  {
    id: 'je-s1',
    prompt: 'A committee member argues that Priya should be graded higher because she has a PhD and has been with the company 14 years. What is the correct response?',
    options: [
      { label: 'Agree — tenure and credentials add size to a job.', correct: false, feedback: 'Credentials and tenure describe the person, not the job’s requirements.' },
      { label: 'Redirect to the role description — evaluate the work, not the incumbent.', correct: true, feedback: 'Correct. Evaluation scores the job’s requirements, never the person in the seat.' },
      { label: 'Split the difference to keep everyone happy.', correct: false, feedback: 'Negotiating a grade undermines defensibility and internal equity.' },
    ],
  },
  {
    id: 'je-s2',
    prompt: 'Two “Senior” roles — one in Engineering, one in Sales — score very differently. What does this tell you?',
    options: [
      { label: 'Titles are meaningless; grade by the score and relative size.', correct: true, feedback: 'Correct. Title inflation and level blur are the top failure modes — the measured size, not the title, sets the level.' },
      { label: 'They must be equal because they share the word “Senior”.', correct: false, feedback: '“Senior” is a title, not a measure of work. Different work can sit at different sizes.' },
      { label: 'One of the scores must be wrong.', correct: false, feedback: 'Not necessarily — families can legitimately differ; consistency is about the factors, not identical scores.' },
    ],
  },
  {
    id: 'je-s3',
    prompt: 'A manager asks to add a new level “Senior Principal II” so a high performer can get a raise without changing work. What is the risk?',
    options: [
      { label: 'Level inflation — adding levels to justify pay rather than reflecting changed work.', correct: true, feedback: 'Correct. This is the classic level-inflation failure mode.' },
      { label: 'None — more levels mean more room to grow.', correct: false, feedback: 'Levels should reflect distinct work. Adding one blurs the ladder and erodes defensibility.' },
      { label: 'It will confuse the payroll system.', correct: false, feedback: 'The real risk is governance and equity, not payroll mechanics.' },
    ],
  },
  {
    id: 'je-s4',
    prompt: 'Which factor set best follows the input → throughput → output logic used by the Hay method?',
    options: [
      { label: 'Know-How → Problem Solving → Accountability.', correct: true, feedback: 'Correct. Hay sequences knowledge (input), problem solving (throughput), and accountability (output).' },
      { label: 'Salary → Title → Tenure.', correct: false, feedback: 'None of these are evaluation factors — and they describe the person, not the work.' },
      { label: 'Revenue → Headcount → Location.', correct: false, feedback: 'These are org attributes, not a measurement sequence for job size.' },
    ],
  },
  {
    id: 'je-s5',
    prompt: 'RegulaTech wants to make its levels legally defensible under EU pay transparency. What is the single most important practice?',
    options: [
      { label: 'Evaluate the job against documented factors, with documented rationale, via a calibrated committee.', correct: true, feedback: 'Correct. Documented, calibrated, role-based scoring is what makes grades defensible.' },
      { label: 'Give everyone the same title.', correct: false, feedback: 'Identical titles without consistent measurement solve nothing.' },
      { label: 'Match every salary to the market rate.', correct: false, feedback: 'Market-pricing addresses external competitiveness, not internal equity and defensibility.' },
    ],
  },
];

export const EVALUATION_QUIZ: QuizQuestion[] = [
  {
    id: 'je-q1',
    question: 'What is the primary purpose of job evaluation?',
    options: [
      'To decide how much each employee deserves',
      'To measure the relative size of the job, not the person',
      'To standardize job titles',
      'To set the salary for every employee',
    ],
    correctIndex: 1,
    explanation: 'Job evaluation measures the job’s size against factors — the person is never the input.',
  },
  {
    id: 'je-q2',
    question: 'Which sequence correctly describes the chain that job evaluation feeds?',
    options: [
      'Level → Job Evaluation → Banding → Relative Size',
      'Job Evaluation → Relative Size → Level → Career Architecture → Banding',
      'Banding → Career Architecture → Job Evaluation → Level',
      'Relative Size → Banding → Job Evaluation → Level',
    ],
    correctIndex: 1,
    explanation: 'Evaluation produces a relative size, which maps to a level, then into career architecture and banding.',
  },
  {
    id: 'je-q3',
    question: 'Why should job architecture not become a pure salary exercise?',
    options: [
      'Because salary is confidential',
      'Because the architecture must serve careers, competencies, and learning too — pay is only the last step',
      'Because pay should never be discussed',
      'Because market rates are more accurate',
    ],
    correctIndex: 1,
    explanation: 'The spine serves many frameworks. Reducing it to salary corrupts the whole structure.',
  },
  {
    id: 'je-q4',
    question: 'The Hay method evaluates three factors in what order?',
    options: [
      'Accountability → Know-How → Problem Solving',
      'Know-How → Problem Solving → Accountability',
      'Problem Solving → Accountability → Know-How',
      'Impact → Knowledge → Risk',
    ],
    correctIndex: 1,
    explanation: 'Hay uses input (Know-How) → throughput (Problem Solving) → output (Accountability).',
  },
  {
    id: 'je-q5',
    question: 'What is “calibration” in job evaluation?',
    options: [
      'Adjusting scores so every department has the same number of seniors',
      'Scoring anchor jobs first, then evaluating new jobs against those anchors for consistency',
      'Recalculating salaries every year',
      'Interviewing incumbents about their work',
    ],
    correctIndex: 1,
    explanation: 'Calibration keeps factor interpretation consistent by anchoring every evaluation to agreed benchmark jobs.',
  },
  {
    id: 'je-q6',
    question: 'Which factor dominates the Mercer IPE methodology (per public secondary accounts)?',
    options: [
      'Knowledge',
      'Innovation',
      'Impact',
      'Communication',
    ],
    correctIndex: 2,
    explanation: 'Public summaries describe Impact as the dominant IPE factor (roughly 60%), with Knowledge, Innovation, and Communication smaller.',
  },
  {
    id: 'je-q7',
    question: 'A role is defined by scope, complexity, and accountability, but a manager wants it graded higher because the incumbent is underpaid. What should happen?',
    options: [
      'Grade it higher to fix the pay gap',
      'Keep the grade from the work; address pay separately',
      'Add a new level for this one role',
      'Ignore the request entirely',
    ],
    correctIndex: 1,
    explanation: 'Pay and grade are separate. Fixing pay must not distort the measured size of the job.',
  },
  {
    id: 'je-q8',
    question: 'What is the main difference between factor-based evaluation and market-pricing?',
    options: [
      'They are identical',
      'Factor-based scores internal factors for internal equity; market-pricing compares to external survey data for competitiveness',
      'Market-pricing is illegal',
      'Factor-based evaluation is faster',
    ],
    correctIndex: 1,
    explanation: 'Factor evaluation establishes internal equity; market-pricing establishes external competitiveness — most orgs use both and reconcile.',
  },
];
