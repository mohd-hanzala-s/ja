import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 19 (Employee Experience). Grounded in the employee-experience and
// organization-development guidance in research/05-governance-analytics.md and
// the canonical lifecycle: Attract → Recruit → Join → Onboard → Perform →
// Develop → Progress → Move → Lead → Exit. The core teaching is that Job
// Architecture improves employee experience through clarity.

export interface LifecycleStage {
  id: string;
  stage: string;
  employeeNeed: string;
  businessNeed: string;
  painPoint: string;
  clarityRole: string;
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 'attract',
    stage: 'Attract',
    employeeNeed: 'Understand what the role really is before applying.',
    businessNeed: 'Attract the right talent with an accurate promise.',
    painPoint: 'Vague, inflated job titles attract people who do not match the work.',
    clarityRole: 'A standardized Job and Job Profile make the offer accurate and comparable.',
  },
  {
    id: 'recruit',
    stage: 'Recruit',
    employeeNeed: 'Be assessed fairly against the real requirements.',
    businessNeed: 'Select against defensible, consistent criteria.',
    painPoint: 'Interviewers assess against different, unstated standards.',
    clarityRole: 'The Job Profile’s competencies and skills become the interview rubric.',
  },
  {
    id: 'join',
    stage: 'Join',
    employeeNeed: 'Step into work that matches what was promised.',
    businessNeed: 'Honor the promise and set the person up to deliver.',
    painPoint: 'The actual role differs from the description — early disengagement.',
    clarityRole: 'A level and track set expectations for scope and autonomy from day one.',
  },
  {
    id: 'onboard',
    stage: 'Onboard',
    employeeNeed: 'Know what success looks like and who to go to.',
    businessNeed: 'Reach productivity quickly with less confusion.',
    painPoint: 'No shared definition of the role means duplicated or missed work.',
    clarityRole: 'Clear responsibilities and KPIs shorten time-to-productivity.',
  },
  {
    id: 'perform',
    stage: 'Perform',
    employeeNeed: 'Be measured against what the role actually owns.',
    businessNeed: 'Align individual goals to business outcomes.',
    painPoint: 'Goals are detached from the role, so reviews feel arbitrary.',
    clarityRole: 'The Job Profile feeds KRAs, KPIs, and behavioral expectations.',
  },
  {
    id: 'develop',
    stage: 'Develop',
    employeeNeed: 'See a path to grow and the gaps to close.',
    businessNeed: 'Build the capabilities the strategy requires.',
    painPoint: 'Development is ad hoc, not tied to real gaps.',
    clarityRole: 'Skills, proficiency, and adjacent roles define the development path.',
  },
  {
    id: 'progress',
    stage: 'Progress',
    employeeNeed: 'Advance on criteria that are visible and fair.',
    businessNeed: 'Promote the right people without ambiguity.',
    painPoint: 'Promotion feels like politics, so high performers leave.',
    clarityRole: 'Career tracks and readiness criteria make progression transparent.',
  },
  {
    id: 'move',
    stage: 'Move',
    employeeNeed: 'Change direction without starting over.',
    businessNeed: 'Retain talent and fill roles through mobility.',
    painPoint: 'People cannot see adjacent roles, so they leave to move.',
    clarityRole: 'Role-to-skill mapping reveals adjacent roles and shared skills.',
  },
  {
    id: 'lead',
    stage: 'Lead',
    employeeNeed: 'Lead with clear scope, authority, and support.',
    businessNeed: 'Effective leaders with the right spans and decisions.',
    painPoint: 'Unclear decision rights and spans of control frustrate leaders.',
    clarityRole: 'Organization design and job levels define authority and accountability.',
  },
  {
    id: 'exit',
    stage: 'Exit',
    employeeNeed: 'Leave with a fair record and a clear offboarding.',
    businessNeed: 'Learn from departures without losing institutional knowledge.',
    painPoint: 'Knowledge walks out the door with no plan to transfer it.',
    clarityRole: 'Critical-role and succession data flag where exit risk matters most.',
  },
];

export const EX_LEVERS = [
  { id: 'clarity', label: 'Role clarity', detail: 'Use the Job Profile to define the work, scope, and expectations.' },
  { id: 'process', label: 'Process', detail: 'Fix the workflow or handoff causing the friction.' },
  { id: 'technology', label: 'Technology', detail: 'Automate or tool the repetitive, manual part.' },
  { id: 'capability', label: 'Capability', detail: 'Build the skill or organizational ability that is missing.' },
] as const;

