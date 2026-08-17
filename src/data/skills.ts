import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';
import { PROFICIENCY_SCALE } from './competencies';

// Stage 9 (Skills Taxonomy). Grounded in the skills-taxonomy guidance in the
// source library (research/sources.json), the SFIA / ESCO / O*NET / Lightcast
// landscape in research/02-career-architecture-skills.md, and the taxonomy
// selection cheat sheet in docs/cheatsheets/skills-taxonomy-selection.md.
//
// A skill is a specific learned or developed ability. A skill taxonomy is the
// governed, structured vocabulary that groups skills into domains, categories,
// and (optionally) sub-skills, attaches a proficiency expectation, and tags each
// skill with a criticality (Critical / Emerging / Standard / Obsolete).

export const SKILL_DOMAINS = [
  'Technical',
  'Data & Analytics',
  'Regulatory',
  'Product',
  'Commercial',
  'Client',
  'Leadership',
  'Corporate',
] as const;

export type SkillDomain = (typeof SKILL_DOMAINS)[number];

export const SKILL_CRITICALITY = ['Critical', 'Emerging', 'Standard', 'Obsolete'] as const;

export type SkillCriticality = (typeof SKILL_CRITICALITY)[number];

export interface Skill {
  id: string;
  name: string;
  domain: SkillDomain;
  category: string;
  description: string;
  criticality: SkillCriticality;
  keywords: string[];
}

