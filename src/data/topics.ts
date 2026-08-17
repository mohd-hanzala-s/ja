import type { Topic, GlossaryTerm } from './types';
import { deriveGlossary } from './terminology';

// The "one connected architecture" spine. Job Architecture is the central spine;
// these are the learner-facing modules that stages 3-13 will eventually fill with content.
export const TOPICS: Topic[] = [
  { id: 'business-strategy', title: 'Business Strategy', stage: 3, blurb: 'The business intent that every people decision should trace back to.', keywords: ['strategy', 'direction', 'goals', 'value'] },
  { id: 'operating-model', title: 'Operating Model', stage: 3, blurb: 'How the organization is arranged to deliver its strategy.', keywords: ['operating model', 'structure', 'delivery'] },
  { id: 'organization-design', title: 'Organization Design', stage: 4, blurb: 'Structuring functions, spans of control, and decision rights.', keywords: ['org design', 'span of control', 'decision rights'] },
  { id: 'job-architecture', title: 'Job Architecture', stage: 5, blurb: 'The central spine: families, sub-families, jobs, levels, and tracks.', keywords: ['job family', 'job architecture', 'levels', 'tracks'] },
  { id: 'job-evaluation', title: 'Job Evaluation', stage: 6, blurb: 'Measuring the relative size of jobs to level and grade them consistently.', keywords: ['job evaluation', 'leveling', 'grading', 'point factor'] },
  { id: 'career-architecture', title: 'Career Architecture', stage: 7, blurb: 'Pathways and ladders through which work progresses.', keywords: ['career', 'pathing', 'ladder', 'dual track'] },
  { id: 'competencies', title: 'Competencies', stage: 7, blurb: 'Knowledge, behavior, and ability required for effective performance.', keywords: ['competency', 'behavior', 'proficiency'] },
  { id: 'skills', title: 'Skills', stage: 8, blurb: 'Specific learned abilities, organized into a governed taxonomy.', keywords: ['skills', 'taxonomy', 'abilities'] },
  { id: 'role-mapping', title: 'Role Mapping', stage: 8, blurb: 'Connecting roles to the skills and competencies they require.', keywords: ['role mapping', 'role', 'skills mapping'] },
  { id: 'capabilities', title: 'Capabilities', stage: 9, blurb: 'Organizational abilities to consistently produce a business outcome.', keywords: ['capability', 'organizational ability'] },
  { id: 'capability-gaps', title: 'Capability Gaps', stage: 9, blurb: 'The distance between current and required capability, visualized as heatmaps.', keywords: ['capability gap', 'heatmap', 'gap analysis'] },
  { id: 'learning', title: 'Learning', stage: 10, blurb: 'Turning gaps into sequenced development and an academy.', keywords: ['learning', 'development', 'academy', 'pathway'] },
  { id: 'performance', title: 'Performance', stage: 11, blurb: 'Aligning goals and measurement to the architecture.', keywords: ['performance', 'goals', 'okr', 'kpi'] },
  { id: 'talent', title: 'Talent', stage: 11, blurb: 'Identifying and developing potential against critical roles.', keywords: ['talent', 'potential', 'high potential', '9 box'] },
  { id: 'succession', title: 'Succession', stage: 11, blurb: 'Ensuring readiness for critical roles over time.', keywords: ['succession', 'readiness', 'bench'] },
  { id: 'workforce-planning', title: 'Workforce Planning', stage: 12, blurb: 'Demand → supply → gap, then build, buy, or borrow.', keywords: ['workforce planning', 'demand', 'supply', 'gap'] },
  { id: 'internal-mobility', title: 'Internal Mobility', stage: 12, blurb: 'Moving people through adjacent skills into target roles.', keywords: ['internal mobility', 'adjacent skills', 'mobility'] },
  { id: 'employee-experience', title: 'Employee Experience', stage: 12, blurb: 'The lifecycle and moments that shape how work feels.', keywords: ['employee experience', 'lifecycle', 'engagement'] },
  { id: 'analytics', title: 'Analytics', stage: 13, blurb: 'Evidence and metrics that govern and improve the system.', keywords: ['analytics', 'metrics', 'people analytics', 'iso 30414'] },
  { id: 'governance', title: 'Governance & Continuous Improvement', stage: 13, blurb: 'Keeping the architecture consistent and continuously evolving.', keywords: ['governance', 'continuous improvement', 'charter'] },
];

