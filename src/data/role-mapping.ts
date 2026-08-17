import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 10 (Role Mapping). Connects roles to the skills and competencies they
// require, producing a role profile. Grounded in the role-profile and
// skills-mapping guidance in research/02-career-architecture-skills.md and the
// source library (research/sources.json).
//
// A role profile is the bridge between the job architecture (families, levels,
// tracks) and the skills/competency frameworks. It makes the requirement
// concrete and enables hiring, development, mobility, and succession.

export interface RoleSkillEntry {
  name: string;
  proficiency: string;
}

export interface RoleSkillMap {
  role: string;
  family: string;
  level: string;
  track: string;
  responsibilities: string[];
  competencies: string[];
  skills: RoleSkillEntry[];
  learningRequirements: string[];
  kpis: string[];
  careerPaths: string[];
  adjacentRoles: string[];
  criticality: 'Critical' | 'Important' | 'Core';
  futureSkills: string[];
}

// The trace the module teaches: how a role profile chains from a Job through to
// Learning, with each link answering a specific question.
export const TRACE_CHAIN = [
  { key: 'Job', question: 'What standardized work is this?', description: 'The Job Architecture defines the job (family, sub-family, level, track).' },
  { key: 'Role', question: 'What contribution in context?', description: 'The role adds responsibilities and accountability in the organizational context.' },
  { key: 'Competency', question: 'What must the person be able to do?', description: 'The competency framework names the knowledge, behavior, and ability required.' },
  { key: 'Skill', question: 'Which specific abilities?', description: 'The skills taxonomy names the concrete learned abilities, each with a proficiency.' },
  { key: 'Proficiency', question: 'How well must they do it?', description: 'Proficiency anchors set the required mastery level per skill (Foundational → Expert).' },
  { key: 'Learning', question: 'How do they get there?', description: 'Learning requirements turn gaps into development pathways.' },
] as const;

export const ROLE_SKILL_MAPS: RoleSkillMap[] = [
  {
    role: 'Backend Engineer',
    family: 'Technology',
    level: 'Senior',
    track: 'Individual Contributor',
    responsibilities: [
      'Design and implement platform services',
      'Ensure data integrity and reliability',
      'Collaborate with data and regulatory teams',
    ],
    competencies: ['Solution Design', 'Data Analysis & Interpretation', 'Communication & Influence'],
    skills: [
      { name: 'Backend Development', proficiency: 'Advanced' },
      { name: 'Distributed Systems', proficiency: 'Proficient' },
      { name: 'API Design', proficiency: 'Proficient' },
      { name: 'Data Governance', proficiency: 'Developing' },
    ],
    learningRequirements: [
      'Advanced distributed-systems patterns and incident response',
      'Regulatory domain fundamentals (XBRL, reporting regimes)',
      'Data-integrity and governance practices',
    ],
    kpis: ['Service availability', 'On-time delivery', 'Defect rate'],
    careerPaths: ['Principal Engineer (Technical Expert)', 'Engineering Manager (People Manager)'],
    adjacentRoles: ['Data Engineer', 'Platform Engineer', 'Solutions Architect'],
    criticality: 'Critical',
    futureSkills: ['Machine Learning', 'Cloud Infrastructure'],
  },
  {
    role: 'Regulatory Reporting Analyst',
    family: 'Regulatory Reporting',
    level: 'Senior',
    track: 'Professional',
    responsibilities: [
      'Interpret regulatory requirements',
      'Maintain reporting rules and taxonomies',
      'Validate client reports for accuracy',
    ],
    competencies: ['Regulatory Domain Knowledge', 'Data Integrity & Governance', 'Communication & Influence'],
    skills: [
      { name: 'Regulatory Interpretation', proficiency: 'Advanced' },
      { name: 'XBRL & Taxonomy Reporting', proficiency: 'Proficient' },
      { name: 'Data Analysis', proficiency: 'Proficient' },
      { name: 'Stakeholder Communication', proficiency: 'Proficient' },
    ],
    learningRequirements: [
      'Advanced XBRL taxonomy structures and filing rules',
      'Data-lineage and validation automation',
      'Consultative client communication',
    ],
    kpis: ['Reporting accuracy', 'Rule timeliness', 'Client validation pass rate'],
    careerPaths: ['Principal Regulatory Analyst (Technical Expert)', 'Regulatory Lead (People Manager)'],
    adjacentRoles: ['Data Analyst', 'Compliance Specialist', 'Implementation Consultant'],
    criticality: 'Critical',
    futureSkills: ['Machine Learning', 'Compliance Monitoring'],
  },
  {
    role: 'Customer Success Manager',
    family: 'Customer Success',
    level: 'Professional',
    track: 'Individual Contributor',
    responsibilities: [
      'Own a portfolio of client relationships',
      'Drive product adoption and value',
      'Identify and pursue expansion opportunities',
    ],
    competencies: ['Client Relationship Management', 'Commercial Acumen', 'Communication & Influence'],
    skills: [
      { name: 'Customer Success', proficiency: 'Advanced' },
      { name: 'Stakeholder Communication', proficiency: 'Proficient' },
      { name: 'Negotiation', proficiency: 'Developing' },
      { name: 'Data Analysis', proficiency: 'Developing' },
    ],
    learningRequirements: [
      'Regulatory reporting product fundamentals',
      'Value-based account planning and expansion',
      'Customer health analytics',
    ],
    kpis: ['Net revenue retention', 'Adoption rate', 'Customer health score'],
    careerPaths: ['Senior CSM (IC)', 'Customer Success Team Lead (People Manager)'],
    adjacentRoles: ['Account Manager', 'Implementation Consultant', 'Support Lead'],
    criticality: 'Important',
    futureSkills: ['Product Discovery'],
  },
  {
    role: 'Head of Engineering',
    family: 'Technology',
    level: 'Director',
    track: 'Leadership',
    responsibilities: [
      'Set the engineering strategy and roadmap',
      'Build and lead the engineering organization',
      'Own delivery, quality, and technical health',
    ],
    competencies: ['Strategic Thinking', 'Leading People', 'Solution Design'],
    skills: [
      { name: 'Strategic Planning', proficiency: 'Advanced' },
      { name: 'Coaching & Mentoring', proficiency: 'Advanced' },
      { name: 'Distributed Systems', proficiency: 'Proficient' },
      { name: 'Enterprise Sales', proficiency: 'Developing' },
    ],
    learningRequirements: [
      'Executive leadership and organization design',
      'Commercial and go-to-market fluency',
      'Data-platform strategy',
    ],
    kpis: ['Team delivery and retention', 'Technical health', 'Hiring plan attainment'],
    careerPaths: ['VP Engineering', 'CTO'],
    adjacentRoles: ['Head of Data', 'VP Product', 'Head of Consulting'],
    criticality: 'Critical',
    futureSkills: ['Machine Learning', 'Product Strategy'],
  },
];

