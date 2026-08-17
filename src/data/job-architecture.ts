import type { Concept } from './concepts';
import type { Scenario } from './fundamentals-exercises';

// Stage 3 (Job Architecture) content data. Grounded in the Job Architecture &
// Job Evaluation research (research/01-*.md, research/sources.json).

export interface JobArchitectureDraft {
  titleNormalizations: { original: string; normalized: string }[];
  families: string[];
  subFamilies: Record<string, string[]>;
  tracks: string[];
  levels: { name: string; summary: string }[];
  profiles: JobProfileDraft[];
}

export interface JobProfileDraft {
  title: string;
  family: string;
  subFamily: string;
  track: string;
  level: string;
  purpose: string;
  responsibilities: string[];
  scope: string;
  decisionAuthority: string;
  skills: string[];
  experience: string;
  qualifications: string;
  kpis: string[];
  careerProgression: string;
  relatedRoles: string;
  competencies?: { name: string; proficiency: string }[];
  skillMap?: { name: string; proficiency: string }[];
}

export function emptyDraft(): JobArchitectureDraft {
  return {
    titleNormalizations: [],
    families: [],
    subFamilies: {},
    tracks: [],
    levels: [],
    profiles: [],
  };
}

export function readDraft(data: unknown): JobArchitectureDraft {
  if (!data || typeof data !== 'object') return emptyDraft();
  const d = data as Partial<JobArchitectureDraft>;
  return {
    titleNormalizations: Array.isArray(d.titleNormalizations) ? d.titleNormalizations : [],
    families: Array.isArray(d.families) ? d.families : [],
    subFamilies: d.subFamilies && typeof d.subFamilies === 'object' ? d.subFamilies : {},
    tracks: Array.isArray(d.tracks) ? d.tracks : [],
    levels: Array.isArray(d.levels) ? d.levels : [],
    profiles: Array.isArray(d.profiles) ? d.profiles : [],
  };
}

// The hierarchy the module teaches (order = how work is structured).
export interface HierarchyElement {
  term: string;
  definition: string;
  example: string;
}

export const HIERARCHY: HierarchyElement[] = [
  { term: 'Job Family', definition: 'A grouping of jobs performing related types of work.', example: 'Technology, Sales, Finance, People, Regulatory Reporting.' },
  { term: 'Job Sub-Family', definition: 'A more specific grouping within a Job Family.', example: 'Technology → Software Engineering, Data Engineering, Infrastructure.' },
  { term: 'Job', definition: 'A standardized grouping of substantially similar work.', example: 'Backend Engineer is one job, regardless of headcount.' },
  { term: 'Position', definition: 'A specific approved or occupied headcount slot.', example: '“3 × Backend Engineer” means three positions of one job.' },
  { term: 'Role', definition: 'The responsibilities and contribution of a job in context.', example: 'The Backend Engineer role on the Payments squad includes leading a small team.' },
  { term: 'Career Track', definition: 'A pathway through which work progresses (IC, Manager, Technical Expert).', example: 'An engineer can advance as a Technical Expert without managing people.' },
  { term: 'Job Level', definition: 'A standardized level of work by scope, complexity, and accountability.', example: 'Level 1 executes tasks; Level 5 sets direction across a function.' },
  { term: 'Job Profile', definition: 'The structured document that represents a standardized job.', example: 'A one-page profile with title, level, purpose, responsibilities, skills, and KPIs.' },
];

export const TERMINOLOGY_NOTE =
  'Terminology varies by organization — some call a “sub-family” a “job group” or a “track” a “stream”. What matters is that you standardize the terms internally and use them consistently.';

// ---- Build step 1: inventory ----
export const INVENTORY_FIELDS = [
  'Current title',
  'Department / function',
  'Business unit',
  'Reporting line',
  'Key responsibilities',
  'Existing job description',
  'Required skills',
  'Current level',
  'Managerial status (people manager or not)',
];

