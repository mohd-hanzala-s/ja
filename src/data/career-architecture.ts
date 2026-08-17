import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage: Career Architecture. Grounded in the Job Architecture & Job
// Evaluation research (research/01-*.md) and the "Best Practices for Leveling"
// and dual-track guidance in the source library.

export interface CareerLevel {
  id: string;
  label: string;
  kind: 'default' | 'primary' | 'accent' | 'muted';
  description: string; // scope of the level
  move: string; // how you advance from here
}

export interface CareerLadder {
  id: string;
  title: string;
  subtitle: string;
  nodes: CareerLevel[];
  edges: { from: string; to: string }[];
  perLine: number;
}

export const VERTICAL_LADDER: CareerLadder = {
  id: 'vertical',
  title: 'Vertical progression — a consulting ladder',
  subtitle: 'One track, six levels. Each step is defined by scope, not tenure.',
  perLine: 6,
  nodes: [
    { id: 'associate', label: 'Associate', kind: 'default', description: 'Delivers defined analysis and tasks under guidance.', move: 'Master core consulting skills and deliver reliably.' },
    { id: 'consultant', label: 'Consultant', kind: 'default', description: 'Delivers workstreams independently.', move: 'Demonstrate ownership and client-ready output.' },
    { id: 'senior-consultant', label: 'Senior Consultant', kind: 'default', description: 'Leads workstreams and coaches juniors.', move: 'Lead engagements and develop others.' },
    { id: 'manager', label: 'Manager', kind: 'default', description: 'Leads engagements and client relationships.', move: 'Own revenue and team outcomes.' },
    { id: 'senior-manager', label: 'Senior Manager', kind: 'default', description: 'Leads multiple engagements and a practice area.', move: 'Drive practice growth and develop managers.' },
    { id: 'director', label: 'Director', kind: 'primary', description: 'Sets consulting practice strategy and P&L.', move: 'Accountable for practice results.' },
  ],
  edges: [
    { from: 'associate', to: 'consultant' },
    { from: 'consultant', to: 'senior-consultant' },
    { from: 'senior-consultant', to: 'manager' },
    { from: 'manager', to: 'senior-manager' },
    { from: 'senior-manager', to: 'director' },
  ],
};

export const DUAL_LADDER: CareerLadder = {
  id: 'dual',
  title: 'The dual ladder — expert and management paths',
  subtitle: 'Two parallel tracks reach equivalent seniority, so experts are never forced into management.',
  perLine: 4,
  nodes: [
    { id: 'ic', label: 'Individual Contributor', kind: 'accent', description: 'Delivers engineering work of increasing scope.', move: 'Deepen craft and own larger components.' },
    { id: 'expert', label: 'Expert', kind: 'accent', description: 'Recognized technical authority; solves hard problems.', move: 'Lead technical direction for a domain.' },
    { id: 'principal', label: 'Principal', kind: 'accent', description: 'Sets technical direction; influences across the org.', move: 'Shape platform architecture.' },
    { id: 'strategic-expert', label: 'Strategic Expert', kind: 'accent', description: 'Enterprise-wide technical leadership.', move: 'Influence strategy and the market.' },
    { id: 'team-lead', label: 'Team Lead', kind: 'default', description: 'Leads a small team while still delivering.', move: 'Develop people-management capability.' },
    { id: 'manager', label: 'Manager', kind: 'default', description: 'Leads a team and its delivery.', move: 'Own team outcomes and growth.' },
    { id: 'senior-manager', label: 'Senior Manager', kind: 'default', description: 'Leads multiple teams and managers.', move: 'Drive organization-level results.' },
    { id: 'director', label: 'Director', kind: 'default', description: 'Leads a function; sets organization direction.', move: 'Accountable for function results.' },
  ],
  edges: [
    { from: 'ic', to: 'expert' },
    { from: 'expert', to: 'principal' },
    { from: 'principal', to: 'strategic-expert' },
    { from: 'team-lead', to: 'manager' },
    { from: 'manager', to: 'senior-manager' },
    { from: 'senior-manager', to: 'director' },
    { from: 'principal', to: 'senior-manager' },
  ],
};