export const ROLE_MAPPING_CONCEPTS: Concept[] = [
  {
    id: 'role-skill-mapping',
    term: 'Role-to-Skill Mapping',
    short: 'Connecting each role to the specific skills and competencies it requires, at a defined proficiency.',
    what: 'The process of linking a role (from the job architecture) to the competencies and skills it needs, each at a required proficiency, plus the learning, KPIs, and career paths that follow.',
    why: 'A role profile turns abstract frameworks into a concrete, actionable requirement — the single reference for hiring, development, mobility, and succession.',
    when: 'After the job architecture, competency framework, and skills taxonomy exist, when roles need their full requirement assembled.',
    inputs: ['Job profiles', 'Competency framework', 'Skills taxonomy', 'Business strategy and critical roles'],
    how: ['Select the role', 'List responsibilities', 'Map required competencies', 'Map required skills with proficiency', 'Add learning, KPIs, and career paths', 'Validate with managers and SMEs'],
    output: 'A role profile — responsibilities, competencies, skills with proficiency, learning requirements, KPIs, career paths, and adjacent roles.',
    who: ['HR and People teams', 'Managers', 'Subject-matter experts', 'Employees'],
    decisions: ['Which skills are required vs nice-to-have', 'What proficiency is required', 'Which roles are critical', 'How to close gaps'],
    enablesNext: 'Capability architecture, learning pathways, workforce planning, and internal mobility.',
    mistakes: ['Mapping skills with no proficiency (can’t measure readiness)', 'Reusing one generic profile for many different roles', 'Ignoring adjacent roles and future skills', 'Not validating the mapping with the people doing the work'],
  },
];

