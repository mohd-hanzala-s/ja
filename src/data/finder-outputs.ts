// Curated "what you should have at the end" outputs for each framework in the
// library (src/data/frameworks.ts). Shown by the AI Problem Solver under
// "Expected Outputs". Kept concise and grounded in each framework's content —
// nothing here describes outputs a framework cannot produce.

export const FRAMEWORK_OUTPUTS: Record<string, string[]> = {
  hay: [
    'Every role sized on Know-How, Problem Solving, and Accountability',
    'A defensible point size and grade for each job, comparable across families',
    'A leveled, banded job structure ready for market pricing',
  ],
  ipe: [
    'Consistent position classes across geographies and businesses',
    'Jobs rated on Impact, Communication, Innovation, and Knowledge',
    'A single global grading language for reward and development',
  ],
  ggs: [
    'Consistent global grade levels from one evaluation scale',
    'Roles compared on a common grading language across the organisation',
  ],
  gradar: [
    'A transparent, company-specific job evaluation design',
    'Consistent grades and a defensible leveling for every role',
  ],
  'point-factor': [
    'A custom, open factor model scored against defined factors',
    'A transparent point total and grade for each role',
    'A non-proprietary, defensible leveling you own',
  ],
  'market-pricing': [
    'Market benchmark data for each role',
    'A pay structure aligned to the external market for each grade',
    'A clear basis for pay decisions and recruitment ranges',
  ],
  'dual-ladder': [
    'Dual career tracks — people manager and technical expert',
    'Progression criteria for each track at every level',
    'A way for experts to grow without becoming managers',
  ],
  onet: [
    'A standard skills, tasks, and knowledge profile per occupation',
    'A reusable role-to-skills reference for job and career design',
  ],
  esco: [
    'A consistent European skills and occupation vocabulary',
    'A standard set of skills labels for roles and job descriptions',
  ],
  sfia: [
    'A governed, common skills vocabulary with defined proficiency levels',
    'Role profiles mapped to SFIA skills and levels',
    'A shared language for skills-based talent decisions',
  ],
  lightcast: [
    'A large, current skills taxonomy you can adopt for role mapping',
    'Skills data aligned to real labour-market language',
  ],
  wef: [
    'A globally comparable skills taxonomy',
    'A standard skills set usable across sectors for role profiles',
  ],
  'shrm-bask': [
    'A competency map of HR knowledge and behaviour expectations',
    'Standard HR competency definitions usable for role and development design',
  ],
  cipd: [
    'A professional competency framework for HR practitioners',
    'Clear expectations for people-profession roles and development',
  ],
  lominger: [
    'A library of leadership competencies and behaviours',
    'Leadership role profiles and development targets',
  ],
  cmmi: [
    'A maturity level rating for a capability or process area',
    'A prioritised list of the next improvement steps',
  ],
  heatmap: [
    'Capabilities scored on maturity and strategic importance',
    'A prioritized, colour-coded gap register',
    'A build/buy/borrow investment list for leadership',
  ],
  iso30414: [
    'A standard set of people metrics with defined baselines',
    'A consistent people-reporting framework across the organisation',
  ],
  '9box': [
    'A performance × potential grid for your talent population',
    'A clear view of stars, solid performers, and risk talent',
    'An input to succession, development, and retention decisions',
  ],
  '702010': [
    'A learning model balanced across experience, exposure, and education',
    'A development plan that uses work, relationships, and formal learning',
  ],
  adkar: [
    'A sequenced awareness→reinforcement plan for each change',
    'A diagnosis of where adoption is stalling',
  ],
  kotter: [
    'An eight-step change programme with clear milestones',
    'A coalition, vision, and short-term wins plan',
  ],
  bbbb: [
    'A demand-versus-supply gap view for each skill or role',
    'A decided build/buy/borrow/bridge plan for closing each gap',
  ],
};

export function getFrameworkOutputs(id: string): string[] {
  return FRAMEWORK_OUTPUTS[id] ?? [];
}
