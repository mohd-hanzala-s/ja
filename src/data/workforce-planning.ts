import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 17 (Workforce Planning). Grounded in the workforce-planning guidance in
// research/04-analytics-talent-succession.md and the canonical Build/Buy/Borrow
// model. Demand → Supply → Gap → Build / Buy / Borrow.

export const WORKFORCE_CHAIN = [
  { term: 'Demand', detail: 'The workforce — size, shape, and skills — the strategy requires in future.' },
  { term: 'Supply', detail: 'The workforce you have today, minus attrition, plus internal mobility.' },
  { term: 'Gap', detail: 'Demand minus supply: the shortfalls and surpluses by role and skill.' },
  { term: 'Build / Buy / Borrow', detail: 'Close the gap by developing, hiring, or accessing contingent capacity.' },
  { term: 'Review', detail: 'Re-forecast as strategy and reality shift — it is a cycle, not a one-off.' },
];

export const BUILD_BUY_BORROW = [
  { key: 'Build', question: 'Can we develop it?', approach: 'Reskill and upskill existing people into the needed skills.', bestWhen: 'Scarce or emerging skills, hard-to-hire roles, and where internal knowledge matters.' },
  { key: 'Buy', question: 'Can we hire it?', approach: 'Recruit externally for skills the market can supply.', bestWhen: 'Market-available skills, scale needed quickly, and durable long-term demand.' },
  { key: 'Borrow', question: 'Can we access it?', approach: 'Contingent or flexible capacity — contractors, partners, gig, or automation.', bestWhen: 'Spiky or short-term demand, or where the skill is not core and should not be owned.' },
] as const;

export const WORKFORCE_NOTE =
  'Workforce planning is capability planning with numbers: it turns the capability gaps you already identified into a demand forecast, compares it to the supply you have, and decides — role by role, skill by skill — whether to build, buy, or borrow. It is not a headcount spreadsheet; it is a strategy decision about where talent comes from.';

export interface WorkforceGap {
  id: string;
  role: string;
  family: string;
  demand: number;
  supply: number;
  scarcity: 'Low' | 'Medium' | 'High';
  note: string;
  recommendation: 'Build' | 'Buy' | 'Borrow';
  rationale: string;
}

// RegulaTech's workforce gaps — the demand/supply shortfalls implied by the
// capability-gap priorities and role-skill maps from earlier stages. The
// learner chooses Build, Buy, or Borrow for each; a recommendation with
// rationale reflects the scarcity and lead-time of each role.
export const WORKFORCE_GAPS: WorkforceGap[] = [
  {
    id: 'ml-engineer',
    role: 'ML Engineer',
    family: 'Technology',
    demand: 4,
    supply: 1,
    scarcity: 'High',
    note: 'Emerging, scarce skill powering the AI & Automation capability (gap: Reactive → target Optimized).',
    recommendation: 'Build',
    rationale: 'Scarce in the market and hard to hire; reskilling your strong Data Engineers is faster and more reliable than a long external search.',
  },
  {
    id: 'data-engineer',
    role: 'Data Engineer',
    family: 'Technology',
    demand: 12,
    supply: 6,
    scarcity: 'High',
    note: 'Powers Data Engineering & Integrity, the top-priority capability gap (current 2 vs target 5).',
    recommendation: 'Build',
    rationale: 'Data integrity is core IP. Build the majority internally through upskilling, topping up with a few senior hires.',
  },
  {
    id: 'reg-analyst',
    role: 'Regulatory Reporting Analyst',
    family: 'Regulatory Reporting',
    demand: 10,
    supply: 7,
    scarcity: 'High',
    note: 'Deep XBRL/taxonomy domain knowledge is scarce and central to the product.',
    recommendation: 'Build',
    rationale: 'Domain expertise lives inside the business; develop analysts from adjacent data and compliance roles rather than hiring from a thin market.',
  },
  {
    id: 'backend-engineer',
    role: 'Backend Engineer',
    family: 'Technology',
    demand: 20,
    supply: 17,
    scarcity: 'Medium',
    note: 'Standard, market-available engineering skill to support platform growth.',
    recommendation: 'Buy',
    rationale: 'A well-supplied market means hiring is fast and effective for durable, long-term demand.',
  },
  {
    id: 'csm',
    role: 'Customer Success Manager',
    family: 'Customer Success',
    demand: 10,
    supply: 9,
    scarcity: 'Medium',
    note: 'Small gap; adjacent Support and Implementation roles share the client skill set.',
    recommendation: 'Build',
    rationale: 'A small, adjacency-friendly gap is cheapest to close by developing people from Support and Implementation.',
  },
  {
    id: 'implementation-consultant',
    role: 'Implementation Consultant',
    family: 'Implementation',
    demand: 8,
    supply: 5,
    scarcity: 'Medium',
    note: 'Demand is spiky, driven by onboarding waves rather than steady-state work.',
    recommendation: 'Borrow',
    rationale: 'Project-based demand suits partners and contractors — you need capacity for the wave, not permanent headcount.',
  },
];

