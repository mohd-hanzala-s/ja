import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 15 (Talent). Grounded in research/04-analytics-talent-succession.md and
// docs/cheatsheets/talent-review-succession.md. The 9-box is taught as ONE
// example tool — explicitly not the only methodology — with performance and
// potential kept on separate axes.

export const PERFORMANCE_VS_POTENTIAL = [
  {
    axis: 'Performance',
    question: 'What do they deliver today?',
    source: 'Measured from outcomes — KPIs, KRAs, goals, and competency ratings from the Performance stage.',
    trap: 'Confusing tenure or effort with results.',
  },
  {
    axis: 'Potential',
    question: 'What could they deliver tomorrow?',
    source: 'Inferred from learning agility, aspiration, and capacity for bigger scope — a forward-looking judgment, not a rating.',
    trap: 'Assuming a top performer is automatically high potential (they are different axes).',
  },
];

export type PerformanceBand = 'Low' | 'Medium' | 'High';
export type PotentialBand = 'Low' | 'Medium' | 'High';

export interface NineBoxCell {
  performance: PerformanceBand;
  potential: PotentialBand;
  label: string;
  action: string;
  tone: 'success' | 'info' | 'warning' | 'danger' | 'neutral';
}

// 9-box layout: rows = potential (Low → High), columns = performance (Low → High).
// Labels and actions are original synthesis for teaching; not a reproduction of
// any proprietary tool.
export const NINE_BOX_CELLS: NineBoxCell[] = [
  { performance: 'Low', potential: 'Low', label: 'Poor Fit', action: 'Coach, reassign, or transition respectfully.', tone: 'danger' },
  { performance: 'Medium', potential: 'Low', label: 'Solid Contributor', action: 'Coach and stabilize in current scope.', tone: 'neutral' },
  { performance: 'High', potential: 'Low', label: 'Expert / Workhorse', action: 'Retain and reward as a deep expert (dual track).', tone: 'info' },
  { performance: 'Low', potential: 'Medium', label: 'Underperformer', action: 'Diagnose root cause; coach to a clear standard.', tone: 'danger' },
  { performance: 'Medium', potential: 'Medium', label: 'Core Player', action: 'Develop steadily; the reliable spine of the org.', tone: 'neutral' },
  { performance: 'High', potential: 'Medium', label: 'High Performer', action: 'Reward, develop, and expand responsibility.', tone: 'info' },
  { performance: 'Low', potential: 'High', label: 'Rough Diamond', action: 'Diagnose and reposition — often a role mismatch, not a person problem.', tone: 'warning' },
  { performance: 'Medium', potential: 'High', label: 'High Potential', action: 'Stretch with challenging assignments and sponsorship.', tone: 'success' },
  { performance: 'High', potential: 'High', label: 'Star', action: 'Retain and accelerate; plan progression and retention.', tone: 'success' },
];

export function cellFor(p: PerformanceBand, pot: PotentialBand): NineBoxCell {
  return NINE_BOX_CELLS.find((c) => c.performance === p && c.potential === pot) ?? NINE_BOX_CELLS[0];
}

export const NINE_BOX_NOTE =
  'The 9-box is one common visual for a talent review — it is not the only methodology, and it is not a scorecard that decides people. Many organizations run talent reviews without a grid at all. What matters is the discipline underneath: separating performance from potential, calibrating across managers, and following every rating with an action.';

export const TALENT_CHAIN = [
  { term: 'Critical roles & talent', detail: 'Which roles and people matter most to the strategy.' },
  { term: 'Assess performance', detail: 'What they deliver today, from goals and outcomes.' },
  { term: 'Assess potential', detail: 'What they could deliver tomorrow — a separate axis.' },
  { term: 'Plot & calibrate', detail: 'Place on a matrix, then align across managers.' },
  { term: 'Plan actions', detail: 'Development, retention, and mobility decisions follow every rating.' },
];

export interface Person {
  id: string;
  name: string;
  role: string;
  note: string;
  performance: PerformanceBand;
  potential: PotentialBand;
}

