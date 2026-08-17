import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage: Competency Framework. Grounded in the competency-model guidance in the
// source library (research/sources.json) and the canonical terminology in
// data/terminology.ts. The proficiency scale follows the academy's five-level
// convention (Foundational → Expert).

export const COMPETENCY_CATEGORIES = ['Core', 'Functional', 'Leadership', 'Behavioral', 'Technical'] as const;

export type CompetencyCategory = (typeof COMPETENCY_CATEGORIES)[number];

export interface CompetencyAssignmentRecord {
  role: string;
  family: string;
  competencies: { name: string; proficiency: string }[];
}

export interface CompetencyDraft {
  assignments: CompetencyAssignmentRecord[];
}

export function emptyCompetencyDraft(): CompetencyDraft {
  return { assignments: [] };
}

export function readCompetencyDraft(data: unknown): CompetencyDraft {
  if (!data || typeof data !== 'object') return emptyCompetencyDraft();
  const d = data as Partial<CompetencyDraft>;
  return { assignments: Array.isArray(d.assignments) ? d.assignments : [] };
}

export const PROFICIENCY_SCALE = [
  { level: 'Foundational', description: 'Understands the basics; performs with guidance.' },
  { level: 'Developing', description: 'Applies with increasing independence; some support needed.' },
  { level: 'Proficient', description: 'Performs independently to standard in most situations.' },
  { level: 'Advanced', description: 'Performs at a high level and coaches others.' },
  { level: 'Expert', description: 'Defines the standard; recognized authority.' },
];

export const COMPETENCY_DISTINCTIONS = [
  { term: 'Knowledge', definition: 'What you know — facts, concepts, and information.', example: 'Knowing the XBRL taxonomy standard and its filing rules.', unit: 'Individual · knowable' },
  { term: 'Skill', definition: 'A specific learned or developed ability to do something.', example: 'Producing a validated XBRL report without errors.', unit: 'Individual · observable action' },
  { term: 'Competency', definition: 'A combination of knowledge, behavior, and ability required for effective performance.', example: 'Regulatory Analysis — interpreting a regime by combining knowledge, skill, and judgment.', unit: 'Individual · knowing + doing + behaving' },
  { term: 'Capability', definition: 'An organizational ability to consistently produce a desired business outcome.', example: 'RegulaTech’s ability to deliver compliant reporting at scale.', unit: 'Organizational · people + process + technology' },
];

export interface Competency {
  id: string;
  name: string;
  category: CompetencyCategory;
  family: string; // primary job family it serves
  definition: string;
  whyItMatters: string;
  behavioralIndicators: string[];
  proficiency: string[]; // 5 anchors aligned to PROFICIENCY_SCALE
  examples: string[];
  assessmentMethod: string;
  keywords: string[];
}