export const WORKFORCE_CONCEPTS: Concept[] = [
  {
    id: 'workforce-planning',
    term: 'Workforce Planning',
    short: 'Forecasting the workforce the strategy needs, comparing it to what you have, and closing the gap.',
    what: 'The process of forecasting future workforce demand (size, shape, and skills), assessing current supply (minus attrition, plus mobility), identifying the gap, and choosing build, buy, or borrow strategies to close it — reviewed on a regular cadence.',
    why: 'Hiring reactively, role by role, produces shortages in the skills that matter and surpluses in the ones that do not. Planning makes talent acquisition a strategy decision instead of an emergency.',
    when: 'Continuously, but especially when strategy shifts, capabilities are re-prioritized, or the capability-gap backlog changes.',
    inputs: ['Business strategy and plans', 'Capability gaps and priorities', 'Current workforce data', 'Attrition and market supply data'],
    how: ['Forecast demand by role and skill', 'Assess current and projected supply', 'Compute the gap', 'Choose build, buy, or borrow per gap', 'Fund and monitor the plan'],
    output: 'A demand forecast, a supply assessment, and a build/buy/borrow resourcing plan.',
    who: ['Business leaders', 'Finance', 'HR and talent acquisition', 'People analytics'],
    decisions: ['What to build vs buy vs borrow', 'Where to invest reskilling', 'Where to hire', 'What to automate'],
    enablesNext: 'Reskilling programs, hiring plans, internal mobility, and automation roadmaps.',
    mistakes: ['Treating it as a headcount spreadsheet with no skills lens', 'Ignoring attrition and mobility in supply', 'Defaulting to buy for every gap', 'No review cadence, so the plan goes stale'],
  },
  {
    id: 'build-buy-borrow',
    term: 'Build / Buy / Borrow',
    short: 'The three ways to close a workforce gap — develop, hire, or access contingent capacity.',
    what: 'A decision framework for closing each workforce gap: Build (reskill and upskill internal people), Buy (recruit externally), or Borrow (use contractors, partners, gig, or automation for flexible capacity).',
    why: 'Different gaps need different strategies. Buying scarce skills is slow and expensive; building market-available skills wastes development budget; borrowing core skills cedes a strategic capability.',
    when: 'For every gap the workforce plan identifies, before committing budget.',
    inputs: ['Gap size and skill type', 'Market availability and scarcity', 'Lead time to develop vs hire', 'Strategic importance of the capability'],
    how: ['Assess scarcity and lead time', 'Decide what must be owned vs accessed', 'Choose build, buy, or borrow per gap', 'Cost and sequence the plan'],
    output: 'A strategy per gap — build, buy, or borrow — with rationale.',
    who: ['Business leaders', 'HR and talent acquisition', 'Finance'],
    decisions: ['Where to invest in reskilling', 'Where to hire', 'Where to use contingent labor or automation'],
    enablesNext: 'Reskilling pathways, hiring plans, and partner/automation strategies.',
    mistakes: ['Buying scarce skills instead of building', 'Borrowing core capabilities', 'Building common skills you could just hire', 'Automating without considering the people impact'],
  },
];

