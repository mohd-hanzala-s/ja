// The canonical fictional organization. Used consistently across every stage of
// the academy — never invent a different company in later prompts.

export type OrgGroup = 'Business & Product' | 'Customer' | 'Corporate';

export interface OrgFunction {
  id: string;
  name: string;
  group: OrgGroup;
  purpose: string;
  exampleTeams: string[];
}

export interface OrgPainPoint {
  id: string;
  category: string; // matches a "what to assess" dimension in Stage 2
  headline: string;
  detail: string;
}

export const FICTIONAL_ORG = {
  name: 'RegulaTech',
  sector: 'RegTech / enterprise SaaS for banking',
  founded: 2017,
  size: '~420 employees',
  headquarters: 'London, with hubs in Amsterdam and a small US sales office',
  geography: ['UK', 'Netherlands', 'Germany', 'France', 'Nordics', 'US (sales only)'],
  deliveryModel:
    'Cloud SaaS with an on-premises option for regulated banks; hybrid implementation through partners plus an in-house consulting practice.',
  businessModel:
    'B2B enterprise software subscriptions plus professional services (consulting, implementation, support, training).',
  revenueStreams: [
    'Recurring SaaS subscriptions',
    'Implementation & onboarding fees',
    'Consulting services',
    'Support & premium SLAs',
    'Training & certification',
  ],
  customerSegments: [
    'Tier-1 and Tier-2 banks',
    'Asset managers',
    'Payment institutions',
    'Insurers',
  ],
  productLines: [
    'Regulatory Reporting platform (core)',
    'Banking Technology integrations and APIs',
    'Enterprise SaaS data & analytics suite',
  ],
  strategicPriorities: [
    'Expand from regulatory reporting into broader banking-technology SaaS',
    'Deepen data & analytics capability',
    'Grow recurring revenue as a share of total',
    'Reduce implementation time',
    'Enter new geographies',
  ],
  futureCapabilities: [
    'Regulatory Analytics — turning regulatory data into client insight',
    'Scalable client onboarding',
    'Machine-augmented reporting',
    'Banking-technology platform play',
  ],
  functions: [
    {
      id: 'product',
      name: 'Product Management',
      group: 'Business & Product',
      purpose: 'Own the product vision, roadmap, and prioritization across the three product lines.',
      exampleTeams: ['Regulatory Reporting', 'Data & Analytics suite', 'Banking integrations'],
    },
    {
      id: 'engineering',
      name: 'Engineering',
      group: 'Business & Product',
      purpose: 'Design, build, and operate the platform and integrations.',
      exampleTeams: ['Platform', 'Integrations', 'QA', 'Infrastructure', 'Security'],
    },
    {
      id: 'data',
      name: 'Data & Analytics',
      group: 'Business & Product',
      purpose: 'Data engineering, analytics, and the emerging regulatory-analytics capability.',
      exampleTeams: ['Data engineering', 'Analytics', 'Data science'],
    },
    {
      id: 'regulatory-reporting',
      name: 'Regulatory Reporting',
      group: 'Business & Product',
      purpose: 'Domain expertise in regulatory regimes — the subject-matter core of the product.',
      exampleTeams: ['Regulatory SMEs', 'Taxonomy & rules', 'XBRL'],
    },
    {
      id: 'sales',
      name: 'Sales',
      group: 'Customer',
      purpose: 'Acquire new logos and expand existing accounts.',
      exampleTeams: ['Enterprise sales', 'Account management'],
    },
    {
      id: 'pre-sales',
      name: 'Pre-Sales',
      group: 'Customer',
      purpose: 'Solution engineering, demonstrations, and proposals.',
      exampleTeams: ['Solutions engineers', 'Bid & proposals'],
    },
    {
      id: 'consulting',
      name: 'Consulting',
      group: 'Customer',
      purpose: 'Advisory and transformation services sold alongside the platform.',
      exampleTeams: ['Regulatory advisory', 'Operating-model advisory'],
    },
    {
      id: 'implementation',
      name: 'Implementation',
      group: 'Customer',
      purpose: 'Configure, migrate, and launch the platform for clients.',
      exampleTeams: ['Onboarding', 'Migration', 'Configuration'],
    },
    {
      id: 'customer-success',
      name: 'Customer Success',
      group: 'Customer',
      purpose: 'Drive adoption, retention, and expansion post-launch.',
      exampleTeams: ['CSMs', 'Renewals'],
    },
    {
      id: 'support',
      name: 'Support',
      group: 'Customer',
      purpose: 'Resolve incidents and service requests.',
      exampleTeams: ['L1 support', 'L2 support'],
    },
    {
      id: 'finance',
      name: 'Finance',
      group: 'Corporate',
      purpose: 'FP&A, accounting, and commercial finance.',
      exampleTeams: ['FP&A', 'Accounting', 'Commercial finance'],
    },
    {
      id: 'hr',
      name: 'HR',
      group: 'Corporate',
      purpose: 'People operations, talent acquisition, and people partnering.',
      exampleTeams: ['People ops', 'Talent acquisition', 'People partners'],
    },
    {
      id: 'legal',
      name: 'Legal',
      group: 'Corporate',
      purpose: 'Contracts, compliance, and regulatory affairs.',
      exampleTeams: ['Commercial legal', 'Compliance'],
    },
    {
      id: 'marketing',
      name: 'Marketing',
      group: 'Corporate',
      purpose: 'Brand, demand generation, and product marketing.',
      exampleTeams: ['Demand gen', 'Product marketing', 'Brand'],
    },
    {
      id: 'operations',
      name: 'Operations',
      group: 'Corporate',
      purpose: 'Business operations, IT, and facilities.',
      exampleTeams: ['Biz ops', 'IT', 'Workplace'],
    },
    {
      id: 'procurement',
      name: 'Procurement',
      group: 'Corporate',
      purpose: 'Vendor management and purchasing.',
      exampleTeams: ['Vendor management', 'Purchasing'],
    },
  ] as OrgFunction[],
} as const;