export const INVENTORY_SAMPLE: { title: string; dept: string; reports: string; manager: string }[] = [
  { title: 'Snr SW Eng', dept: 'Engineering', reports: 'Head of Engineering', manager: 'No' },
  { title: 'Product Owner II', dept: 'Product', reports: 'VP Product', manager: 'No' },
  { title: 'Sol. Mgr', dept: 'Consulting', reports: 'Head of Consulting', manager: 'Yes' },
  { title: 'Head of People Stuff', dept: 'HR', reports: 'COO', manager: 'Yes' },
  { title: 'Reg Reporting Analyst III', dept: 'Regulatory Reporting', reports: 'Head of Reg Reporting', manager: 'No' },
  { title: 'Implementation Wizard', dept: 'Implementation', reports: 'Head of Implementation', manager: 'No' },
  { title: 'CSM Ninja', dept: 'Customer Success', reports: 'Head of Customer Success', manager: 'No' },
  { title: 'Data Janitor', dept: 'Data & Analytics', reports: 'Head of Data', manager: 'No' },
];

// ---- Build step 2: title normalization ----
export interface TitleNormalization {
  original: string;
  normalized: string;
  options: string[];
}

export const TITLE_NORMALIZATIONS: TitleNormalization[] = [
  { original: 'Snr SW Eng', normalized: 'Senior Software Engineer', options: ['Senior Software Engineer', 'Senior Engineer Specialist', 'Software Architect'] },
  { original: 'Product Owner II', normalized: 'Product Manager', options: ['Product Manager', 'Product Owner', 'Scrum Master'] },
  { original: 'Sol. Mgr', normalized: 'Solution Consultant', options: ['Solution Consultant', 'Solutions Manager', 'Sales Engineer'] },
  { original: 'Head of People Stuff', normalized: 'Head of People (HR)', options: ['Head of People (HR)', 'Chief Happiness Officer', 'People Operations Lead'] },
  { original: 'Reg Reporting Analyst III', normalized: 'Regulatory Reporting Analyst', options: ['Regulatory Reporting Analyst', 'Compliance Analyst III', 'Data Analyst'] },
  { original: 'Implementation Wizard', normalized: 'Implementation Consultant', options: ['Implementation Consultant', 'Implementation Specialist', 'Project Manager'] },
  { original: 'CSM Ninja', normalized: 'Customer Success Manager', options: ['Customer Success Manager', 'Account Manager', 'Support Lead'] },
  { original: 'Data Janitor', normalized: 'Data Engineer', options: ['Data Engineer', 'Data Analyst', 'Data Scientist'] },
];

export const NAMING_CONVENTIONS = [
  'Use a functional noun + a level prefix (e.g., “Senior Software Engineer”)',
  'One title per job — no personalization or superlatives',
  'Reserve “Lead” for a defined meaning (people or technical)',
  'Avoid internal jargon, acronyms, and legacy names',
];

// ---- Build step 3: job families ----
export const JOB_FAMILIES = [
  'Product',
  'Technology',
  'Regulatory Reporting',
  'Sales',
  'Consulting',
  'Implementation',
  'Customer Success',
  'Finance',
  'People',
  'Legal',
  'Marketing',
  'Operations',
];

// Maps a function id (from organization.ts) to its job family.
export const FUNCTION_TO_FAMILY: Record<string, string> = {
  product: 'Product',
  engineering: 'Technology',
  data: 'Technology',
  'regulatory-reporting': 'Regulatory Reporting',
  sales: 'Sales',
  'pre-sales': 'Sales',
  consulting: 'Consulting',
  implementation: 'Implementation',
  'customer-success': 'Customer Success',
  support: 'Customer Success',
  finance: 'Finance',
  hr: 'People',
  legal: 'Legal',
  marketing: 'Marketing',
  operations: 'Operations',
  procurement: 'Operations',
};

