import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 13 (Learning Architecture + Academy). Grounded in the learning-pathway
// and corporate-academy guidance in research/05-learning-employee-experience-od.md
// (CCL 70-20-10, 70:20:10 Institute reinterpretation, LearnUpon pathway
// mechanics, corporate university patterns).

export type Modality = 'Experience' | 'Social' | 'Formal';

export const MODALITY_702010 = [
  {
    modality: 'Experience',
    share: '~70%',
    description: 'Challenging assignments — the primary way people actually learn.',
    modes: ['Stretch assignment', 'Job rotation', 'Cross-functional project', 'On-the-job practice', 'Secondment'],
  },
  {
    modality: 'Social',
    share: '~20%',
    description: 'Developmental relationships — learning with and from others.',
    modes: ['Mentoring', 'Coaching', 'Shadowing', 'Community of practice', 'Peer feedback'],
  },
  {
    modality: 'Formal',
    share: '~10%',
    description: 'Coursework and structured learning — the amplifier that clarifies the other 90%.',
    modes: ['Course', 'Workshop', 'Certification', 'E-learning'],
  },
] as const;

export const MODALITY_VARIANT: Record<Modality, 'primary' | 'accent' | 'info'> = {
  Experience: 'primary',
  Social: 'accent',
  Formal: 'info',
};

export const SEVENTY_TWENTY_TEN_NOTE =
  '70-20-10 is a reference model, not a budgeting formula: most learning happens in-work (70) and with others (20), while the formal 10% amplifies and clarifies the rest. Flex the mix by context rather than treating the numbers as fixed.';

export const PATHWAY_STRUCTURES = [
  {
    id: 'sequenced',
    name: 'Sequenced path',
    description: 'Gated progression — the next stage unlocks on completion or pass. Use when mastery escalates.',
  },
  {
    id: 'choice',
    name: 'Learner-choice path',
    description: 'Pick a required number from a menu, in any order. Use when sequence does not matter.',
  },
] as const;

export const LEARNING_NEEDS_CHAIN = [
  { key: 'Capability Gap', detail: 'From the heatmap — an organizational ability below target.' },
  { key: 'Skill / Competency Need', detail: 'The specific skill or competency the gap maps to.' },
  { key: 'Learning Objective', detail: 'What the learner must be able to do afterwards.' },
  { key: 'Pathway', detail: 'A sequenced set of 70-20-10 learning experiences.' },
  { key: 'Delivery', detail: 'Courses, coaching, and assignments that deliver each stage.' },
  { key: 'Evaluation', detail: 'Proof the learning transferred to work and closed the gap.' },
];

// The Learning Needs Analysis chain: from role requirements down to the gap and
// the intervention that closes it. This pulls directly from the Capability Gap
// output built in the previous stage.
export const LNA_CHAIN = [
  { key: 'Role requirements', detail: 'What the role must deliver — from its job profile.' },
  { key: 'Skills', detail: 'The skills that deliver those requirements.' },
  { key: 'Current proficiency', detail: 'How well the person performs each skill today.' },
  { key: 'Required proficiency', detail: 'The proficiency the role actually demands.' },
  { key: 'Gap', detail: 'The delta between current and required proficiency.' },
  { key: 'Learning intervention', detail: 'The pathway that closes the gap and transfers to work.' },
];

export const LEARNING_CATEGORIES = [
  { name: 'Onboarding', description: 'New-hire orientation and role ramp-up.' },
  { name: 'Mandatory', description: 'Compliance, security, and regulatory training.' },
  { name: 'Functional', description: 'Core discipline skills per function.' },
  { name: 'Technical', description: 'Engineering, data, and platform skills.' },
  { name: 'Leadership development', description: 'People and organizational leadership.' },
  { name: 'Professional skills', description: 'Communication, influence, and collaboration.' },
  { name: 'Business acumen', description: 'Commercial, market, and strategic understanding.' },
  { name: 'Product knowledge', description: 'Deep knowledge of the product and roadmap.' },
  { name: 'Customer education', description: 'Learning delivered to customers themselves.' },
  { name: 'Certification', description: 'Assessment-gated proof of applied mastery.' },
] as const;