export const WORKFORCE_SCENARIOS: Scenario[] = [
  {
    id: 'wf-s1',
    prompt: 'RegulaTech needs ML Engineers, but the market has almost none and internal Data Engineers are strong. What is the right strategy?',
    options: [
      { label: 'Build — reskill Data Engineers into ML, topping up with a few senior hires.', correct: true, feedback: 'Correct. Scarce, emerging skills are best built internally where adjacent capability exists.' },
      { label: 'Buy — outbid the market for ML Engineers.', correct: false, feedback: 'A thin market means buying is slow, expensive, and uncertain.' },
      { label: 'Borrow — use contractors forever.', correct: false, feedback: 'Borrowing a core, strategic capability cedes the IP you need to own.' },
    ],
  },
  {
    id: 'wf-s2',
    prompt: 'A capability gap is mostly outdated tooling and manual steps, not missing people. What does workforce planning do?',
    options: [
      { label: 'Hire more people to do the manual work.', correct: false, feedback: 'Adding people to a technology/process problem scales the waste, not the outcome.' },
      { label: 'Automate first — a technology/process fix before a people fix.', correct: true, feedback: 'Correct. Workforce planning sits on the capability diagnosis: fix the process/tooling gap before adding headcount.' },
      { label: 'Ignore it — it is not a workforce issue.', correct: false, feedback: 'It is a workforce issue, but the lever is automation, not hiring.' },
    ],
  },
  {
    id: 'wf-s3',
    prompt: 'Demand for Implementation Consultants is spiky, driven by client onboarding waves. Which strategy fits?',
    options: [
      { label: 'Borrow — partners and contractors for the wave, not permanent headcount.', correct: true, feedback: 'Correct. Spiky, project-based demand is the classic case for borrowing.' },
      { label: 'Buy — hire a permanent bench for peak demand.', correct: false, feedback: 'Permanent headcount for a temporary wave leaves you overstaffed between peaks.' },
      { label: 'Build — reskill people into implementation.', correct: false, feedback: 'Building takes longer than the wave lasts; borrow for the spike, build for steady-state.' },
    ],
  },
  {
    id: 'wf-s4',
    prompt: 'Supply planning must include which two factors many plans forget?',
    options: [
      { label: 'Attrition and internal mobility.', correct: true, feedback: 'Correct. Supply is today’s headcount minus attrition, plus mobility — ignoring either overstates supply.' },
      { label: 'Office rent and travel.', correct: false, feedback: 'Those are costs, not supply factors.' },
      { label: 'Competitor salaries and stock price.', correct: false, feedback: 'Market data informs buy, but supply planning is about your own workforce minus attrition, plus mobility.' },
    ],
  },
  {
    id: 'wf-s5',
    prompt: 'A leader wants to treat workforce planning as an annual headcount spreadsheet. What is the right response?',
    options: [
      { label: 'It is a continuous, skills-based decision cycle, not a once-a-year count.', correct: true, feedback: 'Correct. Planning is a strategy discipline reviewed on a cadence, grounded in skills and capability gaps.' },
      { label: 'Agree — one spreadsheet a year is enough.', correct: false, feedback: 'A once-a-year headcount list goes stale and misses skills entirely.' },
      { label: 'Headcount is the only thing that matters.', correct: false, feedback: 'Size, shape, and skills all matter — headcount alone cannot plan capability.' },
    ],
  },
];

export const WORKFORCE_QUIZ: QuizQuestion[] = [
  {
    id: 'wf-q1',
    question: 'Which is the correct workforce planning chain?',
    options: [
      'Supply → Demand → Review → Build',
      'Demand → Supply → Gap → Build/Buy/Borrow → Review',
      'Gap → Demand → Supply → Review',
      'Build → Buy → Borrow → Demand',
    ],
    correctIndex: 1,
    explanation: 'Workforce planning flows Demand → Supply → Gap → Build/Buy/Borrow → Review.',
  },
  {
    id: 'wf-q2',
    question: 'Build means…',
    options: [
      'Hiring externally',
      'Reskilling and upskilling internal people',
      'Using contractors',
      'Freezing hiring',
    ],
    correctIndex: 1,
    explanation: 'Build develops internal talent; Buy hires; Borrow uses contingent or flexible capacity.',
  },
  {
    id: 'wf-q3',
    question: 'Borrow is the best fit when demand is…',
    options: [
      'Steady and long-term',
      'Spiky, short-term, or non-core',
      'For a core strategic capability',
      'Scarce and emerging',
    ],
    correctIndex: 1,
    explanation: 'Borrow suits spiky or non-core demand; core capabilities should be owned (built or bought).',
  },
  {
    id: 'wf-q4',
    question: 'Supply in workforce planning includes…',
    options: [
      'Only current headcount',
      'Current headcount minus attrition, plus internal mobility',
      'The recruiting pipeline only',
      'Competitor headcount',
    ],
    correctIndex: 1,
    explanation: 'Supply = today’s workforce minus attrition, plus people moving internally.',
  },
  {
    id: 'wf-q5',
    question: 'Scarce, emerging skills are usually best…',
    options: ['Bought', 'Built', 'Borrowed', 'Ignored'],
    correctIndex: 1,
    explanation: 'Thin markets make buying slow and expensive; build where adjacent capability exists.',
  },
  {
    id: 'wf-q6',
    question: 'Why is workforce planning a cycle, not a one-off?',
    options: [
      'Strategy, capability priorities, and reality shift — the plan must be re-forecast',
      'Because spreadsheets expire',
      'Because HR likes recurring meetings',
      'It is actually a one-off',
    ],
    correctIndex: 0,
    explanation: 'The plan is re-forecast as strategy and supply reality shift.',
  },
];

export interface WorkforceDecision {
  gapId: string;
  strategy: 'Build' | 'Buy' | 'Borrow';
}

export interface WorkforceDraft {
  decisions: WorkforceDecision[];
}

export function emptyWorkforceDraft(): WorkforceDraft {
  return { decisions: [] };
}

export function readWorkforceDraft(data: unknown): WorkforceDraft {
  if (!data || typeof data !== 'object') return emptyWorkforceDraft();
  const d = data as Partial<WorkforceDraft>;
  return { decisions: Array.isArray(d.decisions) ? d.decisions : [] };
}