// ---- Build step 4: sub-families ----
export const SUB_FAMILIES: Record<string, string[]> = {
  Product: ['Product Management', 'Product Operations'],
  Technology: ['Software Engineering', 'Data Engineering', 'Infrastructure', 'Quality Assurance', 'Architecture'],
  'Regulatory Reporting': ['Regulatory Analysis', 'Taxonomy & Rules', 'XBRL'],
  Sales: ['Enterprise Sales', 'Pre-Sales', 'Account Management'],
  Consulting: ['Regulatory Advisory', 'Operating-Model Advisory'],
  Implementation: ['Onboarding', 'Migration', 'Configuration'],
  'Customer Success': ['Customer Success', 'Support'],
  Finance: ['FP&A', 'Accounting', 'Commercial Finance'],
  People: ['People Operations', 'Talent Acquisition', 'People Partnering'],
  Legal: ['Commercial Legal', 'Compliance'],
  Marketing: ['Demand Generation', 'Product Marketing', 'Brand'],
  Operations: ['Business Operations', 'IT', 'Procurement'],
};

// Sub-family builders exercise: learner picks the correct sub-families for a
// family, with distractors.
export interface SubFamilyExercise {
  family: string;
  correct: string[];
  distractors: string[];
}

export const SUB_FAMILY_EXERCISES: SubFamilyExercise[] = [
  { family: 'Technology', correct: ['Software Engineering', 'Data Engineering', 'Infrastructure', 'Quality Assurance'], distractors: ['Commercial Legal', 'Brand', 'Migration'] },
  { family: 'Regulatory Reporting', correct: ['Regulatory Analysis', 'Taxonomy & Rules', 'XBRL'], distractors: ['Demand Generation', 'FP&A', 'Onboarding'] },
  { family: 'Customer Success', correct: ['Customer Success', 'Support'], distractors: ['Procurement', 'Compliance', 'Pre-Sales'] },
  { family: 'Sales', correct: ['Enterprise Sales', 'Pre-Sales', 'Account Management'], distractors: ['Software Engineering', 'People Operations', 'XBRL'] },
];

// ---- Build step 5: career tracks ----
export const CAREER_TRACKS = [
  { id: 'ic', name: 'Individual Contributor', description: 'Progresses by deepening craft and delivering individually — no people management.' },
  { id: 'manager', name: 'People Manager', description: 'Progresses by leading teams, developing people, and owning team outcomes.' },
  { id: 'expert', name: 'Technical Expert', description: 'Deep specialist authority — the dual-ladder path that keeps experts advancing without managing.' },
  { id: 'professional', name: 'Professional', description: 'A structured professional-services path (e.g., consulting, legal) with its own ladders.' },
  { id: 'leadership', name: 'Leadership', description: 'Senior leadership of functions or the business, focused on strategy and direction.' },
];

export const DUAL_LADDER_NOTE =
  'A dual ladder gives two parallel paths — management and expert — so technical talent can reach senior pay and influence without being forced into people management. This is the single most common fix for the “manage or leave” bottleneck identified in the audit.';

// ---- Build step 6: job levels ----
export const LEVEL_FACTORS = [
  { id: 'scope', name: 'Scope', question: 'What is the breadth of the role — single task, team, function, or enterprise?' },
  { id: 'complexity', name: 'Complexity', question: 'How novel and difficult is the work — well-defined or transformational?' },
  { id: 'autonomy', name: 'Autonomy', question: 'How much guidance exists — closely supervised or self-directed?' },
  { id: 'decision-making', name: 'Decision-making', question: 'What decisions can the role make independently?' },
  { id: 'impact', name: 'Impact', question: 'What is the effect of the role — task output or enterprise results?' },
  { id: 'problem-solving', name: 'Problem-solving', question: 'What kind of problems — routine or unprecedented?' },
  { id: 'leadership', name: 'Leadership', question: 'Does the role lead people, projects, or a discipline?' },
  { id: 'expertise', name: 'Expertise', question: 'What depth and breadth of knowledge is required?' },
  { id: 'stakeholder-influence', name: 'Stakeholder influence', question: 'Who does the role influence — peers, executives, or the market?' },
];