export const ACADEMY_DESIGN_ELEMENTS = [
  'Academy strategy',
  'Curriculum architecture',
  'Learning paths',
  'Role-based pathways',
  'Capability academies',
  'Certification',
  'Assessments',
  'Communities of practice',
  'Knowledge repositories',
  'Learning governance',
  'Content lifecycle',
  'Faculty / SME model',
  'Learning analytics',
] as const;

// The progression every academy pathway follows, generalized across domains.
export const ACADEMY_LADDER = [
  { stage: 'Foundation', description: 'Shared language every role needs.' },
  { stage: 'Intermediate', description: 'Role-specific skill curricula.' },
  { stage: 'Advanced', description: 'Deepening craft within a domain.' },
  { stage: 'Practitioner', description: 'Applied mastery under real conditions.' },
  { stage: 'Expert', description: 'Specialist depth that leads the domain.' },
  { stage: 'Certification', description: 'Validated transfer of learning to work.' },
] as const;

export const ACADEMY_GENERALIZATION =
  'The same ladder generalizes. A Product Academy (Product Foundation → Practitioner → Product Expert), a Consulting Academy (Delivery Foundation → Engagement Practitioner → Advisory Expert), and a Leadership Academy (New Manager → Manager → Director → Executive) all reuse Foundation → Intermediate → Advanced → Practitioner → Expert → Certification, exchanging only the content for each domain.';

export const ACADEMY_GOALS = [
  'Build shared culture and belonging',
  'Get measurable ROI from the learning investment',
  'Organize training at scale',
  'Retain key people',
  'Support and lead change',
];

export interface AcademyCourse {
  name: string;
  modality: Modality;
  description: string;
}

export interface AcademyTrack {
  name: string;
  audience: string;
  description: string;
  courses: AcademyCourse[];
}

// RegulaTech Academy's tiered curriculum, following the corporate-university
// pattern of business-specific → organizational → specialist → certification.
export const ACADEMY_TRACKS: AcademyTrack[] = [
  {
    name: 'Foundation',
    audience: 'Every new hire',
    description: 'Onboarding, product fundamentals, and regulatory basics — the shared language everyone needs.',
    courses: [
      { name: 'Welcome to RegulaTech', modality: 'Formal', description: 'Mission, product, and the client promise.' },
      { name: 'Regulatory Reporting 101', modality: 'Formal', description: 'What regulators require and why it matters.' },
      { name: 'Buddy Onboarding', modality: 'Social', description: 'A first-month mentor to answer questions and ease ramp.' },
      { name: 'First Client Touch', modality: 'Experience', description: 'Join a live client call and debrief what you saw.' },
    ],
  },
  {
    name: 'Intermediate',
    audience: 'Role-based',
    description: 'The first specialist rung — role curricula that build job-critical skills for each family.',
    courses: [
      { name: 'XBRL Taxonomy Fundamentals', modality: 'Formal', description: 'Reading and navigating taxonomies for regulatory reporting.' },
      { name: 'Data Pipeline Basics', modality: 'Formal', description: 'How client data moves and is validated end-to-end.' },
      { name: 'Role Shadowing', modality: 'Social', description: 'Pair with a senior peer in the target role.' },
    ],
  },
  {
    name: 'Advanced',
    audience: 'Role-based',
    description: 'Skill curricula per family — engineering, regulatory, client — mapped to role profiles.',
    courses: [
      { name: 'Backend Engineering Curriculum', modality: 'Formal', description: 'Platform services, distributed systems, and data integrity.' },
      { name: 'Regulatory Analysis Curriculum', modality: 'Formal', description: 'Interpreting regimes and authoring reporting rules.' },
      { name: 'Client Delivery Curriculum', modality: 'Formal', description: 'Implementation, adoption, and expansion playbooks.' },
      { name: 'Stretch Assignment Board', modality: 'Experience', description: 'Real projects that stretch a skill to the next proficiency.' },
    ],
  },
  {
    name: 'Practitioner',
    audience: 'Applied mastery',
    description: 'Applied practice under real conditions — learners own real work with senior support.',
    courses: [
      { name: 'Validation Practice Lab', modality: 'Experience', description: 'Validate real filings against the taxonomy.' },
      { name: 'Mentoring Circle', modality: 'Social', description: 'Monthly peer review with senior practitioners.' },
    ],
  },
  {
    name: 'Expert',
    audience: 'Specialists',
    description: 'Deep specialist tracks — taxonomy, data governance, advisory — for the dual-ladder experts.',
    courses: [
      { name: 'Taxonomy Mastery Track', modality: 'Formal', description: 'Advanced XBRL structures and filing rules.' },
      { name: 'Data Governance Deep Dive', modality: 'Formal', description: 'Lineage, quality, and enterprise data standards.' },
      { name: 'Advisory Craft', modality: 'Social', description: 'Peer-led sessions on structuring consulting engagements.' },
    ],
  },
  {
    name: 'Certification',
    audience: 'Validated mastery',
    description: 'Assessment gates that prove learning transferred to work — the outcome, not the attendance.',
    courses: [
      { name: 'Data Integrity Certification', modality: 'Formal', description: 'Ship a validated, traceable report to a real client.' },
      { name: 'Regulatory Interpretation Sign-off', modality: 'Formal', description: 'Peer-reviewed rule interpretation on a live regime.' },
      { name: 'Coaching Certification', modality: 'Formal', description: 'For managers — demonstrate effective coaching outcomes.' },
    ],
  },
];