export const EX_NOTE =
  'Employee experience is not perks — it is the sum of ten lifecycle moments, and almost every one of them is better when the work is clearly defined. Job Architecture improves employee experience through clarity: people can understand the role, be assessed fairly, grow visibly, and move without leaving. The lifecycle is where the architecture is felt by a real person.';

export const EX_CONCEPTS: Concept[] = [
  {
    id: 'employee-experience',
    term: 'Employee Experience',
    short: 'The sum of ten lifecycle moments — and the clarity that makes each one work.',
    what: 'The experience an employee has across the full lifecycle — Attract → Recruit → Join → Onboard → Perform → Develop → Progress → Move → Lead → Exit — shaped by how clearly work is defined, how fairly people are assessed, and how visibly they can grow.',
    why: 'Experience is the human face of the architecture. When roles, levels, and pathways are clear, people feel treated fairly and can see a future — the single biggest driver of retention and engagement.',
    when: 'Continuously, but especially when designing the people systems that touch each lifecycle stage.',
    inputs: ['Job architecture', 'Career and skills frameworks', 'Lifecycle pain points', 'Employee feedback and data'],
    how: ['Map the lifecycle stages', 'Identify needs and pain points per stage', 'Apply the architecture (clarity) to each stage', 'Design the supporting process, technology, and capability'],
    output: 'A lifecycle view with, for each stage, the needs, pain points, and the clarity/fix that resolves them.',
    who: ['Employees', 'Managers', 'HR', 'People leaders'],
    decisions: ['Which moments to fix first', 'Where clarity vs process vs technology matters most', 'How to measure experience'],
    enablesNext: 'Organization development, engagement, and retention strategies.',
    mistakes: ['Reducing experience to perks and surveys', 'Fixing symptoms (engagement) instead of the architecture underneath', 'Treating the lifecycle as separate HR projects rather than one journey'],
  },
  {
    id: 'employee-lifecycle',
    term: 'Employee Lifecycle',
    short: 'The ten stages from Attract to Exit that define the journey.',
    what: 'The structured journey of an employee through the organization, from attracting and recruiting through performing, developing, progressing, moving, leading, and exiting.',
    why: 'It is the map for experience design: each stage has distinct needs, pain points, and a moment where the architecture either creates clarity or confusion.',
    when: 'When designing or auditing the employee journey, and when a stage shows high friction or attrition.',
    inputs: ['Lifecycle stage definitions', 'Employee feedback', 'Process and systems inventory', 'People data'],
    how: ['Map the stages', 'Define needs and business requirements per stage', 'Identify pain points', 'Apply clarity and supporting fixes per stage'],
    output: 'A lifecycle map with needs, pain points, and interventions per stage.',
    who: ['HR', 'People leaders', 'Managers', 'Employees'],
    decisions: ['Where to invest in experience', 'Which pain points to fix first', 'How to sequence improvements'],
    enablesNext: 'Organization development, process design, and engagement measurement.',
    mistakes: ['Ignoring the earlier stages (attract/recruit) because they are invisible to current employees', 'No feedback loop from exit data', 'Designing each stage in a silo'],
  },
];