export const COMPETENCIES: Competency[] = [
  {
    id: 'commercial-acumen',
    name: 'Commercial Acumen',
    category: 'Core',
    family: 'All families',
    definition: 'Understanding how the business makes money and using that to make better decisions.',
    whyItMatters: 'Every role adds more value when its decisions are grounded in commercial reality, not just functional instinct.',
    behavioralIndicators: ['Connects decisions to revenue, cost, or risk', 'Prioritizes work by business value', 'Speaks the language of margin, churn, and growth'],
    proficiency: ['Sees the basic link between work and money', 'Explains cost/revenue basics of own area', 'Makes value-based trade-offs independently', 'Optimizes a business area’s economics', 'Shapes the commercial model of the business'],
    examples: ['A CSM weighing retention spend against expansion revenue', 'An engineer prioritizing a feature by customer impact'],
    assessmentMethod: 'Case exercise — rank decisions by commercial impact.',
    keywords: ['business', 'revenue', 'margin', 'value', 'commercial'],
  },
  {
    id: 'stakeholder-management',
    name: 'Stakeholder Management',
    category: 'Behavioral',
    family: 'All families',
    definition: 'Identifying, understanding, and aligning the people who influence or are affected by your work.',
    whyItMatters: 'Most work fails at the interfaces, not in the execution — misaligned stakeholders are the root cause.',
    behavioralIndicators: ['Maps stakeholders and their interests', 'Communicates early and clearly', 'Resolves competing priorities constructively'],
    proficiency: ['Keeps own stakeholders informed', 'Manages a known stakeholder set', 'Aligns conflicting stakeholders', 'Builds durable stakeholder coalitions', 'Shapes organization-wide alignment'],
    examples: ['A consultant aligning Legal, Product, and the client on a rule change', 'A manager reconciling sales and delivery priorities'],
    assessmentMethod: '360 feedback and observation in multi-party settings.',
    keywords: ['stakeholder', 'influence', 'alignment', 'communication'],
  },
  {
    id: 'communication-influence',
    name: 'Communication & Influence',
    category: 'Core',
    family: 'All families',
    definition: 'Conveying ideas clearly and persuading others to act, in writing and in person.',
    whyItMatters: 'Clarity and influence turn expertise into impact; without them, even correct analysis goes nowhere.',
    behavioralIndicators: ['Tailors message to audience', 'Writes and presents with clarity', 'Persuades through logic and evidence'],
    proficiency: ['Communicates basic points clearly', 'Adapts message to the audience', 'Persuades peers and partners', 'Influences executives and clients', 'Shapes external and market perception'],
    examples: ['A sales engineer explaining a technical fix to a CFO', 'An analyst turning data into a board-ready story'],
    assessmentMethod: 'Presentation and written-communication review.',
    keywords: ['communication', 'influence', 'presentation', 'writing'],
  },
  {
    id: 'adaptability',
    name: 'Adaptability',
    category: 'Behavioral',
    family: 'All families',
    definition: 'Adjusting approach and remaining effective amid change and ambiguity.',
    whyItMatters: 'In a scaling company, requirements shift constantly; adaptability determines who still delivers when the map changes.',
    behavioralIndicators: ['Recovers quickly from setbacks', 'Adjusts methods when conditions change', 'Stays productive amid ambiguity'],
    proficiency: ['Follows change with support', 'Adapts with moderate guidance', 'Thrives amid routine change', 'Leads others through change', 'Builds change-ready organizations'],
    examples: ['An engineer re-sequencing work after a product pivot', 'A manager keeping a team effective through a re-org'],
    assessmentMethod: 'Behavioral interview and change-scenario exercises.',
    keywords: ['adaptability', 'change', 'agility', 'ambiguity'],
  },
  {
    id: 'strategic-thinking',
    name: 'Strategic Thinking',
    category: 'Leadership',
    family: 'Leadership',
    definition: 'Seeing beyond the immediate task to long-term direction, opportunities, and risks.',
    whyItMatters: 'Leaders earn their role by connecting today’s work to tomorrow’s outcomes — not by being the best operator.',
    behavioralIndicators: ['Connects work to strategy', 'Anticipates trends and risks', 'Makes trade-offs with the long view'],
    proficiency: ['Sees own tasks in context', 'Connects own work to team goals', 'Links team to business strategy', 'Sets direction for a function', 'Defines enterprise strategy'],
    examples: ['A VP deciding which markets to enter', 'A principal engineer choosing a platform that outlasts the roadmap'],
    assessmentMethod: 'Strategy case study and planning review.',
    keywords: ['strategy', 'long-term', 'vision', 'planning'],
  },
  {
    id: 'leading-people',
    name: 'Leading People',
    category: 'Leadership',
    family: 'Leadership',
    definition: 'Getting the best from individuals and teams through direction, development, and support.',
    whyItMatters: 'People managers multiply the organization — or divide it. This competency is what separates managers from leaders.',
    behavioralIndicators: ['Sets clear expectations', 'Develops and coaches team members', 'Builds psychological safety and accountability'],
    proficiency: ['Supervises routine work', 'Coaches individuals', 'Leads a team to outcomes', 'Leads managers and teams', 'Leads a function or the business'],
    examples: ['A manager turning a struggling engineer around through coaching', 'A director building a bench of future managers'],
    assessmentMethod: 'Team feedback and development-outcome review.',
    keywords: ['leadership', 'coaching', 'management', 'team'],
  },
  {
    id: 'client-relationship-management',
    name: 'Client Relationship Management',
    category: 'Behavioral',
    family: 'Customer Success',
    definition: 'Building and sustaining trusted relationships that grow account health and revenue.',
    whyItMatters: 'In enterprise SaaS, retention and expansion are won through relationships, not features alone.',
    behavioralIndicators: ['Understands client goals and context', 'Builds trust through reliability', 'Turns relationships into growth'],
    proficiency: ['Handles routine client contact', 'Manages an existing relationship', 'Grows and protects a portfolio', 'Owns strategic accounts', 'Shapes the client-engagement model'],
    examples: ['A CSM converting a detractor into an advocate', 'An account executive expanding into a new business unit'],
    assessmentMethod: 'Client feedback and account-health metrics.',
    keywords: ['client', 'relationship', 'retention', 'account'],
  },
  {
    id: 'consultative-selling',
    name: 'Consultative Selling',
    category: 'Functional',
    family: 'Sales',
    definition: 'Diagnosing customer needs and positioning solutions that create value, rather than pitching features.',
    whyItMatters: 'Complex B2B sales are won by solving a customer’s real problem — not by listing capabilities.',
    behavioralIndicators: ['Asks questions before proposing', 'Links solution to customer value', 'Manages a multi-stakeholder sale'],
    proficiency: ['Supports a sales cycle', 'Runs discovery conversations', 'Leads a full sales cycle', 'Wins complex enterprise deals', 'Defines the go-to-market playbook'],
    examples: ['A seller uncovering a bank’s regulatory pain and framing the ROI', 'A pre-sales consultant building a tailored proof of value'],
    assessmentMethod: 'Sales pipeline and win-rate review, plus role-play.',
    keywords: ['sales', 'consultative', 'solution', 'value'],
  },
  {
    id: 'regulatory-domain-knowledge',
    name: 'Regulatory Domain Knowledge',
    category: 'Functional',
    family: 'Regulatory Reporting',
    definition: 'Deep understanding of the regulations, regimes, and standards RegulaTech’s clients must comply with.',
    whyItMatters: 'The product’s core value is compliance — domain knowledge is what makes every other competency trustworthy.',
    behavioralIndicators: ['Knows the relevant regimes and timelines', 'Interprets rules accurately', 'Anticipates regulatory change'],
    proficiency: ['Knows one regime’s basics', 'Applies a regime independently', 'Owns a regulatory domain', 'Interprets novel rules authoritatively', 'Shapes regulatory interpretation at scale'],
    examples: ['An analyst mapping a new directive to the taxonomy', 'A consultant advising a bank on an upcoming filing change'],
    assessmentMethod: 'Knowledge checks and interpretation exercises against live rules.',
    keywords: ['regulatory', 'compliance', 'regime', 'reporting'],
  },
  {
    id: 'solution-design',
    name: 'Solution Design',
    category: 'Technical',
    family: 'Technology',
    definition: 'Designing fit-for-purpose technical or service solutions that meet requirements and constraints.',
    whyItMatters: 'Good design turns requirements into workable, maintainable outcomes — bad design becomes tomorrow’s rework.',
    behavioralIndicators: ['Translates requirements into a design', 'Weighs options against constraints', 'Documents and communicates the design'],
    proficiency: ['Follows an existing design', 'Designs a simple component', 'Designs a system or service', 'Designs across systems and teams', 'Sets design standards for the org'],
    examples: ['An engineer designing an API for a new reporting workflow', 'A consultant designing a client migration approach'],
    assessmentMethod: 'Design review and technical evaluation.',
    keywords: ['design', 'solution', 'architecture', 'technical'],
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis & Interpretation',
    category: 'Technical',
    family: 'Technology',
    definition: 'Turning data into insight through analysis, modeling, and interpretation.',
    whyItMatters: 'Data is RegulaTech’s raw material; the ability to interpret it is what separates insight from noise.',
    behavioralIndicators: ['Frames the right analytical question', 'Applies appropriate methods', 'Communicates findings clearly'],
    proficiency: ['Runs predefined analyses', 'Analyzes with guidance', 'Analyzes independently', 'Designs analytical approaches', 'Sets analytical direction'],
    examples: ['A data analyst detecting a reporting anomaly', 'An engineer building a data-quality metric'],
    assessmentMethod: 'Take-home analysis and interpretation exercise.',
    keywords: ['data', 'analysis', 'analytics', 'interpretation'],
  },
  {
    id: 'data-integrity',
    name: 'Data Integrity & Governance',
    category: 'Technical',
    family: 'Regulatory Reporting',
    definition: 'Ensuring data is accurate, complete, and governed throughout its lifecycle.',
    whyItMatters: 'In regulated reporting, a single integrity failure is a client-facing event — integrity is non-negotiable.',
    behavioralIndicators: ['Applies data-quality controls', 'Traces data lineage and issues', 'Follows and improves governance'],
    proficiency: ['Follows data-quality rules', 'Applies controls independently', 'Owns data quality for a domain', 'Designs governance for a platform', 'Sets enterprise data standards'],
    examples: ['An engineer building validation checks into a pipeline', 'An analyst tracing a filing error to its source'],
    assessmentMethod: 'Data-quality audit and lineage-tracing exercise.',
    keywords: ['data integrity', 'governance', 'quality', 'lineage'],
  },
];