export interface PathwayStage {
  name: string;
  modality: Modality;
  mode: string;
  description: string;
}

export interface LearningPathway {
  title: string;
  role: string;
  target: string;
  structure: 'Sequenced' | 'Choice';
  stages: PathwayStage[];
}

// Worked example: closing RegulaTech's highest-priority gap (Data Engineering &
// Integrity) for the role that consumes it most directly.
export const REGULATORY_DATA_INTEGRITY_PATHWAY: LearningPathway = {
  title: 'Data Integrity for Regulatory Reporting',
  role: 'Regulatory Reporting Analyst',
  target: 'Close the Data Engineering & Integrity capability gap',
  structure: 'Sequenced',
  stages: [
    {
      name: 'Data Integrity Foundations',
      modality: 'Formal',
      mode: 'Course',
      description: 'The principles of data quality, lineage, and validation for regulated reporting.',
    },
    {
      name: 'XBRL Validation Workshop',
      modality: 'Formal',
      mode: 'Workshop',
      description: 'Hands-on practice validating real filings against the taxonomy.',
    },
    {
      name: 'Shadow a Data Steward',
      modality: 'Social',
      mode: 'Shadowing',
      description: 'Observe how a senior steward traces a filing error to its source.',
    },
    {
      name: 'Join the Data Governance Community',
      modality: 'Social',
      mode: 'Community of practice',
      description: 'Participate in monthly lineage and quality reviews.',
    },
    {
      name: 'Lead a Validation-Automation Project',
      modality: 'Experience',
      mode: 'Stretch assignment',
      description: 'Own automating one manual validation check end to end.',
    },
    {
      name: 'Rotate into Data Engineering',
      modality: 'Experience',
      mode: 'Job rotation',
      description: 'Spend a sprint inside the data pipeline team.',
    },
    {
      name: 'Data Integrity Certification',
      modality: 'Formal',
      mode: 'Certification',
      description: 'Demonstrate the outcome: a validated, traceable report shipped to a client.',
    },
  ],
};