export const LEVEL_LADDER_TEMPLATE = [
  { name: 'Associate', summary: 'Performs well-defined tasks under supervision; learning the craft.' },
  { name: 'Professional', summary: 'Independently delivers work in a defined area; owns outcomes.' },
  { name: 'Senior', summary: 'Leads workstreams, solves complex problems, coaches others.' },
  { name: 'Principal', summary: 'Sets direction for a domain; deep expertise and broad influence.' },
  { name: 'Director', summary: 'Shapes strategy and organization-wide outcomes.' },
];

export const LEVEL_WARNING =
  'Levels are defined by the work — scope, complexity, accountability, autonomy, impact, and influence — never by years of experience. Two people with ten years of experience can be doing very different levels of work.';

// ---- Build step 7: job profiles ----
export const PROFILE_FIELDS = [
  'Title',
  'Job family',
  'Job sub-family',
  'Career track',
  'Level',
  'Purpose',
  'Key responsibilities',
  'Scope',
  'Decision authority',
  'Required competencies & skills',
  'Experience',
  'Qualifications',
  'KPIs',
  'Career progression',
  'Related roles',
];

export interface ProfileTemplate {
  id: string;
  label: string;
  title: string;
  family: string;
  subFamily: string;
  track: string;
  level: string;
  purpose: string;
  responsibilities: string[];
  scope: string;
  decisionAuthority: string;
  skills: string[];
  experience: string;
  qualifications: string;
  kpis: string[];
  careerProgression: string;
  relatedRoles: string;
}

export const PROFILE_TEMPLATES: ProfileTemplate[] = [
  {
    id: 'backend-engineer',
    label: 'Backend Engineer',
    title: 'Backend Engineer',
    family: 'Technology',
    subFamily: 'Software Engineering',
    track: 'Individual Contributor',
    level: 'Senior',
    purpose: 'Design, build, and operate the platform services that process client regulatory data.',
    responsibilities: ['Design and implement platform services', 'Ensure data integrity and reliability', 'Collaborate with data and regulatory teams'],
    scope: 'Owns end-to-end delivery of well-defined platform services.',
    decisionAuthority: 'Technical decisions within owned services; escalates architecture changes.',
    skills: ['Java / Kotlin', 'SQL', 'Distributed systems', 'API design'],
    experience: '5+ years building production backend services.',
    qualifications: 'Degree in computer science or equivalent experience.',
    kpis: ['Service availability', 'On-time delivery', 'Defect rate'],
    careerProgression: 'Principal Engineer → Architect (Technical Expert track) or Engineering Manager (People Manager track).',
    relatedRoles: 'Data Engineer, Platform Engineer, Solutions Architect',
  },
  {
    id: 'reg-reporting-analyst',
    label: 'Regulatory Reporting Analyst',
    title: 'Regulatory Reporting Analyst',
    family: 'Regulatory Reporting',
    subFamily: 'Regulatory Analysis',
    track: 'Professional',
    level: 'Senior',
    purpose: 'Translate regulatory regimes into reporting rules and validate client outputs.',
    responsibilities: ['Interpret regulatory requirements', 'Maintain reporting rules and taxonomies', 'Validate client reports for accuracy'],
    scope: 'Owns a regulatory domain (e.g., a reporting regime) end to end.',
    decisionAuthority: 'Rule interpretation within the owned domain; escalates material changes.',
    skills: ['Regulatory domain knowledge', 'XBRL / taxonomy', 'Data validation', 'Stakeholder communication'],
    experience: '4+ years in regulatory reporting or compliance analytics.',
    qualifications: 'Relevant domain certification or equivalent experience.',
    kpis: ['Reporting accuracy', 'Rule timeliness', 'Client validation pass rate'],
    careerProgression: 'Principal Regulatory Analyst → Regulatory SME (Technical Expert) or Regulatory Lead (People Manager).',
    relatedRoles: 'Data Analyst, Compliance Specialist, Implementation Consultant',
  },
  {
    id: 'customer-success-manager',
    label: 'Customer Success Manager',
    title: 'Customer Success Manager',
    family: 'Customer Success',
    subFamily: 'Customer Success',
    track: 'Individual Contributor',
    level: 'Professional',
    purpose: 'Drive adoption, retention, and expansion across an assigned client portfolio.',
    responsibilities: ['Own a portfolio of client relationships', 'Drive product adoption and value', 'Identify and pursue expansion opportunities'],
    scope: 'Owns the health and growth of an assigned client portfolio.',
    decisionAuthority: 'Client engagement and escalation decisions within the portfolio.',
    skills: ['Relationship management', 'Product knowledge', 'Commercial acumen', 'Analytics'],
    experience: '3+ years in customer success or account management in B2B SaaS.',
    qualifications: 'Bachelor degree or equivalent; SaaS experience preferred.',
    kpis: ['Net revenue retention', 'Adoption rate', 'Customer health score'],
    careerProgression: 'Senior CSM → CS Team Lead (People Manager) or Principal CSM (IC).',
    relatedRoles: 'Account Manager, Implementation Consultant, Support Lead',
  },
];