export const ROLE_MAPPING_SCENARIOS: Scenario[] = [
  {
    id: 'rm-s1',
    prompt: 'A role profile lists “Python” with no proficiency. What is the problem?',
    options: [
      { label: 'You cannot tell required mastery — someone who read one tutorial looks as qualified as an expert.', correct: true, feedback: 'Correct. A skill without a proficiency anchor cannot drive hiring or development.' },
      { label: 'Nothing — the skill name is enough.', correct: false, feedback: 'The skill name alone says nothing about how well it must be performed.' },
      { label: 'Python is not a real skill.', correct: false, feedback: 'Python is a real skill; the missing piece is the proficiency level.' },
    ],
  },
  {
    id: 'rm-s2',
    prompt: 'Which link sits between Skill and Learning in the role-profile trace?',
    options: [
      { label: 'Proficiency', correct: true, feedback: 'Correct. Proficiency (how well) connects the skill to the learning needed to close the gap.' },
      { label: 'Competency', correct: false, feedback: 'Competency comes before Skill in the trace.' },
      { label: 'Job', correct: false, feedback: 'Job is the start of the trace, not between Skill and Learning.' },
    ],
  },
  {
    id: 'rm-s3',
    prompt: 'RegulaTech reuses one generic “Analyst” profile for five different roles. What goes wrong?',
    options: [
      { label: 'Hiring, development, and succession all lose the specificity they need.', correct: true, feedback: 'Correct. One profile per role keeps requirements concrete and usable.' },
      { label: 'Nothing — generic is efficient.', correct: false, feedback: 'Efficiency comes at the cost of accuracy, which downstream stages depend on.' },
      { label: 'It only affects compensation.', correct: false, feedback: 'The impact is broader than pay — it affects hiring, development, and mobility.' },
    ],
  },
  {
    id: 'rm-s4',
    prompt: 'Why list adjacent roles on a role profile?',
    options: [
      { label: 'They reveal mobility paths and who shares the skill pool.', correct: true, feedback: 'Correct. Adjacent roles show where people can move and where skills overlap.' },
      { label: 'They make the profile longer.', correct: false, feedback: 'Length is not the point; mobility and skill sharing are.' },
      { label: 'They are required by auditors.', correct: false, feedback: 'Adjacent roles support mobility planning, not auditing.' },
    ],
  },
  {
    id: 'rm-s5',
    prompt: 'A role profile omits “future skills.” What risk does that create?',
    options: [
      { label: 'The role becomes stale as the business changes, and reskilling starts too late.', correct: true, feedback: 'Correct. Future skills flag where the role is heading so development can start early.' },
      { label: 'No risk — future skills are speculative.', correct: false, feedback: 'Future skills are strategic, not speculative, when grounded in business direction.' },
      { label: 'It only affects the current hire.', correct: false, feedback: 'It affects longer-term reskilling and workforce planning, not just today’s hire.' },
    ],
  },
];

export const ROLE_MAPPING_QUIZ: QuizQuestion[] = [
  {
    id: 'rm-q1',
    question: 'What is the correct trace through a role profile?',
    options: [
      'Job → Role → Competency → Skill → Proficiency → Learning',
      'Skill → Job → Role → Learning → Competency → Proficiency',
      'Role → Skill → Job → Proficiency → Competency → Learning',
      'Learning → Proficiency → Skill → Competency → Role → Job',
    ],
    correctIndex: 0,
    explanation: 'The trace chains Job → Role → Competency → Skill → Proficiency → Learning.',
  },
  {
    id: 'rm-q2',
    question: 'What does a proficiency anchor on a skill tell you?',
    options: [
      'How many years of experience are required',
      'The required mastery level for that skill in that role',
      'The salary band',
      'How many people have the skill',
    ],
    correctIndex: 1,
    explanation: 'Proficiency anchors set required mastery (Foundational → Expert), not tenure.',
  },
  {
    id: 'rm-q3',
    question: 'Which of these belongs on a role profile?',
    options: [
      'Adjacent roles',
      'A list of the incumbent’s hobbies',
      'The incumbent’s salary history',
      'Personal career aspirations',
    ],
    correctIndex: 0,
    explanation: 'Adjacent roles reveal mobility paths and shared skill pools. Personal details do not belong.',
  },
  {
    id: 'rm-q4',
    question: 'A Critical role is one that…',
    options: [
      'Pays the most',
      'Has disproportionate business importance or risk',
      'Has the most headcount',
      'Has been open the longest',
    ],
    correctIndex: 1,
    explanation: 'Critical roles have disproportionate business importance or risk, not the biggest team or salary.',
  },
  {
    id: 'rm-q5',
    question: 'Who should validate a role profile?',
    options: [
      'Only HR',
      'The managers and subject-matter experts who do and lead the work',
      'Only the CEO',
      'Nobody — profiles are static once written',
    ],
    correctIndex: 1,
    explanation: 'Profiles must be validated by the people who do and lead the work, and refreshed over time.',
  },
  {
    id: 'rm-q6',
    question: 'Which two things does role-to-skill mapping primarily enable next?',
    options: [
      'Payroll and benefits',
      'Capability architecture and learning pathways',
      'Office seating and travel',
      'Branding and marketing',
    ],
    correctIndex: 1,
    explanation: 'Role profiles feed capability architecture, learning, workforce planning, and mobility.',
  },
];

export interface RoleMappingAssignment {
  role: string;
  family: string;
  skills: { name: string; proficiency: string }[];
}

export interface RoleMappingDraft {
  assignments: RoleMappingAssignment[];
}

export function emptyRoleMappingDraft(): RoleMappingDraft {
  return { assignments: [] };
}

export function readRoleMappingDraft(data: unknown): RoleMappingDraft {
  if (!data || typeof data !== 'object') return emptyRoleMappingDraft();
  const d = data as Partial<RoleMappingDraft>;
  return { assignments: Array.isArray(d.assignments) ? d.assignments : [] };
}