export const LEARNING_CONCEPTS: Concept[] = [
  {
    id: 'learning-architecture',
    term: 'Learning Architecture',
    short: 'The system that turns capability and skill gaps into sequenced, delivered, and evaluated development.',
    what: 'The structured way an organization converts gaps into learning: needs analysis, learning objectives, sequenced pathways (70-20-10), delivery modes, and evaluation that proves transfer to work.',
    why: 'A pile of courses does not close gaps. A learning architecture connects each gap to a pathway and each pathway to a measured outcome — so learning visibly improves capability.',
    when: 'After capability gaps are identified, before workforce planning decides what to build vs buy.',
    inputs: ['Capability gap heatmap', 'Role-to-skill mappings', 'Learning objectives', 'Delivery capacity and budget'],
    how: ['Derive learning needs from gaps', 'Define learning objectives', 'Design 70-20-10 pathways', 'Select delivery modes', 'Evaluate transfer and close the loop'],
    output: 'Sequenced learning pathways mapped to gaps, with delivery modes and evaluation.',
    who: ['Learning & Development', 'Managers', 'Subject-matter experts', 'Employees'],
    decisions: ['Sequenced vs learner-choice paths', 'What to build internally vs buy', 'How to blend 70-20-10', 'How to measure transfer'],
    enablesNext: 'Performance, talent, and succession — development that is tied to real gaps.',
    mistakes: ['A course catalogue with no link to gaps', 'Treating 70-20-10 as a budgeting formula', 'No evaluation of transfer to work', 'Formal-only delivery that ignores on-the-job learning'],
  },
  {
    id: 'internal-academy',
    term: 'Internal Academy',
    short: 'A strategic learning entity that advances the mission by cultivating individual and organizational learning.',
    what: 'The corporate-university pattern: a dedicated, strategically aligned learning function with tiered tracks (foundation → advanced → expert → certification) delivered blended, with a hard demand that learning transfer to work.',
    why: 'An academy organizes training at scale, builds shared culture, retains key people, and returns measurable value — instead of scattered, ad-hoc training.',
    when: 'When learning must be organized and governed at scale, usually as the company grows and gaps multiply.',
    inputs: ['Learning pathways', 'Capability and skill gaps', 'Budget and learning technology', 'Subject-matter experts'],
    how: ['Align the academy to business strategy', 'Design tiered tracks', 'Blend delivery (online + in-person, 70-20-10)', 'Gate progression with certification', 'Measure transfer and ROI'],
    output: 'An academy curriculum with tracks, certification gates, and governance.',
    who: ['Learning & Development', 'Executives', 'Managers', 'Subject-matter experts'],
    decisions: ['Which tracks to build', 'What to certify', 'Build vs buy content', 'How to fund it'],
    enablesNext: 'A governed, scalable way to keep the entire People Architecture alive through development.',
    mistakes: ['An academy disconnected from strategy and gaps', 'A cost center with no measured ROI', 'Courses that never transfer to the job', 'Certification for attendance, not outcomes'],
  },
];

export const LEARNING_SCENARIOS: Scenario[] = [
  {
    id: 'lrn-s1',
    prompt: 'A team ships a course catalogue but no one can say which gaps it closes. What is wrong?',
    options: [
      { label: 'The learning is not connected to capability or skill gaps.', correct: true, feedback: 'Correct. Learning architecture starts from gaps; a catalogue without that link is activity, not development.' },
      { label: 'Nothing — a catalogue is enough.', correct: false, feedback: 'A catalogue alone does not close gaps or prove any outcome.' },
      { label: 'The courses are too short.', correct: false, feedback: 'Length is not the issue; the missing link to gaps is.' },
    ],
  },
  {
    id: 'lrn-s2',
    prompt: 'A finance leader insists 70% of the L&D budget go to coursework because “70-20-10 says so.” Why is that wrong?',
    options: [
      { label: '70-20-10 is a design principle, not a budgeting formula — and the 70% is experiential learning, not coursework.', correct: true, feedback: 'Correct. The 70% is challenging assignments, not formal training; the numbers are a reference model.' },
      { label: 'It is correct — 70% should fund courses.', correct: false, feedback: 'The 70% refers to learning from experience, not course budget.' },
      { label: 'The ratio is outdated and should be ignored.', correct: false, feedback: 'The ratio is a useful design reminder, just not a budgeting rule.' },
    ],
  },
  {
    id: 'lrn-s3',
    prompt: 'RegulaTech wants analysts to master XBRL validation. Which is the strongest learning pathway?',
    options: [
      { label: 'A 70-20-10 blend: a workshop, shadowing a steward, then leading a validation project.', correct: true, feedback: 'Correct. Formal knowledge plus social and experiential practice transfers to work.' },
      { label: 'A single two-day course.', correct: false, feedback: 'A course alone rarely transfers to work without practice and support.' },
      { label: 'Just reading documentation.', correct: false, feedback: 'Reading alone does not build the applied ability.' },
    ],
  },
  {
    id: 'lrn-s4',
    prompt: 'Which kind of pathway gates the next stage until the current one is completed?',
    options: [
      { label: 'A sequenced path', correct: true, feedback: 'Correct. Sequenced paths gate progression where mastery escalates.' },
      { label: 'A learner-choice path', correct: false, feedback: 'Learner-choice paths let learners pick from a menu in any order.' },
      { label: 'No path — free access to everything.', correct: false, feedback: 'No structure at all means no coherent progression.' },
    ],
  },
  {
    id: 'lrn-s5',
    prompt: 'What should a certification actually certify?',
    options: [
      { label: 'That learning transferred to work and produced an outcome — not just attendance.', correct: true, feedback: 'Correct. Certification should validate applied mastery, not seat time.' },
      { label: 'That the learner attended all sessions.', correct: false, feedback: 'Attendance is not proof of ability.' },
      { label: 'That the learner paid for the course.', correct: false, feedback: 'Payment is not a proxy for mastery.' },
    ],
  },
];

