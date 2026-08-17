import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 11 (Capability Architecture). Grounded in the capability guidance in
// research/03-competency-capability.md (McKinsey institutional capabilities,
// CMMI capability/maturity levels, capability heatmap practice) and the
// canonical terminology in data/terminology.ts.
//
// A Capability is an organizational ability to consistently produce a desired
// business outcome — it combines people, process, and technology, so it sits
// above individual competencies and skills.

export const CAPABILITY_TYPES = ['Core', 'Enabling', 'Future'] as const;

export type CapabilityType = (typeof CAPABILITY_TYPES)[number];

export interface Capability {
  id: string;
  group: string;
  name: string;
  type: CapabilityType;
  importance: number; // 1–5 strategic importance
  description: string;
  outcome: string;
  people: string[];
  process: string[];
  technology: string[];
}

export interface CapabilityGroup {
  name: string;
  description: string;
  capabilities: Capability[];
}

// RegulaTech's capability map — the organizational abilities needed to deliver
// its strategy, organized by value-chain group.
export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    name: 'Regulatory Intelligence',
    description: 'Understand and translate changing regulation into the rules and taxonomies the product runs on.',
    capabilities: [
      {
        id: 'regulatory-monitoring',
        group: 'Regulatory Intelligence',
        name: 'Regulatory Monitoring',
        type: 'Core',
        importance: 5,
        description: 'Tracking regulatory change across markets and regimes before it lands.',
        outcome: 'Clients are never surprised by a rule change.',
        people: ['Regulatory analysts', 'Legal counsel', 'Market intelligence'],
        process: ['Change scanning and triage', 'Regulatory horizon reviews'],
        technology: ['Regulatory news feeds', 'Change-intake tooling'],
      },
      {
        id: 'regulatory-interpretation',
        group: 'Regulatory Intelligence',
        name: 'Regulatory Interpretation',
        type: 'Core',
        importance: 5,
        description: 'Translating regulations and directives into actionable reporting rules.',
        outcome: 'Rules that map a regulation to a client’s exact reporting obligations.',
        people: ['Regulatory SMEs', 'Domain analysts'],
        process: ['Rule interpretation', 'Peer review and sign-off'],
        technology: ['Rule authoring and versioning'],
      },
      {
        id: 'taxonomy-management',
        group: 'Regulatory Intelligence',
        name: 'Taxonomy Management',
        type: 'Core',
        importance: 4,
        description: 'Maintaining XBRL taxonomies, mappings, and filing rules.',
        outcome: 'A single, current, governed taxonomy for every supported regime.',
        people: ['Taxonomy specialists', 'Data analysts'],
        process: ['Taxonomy change control', 'Mapping review'],
        technology: ['Taxonomy repository', 'Validation tooling'],
      },
    ],
  },
  {
    name: 'Platform Engineering',
    description: 'Build and operate the product that processes client regulatory data.',
    capabilities: [
      {
        id: 'product-development',
        group: 'Platform Engineering',
        name: 'Product Development',
        type: 'Core',
        importance: 4,
        description: 'Designing and building product features that meet client needs.',
        outcome: 'A product that ships on time and matches client expectations.',
        people: ['Engineers', 'Product managers', 'Designers'],
        process: ['Discovery to delivery', 'Roadmap and prioritization'],
        technology: ['Engineering platform', 'Delivery automation'],
      },
      {
        id: 'data-engineering',
        group: 'Platform Engineering',
        name: 'Data Engineering & Integrity',
        type: 'Core',
        importance: 5,
        description: 'Moving, cleaning, and governing the data that feeds every report.',
        outcome: 'Accurate, complete, traceable data in every client report.',
        people: ['Data engineers', 'Data stewards'],
        process: ['Pipeline and lineage', 'Data-quality controls'],
        technology: ['Data platform', 'Lineage and catalog tooling'],
      },
      {
        id: 'platform-operations',
        group: 'Platform Engineering',
        name: 'Platform Operations & Security',
        type: 'Enabling',
        importance: 4,
        description: 'Keeping the platform available, observable, and secure.',
        outcome: 'A reliable, secure platform clients can depend on.',
        people: ['SREs', 'Security engineers'],
        process: ['Incident response', 'Security and access controls'],
        technology: ['Observability', 'Cloud and security tooling'],
      },
      {
        id: 'quality-engineering',
        group: 'Platform Engineering',
        name: 'Quality Engineering',
        type: 'Enabling',
        importance: 3,
        description: 'Automating tests to catch defects before they reach clients.',
        outcome: 'Fewer defects and faster, safer releases.',
        people: ['QA engineers', 'Developers'],
        process: ['Test strategy', 'Continuous verification'],
        technology: ['Test automation', 'CI/CD'],
      },
      {
        id: 'ai-automation',
        group: 'Platform Engineering',
        name: 'AI & Automation',
        type: 'Future',
        importance: 4,
        description: 'Applying AI to accelerate rule interpretation and detect anomalies.',
        outcome: 'Faster rule-to-report time and proactive anomaly detection.',
        people: ['ML engineers', 'Domain experts'],
        process: ['Model lifecycle and review', 'AI governance'],
        technology: ['ML platform', 'Model monitoring'],
      },
    ],
  },
  {
    name: 'Client Delivery',
    description: 'Deliver the product and ensure clients realize its value.',
    capabilities: [
      {
        id: 'client-implementation',
        group: 'Client Delivery',
        name: 'Client Implementation',
        type: 'Core',
        importance: 4,
        description: 'Onboarding clients and configuring the product to their reporting needs.',
        outcome: 'Clients go live quickly and correctly.',
        people: ['Implementation consultants', 'Project managers'],
        process: ['Onboarding playbooks', 'Migration'],
        technology: ['Configuration tooling', 'Migration scripts'],
      },
      {
        id: 'customer-success',
        group: 'Client Delivery',
        name: 'Customer Success & Support',
        type: 'Core',
        importance: 4,
        description: 'Driving adoption, retention, and expansion across the client base.',
        outcome: 'High retention and expansion revenue.',
        people: ['CSMs', 'Support engineers'],
        process: ['Health scoring', 'Adoption and escalation'],
        technology: ['CS platform', 'Support tooling'],
      },
      {
        id: 'consulting-advisory',
        group: 'Client Delivery',
        name: 'Consulting & Advisory',
        type: 'Future',
        importance: 3,
        description: 'Higher-value advisory services on top of the product.',
        outcome: 'Expanded, stickier client relationships and new revenue.',
        people: ['Consultants', 'Regulatory SMEs'],
        process: ['Advisory engagement model', 'Thought leadership'],
        technology: ['Advisory assets', 'Knowledge base'],
      },
    ],
  },
  {
    name: 'Go-to-Market',
    description: 'Acquire and grow the client base.',
    capabilities: [
      {
        id: 'enterprise-sales',
        group: 'Go-to-Market',
        name: 'Enterprise Sales',
        type: 'Core',
        importance: 5,
        description: 'Winning and expanding complex B2B enterprise deals.',
        outcome: 'Predictable new and expansion revenue.',
        people: ['Account executives', 'Pre-sales engineers'],
        process: ['Pipeline and forecasting', 'Deal reviews'],
        technology: ['CRM', 'Sales enablement'],
      },
      {
        id: 'marketing-demand',
        group: 'Go-to-Market',
        name: 'Marketing & Demand Generation',
        type: 'Enabling',
        importance: 3,
        description: 'Building awareness and a qualified pipeline.',
        outcome: 'A steady flow of qualified opportunities.',
        people: ['Marketers', 'Product marketers'],
        process: ['Campaign and content', 'Lead management'],
        technology: ['Marketing automation', 'Analytics'],
      },
      {
        id: 'partnerships',
        group: 'Go-to-Market',
        name: 'Partnerships & Alliances',
        type: 'Future',
        importance: 3,
        description: 'Partner channels that extend reach into new markets.',
        outcome: 'New routes to market beyond direct sales.',
        people: ['Partnership managers', 'BD team'],
        process: ['Partner program', 'Co-selling'],
        technology: ['Partner portal', 'Integration tooling'],
      },
    ],
  },
  {
    name: 'Run the Business',
    description: 'The corporate backbone that keeps RegulaTech operating.',
    capabilities: [
      {
        id: 'financial-management',
        group: 'Run the Business',
        name: 'Financial Management',
        type: 'Enabling',
        importance: 3,
        description: 'Planning, budgeting, and reporting the financial health of the business.',
        outcome: 'Sound financial planning and investor confidence.',
        people: ['Finance team', 'FP&A'],
        process: ['Planning and forecasting', 'Close and reporting'],
        technology: ['ERP', 'Planning tooling'],
      },
      {
        id: 'people-talent',
        group: 'Run the Business',
        name: 'People & Talent',
        type: 'Enabling',
        importance: 4,
        description: 'Attracting, developing, and retaining the people the architecture says are needed.',
        outcome: 'The right people in the right roles at the right time.',
        people: ['People team', 'Managers'],
        process: ['Hiring and onboarding', 'Development and retention'],
        technology: ['HRIS', 'Talent tooling'],
      },
      {
        id: 'governance-risk',
        group: 'Run the Business',
        name: 'Governance, Risk & Compliance',
        type: 'Enabling',
        importance: 4,
        description: 'Keeping the business, and its own practices, within risk and compliance guardrails.',
        outcome: 'A well-governed, low-surprise operating environment.',
        people: ['Legal', 'Compliance', 'Risk'],
        process: ['Risk and control framework', 'Policy governance'],
        technology: ['GRC tooling', 'Audit trail'],
      },
    ],
  },
];

