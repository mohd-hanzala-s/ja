// The "consulting craft" layer of the playbook — executive communication,
// workshop agendas, and stakeholder question banks. Grounded in the consulting
// methodology (DISCOVER → IMPROVE) and the stakeholder perspectives the academy
// teaches (Employee, Manager, HR, Business Leader, Executive).

// How a practitioner talks about People Architecture to executives.
export const EXEC_PRINCIPLES = [
  { title: 'Lead with the decision, not the framework', detail: 'Executives buy decisions and outcomes, not models. Say what you recommend, what it costs, and what changes — then support it with the architecture.' },
  { title: 'Translate symptoms into one root cause', detail: 'Title drift, pay inequity, and IC flight are one story: a missing Job Architecture spine. One diagnosis beats a list of fixes.' },
  { title: 'Every claim needs a number', detail: 'Quantify the gap — duplicate roles, time-to-fill on critical roles, turnover among senior ICs — and tie each to a business impact.' },
  { title: 'Show the spine, not the plumbing', detail: 'Draw the one-line flow from strategy to job to skill to capability to governance. If you cannot draw it in one line, you have not simplified it enough.' },
  { title: 'Separate proprietary from open', detail: 'Name the method (generic factor-based evaluation, open skills taxonomies) and never reproduce proprietary point tables in front of a client.' },
] as const;

// Jargon-laden statements and their executive rewrite. The Apply exercise asks
// the learner to attempt the rewrite before revealing the model answer.
export interface ExecRewrite {
  id: string;
  before: string;
  after: string;
  note: string;
}

export const EXEC_REWRITES: ExecRewrite[] = [
  {
    id: 'ex-1',
    before:
      'We need to implement a point-factor job evaluation methodology with a multi-variate competency framework and a skills ontology aligned to SFIA, then cascade proficiency calibration through a RACI-governed change-request workflow.',
    after:
      'We will level every job against the same four factors so pay and titles are fair and consistent. One owner decides each change, so the catalogue stops drifting. This is what stops the title sprawl and pay drift you have asked about.',
    note: 'The rewrite names the outcome (fair, consistent leveling), the mechanism (one owner per change), and ties it to a symptom the executive already cares about.',
  },
  {
    id: 'ex-2',
    before:
      'Our talent review reveals a suboptimal nine-box distribution with insufficient bench strength across the critical-role cohort, necessitating a HiPo development intervention.',
    after:
      'For the roles that would hurt us most to lose, we do not have a ready successor. I recommend building bench depth in three critical roles over the next two quarters — here is who and how.',
    note: 'Executives care about the risk (key roles without successors) and the ask (build bench in three roles), not the nine-box vocabulary.',
  },
  {
    id: 'ex-3',
    before:
      'We must stand up an internal talent marketplace enabling adjacency-based mobility through a skills-graph inferred from the taxonomy.',
    after:
      'We can fill more openings internally by matching people to roles through the skills they are close to already. This lowers hiring cost and raises retention — the same reason we lose senior engineers today.',
    note: 'Mobility is sold on retention and cost, not on the mechanics of a skills graph.',
  },
  {
    id: 'ex-4',
    before:
      'The capability heatmap indicates a maturity delta in the Regulatory Analytics capability relative to its strategic criticality.',
    after:
      'Our most strategic capability is the one we are least able to deliver. We need to build, buy, and borrow talent for Regulatory Analytics now, or the roadmap slips.',
    note: 'The heatmap is the evidence; the decision is the build/buy/borrow plan. Lead with the decision.',
  },
  {
    id: 'ex-5',
    before:
      'We will operationalize ISO 30414-aligned people analytics with baseline establishment and quarterly variance reporting across eleven metrics.',
    after:
      'We will measure a handful of numbers — mobility, pay equity, time-to-fill, and capability uplift — set a baseline, and report quarterly. If a number is not changing a decision, we will drop it.',
    note: 'Executives want a short list of decision-relevant metrics with a baseline, not a metrics catalogue.',
  },
];

// Workshop agendas for each methodology phase. Used to run the engagement with
// the right people in the room at the right time.
export interface WorkshopAgenda {
  phase: string;
  objective: string;
  attendees: string;
  items: string[];
  output: string;
}