export const EX_SCENARIOS: Scenario[] = [
  {
    id: 'ex-s1',
    prompt: 'RegulaTech’s job postings use inflated titles, and new hires report “this isn’t what I applied for.” Where is the root cause?',
    options: [
      { label: 'The Job Architecture is unclear — titles and profiles do not describe the actual work.', correct: true, feedback: 'Correct. An accurate Job and Job Profile make the attract and join stages honest.' },
      { label: 'The recruiting team is understaffed.', correct: false, feedback: 'The issue is the definition of the work, not staffing — vague titles and profiles drive the mismatch.' },
      { label: 'Employees are overly sensitive.', correct: false, feedback: 'The mismatch is real and traces to unclear role definition, not employee sensitivity.' },
    ],
  },
  {
    id: 'ex-s2',
    prompt: 'Employees say reviews feel arbitrary. Which fix addresses the root cause, not the symptom?',
    options: [
      { label: 'Tie reviews to the Job Profile’s responsibilities and KPIs.', correct: true, feedback: 'Correct. Fair performance starts with a clear definition of what the role owns.' },
      { label: 'Run an engagement survey.', correct: false, feedback: 'A survey measures the symptom; it does not fix the underlying lack of role clarity.' },
      { label: 'Add more perks.', correct: false, feedback: 'Perks do not repair a broken performance conversation.' },
    ],
  },
  {
    id: 'ex-s3',
    prompt: 'High performers leave because they cannot see a way to advance. What is the architecture-driven fix?',
    options: [
      { label: 'Visible career tracks and readiness criteria, so progression is transparent.', correct: true, feedback: 'Correct. Progression clarity is the retention lever — people stay when they can see the path.' },
      { label: 'Guarantee promotions annually.', correct: false, feedback: 'Guaranteed promotion is not progression clarity — and creates its own problems.' },
      { label: 'Hire more managers.', correct: false, feedback: 'More managers does not give individual contributors a path to grow.' },
    ],
  },
  {
    id: 'ex-s4',
    prompt: 'An engineer wants a career change but leaves the company because they see no internal path. What stage failed?',
    options: [
      { label: 'Move — the role-to-skill map should have revealed an adjacent role and a development path.', correct: true, feedback: 'Correct. Internal mobility turns “I have to leave to change” into “I can move within.”' },
      { label: 'Attract — the wrong people were hired.', correct: false, feedback: 'The issue is a lack of visible mobility, not who was hired.' },
      { label: 'Exit — offboarding was poor.', correct: false, feedback: 'The exit is the symptom; the move stage is where retention was lost.' },
    ],
  },
  {
    id: 'ex-s5',
    prompt: 'A manager is overwhelmed and frustrated because decision rights are unclear. Which framework addresses this?',
    options: [
      { label: 'Organization design — spans of control, decision rights, and accountability.', correct: true, feedback: 'Correct. The lead stage needs clear scope and authority, which comes from org design and levels.' },
      { label: 'The 9-box grid.', correct: false, feedback: 'The 9-box is for talent review, not decision rights and spans of control.' },
      { label: 'A payroll review.', correct: false, feedback: 'Pay does not clarify authority or accountability.' },
    ],
  },
];

export const EX_QUIZ: QuizQuestion[] = [
  {
    id: 'ex-q1',
    question: 'Which is the correct employee lifecycle order?',
    options: [
      'Attract → Recruit → Join → Onboard → Perform → Develop → Progress → Move → Lead → Exit',
      'Recruit → Attract → Onboard → Join → Lead → Perform → Exit',
      'Perform → Develop → Progress → Attract → Recruit → Exit',
      'Join → Onboard → Attract → Recruit → Develop → Perform → Exit',
    ],
    correctIndex: 0,
    explanation: 'The lifecycle runs Attract → Recruit → Join → Onboard → Perform → Develop → Progress → Move → Lead → Exit.',
  },
  {
    id: 'ex-q2',
    question: 'How does Job Architecture improve employee experience?',
    options: [
      'Through clarity — accurate roles, fair assessment, and visible paths',
      'Through higher salaries',
      'Through more perks',
      'It does not',
    ],
    correctIndex: 0,
    explanation: 'Clarity of role, level, and path is the architecture’s core contribution to experience.',
  },
  {
    id: 'ex-q3',
    question: 'Which stage is where internal mobility happens?',
    options: ['Move', 'Attract', 'Exit', 'Join'],
    correctIndex: 0,
    explanation: 'Internal mobility is the Move stage, powered by role-to-skill mapping.',
  },
  {
    id: 'ex-q4',
    question: 'Fair performance reviews trace back to…',
    options: [
      'A clear Job Profile with responsibilities and KPIs',
      'The manager’s mood',
      'The number of goals',
      'The review software',
    ],
    correctIndex: 0,
    explanation: 'Reviews are only fair when the role’s responsibilities and outcomes are clearly defined.',
  },
  {
    id: 'ex-q5',
    question: 'Which is a common mistake in employee experience work?',
    options: [
      'Reducing experience to perks and surveys instead of fixing the architecture underneath',
      'Mapping the lifecycle stages',
      'Listening to exit feedback',
      'Connecting experience to the architecture',
    ],
    correctIndex: 0,
    explanation: 'The classic mistake is treating symptoms (engagement scores, perks) instead of the underlying clarity.',
  },
  {
    id: 'ex-q6',
    question: 'The “Lead” stage depends most on which framework?',
    options: [
      'Organization design — spans of control and decision rights',
      'The skills taxonomy',
      'The 9-box grid',
      'The glossary',
    ],
    correctIndex: 0,
    explanation: 'Leading effectively requires clear scope, authority, and accountability from organization design.',
  },
];

export interface ExMoment {
  stageId: string;
  lever: string;
  action: string;
}

export interface ExDraft {
  moments: ExMoment[];
}

export function emptyExDraft(): ExDraft {
  return { moments: [] };
}

export function readExDraft(data: unknown): ExDraft {
  if (!data || typeof data !== 'object') return emptyExDraft();
  const d = data as Partial<ExDraft>;
  return { moments: Array.isArray(d.moments) ? d.moments : [] };
}