export const ALL_CAPABILITIES: Capability[] = CAPABILITY_GROUPS.flatMap((g) => g.capabilities);

// The eight capability domains — a domain lens for slicing the map. RegulaTech
// organizes its map by value-chain group, but every capability sits in one or
// more of these domains.
export const CAPABILITY_DOMAINS = [
  'Product',
  'Regulatory',
  'Consulting',
  'Technology',
  'Customer',
  'Leadership',
  'Delivery',
  'Commercial',
] as const;

export const CAPABILITY_DOMAINS_NOTE =
  'Capabilities can be sliced by domain — Product, Regulatory, Consulting, Technology, Customer, Leadership, Delivery, and Commercial. RegulaTech groups its map by value chain (Regulatory Intelligence, Platform Engineering, Client Delivery, Go-to-Market, Run the Business), but each capability maps onto these domains, and the domain lens keeps the map aligned to strategy rather than the org chart.';

export const CAPABILITY_COMPONENT_NOTE =
  'A capability is not a single skill or a single process — it is the combination of people, process, and technology that repeatedly produces an outcome. Remove any one and the capability fails.';

export const CAPABILITY_TYPES_NOTE = [
  { type: 'Core', meaning: 'Differentiating — creates competitive advantage and client value.' },
  { type: 'Enabling', meaning: 'Table stakes — necessary to operate but not a differentiator.' },
  { type: 'Future', meaning: 'Emerging — strategically important for where the business is going.' },
];

