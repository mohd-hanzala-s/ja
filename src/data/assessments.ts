// The three-level Assessment System (Prompt 14). Beginner explains concepts,
// Practitioner builds frameworks, Consultant diagnoses an organization and
// recommends an integrated solution. Every question maps to one of twelve
// capability domains so the final scorecard can show capability across the
// whole architecture. Grounded in the same research library as stages 0-24.

export const ASSESSMENT_LEVELS = [
  { id: 'beginner', key: 'Beginner', label: 'Beginner', hint: 'Explain the concepts', effort: '~10 min' },
  { id: 'practitioner', key: 'Practitioner', label: 'Practitioner', hint: 'Build the frameworks', effort: '~10 min' },
  { id: 'consultant', key: 'Consultant', label: 'Consultant', hint: 'Diagnose and recommend', effort: '~10 min' },
] as const;

export type AssessmentLevelId = (typeof ASSESSMENT_LEVELS)[number]['id'];

export const ASSESSMENT_DOMAINS = [
  'People Architecture Knowledge',
  'Job Architecture',
  'Job Evaluation',
  'Career Architecture',
  'Competencies',
  'Skills',
  'Capability',
  'Learning',
  'Performance',
  'Talent',
  'Workforce Planning',
  'HR Transformation',
] as const;

export type AssessmentDomain = (typeof ASSESSMENT_DOMAINS)[number];

export interface AssessmentQuestion {
  id: string;
  level: AssessmentLevelId;
  domain: AssessmentDomain;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  // ── Beginner — explain concepts ──────────────────────────────────────────
  {
    id: 'b-people-arch',
    level: 'beginner',
    domain: 'People Architecture Knowledge',
    question: 'What is People Architecture?',
    options: [
      'The integrated system connecting how work is structured, sized, and developed to strategy',
      'The payroll and benefits system',
      'A single competency framework',
      'The organization chart',
    ],
    correctIndex: 0,
    explanation: 'People Architecture is the integrated set of frameworks plus the governance that keeps them aligned to strategy.',
  },
  {
    id: 'b-job-arch',
    level: 'beginner',
    domain: 'Job Architecture',
    question: 'Which correctly orders work from broadest to most specific?',
    options: [
      'Job → Family → Sub-Family',
      'Family → Sub-Family → Job → Position',
      'Position → Sub-Family → Family',
      'Role → Job → Family',
    ],
    correctIndex: 1,
    explanation: 'Work is structured Job Family → Job Sub-Family → Job → Position, with Role adding accountability in context.',
  },
  {
    id: 'b-job-eval',
    level: 'beginner',
    domain: 'Job Evaluation',
    question: 'Job Evaluation measures the…',
    options: ['person in the job', 'relative size of the job', 'manager’s opinion', 'salary budget'],
    correctIndex: 1,
    explanation: 'You evaluate the job, not the person — the relative size of the work itself.',
  },
  {
    id: 'b-career-arch',
    level: 'beginner',
    domain: 'Career Architecture',
    question: 'A dual career track exists to…',
    options: [
      'Let experts advance without being forced into management',
      'Create more managers',
      'Increase headcount',
      'Reduce promotions',
    ],
    correctIndex: 0,
    explanation: 'The dual track (IC and manager/expert) prevents the “manage or leave” trap.',
  },
  {
    id: 'b-competency',
    level: 'beginner',
    domain: 'Competencies',
    question: 'A Competency is best described as…',
    options: [
      'A specific learned ability',
      'A combination of knowledge, behavior, and ability',
      'A headcount slot',
      'An organizational ability',
    ],
    correctIndex: 1,
    explanation: 'Competencies combine knowledge, behavior, and ability; skills are specific learned abilities.',
  },
  {
    id: 'b-skills',
    level: 'beginner',
    domain: 'Skills',
    question: 'Which is a Skill (not a competency or capability)?',
    options: ['Customer Focus', 'SQL', 'Regulatory Analytics', 'Job Architecture'],
    correctIndex: 1,
    explanation: 'SQL is a specific learned ability. Customer Focus is a competency; Regulatory Analytics is a capability.',
  },
  {
    id: 'b-capability',
    level: 'beginner',
    domain: 'Capability',
    question: 'A Capability is…',
    options: [
      'An individual attribute',
      'An organizational ability to consistently produce a business outcome',
      'A job title',
      'A proficiency level',
    ],
    correctIndex: 1,
    explanation: 'Capabilities are organizational, not individual — what the organization as a whole can reliably do.',
  },
  {
    id: 'b-learning',
    level: 'beginner',
    domain: 'Learning',
    question: 'Learning architecture converts…',
    options: [
      'Gaps into sequenced development pathways',
      'Headcount into cost',
      'Titles into levels',
      'Salaries into bands',
    ],
    correctIndex: 0,
    explanation: 'Learning turns capability and skill gaps into ordered, measured development.',
  },

