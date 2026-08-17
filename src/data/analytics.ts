import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 21 (Analytics). Grounded in the ISO 30414 human-capital-reporting and
// people-analytics research in research/04-analytics-talent-succession.md. The
// six dashboard domains mirror the academy's own modules, and the metric values
// are seeded from RegulaTech's earlier stages (capability baseline, workforce
// gaps, critical roles, succession plans) for data continuity.

export interface Metric {
  id: string;
  label: string;
  value: number;
  target: number;
  unit: string;
  status: 'good' | 'watch' | 'gap';
  note: string;
}

export interface AnalyticsDomain {
  id: string;
  title: string;
  blurb: string;
  metrics: Metric[];
}

export const ANALYTICS_DOMAINS: AnalyticsDomain[] = [
  {
    id: 'job-architecture',
    title: 'Job Architecture',
    blurb: 'Coverage and consistency of the spine — families, titles, levels, and profiles.',
    metrics: [
      { id: 'roles-mapped', label: 'Roles mapped to the architecture', value: 68, target: 100, unit: '%', status: 'watch', note: 'Percent of positions mapped to a standardized job and profile.' },
      { id: 'titles-standardized', label: 'Standardized titles', value: 81, target: 95, unit: '%', status: 'watch', note: 'Percent of titles conforming to naming conventions.' },
      { id: 'duplicate-roles', label: 'Duplicate / overlapping roles', value: 12, target: 0, unit: '', status: 'gap', note: 'Count of roles flagged as overlapping or duplicative.' },
      { id: 'family-coverage', label: 'Family coverage', value: 92, target: 100, unit: '%', status: 'good', note: 'Percent of functions with a defined job family and sub-family.' },
      { id: 'level-consistency', label: 'Level consistency', value: 74, target: 90, unit: '%', status: 'watch', note: 'Percent of roles whose level matches the scope and complexity of the work.' },
    ],
  },
  {
    id: 'skills',
    title: 'Skills',
    blurb: 'Skill coverage, gaps, and future exposure across the workforce.',
    metrics: [
      { id: 'critical-coverage', label: 'Critical skill coverage', value: 54, target: 85, unit: '%', status: 'gap', note: 'Percent of critical skills with sufficient internal depth.' },
      { id: 'skill-gaps', label: 'Open skill gaps', value: 9, target: 3, unit: '', status: 'gap', note: 'Count of skills where demand exceeds supply.' },
      { id: 'future-exposure', label: 'Future skill exposure', value: 38, target: 60, unit: '%', status: 'watch', note: 'Percent of the workforce with emerging skills in development.' },
      { id: 'proficiency-dist', label: 'Proficiency distribution', value: 61, target: 80, unit: '%', status: 'watch', note: 'Percent of mapped skills at or above required proficiency.' },
    ],
  },
  {
    id: 'capability',
    title: 'Capability',
    blurb: 'Organizational capability maturity and the gaps that matter most.',
    metrics: [
      { id: 'maturity', label: 'Average capability maturity', value: 2, target: 4, unit: '/5', status: 'gap', note: 'Mean maturity across the capability domains (1 Reactive → 5 Optimized).' },
      { id: 'critical-gaps', label: 'Critical capability gaps', value: 6, target: 2, unit: '', status: 'gap', note: 'Count of priority gaps of two or more maturity levels.' },
      { id: 'at-target', label: 'Capabilities at target', value: 31, target: 70, unit: '%', status: 'gap', note: 'Percent of capabilities already at their required maturity.' },
    ],
  },
  {
    id: 'learning',
    title: 'Learning',
    blurb: 'Whether development is closing the gaps it was built for.',
    metrics: [
      { id: 'completion', label: 'Pathway completion', value: 61, target: 85, unit: '%', status: 'watch', note: 'Percent of assigned learning pathways completed.' },
      { id: 'proficiency-uplift', label: 'Proficiency improvement', value: 47, target: 70, unit: '%', status: 'watch', note: 'Percent of learners showing measured proficiency gain post-pathway.' },
      { id: 'certification', label: 'Certification rate', value: 33, target: 55, unit: '%', status: 'watch', note: 'Percent of required certifications earned on schedule.' },
      { id: 'capability-uplift', label: 'Capability uplift', value: 22, target: 50, unit: '%', status: 'gap', note: 'Percent of capability gaps measurably reduced by learning investment.' },
    ],
  },
  {
    id: 'talent',
    title: 'Talent',
    blurb: 'Mobility, succession coverage, and talent risk.',
    metrics: [
      { id: 'mobility-rate', label: 'Internal mobility rate', value: 7, target: 15, unit: '%', status: 'gap', note: 'Percent of roles filled through internal movement.' },
      { id: 'succession-coverage', label: 'Succession coverage', value: 80, target: 100, unit: '%', status: 'good', note: 'Percent of critical roles with a named successor (4 of 5 at RegulaTech).' },
      { id: 'critical-coverage', label: 'Critical-role coverage', value: 78, target: 90, unit: '%', status: 'watch', note: 'Percent of critical roles with sufficient bench depth.' },
      { id: 'talent-risk', label: 'Talent risk (critical)', value: 14, target: 5, unit: '%', status: 'gap', note: 'Percent of critical roles at risk of vacancy without a ready successor.' },
    ],
  },
  {
    id: 'performance',
    title: 'Performance',
    blurb: 'Goal alignment, competency gaps, and development follow-through.',
    metrics: [
      { id: 'goal-alignment', label: 'Goal alignment', value: 71, target: 90, unit: '%', status: 'watch', note: 'Percent of goals traceable to a role’s KRAs and business outcomes.' },
      { id: 'competency-gaps', label: 'Competency gaps', value: 8, target: 3, unit: '', status: 'gap', note: 'Count of critical competencies below required proficiency.' },
      { id: 'perf-distribution', label: 'Performance distribution', value: 64, target: 80, unit: '%', status: 'watch', note: 'Percent of ratings within an expected, calibrated distribution.' },
      { id: 'dev-plan-completion', label: 'Development-plan completion', value: 58, target: 85, unit: '%', status: 'gap', note: 'Percent of development plans completed on schedule.' },
    ],
  },
];