export const WORKSHOP_AGENDAS: WorkshopAgenda[] = [
  {
    phase: 'DISCOVER',
    objective: 'Translate strategy into people implications and frame the case for change.',
    attendees: 'Executive sponsor, business leaders, HR lead',
    items: [
      'Review strategy and growth priorities',
      'Map strategy to the capabilities and roles it demands',
      'Surface the pain points leadership already sees',
      'Agree the case for change and the decision this programme must enable',
    ],
    output: 'Strategy-to-structure map and a business case outline.',
  },
  {
    phase: 'DIAGNOSE',
    objective: 'Inventory the current state and expose duplicates, gaps, and risks.',
    attendees: 'HR, functional leaders, People Analytics',
    items: [
      'Inventory jobs, levels, and titles',
      'Flag duplicates, inconsistencies, and unfilled critical roles',
      'Map current pay and progression practice',
      'Prioritize the pain-point register',
    ],
    output: 'Current-state audit and a prioritized pain-point register.',
  },
  {
    phase: 'DESIGN',
    objective: 'Build the spine — jobs, levels, tracks, competencies, and skills.',
    attendees: 'Functional SMEs, HR COEs, business leaders',
    items: [
      'Draft job families, sub-families, and levels',
      'Define career tracks and progression criteria',
      'Draft competency dictionary and skills taxonomy',
      'Test the draft against real roles',
    ],
    output: 'Draft job catalogue, leveling approach, and competency/skills models.',
  },
  {
    phase: 'VALIDATE',
    objective: 'Confirm the design with SMEs and leaders before finalizing.',
    attendees: 'Functional SMEs, business leaders, employee representatives',
    items: [
      'Walk through the draft catalogue',
      'Collect SME corrections on jobs and levels',
      'Resolve edge cases and exceptions',
      'Capture sign-off from each function',
    ],
    output: 'Validated drafts with documented sign-off.',
  },
  {
    phase: 'IMPLEMENT',
    objective: 'Stand up governance and the change plan before launch.',
    attendees: 'Executive sponsor, HR lead, IT, change lead',
    items: [
      'Confirm decision rights and cadence',
      'Define the change-request path',
      'Plan system configuration and data migration',
      'Agree the launch and communication plan',
    ],
    output: 'Governance charter, change plan, and system configuration.',
  },
  {
    phase: 'ADOPT',
    objective: 'Drive understanding and real usage.',
    attendees: 'Managers, employees, change network',
    items: [
      'Explain the why before the what',
      'Pilot with one function',
      'Train managers and employees',
      'Measure usage and address friction',
    ],
    output: 'Adoption plan, training, and usage metrics.',
  },
  {
    phase: 'GOVERN',
    objective: 'Run the standing cadence and keep data clean.',
    attendees: 'Governance board (single Accountable per change type)',
    items: [
      'Review change requests against criteria',
      'Approve, defer, or reject',
      'Version the catalogue and log changes',
      'Escalate policy exceptions',
    ],
    output: 'Versioned change log and clean, governed data.',
  },
  {
    phase: 'IMPROVE',
    objective: 'Measure outcomes and iterate.',
    attendees: 'HR lead, People Analytics, executive sponsor',
    items: [
      'Review metrics against baselines and targets',
      'Identify the highest-leverage improvement',
      'Prioritize the improvement backlog',
      'Report evidence to the board',
    ],
    output: 'Metrics report and an improvement backlog.',
  },
];

// Question banks for each stakeholder perspective. Use these to prepare
// interviews and to anticipate objections before the room is live.
export interface StakeholderQuestions {
  stakeholder: string;
  focus: string;
  questions: string[];
}

export const STAKEHOLDER_QUESTIONS: StakeholderQuestions[] = [
  {
    stakeholder: 'Employee',
    focus: 'What changes for me, and is it fair?',
    questions: [
      'How is my role level determined, and can I see the criteria?',
      'What is my progression path if I do not want to manage people?',
      'How do my skills map to the next role I want?',
      'Will my pay or title change, and why?',
      'How do I request a change if my job does not match the profile?',
    ],
  },
  {
    stakeholder: 'Manager',
    focus: 'Can I still run my team, and does it help me?',
    questions: [
      'How do I level a new role or a promotion candidate?',
      'How do I compare people fairly across my team?',
      'What development should I point each person to?',
      'How do I request a new title or a change to a job?',
      'How does this reduce my admin and hiring friction?',
    ],
  },
  {
    stakeholder: 'HR',
    focus: 'Is it consistent, governable, and defensible?',
    questions: [
      'Do we have one terminology across every framework?',
      'Is the leveling method generic and non-proprietary?',
      'How do we keep the catalogue clean over time?',
      'How does this connect to compensation, talent, and succession?',
      'What metrics prove the architecture is working?',
    ],
  },
  {
    stakeholder: 'Business Leader',
    focus: 'Does it deliver the capability I need?',
    questions: [
      'Does this structure reflect how my function actually works?',
      'Will I be able to staff my strategic priorities?',
      'What does this cost, and what do I get back?',
      'How fast can I fill a critical role?',
      'How will this affect my span of control and decision rights?',
    ],
  },
  {
    stakeholder: 'Executive',
    focus: 'Is it worth the investment, and will it stick?',
    questions: [
      'What business outcome does this improve, by how much, and by when?',
      'What is the risk of doing nothing?',
      'Who owns each decision, and what is the change-request process?',
      'What are the three or four metrics we will track?',
      'What is the one-line version of this for the board?',
    ],
  },
];