export const JOB_ARCHITECTURE_CONCEPTS: Concept[] = [
  {
    id: 'job-architecture-deep',
    term: 'Job Architecture',
    short: 'The controlled vocabulary of families, jobs, levels, and tracks that everything else hangs from.',
    what: 'The standardized structure of job families, sub-families, jobs, levels, and career tracks — the central spine of a People Architecture.',
    why: 'Every downstream framework (evaluation, careers, competencies, skills, pay) references the same description of work. Without a consistent spine, all of them drift apart.',
    when: 'After discovery and the current-state audit, and before job evaluation, competency mapping, or pay design.',
    inputs: ['Organization design', 'Inventory of current roles and titles', 'Leveling principles', 'Career track definitions'],
    how: ['Inventory existing jobs', 'Normalize job titles', 'Identify job families', 'Create job sub-families', 'Define career tracks', 'Define job levels', 'Build job profiles'],
    output: 'A job catalogue: families, sub-families, jobs, levels, tracks, and profiles.',
    who: ['Job architecture team', 'Functional leaders', 'HR', 'Compensation'],
    decisions: ['How to group work', 'What to call jobs', 'How many levels', 'What each level requires'],
    enablesNext: 'Job evaluation, career architecture, competency mapping, and consistent pay.',
    mistakes: ['Defining levels by years of experience', 'Creating too many jobs or titles', 'Designing without business input'],
  },
];