export const SKILLS: Skill[] = [
  {
    id: 'backend-development',
    name: 'Backend Development',
    domain: 'Technical',
    category: 'Software Engineering',
    description: 'Designing, building, and operating production server-side services that process client data.',
    criticality: 'Critical',
    keywords: ['backend', 'service', 'api', 'server', 'java', 'kotlin'],
  },
  {
    id: 'api-design',
    name: 'API Design',
    domain: 'Technical',
    category: 'Software Engineering',
    description: 'Designing clean, versioned, well-documented interfaces between services and clients.',
    criticality: 'Standard',
    keywords: ['api', 'interface', 'rest', 'integration'],
  },
  {
    id: 'distributed-systems',
    name: 'Distributed Systems',
    domain: 'Technical',
    category: 'Software Engineering',
    description: 'Building services that stay reliable across failures, load, and network boundaries.',
    criticality: 'Critical',
    keywords: ['distributed', 'reliability', 'scalability', 'availability'],
  },
  {
    id: 'cloud-infrastructure',
    name: 'Cloud Infrastructure',
    domain: 'Technical',
    category: 'Infrastructure',
    description: 'Provisioning and operating secure, observable cloud environments.',
    criticality: 'Standard',
    keywords: ['cloud', 'infrastructure', 'devops', 'observability'],
  },
  {
    id: 'quality-engineering',
    name: 'Quality Engineering',
    domain: 'Technical',
    category: 'Quality Assurance',
    description: 'Designing and automating tests to catch defects before they reach clients.',
    criticality: 'Standard',
    keywords: ['test', 'quality', 'automation', 'qa'],
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering',
    domain: 'Data & Analytics',
    category: 'Data Engineering',
    description: 'Building pipelines that move, clean, and prepare data for analysis and reporting.',
    criticality: 'Critical',
    keywords: ['pipeline', 'etl', 'data', 'warehouse'],
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis',
    domain: 'Data & Analytics',
    category: 'Data Engineering',
    description: 'Turning raw data into insight through analysis, modeling, and interpretation.',
    criticality: 'Standard',
    keywords: ['analysis', 'insight', 'sql', 'dashboard'],
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    domain: 'Data & Analytics',
    category: 'Data Science',
    description: 'Building and evaluating models that learn from data to support decisions.',
    criticality: 'Emerging',
    keywords: ['ml', 'model', 'prediction', 'ai'],
  },
  {
    id: 'data-governance',
    name: 'Data Governance',
    domain: 'Data & Analytics',
    category: 'Data Engineering',
    description: 'Defining and enforcing rules for data quality, lineage, and access.',
    criticality: 'Critical',
    keywords: ['governance', 'lineage', 'quality', 'catalog'],
  },
  {
    id: 'xbrl-taxonomy',
    name: 'XBRL & Taxonomy Reporting',
    domain: 'Regulatory',
    category: 'Regulatory Reporting',
    description: 'Producing and validating reports against XBRL taxonomies and filing rules.',
    criticality: 'Critical',
    keywords: ['xbrl', 'taxonomy', 'filing', 'reporting'],
  },
  {
    id: 'regulatory-interpretation',
    name: 'Regulatory Interpretation',
    domain: 'Regulatory',
    category: 'Regulatory Reporting',
    description: 'Reading a regulation or directive and translating it into actionable reporting rules.',
    criticality: 'Critical',
    keywords: ['regulation', 'interpretation', 'regime', 'rules'],
  },
  {
    id: 'compliance-monitoring',
    name: 'Compliance Monitoring',
    domain: 'Regulatory',
    category: 'Regulatory Reporting',
    description: 'Continuously checking that reporting and controls stay within regulatory requirements.',
    criticality: 'Standard',
    keywords: ['compliance', 'monitoring', 'controls', 'audit'],
  },
  {
    id: 'product-discovery',
    name: 'Product Discovery',
    domain: 'Product',
    category: 'Product Management',
    description: 'Discovering and validating customer problems before committing to build.',
    criticality: 'Standard',
    keywords: ['discovery', 'research', 'validation', 'customer'],
  },
  {
    id: 'product-strategy',
    name: 'Product Strategy',
    domain: 'Product',
    category: 'Product Management',
    description: 'Setting direction and priorities that connect product decisions to business outcomes.',
    criticality: 'Emerging',
    keywords: ['strategy', 'roadmap', 'prioritization', 'vision'],
  },
  {
    id: 'enterprise-sales',
    name: 'Enterprise Sales',
    domain: 'Commercial',
    category: 'Sales',
    description: 'Winning and expanding complex B2B enterprise deals through consultative selling.',
    criticality: 'Critical',
    keywords: ['sales', 'enterprise', 'deal', 'b2b'],
  },
  {
    id: 'negotiation',
    name: 'Negotiation',
    domain: 'Commercial',
    category: 'Sales',
    description: 'Reaching agreements that create value while protecting commercial interests.',
    criticality: 'Standard',
    keywords: ['negotiation', 'terms', 'pricing', 'contract'],
  },
  {
    id: 'customer-success',
    name: 'Customer Success',
    domain: 'Client',
    category: 'Customer Success',
    description: 'Driving adoption, retention, and expansion across a client portfolio.',
    criticality: 'Critical',
    keywords: ['customer', 'retention', 'adoption', 'health'],
  },
  {
    id: 'stakeholder-communication',
    name: 'Stakeholder Communication',
    domain: 'Client',
    category: 'Customer Success',
    description: 'Communicating clearly and persuasively with clients, partners, and internal stakeholders.',
    criticality: 'Standard',
    keywords: ['communication', 'stakeholder', 'presentation'],
  },
  {
    id: 'coaching-mentoring',
    name: 'Coaching & Mentoring',
    domain: 'Leadership',
    category: 'Leadership',
    description: 'Developing others through feedback, guidance, and structured development.',
    criticality: 'Standard',
    keywords: ['coaching', 'mentoring', 'development', 'feedback'],
  },
  {
    id: 'strategic-planning',
    name: 'Strategic Planning',
    domain: 'Leadership',
    category: 'Leadership',
    description: 'Translating business strategy into function-level plans and priorities.',
    criticality: 'Emerging',
    keywords: ['strategy', 'planning', 'direction', 'portfolio'],
  },
  {
    id: 'financial-modelling',
    name: 'Financial Modelling',
    domain: 'Corporate',
    category: 'Finance',
    description: 'Building models that forecast and evaluate financial and commercial decisions.',
    criticality: 'Standard',
    keywords: ['finance', 'model', 'forecast', 'budget'],
  },
  {
    id: 'talent-acquisition',
    name: 'Talent Acquisition',
    domain: 'Corporate',
    category: 'People',
    description: 'Sourcing, assessing, and hiring the people the architecture says the business needs.',
    criticality: 'Standard',
    keywords: ['hiring', 'recruiting', 'sourcing', 'interview'],
  },
];