// Terms beyond the canonical 12 (those live in data/terminology.ts as the
// richer source of truth and are derived below).
const EXTRA_GLOSSARY: GlossaryTerm[] = [
  { term: 'Critical Role', definition: 'A role with disproportionate business importance or risk.', keywords: ['critical', 'importance', 'risk'] },
  { term: 'Critical Skill', definition: 'A skill that is strategically important, scarce, or difficult to develop.', keywords: ['critical', 'scarce', 'strategic'] },
  { term: 'Internal Mobility', definition: 'Movement from a current role, through adjacent skills, to a target role and development path.', keywords: ['mobility', 'adjacent skills', 'target role'] },
  { term: 'Workforce Planning', definition: 'Demand → supply → gap, then build, buy, or borrow to close it.', keywords: ['demand', 'supply', 'gap', 'build', 'buy', 'borrow'] },
  { term: 'Job Architecture', definition: 'The standardized structure of job families, sub-families, jobs, levels, and career tracks — the central spine.', keywords: ['job architecture', 'spine', 'families', 'levels'] },
  { term: 'Job Evaluation', definition: 'The systematic measurement of the relative size of a job to level and grade it consistently.', keywords: ['job evaluation', 'leveling', 'grading', 'relative size'] },
  { term: 'Career Architecture', definition: 'The career tracks, ladders, and progression criteria that define how work and careers advance.', keywords: ['career architecture', 'ladder', 'progression', 'track'] },
  { term: 'Knowledge', definition: 'The theoretical or practical understanding of a subject — one input to a competency, alongside behavior and ability.', keywords: ['knowledge', 'understanding', 'competency'] },
  { term: 'Talent', definition: 'The people and potential the organization most needs — identified, developed, and retained against critical roles.', keywords: ['talent', 'potential', 'critical roles'] },
  { term: 'Potential', definition: 'The capacity to grow into greater responsibility in the future — distinct from current performance.', keywords: ['potential', 'future', 'capacity'] },
  { term: 'Succession', definition: 'Ensuring readiness for critical roles over time — bench, readiness ratings, and development.', keywords: ['succession', 'bench', 'readiness'] },
  { term: 'Organization Design', definition: 'Structuring functions, spans of control, and decision rights to deliver the operating model.', keywords: ['organization design', 'org design', 'span of control'] },
  { term: 'Organization Development', definition: 'Improving organizational effectiveness — design, culture, and change.', keywords: ['organization development', 'OD', 'effectiveness'] },
  { term: 'Operating Model', definition: 'How the organization is arranged to deliver its strategy.', keywords: ['operating model', 'structure', 'delivery'] },
  { term: 'Job Description', definition: 'A narrative document describing a job’s duties — the prose counterpart to a structured Job Profile.', keywords: ['job description', 'duties', 'JD'] },
  { term: 'KRA', definition: 'Key Result Area — the core areas of accountability a role is responsible for delivering.', keywords: ['KRA', 'key result area', 'accountability'] },
  { term: 'KPI', definition: 'Key Performance Indicator — a measurable signal of progress against a KRA or goal.', keywords: ['KPI', 'key performance indicator', 'measure'] },
  { term: 'LNA', definition: 'Learning Needs Analysis — the process of turning role requirements and skill gaps into learning interventions.', keywords: ['LNA', 'learning needs analysis', 'gap'] },
  { term: 'TNA', definition: 'Training Needs Analysis — identifying the specific training required to close a competency or skill gap.', keywords: ['TNA', 'training needs analysis', 'gap'] },
  { term: 'IDP', definition: 'Individual Development Plan — a personal plan connecting goals and gaps to development actions.', keywords: ['IDP', 'individual development plan', 'development'] },
  { term: 'HiPo', definition: 'High Potential — an employee assessed as having the capacity to grow into significantly greater responsibility.', keywords: ['HiPo', 'high potential', 'potential'] },
  { term: 'Capability Gap', definition: 'The distance between current and required organizational capability, prioritized for investment.', keywords: ['capability gap', 'current', 'required'] },
  { term: 'Skills Gap', definition: 'The difference between the skills a role needs and the skills the incumbent holds.', keywords: ['skills gap', 'current', 'required'] },
  { term: 'Learning Pathway', definition: 'A sequenced route of development — foundation to advanced to certification — closing a measured gap.', keywords: ['learning pathway', 'sequenced', 'development'] },
];

export const GLOSSARY: GlossaryTerm[] = [...deriveGlossary(), ...EXTRA_GLOSSARY];

export const METHODOLOGY_PHASES = [
  { key: 'DISCOVER', label: 'Discover', hint: 'Understand business and current state.' },
  { key: 'DIAGNOSE', label: 'Diagnose', hint: 'Identify gaps and inconsistencies.' },
  { key: 'DESIGN', label: 'Design', hint: 'Create frameworks.' },
  { key: 'VALIDATE', label: 'Validate', hint: 'Engage stakeholders and SMEs.' },
  { key: 'IMPLEMENT', label: 'Implement', hint: 'Deploy the architecture.' },
  { key: 'ADOPT', label: 'Adopt', hint: 'Drive understanding and usage.' },
  { key: 'GOVERN', label: 'Govern', hint: 'Maintain consistency.' },
  { key: 'IMPROVE', label: 'Improve', hint: 'Continuously evolve the system.' },
];

export const LEARNING_PHASES = [
  { key: 'LEARN', label: 'Learn', hint: 'Understand the concept.' },
  { key: 'SEE', label: 'See', hint: 'Review a realistic example.' },
  { key: 'PRACTICE', label: 'Practice', hint: 'Work through a controlled example.' },
  { key: 'APPLY', label: 'Apply', hint: 'Apply it to the fictional organization.' },
  { key: 'CHECK', label: 'Check', hint: 'Test your understanding.' },
  { key: 'REFLECT', label: 'Reflect', hint: 'Understand why answers are correct or incorrect.' },
];