export const CAPABILITY_CONCEPTS: Concept[] = [
  {
    id: 'capability-architecture',
    term: 'Capability Architecture',
    short: 'The map of organizational abilities — people + process + technology — that produce business outcomes.',
    what: 'A structured model of the organizational capabilities (combinations of people, process, and technology) required to deliver strategy, grouped into value-chain groups and tagged as Core, Enabling, or Future.',
    why: 'Skills and competencies are individual; capabilities are institutional. The capability map shows whether the organization — not just individuals — can deliver its outcomes, and where it cannot.',
    when: 'After role mapping, when you need to lift the view from individual roles to what the organization as a whole can do.',
    inputs: ['Business strategy and value chain', 'Role profiles', 'Skills taxonomy', 'Current-state audit'],
    how: ['Decompose strategy into value-chain groups', 'Identify capabilities per group', 'Define each capability’s people, process, and technology', 'Classify Core / Enabling / Future', 'Assess maturity and gaps'],
    output: 'A capability map — groups and capabilities with outcomes and component parts, ready for maturity assessment.',
    who: ['Business leaders', 'HR', 'Function heads', 'Architecture teams'],
    decisions: ['Which capabilities are core vs enabling', 'Where to invest', 'What to build vs buy', 'How to organize around capabilities'],
    enablesNext: 'Capability gap analysis, learning and workforce investment, and organizational design.',
    mistakes: ['Confusing capabilities with skills or processes', 'Listing every activity as a capability with no outcome', 'Ignoring the people-process-technology mix', 'No connection to strategy or value chain'],
  },
];