// RegulaTech's people for the talent review (SEE example and APPLY placement).
export const PEOPLE: Person[] = [
  { id: 'priya', name: 'Priya Raman', role: 'Backend Engineer', note: 'Owns platform data-integrity services; recent validation work cut defects sharply.', performance: 'High', potential: 'High' },
  { id: 'tom', name: 'Tom Okafor', role: 'Regulatory Reporting Analyst', note: 'Deepest XBRL/taxonomy knowledge in the team; delivers consistently.', performance: 'High', potential: 'Medium' },
  { id: 'elena', name: 'Elena Petrova', role: 'Customer Success Manager', note: 'Steady portfolio health; shows strong appetite to lead a region.', performance: 'Medium', potential: 'High' },
  { id: 'marcus', name: 'Marcus Chen', role: 'Engineering Manager', note: 'Reliably delivers team outcomes and develops junior engineers.', performance: 'High', potential: 'Medium' },
  { id: 'sofia', name: 'Sofia Reyes', role: 'Data Engineer', note: 'Solid, dependable delivery on the data pipeline.', performance: 'Medium', potential: 'Medium' },
  { id: 'james', name: 'James Whitfield', role: 'Enterprise Account Executive', note: 'Top revenue producer with Tier-1 banks; content in current seat.', performance: 'High', potential: 'Low' },
  { id: 'aisha', name: 'Aisha Bello', role: 'Implementation Consultant', note: 'Competent delivery; limited appetite for broader scope.', performance: 'Medium', potential: 'Low' },
  { id: 'daniel', name: 'Daniel Kim', role: 'Product Manager', note: 'Struggling in current scope, but shows strong strategic instinct.', performance: 'Low', potential: 'High' },
  { id: 'grace', name: 'Grace Liu', role: 'Finance Manager', note: 'Meeting minimums; no signals of upward trajectory.', performance: 'Low', potential: 'Low' },
];

export const TALENT_CONCEPTS: Concept[] = [
  {
    id: 'talent-management',
    term: 'Talent Management',
    short: 'Systematically identifying, developing, and retaining the people and roles that matter most.',
    what: 'The practice of identifying critical roles and critical talent, assessing performance and potential, calibrating across managers, and following every judgment with development, retention, and mobility actions.',
    why: 'A few roles and people drive disproportionate business value and risk. Managing that deliberately — rather than treating everyone identically — protects the business and develops its future leaders.',
    when: 'On a regular cadence (typically an annual or bi-annual talent review), and after performance management is in place so it can draw on real outcomes.',
    inputs: ['Performance outcomes and competency ratings', 'Critical role list', 'Potential assessment signals', 'Manager calibration'],
    how: ['Identify critical roles and talent', 'Assess performance', 'Assess potential separately', 'Plot and calibrate across managers', 'Agree development and retention actions'],
    output: 'A calibrated talent map plus a set of development, retention, and mobility actions.',
    who: ['Executives', 'Managers', 'HRBPs', 'Talent COE'],
    decisions: ['Who to invest development in', 'Who to retain and how', 'Where to reposition or reassign', 'Succession depth'],
    enablesNext: 'Development plans, succession planning, and internal mobility.',
    mistakes: ['Conflating performance with potential', 'No calibration, so ratings drift', 'Plotting people with no follow-up action', 'Treating the 9-box as the only method'],
  },
  {
    id: 'potential-assessment',
    term: 'Potential Assessment',
    short: 'Judging future capacity for bigger scope — a forward-looking, separate axis from performance.',
    what: 'An inference about someone’s capacity to handle greater scope and complexity, judged from signals like learning agility, aspiration, and performance under new challenge — deliberately kept separate from how they perform today.',
    why: 'A top performer can have low potential (a happy expert), and a rough diamond can have high potential (a poor role fit). Confusing the two leads to promoting the wrong people and losing the right ones.',
    when: 'During talent reviews and succession planning, whenever future capacity is being judged.',
    inputs: ['Learning-agility evidence', 'Aspiration signals', 'Track record under new or bigger challenges'],
    how: ['Gather evidence, not impressions', 'Separate potential from current performance', 'Test against stretch opportunities', 'Calibrate across managers'],
    output: 'A defensible view of who is ready for more, and how soon.',
    who: ['Managers', 'Talent COE', 'Executives'],
    decisions: ['Who enters a HiPo program', 'Who is a succession candidate', 'Who receives stretch assignments'],
    enablesNext: 'HiPo development programs, succession planning, and mobility.',
    mistakes: ['Using potential as a proxy for likeability', 'Ignoring aspiration — high potential without ambition does not convert', 'No evidence behind the judgment'],
  },
];