export const SKILL_IDENTIFICATION_METHODS = [
  { method: 'Job descriptions', detail: 'Mine existing role descriptions for required skills and responsibilities.' },
  { method: 'Subject-matter experts', detail: 'Ask the people who do the work what skills make someone good at it.' },
  { method: 'Interviews', detail: 'Structured interviews with incumbents and managers to surface tacit skills.' },
  { method: 'Workshops', detail: 'Facilitated sessions to agree a shared skill vocabulary per family.' },
  { method: 'Business strategy', detail: 'Derive future-critical skills directly from where the business is going.' },
  { method: 'Industry research', detail: 'Reference open standards (SFIA, ESCO, O*NET) and market data.' },
  { method: 'Performance data', detail: 'Use assessment and review data to see which skills actually drive outcomes.' },
  { method: 'Learning data', detail: 'Use learning-system demand and completion data to spot skill needs.' },
];

// A skill map is a nested breakdown of a role into domains, skills, and
// sub-skills. This example follows the canonical chain taught in the module:
// Role → Domain → Skill → Sub-skills.
export interface SkillMapNode {
  id: string;
  label: string;
  kind: 'role' | 'domain' | 'skill' | 'subskill';
  description: string;
}

export interface SkillMapLevel {
  label: string;
  nodes: SkillMapNode[];
}

export const REGULATORY_SKILL_MAP: SkillMapLevel[] = [
  {
    label: 'Role',
    nodes: [
      {
        id: 'consultant',
        label: 'Regulatory Reporting Consultant',
        kind: 'role',
        description: 'Advises banks on interpreting and filing regulatory reports correctly.',
      },
    ],
  },
  {
    label: 'Domain',
    nodes: [
      {
        id: 'regulatory-reporting',
        label: 'Regulatory Reporting',
        kind: 'domain',
        description: 'The professional domain covering compliance reporting to regulators.',
      },
    ],
  },
  {
    label: 'Skill',
    nodes: [
      {
        id: 'xbrl',
        label: 'XBRL Reporting',
        kind: 'skill',
        description: 'Producing and validating reports against XBRL taxonomies and filing rules.',
      },
    ],
  },
  {
    label: 'Sub-skills',
    nodes: [
      {
        id: 'taxonomy-understanding',
        label: 'Taxonomy Understanding',
        kind: 'subskill',
        description: 'Knowing the taxonomy structure and element definitions for a reporting regime.',
      },
      {
        id: 'data-validation',
        label: 'Data Validation',
        kind: 'subskill',
        description: 'Checking that reported figures are accurate, complete, and internally consistent.',
      },
      {
        id: 'regulatory-interpretation',
        label: 'Regulatory Interpretation',
        kind: 'subskill',
        description: 'Reading a rule change and determining how it affects the reported figures.',
      },
    ],
  },
];

// Taxonomy strategy options taught in the APPLY phase. The recommended,
// pragmatic combination is to adopt an open responsibility spine, use a
// market-derived skill vocabulary, and map to an interoperability standard —
// "adopt, don't invent".
export interface TaxonomyOption {
  id: string;
  label: string;
  detail: string;
  recommended: boolean;
}

export const TAXONOMY_OPTIONS: TaxonomyOption[] = [
  {
    id: 'sfia',
    label: 'Adopt SFIA levels of responsibility',
    detail: 'Use the Skills Framework for the Information Age (SFIA) responsibility levels as the proficiency spine.',
    recommended: true,
  },
  {
    id: 'market',
    label: 'Use a market-derived skill vocabulary',
    detail: 'Adopt a market skill vocabulary (Lightcast-style) so your skills match labor-market language.',
    recommended: true,
  },
  {
    id: 'esco',
    label: 'Map to ESCO / O*NET for interoperability',
    detail: 'Link your skills to open interoperability standards so tools and data can connect.',
    recommended: true,
  },
  {
    id: 'adopt',
    label: 'Adopt, don’t invent',
    detail: 'Prefer adapting open standards over building a bespoke vocabulary — faster and easier to govern.',
    recommended: true,
  },
  {
    id: 'bespoke',
    label: 'Build a bespoke vocabulary from scratch',
    detail: 'Invent your own skill names and levels. High control, but expensive and hard to keep interoperable.',
    recommended: false,
  },
];