export const COMPETENCY_CONCEPTS: Concept[] = [
  {
    id: 'competency-framework',
    term: 'Competency Framework',
    short: 'Defining what good looks like — knowledge, behavior, and ability — with observable proficiency levels.',
    what: 'A structured set of competencies (each combining knowledge, behavior, and ability) with proficiency levels and behavioral indicators that make performance observable and assessable.',
    why: 'It turns vague judgments (“she’s senior material”) into observable, comparable standards for hiring, performance, and development.',
    when: 'After job evaluation and career architecture, when levels are defined but what each level requires is not yet described.',
    inputs: ['Job architecture and levels', 'Business and cultural values', 'Proficiency-level definitions'],
    how: ['Select or build a competency dictionary', 'Define behavioral indicators', 'Assign competencies and proficiency levels to jobs'],
    output: 'A competency dictionary mapped to jobs and levels, with proficiency anchors.',
    who: ['HR', 'Managers', 'Employees', 'Leadership'],
    decisions: ['What to assess', 'How to define each level', 'How to give feedback and develop'],
    enablesNext: 'Skills definition, performance management, and learning.',
    mistakes: ['Too many competencies', 'Vague or unobservable indicators', 'Competencies not connected to levels', 'Confusing competencies with skills or knowledge'],
  },
];