// PRACTICE scenarios for the hierarchy step.
export const HIERARCHY_SCENARIOS: Scenario[] = [
  {
    id: 'h1',
    prompt: 'In “Technology → Software Engineering → Backend Engineer”, which is the Job Sub-Family?',
    options: [
      { label: 'Technology', correct: false, feedback: 'Technology is the Job Family.' },
      { label: 'Software Engineering', correct: true, feedback: 'Correct. Software Engineering is the sub-family within the Technology family.' },
      { label: 'Backend Engineer', correct: false, feedback: 'Backend Engineer is a Job within the sub-family.' },
    ],
  },
  {
    id: 'h2',
    prompt: 'A single approved headcount slot for a Backend Engineer is a…',
    options: [
      { label: 'Job', correct: false, feedback: 'The Job is the standardized work; the slot is more specific.' },
      { label: 'Position', correct: true, feedback: 'Correct. A position is one approved or occupied headcount slot of a job.' },
      { label: 'Career Track', correct: false, feedback: 'A career track is a pathway type, not a headcount slot.' },
    ],
  },
  {
    id: 'h3',
    prompt: 'An engineer who advances by deepening technical craft without managing people is on which track?',
    options: [
      { label: 'People Manager', correct: false, feedback: 'That track is about leading people.' },
      { label: 'Technical Expert', correct: true, feedback: 'Correct. The dual-ladder Technical Expert track keeps experts advancing.' },
      { label: 'Leadership', correct: false, feedback: 'Leadership is a broader strategic path, distinct from deep technical craft.' },
    ],
  },
  {
    id: 'h4',
    prompt: '“Defines the responsibilities and contribution of a job in a specific organizational context” describes a…',
    options: [
      { label: 'Role', correct: true, feedback: 'Correct. A role adds accountability in context on top of the standardized job.' },
      { label: 'Job Profile', correct: false, feedback: 'A job profile is the structured document that represents the job.' },
      { label: 'Job Level', correct: false, feedback: 'A level describes the scope and complexity of the work.' },
    ],
  },
  {
    id: 'h5',
    prompt: 'Two companies use different words for the same concept — one says “sub-family”, another “job group”. What is the right response?',
    options: [
      { label: 'Impose one universal vocabulary', correct: false, feedback: 'You cannot force the market to standardize; you can only standardize internally.' },
      { label: 'Standardize the terms internally and use them consistently', correct: true, feedback: 'Correct. Terminology varies by organization; what matters is internal consistency.' },
      { label: 'Avoid defining terms at all', correct: false, feedback: 'Undefined terms produce exactly the inconsistency the audit uncovered.' },
    ],
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const JOB_ARCHITECTURE_QUIZ: QuizQuestion[] = [
  {
    id: 'ja-q1',
    question: 'Which ordering correctly structures work from broadest to most specific?',
    options: [
      'Job → Family → Sub-Family → Position',
      'Family → Sub-Family → Job → Position',
      'Position → Job → Sub-Family → Family',
      'Sub-Family → Family → Job → Position',
    ],
    correctIndex: 1,
    explanation: 'Work is structured as Job Family → Job Sub-Family → Job → Position, with Role adding context.',
  },
  {
    id: 'ja-q2',
    question: 'What is a Job Family?',
    options: [
      'A single headcount slot',
      'A grouping of jobs performing related types of work',
      'A person’s career plan',
      'A pay band',
    ],
    correctIndex: 1,
    explanation: 'A Job Family groups jobs performing related work — the top of the hierarchy.',
  },
  {
    id: 'ja-q3',
    question: 'Job levels should be defined primarily by…',
    options: [
      'Years of experience',
      'Scope, complexity, accountability, autonomy, and impact',
      'Reporting line',
      'Salary band',
    ],
    correctIndex: 1,
    explanation: 'Levels describe the work — never tenure.',
  },
  {
    id: 'ja-q4',
    question: 'What is the purpose of a dual career ladder?',
    options: [
      'To give managers two titles',
      'To let experts advance without being forced into people management',
      'To double every salary',
      'To reduce the number of levels',
    ],
    correctIndex: 1,
    explanation: 'A dual ladder offers a parallel expert path so technical talent can advance without managing people.',
  },
  {
    id: 'ja-q5',
    question: 'Why normalize job titles?',
    options: [
      'To make titles look more impressive',
      'To remove duplicates and standardize naming so one job has one title',
      'To match every competitor’s titles',
      'To shorten the org chart',
    ],
    correctIndex: 1,
    explanation: 'Normalization removes duplicates and legacy titles so a single standardized title maps to each job.',
  },
  {
    id: 'ja-q6',
    question: 'What is the primary role of a Job Profile?',
    options: [
      'A legal contract',
      'The structured source of truth for a job, feeding evaluation, hiring, and development',
      'A list of the incumbent’s achievements',
      'A salary offer letter',
    ],
    correctIndex: 1,
    explanation: 'The profile is the single source of truth that describes the job, not the person in it.',
  },
  {
    id: 'ja-q7',
    question: 'The first step in building a job architecture is to…',
    options: [
      'Define levels',
      'Write job profiles',
      'Inventory existing jobs',
      'Set pay bands',
    ],
    correctIndex: 2,
    explanation: 'You start by inventorying what exists — titles, departments, responsibilities, levels — before changing anything.',
  },
  {
    id: 'ja-q8',
    question: 'What is the difference between a Job and a Position?',
    options: [
      'They are identical',
      'A Job is standardized work; a Position is one headcount slot of that job',
      'A Position is broader than a Job',
      'A Job is a person, a Position is a team',
    ],
    correctIndex: 1,
    explanation: 'A Job groups substantially similar work; each approved headcount slot is a Position of that job.',
  },
];