export const SKILLS_CONCEPTS: Concept[] = [
  {
    id: 'skills-taxonomy',
    term: 'Skills Taxonomy',
    short: 'The governed vocabulary of specific learned abilities, structured by domain and tagged with proficiency and criticality.',
    what: 'A structured catalogue of skills (specific learned or developed abilities), organized into domains and categories, each with a proficiency expectation and a criticality tag (Critical, Emerging, Standard, Obsolete).',
    why: 'Competencies say what good looks like; a skills taxonomy names the concrete abilities underneath. It makes hiring, development, mobility, and workforce planning speak one language.',
    when: 'After the competency framework, when roles exist but the specific abilities each requires have not been enumerated or governed.',
    inputs: ['Competency framework', 'Job architecture and profiles', 'Business strategy', 'Open standards (SFIA, ESCO, O*NET) and market data'],
    how: ['Define the taxonomy structure (domain → category → skill → sub-skill)', 'Select or adapt an open standard', 'Identify skills from sources', 'Attach proficiency and criticality', 'Govern and refresh it'],
    output: 'A governed skills taxonomy mapped to roles and levels, with proficiency and criticality tags.',
    who: ['HR and People teams', 'Managers', 'Subject-matter experts', 'Employees'],
    decisions: ['Which standard to adopt', 'How granular the skills are', 'Which skills are critical', 'How to keep it current'],
    enablesNext: 'Role-to-skill mapping, learning pathways, capability and workforce planning, and internal mobility.',
    mistakes: ['Inventing a bespoke vocabulary instead of adapting open standards', 'Listing every possible skill with no governance', 'Confusing skills with competencies', 'No criticality or proficiency tags, so everything looks equally important'],
  },
];

export const SKILLS_SCENARIOS: Scenario[] = [
  {
    id: 'sk-s1',
    prompt: 'A role profile says “must be a great communicator.” Why is that not a skill?',
    options: [
      { label: 'It is a competency, not a specific learned ability.', correct: true, feedback: 'Correct. “Great communicator” is a competency (a mix of knowledge, behavior, and ability). A skill would be something specific like “technical writing.”' },
      { label: 'It is a skill but too vague.', correct: false, feedback: 'It is not just vague — it is a different category. Skills are specific learned abilities.' },
      { label: 'It is actually a capability.', correct: false, feedback: 'A capability is organizational, not individual.' },
    ],
  },
  {
    id: 'sk-s2',
    prompt: 'RegulaTech needs a proficiency spine for its skills. Which is the fastest defensible choice?',
    options: [
      { label: 'Adopt an open standard like SFIA’s levels of responsibility.', correct: true, feedback: 'Correct. Adapting an open standard is faster, cheaper, and easier to govern than inventing one.' },
      { label: 'Invent a bespoke 9-level scale.', correct: false, feedback: 'A bespoke scale is expensive to design and maintain, and hard to map to external data.' },
      { label: 'Skip proficiency entirely.', correct: false, feedback: 'Without proficiency, you cannot tell required from nice-to-have or measure growth.' },
    ],
  },
  {
    id: 'sk-s3',
    prompt: 'Which tag tells you a skill is scarce and strategically important, not just common?',
    options: [
      { label: 'Critical', correct: true, feedback: 'Correct. Critical marks strategically important, scarce, or hard-to-develop skills.' },
      { label: 'Standard', correct: false, feedback: 'Standard means common and steady-state, not strategically scarce.' },
      { label: 'Obsolete', correct: false, feedback: 'Obsolete means fading — the opposite of strategically important.' },
    ],
  },
  {
    id: 'sk-s4',
    prompt: 'A vendor’s skill taxonomy uses different names than yours. Why does that matter?',
    options: [
      { label: 'Interoperability — if you map to a shared standard, systems and data can connect.', correct: true, feedback: 'Correct. Mapping to ESCO/O*NET or another standard keeps your taxonomy interoperable.' },
      { label: 'It doesn’t — internal names are all that matter.', correct: false, feedback: 'Internal consistency matters, but so does connecting to market and tool data.' },
      { label: 'You should always copy the vendor’s names.', correct: false, feedback: 'You adapt standards; you don’t blindly copy vendors.' },
    ],
  },
  {
    id: 'sk-s5',
    prompt: 'When should skills be tagged Emerging rather than Critical?',
    options: [
      { label: 'When they are becoming important for the future but not yet core to today’s work.', correct: true, feedback: 'Correct. Emerging skills are future-leaning; Critical skills are strategically important today.' },
      { label: 'When they are niche and unimportant.', correct: false, feedback: 'Niche and unimportant is neither Emerging nor Critical.' },
      { label: 'When they are being phased out.', correct: false, feedback: 'Skills being phased out are tagged Obsolete.' },
    ],
  },
];

