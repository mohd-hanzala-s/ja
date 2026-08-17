// The 10-point content model applied to the core frameworks introduced in
// Stage 0 (Fundamentals). Every concept answers: what, why, when, inputs, how,
// output, who, decisions, enables next, and common mistakes.
export interface Concept {
  id: string;
  term: string;
  short: string;
  what: string;
  why: string;
  when: string;
  inputs: string[];
  how: string[];
  output: string;
  who: string[];
  decisions: string[];
  enablesNext: string;
  mistakes: string[];
}

export const FUNDAMENTAL_CONCEPTS: Concept[] = [
  {
    id: 'people-architecture',
    term: 'People Architecture',
    short: 'The integrated system that connects how work is structured, sized, and developed to strategy.',
    what: 'The integrated set of frameworks — jobs, careers, competencies, skills, capabilities, learning, performance, and talent — plus the governance that keeps them consistent.',
    why: 'Without it, every people decision (hiring, promotion, pay, development) is made inconsistently and cannot be traced to business value.',
    when: 'When an organization needs consistent, scalable, and fair ways to organize work and develop people — typically during growth, transformation, or after a merger.',
    inputs: ['Business strategy', 'Operating model', 'Organization design', 'Current workforce data'],
    how: ['Discover the business and current state', 'Diagnose gaps and inconsistencies', 'Design the frameworks', 'Validate with stakeholders', 'Implement, adopt, govern, and improve'],
    output: 'A coherent set of connected frameworks and a governance model that keeps them aligned.',
    who: ['HR and People teams', 'Business leaders', 'Managers', 'Employees', 'Executives'],
    decisions: ['Who to hire', 'How to level and grade', 'How to pay', 'How to develop', 'How to plan the workforce'],
    enablesNext: 'Job evaluation, career paths, learning, performance, talent, and succession — all anchored to one spine.',
    mistakes: ['Treating parts as disconnected HR projects', 'Building job architecture as a salary exercise', 'Skipping governance so it drifts out of date'],
  },
  {
    id: 'job-architecture',
    term: 'Job Architecture',
    short: 'How work is grouped, leveled, and titled — the central spine.',
    what: 'The standardized structure of job families, sub-families, jobs, levels, and career tracks.',
    why: 'It is the central spine: every other framework hangs off a consistent description of work.',
    when: 'When titles are inconsistent, levels are unclear, or pay and progression feel arbitrary.',
    inputs: ['Organization design', 'Inventory of current roles and titles', 'Leveling principles'],
    how: ['Inventory existing jobs', 'Normalize titles', 'Group into families and sub-families', 'Define levels and tracks', 'Write job profiles'],
    output: 'A job catalogue of families, sub-families, jobs, levels, and profiles.',
    who: ['Job architecture team', 'Functional leaders', 'HR', 'Compensation'],
    decisions: ['How to group work', 'What to call jobs', 'How many levels to use', 'What each level requires'],
    enablesNext: 'Job evaluation, career architecture, competency mapping, and consistent pay.',
    mistakes: ['Defining levels by years of experience', 'Creating too many jobs or titles', 'Designing without business input'],
  },
  {
    id: 'career-architecture',
    term: 'Career Architecture',
    short: 'How people progress through the organization.',
    what: 'The career tracks, ladders, and progression criteria that define how work and careers advance.',
    why: 'It gives people a visible, fair way to grow — and keeps experts from being forced into management.',
    when: 'When progression feels opaque, promotion is ambiguous, or everyone must become a manager to advance.',
    inputs: ['Job levels', 'Career track definitions', 'Progression criteria'],
    how: ['Define career tracks (IC, manager, technical expert)', 'Define ladders and levels per track', 'Define progression and readiness criteria'],
    output: 'Career tracks and ladders with clear progression criteria.',
    who: ['Employees', 'Managers', 'HR', 'Leadership'],
    decisions: ['How people advance', 'What "ready" means', 'Which tracks exist'],
    enablesNext: 'Competency and skill requirements per level, learning, and succession.',
    mistakes: ['A single manager-only ladder', 'Progression based on tenure, not capability', 'No transparency in criteria'],
  },
  {
    id: 'competency-framework',
    term: 'Competency Framework',
    short: 'How behaviors and abilities are defined and assessed.',
    what: 'A structured set of competencies (knowledge, behavior, ability) with proficiency levels and behavioral indicators.',
    why: 'It defines "what good looks like" in observable terms, so assessment is consistent.',
    when: 'When hiring, performance, and development use inconsistent or subjective criteria.',
    inputs: ['Job architecture', 'Business and cultural values', 'Proficiency-level definitions'],
    how: ['Select or build a competency dictionary', 'Define behavioral indicators', 'Assign competencies and levels to jobs'],
    output: 'A competency dictionary mapped to jobs and levels.',
    who: ['HR', 'Managers', 'Employees', 'Leadership'],
    decisions: ['What to assess', 'How to define levels', 'How to give feedback'],
    enablesNext: 'Skills definition, performance management, and learning.',
    mistakes: ['Too many competencies', 'Vague or unobservable indicators', 'Not connecting competencies to levels'],
  },
  {
    id: 'skills-architecture',
    term: 'Skills Architecture',
    short: 'How skills are organized into a governed taxonomy.',
    what: 'A structured taxonomy of skills — domains, categories, skills, and proficiency levels — with rules for how it changes.',
    why: 'It creates a common, machine-readable language for what people can do.',
    when: 'When skills are described differently everywhere and you cannot see gaps or match people to work.',
    inputs: ['Competency model', 'Skill taxonomies (SFIA, ESCO, O*NET)', 'Role requirements'],
    how: ['Select or adapt a taxonomy', 'Curate the skill library', 'Govern additions and changes'],
    output: 'A governed skills taxonomy with levels and ownership.',
    who: ['Skills/taxonomy owners', 'Functional SMEs', 'HR', 'Employees'],
    decisions: ['Which skills to track', 'How to define proficiency', 'How to keep it current'],
    enablesNext: 'Role-to-skill mapping, gap analysis, learning, and internal mobility.',
    mistakes: ['Boiling the ocean (too many skills)', 'No governance so it goes stale', 'Ignoring open standards'],
  },
  {
    id: 'learning-architecture',
    term: 'Learning Architecture',
    short: 'How development is structured into pathways and curricula.',
    what: 'The structured pathways, curricula, and academy that turn gaps into sequenced development.',
    why: 'It converts capability and skill gaps into concrete, ordered learning interventions.',
    when: 'When development is ad hoc, not tied to gaps, or cannot be measured.',
    inputs: ['Capability and skill gaps', 'Learning pathways', 'Delivery model (70-20-10)'],
    how: ['Design learning pathways', 'Map to build, buy, or borrow decisions', 'Stand up the academy'],
    output: 'Learning pathways, a curriculum, and development plans.',
    who: ['L&D', 'Academy faculty/SMEs', 'Managers', 'Employees'],
    decisions: ['What to teach', 'In what order', 'How to assess learning'],
    enablesNext: 'Proficiency improvement, certification, and capability uplift.',
    mistakes: ['Content not tied to real gaps', 'No pathway sequencing', 'Ignoring on-the-job learning'],
  },
  {
    id: 'performance-management',
    term: 'Performance Management',
    short: 'How goals and measurement align to the architecture.',
    what: 'The system that aligns goals, outcomes, and measurement to the work and competencies defined in the architecture.',
    why: 'Weak job architecture produces weak performance management — unclear expectations, unfair reviews.',
    when: 'When goals are disconnected from strategy or reviews feel subjective.',
    inputs: ['Job architecture', 'Competency model', 'Business goals'],
    how: ['Align goals to strategy', 'Define outcomes and measures', 'Link competencies to feedback'],
    output: 'A goal framework, performance measures, and a review process.',
    who: ['Managers', 'Employees', 'HR', 'Leadership'],
    decisions: ['What to measure', 'How to calibrate', 'How to develop'],
    enablesNext: 'Talent identification, development plans, and succession.',
    mistakes: ['Rating the person, not the outcomes', 'Goals detached from role expectations', 'No calibration'],
  },
  {
    id: 'talent-management',
    term: 'Talent Management',
    short: 'How potential and critical roles are identified and developed.',
    what: 'The practices for identifying, developing, deploying, and retaining the people the organization most needs.',
    why: 'It ensures the right people are ready for the roles that matter most to the business.',
    when: 'When critical roles are at risk or high-potential people leave.',
    inputs: ['Performance data', 'Critical roles', 'Potential assessment'],
    how: ['Identify critical roles', 'Assess performance and potential', 'Run talent reviews'],
    output: 'A critical-role register, a talent pool, and development actions.',
    who: ['Leadership', 'Managers', 'HR', 'Talent COE'],
    decisions: ['Who is high potential', 'Which roles are critical', 'How to retain and develop'],
    enablesNext: 'Succession planning and internal mobility.',
    mistakes: ['Confusing performance with potential', 'No definition of "critical"', 'Talent reviews that produce no actions'],
  },
];