  // ── Practitioner — build frameworks ──────────────────────────────────────
  {
    id: 'p-job-arch',
    level: 'practitioner',
    domain: 'Job Architecture',
    question: 'Job Levels should be defined by…',
    options: [
      'Years of experience',
      'Scope, complexity, accountability, and impact',
      'Reporting line',
      'Salary band',
    ],
    correctIndex: 1,
    explanation: 'Levels describe the work — never tenure.',
  },
  {
    id: 'p-job-eval',
    level: 'practitioner',
    domain: 'Job Evaluation',
    question: 'Which factor set belongs in a generic (non-proprietary) evaluation?',
    options: [
      'Skill, effort, responsibility, and working conditions',
      'A secret proprietary point table',
      'Headcount and budget',
      'Tenure and age',
    ],
    correctIndex: 0,
    explanation: 'A generic factor-based sheet (skill, effort, responsibility, conditions) levels jobs without proprietary points.',
  },
  {
    id: 'p-career-arch',
    level: 'practitioner',
    domain: 'Career Architecture',
    question: 'Promotion readiness should be based on…',
    options: [
      'Time in role',
      'Demonstrated capability against progression criteria',
      'Manager preference',
      'Seniority of the team',
    ],
    correctIndex: 1,
    explanation: 'Readiness is demonstrated capability, not tenure or preference.',
  },
  {
    id: 'p-competency',
    level: 'practitioner',
    domain: 'Competencies',
    question: 'A competency dictionary entry should include…',
    options: [
      'Only a definition',
      'Definition, behavioral indicators, and proficiency levels',
      'Only a salary range',
      'Only the title',
    ],
    correctIndex: 1,
    explanation: 'Definition plus behavioral indicators by proficiency level is what makes assessment consistent.',
  },
  {
    id: 'p-skills',
    level: 'practitioner',
    domain: 'Skills',
    question: 'When choosing a skills taxonomy, you should…',
    options: [
      'Invent your own from scratch',
      'Select or adapt an open standard (SFIA, ESCO, O*NET) and govern it',
      'Use whatever is cheapest',
      'Skip taxonomy entirely',
    ],
    correctIndex: 1,
    explanation: 'Adapt an open standard and govern additions — boiling the ocean or going ungoverned both fail.',
  },
  {
    id: 'p-performance',
    level: 'practitioner',
    domain: 'Performance',
    question: 'A goal should be…',
    options: [
      'Vague and aspirational',
      'SMART — specific, measurable, achievable, relevant, time-bound',
      'Set only by HR',
      'Identical for every role',
    ],
    correctIndex: 1,
    explanation: 'SMART goals align individual work to outcomes; vague goals produce subjective reviews.',
  },
  {
    id: 'p-talent',
    level: 'practitioner',
    domain: 'Talent',
    question: 'The 9-box grid is best used as…',
    options: [
      'The only talent methodology',
      'One tool for a talent review — performance × potential',
      'A payroll calculator',
      'A job evaluation method',
    ],
    correctIndex: 1,
    explanation: 'The 9-box is one tool, not the methodology — performance on one axis, potential on the other.',
  },
  {
    id: 'p-workforce',
    level: 'practitioner',
    domain: 'Workforce Planning',
    question: 'After demand → supply → gap, you close the gap by…',
    options: ['Hiring only', 'Build, buy, or borrow', 'Waiting', 'Reducing demand only'],
    correctIndex: 1,
    explanation: 'The resourcing levers are build, buy, or borrow — matched to the gap.',
  },