export const COMPETENCY_SCENARIOS: Scenario[] = [
  {
    id: 'co-s1',
    prompt: 'A team writes “has good attitude” as a competency. What is the problem?',
    options: [
      { label: 'It is too vague to observe or assess.', correct: true, feedback: 'Correct. Competencies need observable behavioral indicators, not subjective traits.' },
      { label: 'Attitude is not important.', correct: false, feedback: 'Attitude matters — but it must be expressed as observable behaviors to be assessable.' },
      { label: 'Nothing is wrong with it.', correct: false, feedback: '“Good attitude” cannot be observed or measured consistently.' },
    ],
  },
  {
    id: 'co-s2',
    prompt: 'Knowing the XBRL standard is knowledge; producing a validated XBRL report is a skill. What is the competency?',
    options: [
      { label: 'Regulatory Analysis — applying the knowledge and skill with judgment to interpret a regime.', correct: true, feedback: 'Correct. A competency combines knowledge, behavior, and ability for effective performance.' },
      { label: 'Just the knowledge itself.', correct: false, feedback: 'Knowledge alone is not a competency.' },
      { label: 'Just the skill itself.', correct: false, feedback: 'A skill alone is not a competency — it is one component of it.' },
    ],
  },
  {
    id: 'co-s3',
    prompt: 'What distinguishes a Capability from a Competency?',
    options: [
      { label: 'A capability is organizational (people + process + technology); a competency is individual.', correct: true, feedback: 'Correct. Capabilities are organizational abilities; competencies are individual.' },
      { label: 'They are the same thing.', correct: false, feedback: 'They operate at different levels — organization vs individual.' },
      { label: 'A capability is a kind of skill.', correct: false, feedback: 'Capabilities combine many competencies, skills, processes, and technology.' },
    ],
  },
  {
    id: 'co-s4',
    prompt: 'A competency dictionary has 60 entries for a 400-person company. What is the likely issue?',
    options: [
      { label: 'Too many competencies — overwhelming and hard to use consistently.', correct: true, feedback: 'Correct. A focused set is more usable than an exhaustive one.' },
      { label: 'Not enough competencies.', correct: false, feedback: 'More is not better; usability and consistency matter more than coverage.' },
      { label: 'The company is too small for competencies.', correct: false, feedback: 'Size matters, but the issue here is the count, not the need.' },
    ],
  },
  {
    id: 'co-s5',
    prompt: 'Which category does “Leading People” belong to?',
    options: [
      { label: 'Leadership', correct: true, feedback: 'Correct. Leadership competencies describe leading people, teams, and direction.' },
      { label: 'Technical', correct: false, feedback: 'Technical competencies describe domain or craft capability.' },
      { label: 'Core', correct: false, feedback: 'Core competencies apply to everyone; leadership applies to those who lead.' },
    ],
  },
];