// Stage 0 teaching distinctions — three common confusions the module resolves
// up front (Prompt 3).

export const HR_LAYERS = [
  { name: 'HR', description: 'The function that owns the employment lifecycle — from hiring to exit.' },
  { name: 'HR Operations', description: 'The "run" layer: payroll, records, benefits, and compliance delivered reliably.' },
  { name: 'HR Transformation', description: 'The strategic redesign of how HR delivers value — new ways of working, often enabled by technology.' },
] as const;

export const DISCIPLINE_DISTINCTIONS = [
  { name: 'Organization Development', description: 'Improving organizational effectiveness — design, culture, and change.' },
  { name: 'Talent Management', description: 'Identifying, developing, and retaining the people who matter most.' },
  { name: 'Capability Building', description: 'Growing organizational abilities (people + process + technology) to deliver outcomes.' },
  { name: 'Workforce Capability', description: 'The aggregate ability of the workforce — skills, knowledge, and capacity — to meet demand.' },
] as const;

export const CONCEPT_FRAMEWORK_PROCESS = [
  { name: 'Concept', description: 'An idea that names and distinguishes something.', example: 'A "Capability" is an organizational ability.' },
  { name: 'Framework', description: 'A structured model of related concepts and rules.', example: 'A competency framework links competencies to proficiency levels.' },
  { name: 'Process', description: 'A repeatable sequence of steps that produces an output.', example: 'The 8-step discovery process, or job evaluation.' },
] as const;