export const ANALYTICS_NOTE =
  'People analytics is evidence for the architecture, not a spreadsheet of HR activity. Metrics follow a descriptive → predictive → prescriptive maturity, and they only matter when they change a decision. ISO 30414 gives a common, auditable taxonomy — a required baseline plus a wider recommended set — so the numbers are comparable and defensible.';

export const ANALYTICS_CONCEPTS: Concept[] = [
  {
    id: 'people-analytics',
    term: 'People Analytics',
    short: 'Using people data as evidence to govern and improve the architecture.',
    what: 'The practice of collecting, analyzing, and interpreting workforce data to support decisions — from descriptive (what happened), through predictive (what will happen), to prescriptive (what to do about it).',
    why: 'The architecture is governed by evidence, not opinion. Analytics turns the frameworks you built into a measurable system you can steer.',
    when: 'Continuously — to monitor coverage and consistency, and especially before and after any change.',
    inputs: ['Architecture data (jobs, levels, skills)', 'HR system data', 'Learning and performance data', 'Business outcomes'],
    how: ['Define the decision and the metric', 'Collect clean data', 'Analyze and visualize', 'Connect to action', 'Report with variance commentary'],
    output: 'Dashboards and reports that show coverage, gaps, and trends per domain.',
    who: ['People Analytics', 'HR Leadership', 'Business leaders', 'HRBPs', 'Managers'],
    decisions: ['Where to invest', 'Which gaps to close first', 'Whether the architecture is working'],
    enablesNext: 'Continuous improvement, AI (which needs clean, labeled data), and governance reviews.',
    mistakes: ['Tracking activity (courses run) instead of outcomes (capability uplift)', 'No baseline or target, so trends are meaningless', 'Data without a decision attached', 'Correlation treated as causation'],
  },
  {
    id: 'metrics-iso-30414',
    term: 'Metrics & ISO 30414',
    short: 'A common, auditable taxonomy for human capital reporting.',
    what: 'ISO 30414 is the international standard for human capital reporting and disclosure. Its 2025 edition moved from guidance to a two-tier model: a required baseline of metrics plus a wider recommended set, organized across 11 human capital areas.',
    why: 'A common taxonomy makes metrics comparable, defensible, and auditable — instead of every team inventing its own definition of “turnover” or “mobility.”',
    when: 'When reporting to leadership or the board, and when defining your internal KPI set.',
    inputs: ['The ISO 30414 area structure', 'Your internal KPI set', 'Data definitions and sources'],
    how: ['Map internal KPIs to ISO areas', 'Define each metric’s formula and source', 'Set baselines and targets', 'Report with qualitative variance commentary'],
    output: 'A governed KPI framework with defined metrics, targets, and reporting.',
    who: ['People Analytics', 'Finance', 'HR Leadership', 'Executives'],
    decisions: ['What to measure and report', 'What is required vs recommended', 'How to explain variance'],
    enablesNext: 'Consistent internal and external reporting, and evidence for governance.',
    mistakes: ['Treating the standard as a compliance checklist rather than a decision tool', 'No variance commentary — numbers without the story', 'Ignoring whether a metric is internal- or disclosure-facing'],
  },
];