// The current-state pain points discovered during the audit (Stage 2). These are
// the "messy reality" the learner must diagnose before any framework is built.
export const CURRENT_STATE_PAIN_POINTS: OrgPainPoint[] = [
  {
    id: 'duplicate-roles',
    category: 'Duplicate roles',
    headline: 'Three titles, one job',
    detail:
      '“Product Manager”, “Product Owner”, and “Solution Manager” are used interchangeably across teams for substantially the same work.',
  },
  {
    id: 'inconsistent-titles',
    category: 'Inconsistent titles',
    headline: '38 titles for six jobs',
    detail:
      'Titles were invented at hire time. “Specialist”, “Lead”, and “Senior” mean something different in every team.',
  },
  {
    id: 'role-overlap',
    category: 'Role overlap',
    headline: 'Consulting vs Implementation blur',
    detail:
      'Consulting and Implementation both configure the platform, but no one owns the boundary between advisory and delivery.',
  },
  {
    id: 'undefined-responsibilities',
    category: 'Undefined responsibilities',
    headline: 'Support vs Customer Success',
    detail:
      'Post-launch ownership is unclear: Support fixes defects, Customer Success chases adoption, and neither owns first response.',
  },
  {
    id: 'level-inconsistencies',
    category: 'Level inconsistencies',
    headline: '“Lead” means two things',
    detail:
      'In Engineering, “Lead” is a people manager. In Sales, “Lead” is a senior individual contributor. Expectations are misaligned.',
  },
  {
    id: 'career-bottlenecks',
    category: 'Career bottlenecks',
    headline: 'Manage or leave',
    detail:
      'Engineers have no senior technical path, so high performers become (often reluctant) managers or leave.',
  },
  {
    id: 'skill-gaps',
    category: 'Skill & capability gaps',
    headline: 'Thin regulatory analytics',
    detail:
      'The strategic “Regulatory Analytics” capability has no dedicated team — data science and regulatory expertise live in different silos.',
  },
  {
    id: 'comp-inconsistencies',
    category: 'Compensation inconsistencies',
    headline: 'Pay set case-by-case',
    detail:
      'Compensation was negotiated one hire at a time, so people doing similar work sit at very different pay points.',
  },
  {
    id: 'span-of-control',
    category: 'Span of control',
    headline: '2 reports or 15',
    detail:
      'Some managers have two direct reports; others have fifteen. Nobody has defined a target span of control.',
  },
  {
    id: 'org-layers',
    category: 'Org layers',
    headline: 'Up to eight layers',
    detail:
      'A few functions run eight levels deep from front-line to executive, slowing decisions and flattening accountability.',
  },
  {
    id: 'critical-roles',
    category: 'Critical & hard-to-fill roles',
    headline: 'Head of Regulatory Analytics unfilled',
    detail:
      'A role that combines data science and regulatory expertise has been open for six months, blocking the top strategic priority.',
  },
  {
    id: 'future-capabilities',
    category: 'Future capability requirements',
    headline: 'No roadmap to future capability',
    detail:
      'There is no plan to build the future capabilities the strategy demands — skills are hired reactively, not developed.',
  },
];