export const SKILLS_QUIZ: QuizQuestion[] = [
  {
    id: 'sk-q1',
    question: 'What is a Skill?',
    options: [
      'An organizational ability to produce a business outcome',
      'A specific learned or developed ability',
      'A combination of knowledge, behavior, and ability',
      'A fact or piece of information',
    ],
    correctIndex: 1,
    explanation: 'A skill is a specific learned or developed ability — narrower than a competency.',
  },
  {
    id: 'sk-q2',
    question: 'Which is an open, free-to-use skills framework with levels of responsibility?',
    options: ['Lightcast', 'SFIA', 'A proprietary HR system', 'A vendor’s internal taxonomy'],
    correctIndex: 1,
    explanation: 'SFIA (Skills Framework for the Information Age) is open and free for non-commercial use.',
  },
  {
    id: 'sk-q3',
    question: 'The recommended stance toward skill taxonomies is…',
    options: [
      'Invent a bespoke vocabulary',
      'Adopt, don’t invent — adapt open standards',
      'Copy a competitor’s taxonomy',
      'Avoid structuring skills at all',
    ],
    correctIndex: 1,
    explanation: 'Adapting open standards (SFIA, ESCO, O*NET) is faster, cheaper, and more interoperable.',
  },
  {
    id: 'sk-q4',
    question: 'Which is a valid criticality tag for a skill?',
    options: ['Critical', 'Important-ish', 'Nice-to-have', 'Senior'],
    correctIndex: 0,
    explanation: 'The academy uses Critical, Emerging, Standard, and Obsolete.',
  },
  {
    id: 'sk-q5',
    question: 'The correct order from broadest to most specific is…',
    options: [
      'Skill → Domain → Sub-skill → Category',
      'Domain → Category → Skill → Sub-skill',
      'Category → Domain → Sub-skill → Skill',
      'Sub-skill → Skill → Category → Domain',
    ],
    correctIndex: 1,
    explanation: 'A taxonomy structures skills as Domain → Category → Skill → Sub-skill.',
  },
  {
    id: 'sk-q6',
    question: 'Which source should you NOT rely on to identify skills?',
    options: [
      'Job descriptions and SMEs',
      'Business strategy',
      'An unvalidated guess with no grounding',
      'Open standards and market data',
    ],
    correctIndex: 2,
    explanation: 'Skills should be grounded in jobs, strategy, experts, and standards — not guesses.',
  },
];

export interface SkillsDraft {
  strategy: string[];
  governanceOwner: string;
}

export function emptySkillsDraft(): SkillsDraft {
  return { strategy: [], governanceOwner: '' };
}

export function readSkillsDraft(data: unknown): SkillsDraft {
  if (!data || typeof data !== 'object') return emptySkillsDraft();
  const d = data as Partial<SkillsDraft>;
  return {
    strategy: Array.isArray(d.strategy) ? d.strategy : [],
    governanceOwner: typeof d.governanceOwner === 'string' ? d.governanceOwner : '',
  };
}

// Re-exported so the skills stage can present a single proficiency convention
// without duplicating the scale defined in the competency framework.
export { PROFICIENCY_SCALE };