export const LEARNING_QUIZ: QuizQuestion[] = [
  {
    id: 'lrn-q1',
    question: 'In the 70-20-10 model, the 70% refers to…',
    options: [
      'Formal coursework',
      'Challenging assignments and on-the-job experience',
      'Developmental relationships',
      'Certification exams',
    ],
    correctIndex: 1,
    explanation: '70% is experiential learning; 20% is social (relationships); 10% is formal coursework.',
  },
  {
    id: 'lrn-q2',
    question: 'Which best describes the modern view of 70-20-10?',
    options: [
      'A fixed budgeting formula',
      'A reference model to flex by context, with formal learning as an amplifier',
      'An outdated idea to ignore',
      'A compliance requirement',
    ],
    correctIndex: 1,
    explanation: 'The 70:20:10 Institute frames it as a reference model; the 10% amplifies the other 90%.',
  },
  {
    id: 'lrn-q3',
    question: 'A sequenced learning path is best when…',
    options: [
      'Order does not matter',
      'Mastery escalates and each stage builds on the last',
      'Learners prefer menus',
      'There are no assessments',
    ],
    correctIndex: 1,
    explanation: 'Sequenced paths gate progression where difficulty or mastery escalates.',
  },
  {
    id: 'lrn-q4',
    question: 'The first step in designing a learning pathway is…',
    options: [
      'Choosing a delivery platform',
      'Deriving the learning need from a capability or skill gap',
      'Booking instructors',
      'Writing certificates',
    ],
    correctIndex: 1,
    explanation: 'Learning needs come from gaps; everything else follows from that.',
  },
  {
    id: 'lrn-q5',
    question: 'An internal academy should be…',
    options: [
      'A disconnected cost center',
      'Strategically aligned to business goals with tiered tracks and certification',
      'Only for executives',
      'A replacement for hiring',
    ],
    correctIndex: 1,
    explanation: 'A corporate academy is strategic, with tiered tracks and a demand that learning transfer to work.',
  },
  {
    id: 'lrn-q6',
    question: 'Which is NOT one of the three 70-20-10 layers?',
    options: ['Experience', 'Social', 'Formal', 'Compliance'],
    correctIndex: 3,
    explanation: 'The three layers are Experience (70), Social (20), and Formal (10).',
  },
];

export interface LearningDraft {
  pathways: LearningPathway[];
}

export function emptyLearningDraft(): LearningDraft {
  return { pathways: [] };
}

export function readLearningDraft(data: unknown): LearningDraft {
  if (!data || typeof data !== 'object') return emptyLearningDraft();
  const d = data as Partial<LearningDraft>;
  return { pathways: Array.isArray(d.pathways) ? d.pathways : [] };
}