export const PROMOTION_CRITERIA_OPTIONS = [
  'Mastery of current-level competencies',
  'Demonstrated impact at the next level',
  'Coaching and developing others',
  'Business and commercial acumen',
  'Consistent, sustained performance',
  'Evidence of readiness (scope and autonomy)',
];

export const READINESS_LEVELS = [
  { id: 'now', label: 'Ready Now', hint: 'Can step into the role immediately.' },
  { id: '6m', label: 'Ready in 6 months', hint: 'Needs targeted development.' },
  { id: '1y', label: 'Ready in 1 year', hint: 'Needs a structured development plan.' },
];

export interface CareerDraft {
  paths: { role: string; criteria: string[]; readiness: string }[];
}

export function emptyCareerDraft(): CareerDraft {
  return { paths: [] };
}

export function readCareerDraft(data: unknown): CareerDraft {
  if (!data || typeof data !== 'object') return emptyCareerDraft();
  const d = data as Partial<CareerDraft>;
  return { paths: Array.isArray(d.paths) ? d.paths : [] };
}

export const CAREER_PROBLEMS = [
  { id: 'title-inflation', name: 'Title inflation', body: 'New titles created to reward people rather than reflect changed work — devaluing the ladder and confusing levels.' },
  { id: 'promotion-ambiguity', name: 'Promotion ambiguity', body: 'No one can say what “ready” means, so promotion becomes subjective, political, or tenure-based.' },
  { id: 'stagnation', name: 'Career stagnation', body: 'No visible path forward, so strong people leave to find progression elsewhere.' },
  { id: 'manager-only', name: 'Manager-only progression', body: 'The only way up is people management, forcing technical talent into roles they neither want nor excel at.' },
];

export const CAREER_ARCHITECTURE_CONCEPTS: Concept[] = [
  {
    id: 'career-architecture',
    term: 'Career Architecture',
    short: 'The tracks, ladders, and criteria that make progression visible and fair.',
    what: 'The structure of career tracks, ladders, and progression criteria that define how work and careers advance — vertically within a track, laterally across tracks, and through expert and management pathways.',
    why: 'It turns an opaque, manager-only, tenure-driven progression into a visible, defensible path that keeps experts advancing without forcing them into management.',
    when: 'After job evaluation, when levels exist but the pathways between them — and the criteria for moving — are still undefined.',
    inputs: ['Job levels and ladders', 'Career track definitions (IC, manager, expert)', 'Progression and readiness criteria'],
    how: ['Define career tracks', 'Define ladders and levels per track', 'Define promotion and readiness criteria', 'Publish and govern the paths'],
    output: 'Career tracks and ladders with clear, published progression criteria.',
    who: ['Employees', 'Managers', 'HR', 'Leadership'],
    decisions: ['Which tracks exist', 'How people advance', 'What “ready” looks like', 'How lateral moves work'],
    enablesNext: 'Competency and skill requirements per level, learning, and succession.',
    mistakes: ['A single manager-only ladder', 'Progression by tenure, not capability', 'No transparency in criteria', 'Level inflation to reward people'],
  },
];