export const CAPABILITY_SCENARIOS: Scenario[] = [
  {
    id: 'cap-s1',
    prompt: '“We need better analysts” is raised as a capability gap. Why is that not a capability statement?',
    options: [
      { label: 'It is an individual skill need, not an organizational ability.', correct: true, feedback: 'Correct. A capability combines people, process, and technology; “better analysts” only addresses people.' },
      { label: 'Analysts are not important.', correct: false, feedback: 'Analysts matter — but capability is about the whole system, not just individuals.' },
      { label: 'It is a process problem.', correct: false, feedback: 'It is not just process — it fails to name the outcome or the components.' },
    ],
  },
  {
    id: 'cap-s2',
    prompt: 'RegulaTech has world-class data engineers but client reports still ship with errors. What is missing?',
    options: [
      { label: 'The capability — people alone cannot produce the outcome without the right process and technology.', correct: true, feedback: 'Correct. Data integrity is a capability; skilled people are only one of three components.' },
      { label: 'Nothing — the engineers are enough.', correct: false, feedback: 'Skilled people without process and technology will not reliably produce the outcome.' },
      { label: 'More engineers.', correct: false, feedback: 'Adding people does not fix a missing process or technology component.' },
    ],
  },
  {
    id: 'cap-s3',
    prompt: 'Which capability type should “Regulatory Interpretation” be for RegulaTech?',
    options: [
      { label: 'Core — it differentiates the product and creates client value.', correct: true, feedback: 'Correct. Interpreting regulation is central to RegulaTech’s value proposition.' },
      { label: 'Enabling — it is just table stakes.', correct: false, feedback: 'For a regulatory-reporting company, interpretation is a differentiator, not a hygiene factor.' },
      { label: 'Future — it is not needed yet.', correct: false, feedback: 'Interpretation is core today, not a future capability.' },
    ],
  },
  {
    id: 'cap-s4',
    prompt: 'What are the three components every capability combines?',
    options: [
      { label: 'People, process, technology', correct: true, feedback: 'Correct. Remove any one and the capability cannot reliably produce its outcome.' },
      { label: 'Skills, competencies, jobs', correct: false, feedback: 'Those are individual-level concepts, not the components of an organizational capability.' },
      { label: 'Strategy, structure, culture', correct: false, feedback: 'Those matter, but the canonical capability components are people, process, and technology.' },
    ],
  },
  {
    id: 'cap-s5',
    prompt: 'Why distinguish Core from Enabling capabilities?',
    options: [
      { label: 'To direct investment — core capabilities deserve build/outperform attention; enabling ones just need adequacy.', correct: true, feedback: 'Correct. The classification is an investment lens, not just a label.' },
      { label: 'To decide which capabilities to delete.', correct: false, feedback: 'Enabling capabilities still matter — they are table stakes, not candidates for removal.' },
      { label: 'To satisfy auditors.', correct: false, feedback: 'The classification drives strategy and investment, not compliance.' },
    ],
  },
];

export const CAPABILITY_QUIZ: QuizQuestion[] = [
  {
    id: 'cap-q1',
    question: 'A Capability is best defined as…',
    options: [
      'A specific learned ability',
      'An organizational ability to consistently produce a desired business outcome',
      'A combination of knowledge, behavior, and ability',
      'A documented process',
    ],
    correctIndex: 1,
    explanation: 'A capability is organizational — it combines people, process, and technology to produce an outcome.',
  },
  {
    id: 'cap-q2',
    question: 'Which are the three components of a capability?',
    options: [
      'Strategy, structure, culture',
      'People, process, technology',
      'Skills, competencies, jobs',
      'Goals, roles, rewards',
    ],
    correctIndex: 1,
    explanation: 'Capabilities combine people, process, and technology.',
  },
  {
    id: 'cap-q3',
    question: 'A Core capability is one that…',
    options: [
      'Is table stakes',
      'Differentiates the business and creates client value',
      'Will matter in the future',
      'Costs the most',
    ],
    correctIndex: 1,
    explanation: 'Core capabilities differentiate; Enabling are table stakes; Future are emerging.',
  },
  {
    id: 'cap-q4',
    question: 'Why does “we need better analysts” fail as a capability statement?',
    options: [
      'It is too long',
      'It addresses only people, not the full people-process-technology system',
      'Analysts do not matter',
      'It is already a capability',
    ],
    correctIndex: 1,
    explanation: 'A capability names an outcome and its components, not a single people need.',
  },
  {
    id: 'cap-q5',
    question: 'The capability map should be derived from…',
    options: [
      'A competitor’s organization chart',
      'Business strategy and the value chain',
      'The current org chart',
      'A list of every activity',
    ],
    correctIndex: 1,
    explanation: 'Capabilities trace to strategy and the value chain, not to today’s org chart.',
  },
  {
    id: 'cap-q6',
    question: 'Which is the correct order from individual to organizational?',
    options: [
      'Skill → Competency → Capability',
      'Capability → Competency → Skill',
      'Competency → Capability → Skill',
      'Skill → Capability → Competency',
    ],
    correctIndex: 0,
    explanation: 'Skills and competencies are individual; capabilities are organizational, sitting above them.',
  },
];

export interface CapabilityDraftEntry {
  name: string;
  outcome: string;
  type: CapabilityType;
  people: string[];
  process: string[];
  technology: string[];
}

export interface CapabilityDraft {
  capabilities: CapabilityDraftEntry[];
}

export function emptyCapabilityDraft(): CapabilityDraft {
  return { capabilities: [] };
}

export function readCapabilityDraft(data: unknown): CapabilityDraft {
  if (!data || typeof data !== 'object') return emptyCapabilityDraft();
  const d = data as Partial<CapabilityDraft>;
  return { capabilities: Array.isArray(d.capabilities) ? d.capabilities : [] };
}