export const COMPETENCY_QUIZ: QuizQuestion[] = [
  {
    id: 'co-q1',
    question: 'Which is the correct definition of a Competency?',
    options: [
      'A specific learned ability',
      'A combination of knowledge, behavior, and ability required for effective performance',
      'An organizational ability to produce a business outcome',
      'A fact or piece of information',
    ],
    correctIndex: 1,
    explanation: 'A competency combines knowledge, behavior, and ability. A skill is a specific ability; a capability is organizational.',
  },
  {
    id: 'co-q2',
    question: 'The five-level proficiency scale used in this academy is…',
    options: [
      'Basic, Intermediate, Advanced, Expert, Guru',
      'Foundational, Developing, Proficient, Advanced, Expert',
      'Level 1 through Level 5',
      'Junior, Mid, Senior, Lead, Principal',
    ],
    correctIndex: 1,
    explanation: 'The academy uses Foundational → Developing → Proficient → Advanced → Expert.',
  },
  {
    id: 'co-q3',
    question: 'What are behavioral indicators?',
    options: [
      'Salary benchmarks',
      'Observable actions that show a competency is being demonstrated',
      'Personality traits',
      'Job titles',
    ],
    correctIndex: 1,
    explanation: 'Behavioral indicators are observable actions that make a competency assessable.',
  },
  {
    id: 'co-q4',
    question: 'Which is NOT a competency category?',
    options: [
      'Core',
      'Functional',
      'Leadership',
      'Salary',
    ],
    correctIndex: 3,
    explanation: 'Categories are Core, Functional, Leadership, Behavioral, and Technical. Salary is not a competency category.',
  },
  {
    id: 'co-q5',
    question: '“RegulaTech’s ability to deliver compliant reporting at scale” is an example of a…',
    options: [
      'Skill',
      'Knowledge',
      'Competency',
      'Capability',
    ],
    correctIndex: 3,
    explanation: 'An organizational ability combining people, process, and technology is a capability.',
  },
  {
    id: 'co-q6',
    question: 'Why should a competency dictionary stay focused?',
    options: [
      'To save storage space',
      'Because too many competencies become overwhelming and hard to use consistently',
      'Because competencies are expensive',
      'Because only managers read them',
    ],
    correctIndex: 1,
    explanation: 'A focused, usable set drives consistency; an exhaustive list is ignored.',
  },
];