export const CAREER_SCENARIOS: Scenario[] = [
  {
    id: 'ca-s1',
    prompt: 'An engineer wants a promotion but there is no management headcount. With a dual ladder, what should happen?',
    options: [
      { label: 'They must wait for a management vacancy.', correct: false, feedback: 'That is the manager-only bottleneck the dual ladder exists to remove.' },
      { label: 'They can advance on the expert track by deepening technical scope and impact.', correct: true, feedback: 'Correct. The dual ladder lets experts reach senior levels without managing people.' },
      { label: 'They should switch to sales.', correct: false, feedback: 'A lateral move is possible, but the real answer is a parallel expert path.' },
    ],
  },
  {
    id: 'ca-s2',
    prompt: 'A manager invents the title “Senior Principal II” so a high performer can get a raise. What risk does this create?',
    options: [
      { label: 'Title inflation — devaluing the ladder and blurring levels.', correct: true, feedback: 'Correct. Rewarding with titles instead of pay or real scope changes corrupts the career architecture.' },
      { label: 'None, more levels are better.', correct: false, feedback: 'Levels must reflect distinct work; adding one blurs the ladder.' },
      { label: 'It only affects payroll.', correct: false, feedback: 'It affects clarity, equity, and trust across the whole architecture.' },
    ],
  },
  {
    id: 'ca-s3',
    prompt: 'What makes promotion criteria defensible?',
    options: [
      { label: 'They are secret so people don’t game them.', correct: false, feedback: 'Secrecy creates ambiguity and distrust.' },
      { label: 'They are published, observable, and tied to the work at the next level.', correct: true, feedback: 'Correct. Transparent, observable criteria tied to the next level’s work make promotion fair.' },
      { label: 'They are based on manager discretion.', correct: false, feedback: 'Discretion alone is not defensible or consistent.' },
    ],
  },
  {
    id: 'ca-s4',
    prompt: 'A consultant is great at delivery but weak at developing others. They are evaluated for the Manager level. What should happen?',
    options: [
      { label: 'Promote them anyway; they are great at the work.', correct: false, feedback: 'The Manager level includes developing others — promoting without it sets them up to fail.' },
      { label: 'Keep them on the expert path where their strengths are valued, and coach the gap if they want management.', correct: true, feedback: 'Correct. Career architecture is about matching the right path to the person’s strengths.' },
      { label: 'Block them permanently.', correct: false, feedback: 'This is too rigid; a development plan can close the gap if management is the goal.' },
    ],
  },
  {
    id: 'ca-s5',
    prompt: 'What is “lateral movement” in career architecture?',
    options: [
      { label: 'Moving down a level.', correct: false, feedback: 'Lateral movement keeps level but changes domain or track.' },
      { label: 'Moving to a different role or track at a similar level to build breadth.', correct: true, feedback: 'Correct. Lateral moves broaden skills and enable cross-functional mobility.' },
      { label: 'Moving to a competitor.', correct: false, feedback: 'That is external mobility, not the internal lateral movement career architecture enables.' },
    ],
  },
];

export const CAREER_QUIZ: QuizQuestion[] = [
  {
    id: 'ca-q1',
    question: 'What is the primary purpose of a dual career ladder?',
    options: [
      'To give managers two titles',
      'To let experts advance without being forced into people management',
      'To double the number of levels',
      'To reduce promotion frequency',
    ],
    correctIndex: 1,
    explanation: 'A dual ladder offers a parallel expert path so technical talent can reach senior pay and influence without managing people.',
  },
  {
    id: 'ca-q2',
    question: 'Which of these is NOT a problem career architecture prevents?',
    options: [
      'Title inflation',
      'Promotion ambiguity',
      'Career stagnation',
      'Salary negotiation',
    ],
    correctIndex: 3,
    explanation: 'Career architecture addresses title inflation, promotion ambiguity, stagnation, and manager-only progression — not salary negotiation.',
  },
  {
    id: 'ca-q3',
    question: 'Promotion criteria should be…',
    options: [
      'Secret to avoid gaming',
      'Published, observable, and tied to the next level’s work',
      'Based on tenure',
      'Decided case by case',
    ],
    correctIndex: 1,
    explanation: 'Transparent, observable criteria tied to the next level’s work are what make promotion fair and defensible.',
  },
  {
    id: 'ca-q4',
    question: 'What is lateral movement?',
    options: [
      'A demotion',
      'Moving to a different role or track at a similar level to build breadth',
      'Promotion to the next level',
      'Leaving the company',
    ],
    correctIndex: 1,
    explanation: 'Lateral movement broadens skills by moving across roles or tracks at a similar level.',
  },
  {
    id: 'ca-q5',
    question: 'In the dual ladder, which two paths run in parallel?',
    options: [
      'Sales and marketing',
      'Expert/individual-contributor and management',
      'Finance and operations',
      'Junior and senior',
    ],
    correctIndex: 1,
    explanation: 'The dual ladder runs the expert (IC) path parallel to the management path, with equivalent seniority.',
  },
  {
    id: 'ca-q6',
    question: 'What is “readiness” in career architecture?',
    options: [
      'How long someone has been in a role',
      'The evidence someone can step into the next level',
      'A performance rating',
      'A salary band',
    ],
    correctIndex: 1,
    explanation: 'Readiness is the evidence someone can perform at the next level — often expressed as Ready Now, Ready in 6 months, or Ready in 1 year.',
  },
];