export const TALENT_SCENARIOS: Scenario[] = [
  {
    id: 'tal-s1',
    prompt: 'A leader proposes adopting the 9-box as the single, mandatory way to do talent reviews. What is the right response?',
    options: [
      { label: 'Adopt it as one tool among several — the discipline (separate axes, calibration, actions) matters more than the grid.', correct: true, feedback: 'Correct. The 9-box is one visualization, not the methodology itself.' },
      { label: 'Adopt it as the only allowed method.', correct: false, feedback: 'Locking to one grid is a mistake; many organizations run talent reviews without it.' },
      { label: 'Reject any structured review entirely.', correct: false, feedback: 'Structured reviews are valuable — the point is not to over-index on one grid.' },
    ],
  },
  {
    id: 'tal-s2',
    prompt: 'James is the top enterprise seller but shows no interest in leadership. In a 9-box he is High performance / Low potential. What is the right action?',
    options: [
      { label: 'Promote him into management anyway — reward performance.', correct: false, feedback: 'Forcing a happy expert into management is the classic “promote to incompetence” error.' },
      { label: 'Retain and reward him as a deep expert on the dual track.', correct: true, feedback: 'Correct. High performance with low potential is a retention problem, not a promotion case.' },
      { label: 'Put him on a performance plan.', correct: false, feedback: 'His performance is strong — the issue is retention and reward, not remediation.' },
    ],
  },
  {
    id: 'tal-s3',
    prompt: 'Daniel delivers poorly in his current Product Manager role but shows strong strategic instinct. What does the talent review recommend?',
    options: [
      { label: 'Diagnose and reposition — his low performance may be a role mismatch, not a capability problem.', correct: true, feedback: 'Correct. A rough diamond (Low performance / High potential) often needs repositioning, not punishment.' },
      { label: 'Manage him out immediately.', correct: false, feedback: 'Before exiting, diagnose whether the poor performance is a role mismatch.' },
      { label: 'Promote him to strategy to fix morale.', correct: false, feedback: 'Promotion without diagnosis risks repeating the mismatch at higher cost.' },
    ],
  },
  {
    id: 'tal-s4',
    prompt: 'Two managers disagree on whether Priya is “High” potential. How is the disagreement resolved?',
    options: [
      { label: 'Calibrate against shared evidence and anchor cases, not by seniority.', correct: true, feedback: 'Correct. Calibration against evidence, not hierarchy, is what keeps ratings consistent.' },
      { label: 'The more senior manager decides.', correct: false, feedback: 'Resolving by seniority erodes fairness and produces inconsistent ratings.' },
      { label: 'Average their views.', correct: false, feedback: 'Averaging hides the disagreement instead of resolving it with evidence.' },
    ],
  },
  {
    id: 'tal-s5',
    prompt: 'A HiPo program is being designed. Which principle keeps it credible?',
    options: [
      { label: 'Base entry on assessed potential (learning agility, aspiration, evidence), not on tenure or current title.', correct: true, feedback: 'Correct. HiPo should be evidence-based, not a reward for tenure.' },
      { label: 'Admit anyone who has been at the company over five years.', correct: false, feedback: 'Tenure is not potential.' },
      { label: 'Keep the list secret to avoid disappointment.', correct: false, feedback: 'Opacity breeds distrust; HiPo programs need clear criteria and honest communication.' },
    ],
  },
];

export const TALENT_QUIZ: QuizQuestion[] = [
  {
    id: 'tal-q1',
    question: 'What are the two axes of the 9-box?',
    options: [
      'Salary and tenure',
      'Performance and potential',
      'Skills and competencies',
      'Performance and pay',
    ],
    correctIndex: 1,
    explanation: 'The 9-box plots performance (what they deliver today) against potential (what they could deliver tomorrow).',
  },
  {
    id: 'tal-q2',
    question: 'High performance + High potential is commonly labeled…',
    options: ['Rough Diamond', 'Poor Fit', 'Star', 'Core Player'],
    correctIndex: 2,
    explanation: 'A Star is retained and accelerated. The other labels apply to different cells.',
  },
  {
    id: 'tal-q3',
    question: 'Why keep performance and potential on separate axes?',
    options: [
      'They are the same thing',
      'A top performer can have low potential, and a rough diamond can have high potential',
      'To make the grid harder to read',
      'Because pay is confidential',
    ],
    correctIndex: 1,
    explanation: 'Confusing them promotes the wrong people and loses the right ones.',
  },
  {
    id: 'tal-q4',
    question: 'High performance + Low potential is best handled by…',
    options: [
      'Forcing promotion into management',
      'Retaining and rewarding as a deep expert',
      'Immediate performance plan',
      'Ignoring them',
    ],
    correctIndex: 1,
    explanation: 'A happy expert is a retention and reward case, not a promotion case.',
  },
  {
    id: 'tal-q5',
    question: 'Low performance + High potential (“rough diamond”) often signals…',
    options: [
      'A hopeless employee',
      'A role mismatch worth diagnosing and repositioning',
      'A need to cut pay',
      'A data-entry error',
    ],
    correctIndex: 1,
    explanation: 'Diagnose before acting — poor performance may be a mismatch, not a capability problem.',
  },
  {
    id: 'tal-q6',
    question: 'What makes a talent review defensible?',
    options: [
      'Secret ratings with no follow-up',
      'Calibration against shared evidence, with an action following every rating',
      'Only senior managers participate',
      'Reusing last year’s grid',
    ],
    correctIndex: 1,
    explanation: 'Calibration and follow-through actions are what separate a real review from a paperwork exercise.',
  },
];

export interface TalentPlacement {
  personId: string;
  performance: PerformanceBand;
  potential: PotentialBand;
}

export interface TalentDraft {
  placements: TalentPlacement[];
}

export function emptyTalentDraft(): TalentDraft {
  return { placements: [] };
}

export function readTalentDraft(data: unknown): TalentDraft {
  if (!data || typeof data !== 'object') return emptyTalentDraft();
  const d = data as Partial<TalentDraft>;
  return { placements: Array.isArray(d.placements) ? d.placements : [] };
}