  // ── Consultant — diagnose and recommend ──────────────────────────────────
  {
    id: 'c-people-arch',
    level: 'consultant',
    domain: 'People Architecture Knowledge',
    question: 'A client has 40 titles for six jobs, pay drift, and IC flight. Your integrated diagnosis is…',
    options: [
      'A compensation redesign is enough',
      'A missing central spine — build Job Architecture, then the frameworks that depend on it',
      'Hire more HR staff',
      'Buy a new HR system',
    ],
    correctIndex: 1,
    explanation: 'The symptoms all trace to the missing spine; the fix is architectural, not a single lever.',
  },
  {
    id: 'c-capability',
    level: 'consultant',
    domain: 'Capability',
    question: 'The strategic capability “Regulatory Analytics” has no dedicated team. The right move is…',
    options: [
      'Keep the job ad open',
      'Treat it as a capability gap and build/buy/borrow against it',
      'Cut the strategy',
      'Rebrand an existing team',
    ],
    correctIndex: 1,
    explanation: 'A strategic capability gap needs a deliberate build/buy/borrow plan, not a longer vacancy.',
  },
  {
    id: 'c-learning',
    level: 'consultant',
    domain: 'Learning',
    question: 'A learning program reports 94% completion but no capability uplift. The issue is…',
    options: [
      'The LMS is broken',
      'Measuring activity, not outcome — the pathway was not tied to a real gap',
      'Employees are lazy',
      'Not enough content',
    ],
    correctIndex: 1,
    explanation: 'Completion is activity; capability uplift is the outcome. Measure the outcome.',
  },
  {
    id: 'c-performance',
    level: 'consultant',
    domain: 'Performance',
    question: 'Reviews feel subjective across a client. The root cause is usually…',
    options: [
      'Weak job architecture and uncalibrated expectations',
      'Managers are bad',
      'The review form is short',
      'Too few ratings',
    ],
    correctIndex: 0,
    explanation: 'Weak job architecture produces weak performance management — unclear, uncalibrated expectations.',
  },
  {
    id: 'c-talent',
    level: 'consultant',
    domain: 'Talent',
    question: 'A high performer is promoted to manager and fails. The likely root cause is…',
    options: [
      'They lacked management potential — performance was mistaken for potential',
      'They were not paid enough',
      'The team was too big',
      'Bad luck',
    ],
    correctIndex: 0,
    explanation: 'Confusing performance with potential is the classic talent mistake; management needs different potential.',
  },
  {
    id: 'c-workforce',
    level: 'consultant',
    domain: 'Workforce Planning',
    question: 'Demand forecasts show a shortage of data engineers in 12 months. The best response is…',
    options: [
      'Wait until the shortage appears',
      'Build (upskill), buy (hire), and borrow (contract) in a sequenced plan',
      'Hire everyone now',
      'Ignore it',
    ],
    correctIndex: 1,
    explanation: 'A forecast gap triggers a sequenced build/buy/borrow plan with a lead time.',
  },
  {
    id: 'c-hr-transformation-1',
    level: 'consultant',
    domain: 'HR Transformation',
    question: 'A client wants to launch a new Job Architecture with a training rollout but no change plan. Your advice is…',
    options: [
      'Proceed — training is enough',
      'Lead the change first: awareness, sponsorship, and adoption before training',
      'Cancel the project',
      'Just send an email',
    ],
    correctIndex: 1,
    explanation: 'Training without awareness produces low adoption. Change leadership comes first.',
  },
  {
    id: 'c-hr-transformation-2',
    level: 'consultant',
    domain: 'HR Transformation',
    question: 'Six months after launch, titles are multiplying again. What went wrong?',
    options: [
      'No governance — no single Accountable and no change-request process',
      'The titles were too short',
      'Too much training',
      'The catalogue was too long',
    ],
    correctIndex: 0,
    explanation: 'Without decision rights and a change-request path, the catalogue drifts immediately.',
  },
];

export interface AssessmentAnswers {
  [questionId: string]: boolean;
}

export function emptyAnswers(): AssessmentAnswers {
  return {};
}

export function readAnswers(data: unknown): AssessmentAnswers {
  if (!data || typeof data !== 'object') return {};
  const d = data as { answers?: AssessmentAnswers };
  return d.answers && typeof d.answers === 'object' ? d.answers : {};
}

export function levelModuleId(level: AssessmentLevelId): string {
  return `assessment-${level}`;
}

export function questionsForLevel(level: AssessmentLevelId): AssessmentQuestion[] {
  return ASSESSMENT_QUESTIONS.filter((q) => q.level === level);
}