export const ANALYTICS_SCENARIOS: Scenario[] = [
  {
    id: 'an-s1',
    prompt: 'RegulaTech reports “94% learning completion” but capability gaps are not closing. What is wrong?',
    options: [
      { label: 'The metric tracks activity (completion) not outcome (capability uplift).', correct: true, feedback: 'Correct. Completion is activity; the decision needs outcome metrics like proficiency or capability uplift.' },
      { label: 'The completion rate is too low.', correct: false, feedback: 'The rate is high — the problem is that it measures the wrong thing.' },
      { label: 'The LMS is broken.', correct: false, feedback: 'The data is fine; it simply does not answer the question of whether capability improved.' },
    ],
  },
  {
    id: 'an-s2',
    prompt: 'A leader asks for “the turnover number.” What should analytics provide instead?',
    options: [
      { label: 'A single number.', correct: false, feedback: 'A single number has no baseline, target, or story — it cannot drive a decision.' },
      { label: 'The metric with its definition, baseline, target, and variance commentary.', correct: true, feedback: 'Correct. A metric without definition and variance commentary is noise, not evidence.' },
      { label: 'Nothing until the annual report.', correct: false, feedback: 'Analytics should be continuous, not annual.' },
    ],
  },
  {
    id: 'an-s3',
    prompt: 'Two teams report “internal mobility” differently, so their numbers cannot be compared. What is the fix?',
    options: [
      { label: 'Adopt one governed definition (e.g., ISO 30414) for the metric across the organization.', correct: true, feedback: 'Correct. A common taxonomy makes the metric comparable and defensible.' },
      { label: 'Average the two numbers.', correct: false, feedback: 'Averaging two incompatible definitions produces a meaningless number.' },
      { label: 'Let each team keep its own.', correct: false, feedback: 'Inconsistent definitions destroy comparability and undermine decisions.' },
    ],
  },
  {
    id: 'an-s4',
    prompt: 'A dashboard shows a trend but no baseline or target. Why is it weak?',
    options: [
      { label: 'Without a baseline and target, a trend cannot tell you if you are winning or losing.', correct: true, feedback: 'Correct. A trend needs a baseline (where you started) and a target (where you are going).' },
      { label: 'Trends are always useful.', correct: false, feedback: 'A trend without context cannot be interpreted.' },
      { label: 'It only needs more colors.', correct: false, feedback: 'Visual polish does not replace a baseline and target.' },
    ],
  },
  {
    id: 'an-s5',
    prompt: 'An analyst finds that “higher training spend correlates with lower turnover.” What should they not conclude?',
    options: [
      { label: 'Training causes lower turnover — correlation is not causation.', correct: true, feedback: 'Correct. Correlation is not causation; other factors (pay, market, growth) could explain both.' },
      { label: 'The data is worth exploring further.', correct: false, feedback: 'Exploring further is correct; concluding causation is not.' },
      { label: 'There may be a third factor.', correct: false, feedback: 'A third factor is exactly the risk of treating correlation as causation.' },
    ],
  },
];

export const ANALYTICS_QUIZ: QuizQuestion[] = [
  {
    id: 'an-q1',
    question: 'Which is the correct analytics maturity order?',
    options: [
      'Predictive → Descriptive → Prescriptive',
      'Descriptive → Predictive → Prescriptive',
      'Prescriptive → Predictive → Descriptive',
      'Descriptive → Prescriptive → Predictive',
    ],
    correctIndex: 1,
    explanation: 'People analytics matures from descriptive (what happened) to predictive to prescriptive (what to do).',
  },
  {
    id: 'an-q2',
    question: 'Which metric measures outcome rather than activity?',
    options: [
      'Courses completed',
      'Capability uplift after learning',
      'Training hours logged',
      'Number of workshops run',
    ],
    correctIndex: 1,
    explanation: 'Capability uplift measures whether learning changed capability; the others are activity counts.',
  },
  {
    id: 'an-q3',
    question: 'What does ISO 30414 provide?',
    options: [
      'A payroll calculator',
      'A common, auditable taxonomy for human capital reporting',
      'A competency dictionary',
      'A recruiting license',
    ],
    correctIndex: 1,
    explanation: 'ISO 30414 is the international standard for human capital reporting and disclosure.',
  },
  {
    id: 'an-q4',
    question: 'A metric without a baseline and target is…',
    options: [
      'Still fully actionable',
      'Hard to interpret — you cannot tell progress',
      'Always descriptive',
      'Illegal',
    ],
    correctIndex: 1,
    explanation: 'A baseline (start) and target (goal) are required to interpret any trend.',
  },
  {
    id: 'an-q5',
    question: 'Correlation between two metrics means…',
    options: [
      'One causes the other',
      'They move together, but causation is not proven',
      'The data is wrong',
      'Nothing at all',
    ],
    correctIndex: 1,
    explanation: 'Correlation is not causation — a third factor may drive both.',
  },
  {
    id: 'an-q6',
    question: 'Which dashboard domain shows succession coverage?',
    options: ['Job Architecture', 'Skills', 'Talent', 'Learning'],
    correctIndex: 2,
    explanation: 'Succession coverage, mobility, and talent risk sit in the Talent domain.',
  },
];

export interface AnalyticsDraft {
  kpis: { domainId: string; metricId: string }[];
}

export function emptyAnalyticsDraft(): AnalyticsDraft {
  return { kpis: [] };
}

export function readAnalyticsDraft(data: unknown): AnalyticsDraft {
  if (!data || typeof data !== 'object') return emptyAnalyticsDraft();
  const d = data as Partial<AnalyticsDraft>;
  return { kpis: Array.isArray(d.kpis) ? d.kpis : [] };
}
