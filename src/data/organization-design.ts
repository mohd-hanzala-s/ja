import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';
import type { DecisionChoice } from './decision-tool';

// Stage 4 (Organization Design). The bridge between the current-state audit and
// the Job Architecture spine: how functions, spans of control, layers, and
// decision rights are designed so the operating model can deliver strategy.
// Grounded in research/05-learning-employee-experience-od.md (OD) and
// research/01-job-architecture-evaluation.md (structure → job architecture).

export const ORG_DESIGN_STEPS = [
  { number: 1, title: 'Confirm strategy and operating model', description: 'Re-anchor the design to the business intent and the delivery model it requires.' },
  { number: 2, title: 'Group work into functions', description: 'Cluster related work into functions with clear purpose and boundaries.' },
  { number: 3, title: 'Define spans of control', description: 'Set target spans for managers so work is neither micro-managed nor under-managed.' },
  { number: 4, title: 'Set the number of layers', description: 'Right-size the hierarchy from front-line to executive for speed and accountability.' },
  { number: 5, title: 'Assign decision rights', description: 'Give each structural decision a single owner — who decides what about the structure.' },
  { number: 6, title: 'Validate and hand off', description: 'Confirm the design with leaders, then hand it to Job Architecture as its input.' },
] as const;

export const ORG_DESIGN_CONCEPTS: Concept[] = [
  {
    id: 'organization-design',
    term: 'Organization Design',
    short: 'Structuring functions, spans of control, layers, and decision rights to deliver the operating model.',
    what: 'The deliberate arrangement of an organization — how work is grouped into functions, how many people report to each manager (span of control), how many layers sit between front-line and executive, and who holds which decision rights — so the operating model can deliver the strategy.',
    why: 'A people architecture is built on top of a structure. If functions, spans, and layers are wrong, the job architecture inherits the confusion — duplicated roles, unclear accountability, and slow decisions.',
    when: 'After discovery and the current-state audit, and before job architecture — the structure is the input the spine consumes.',
    inputs: ['Business strategy and operating model', 'Current-state audit (functions, spans, layers, pain points)', 'Design principles from discovery'],
    how: ['Confirm strategy and operating model', 'Group work into functions', 'Define spans of control', 'Set the number of layers', 'Assign decision rights', 'Validate and hand off'],
    output: 'A target operating structure: functions with boundaries, span and layer targets, and decision rights — ready to feed the job catalogue.',
    who: ['Executive sponsor', 'Business leaders', 'OD / HR', 'Functional SMEs'],
    decisions: ['How to group work', 'What span of control to target', 'How many layers to run', 'Who decides what about structure'],
    enablesNext: 'Job Architecture — families, sub-families, jobs, and levels are built on this structure.',
    mistakes: ['Designing the org chart without the operating model', 'Ignoring span-of-control and layer problems found in the audit', 'Assigning decision rights vaguely so ownership diffuses', 'Skipping validation with business leaders'],
  },
  {
    id: 'spans-and-layers',
    term: 'Spans & Layers',
    short: 'How many people each manager leads, and how many levels separate front-line from executive.',
    what: 'Span of control is the number of direct reports a manager leads; layers is the number of management levels from front-line to the executive. Together they set how flat or deep the organization is and how fast decisions and accountability move.',
    why: 'Too-wide spans mean under-managed teams; too-narrow spans mean over-managed ones and bloated layers. RegulaTech runs from two to fifteen direct reports and up to eight layers — a structural cause of its inconsistency.',
    when: 'During organization design, right after the audit exposes the actual spans and layers, and before levels are formalized in job architecture.',
    inputs: ['Current spans and layers from the audit', 'Work complexity (managerial vs technical)', 'Delivery model'],
    how: ['Map actual spans and layers per function', 'Set target ranges by work type', 'Flatten where layers add no value', 'Re-balance overloaded and underloaded managers'],
    output: 'Target span ranges and a layer model (e.g., 4–6 layers) applied across functions.',
    who: ['Executive sponsor', 'Business leaders', 'Managers', 'OD / HR'],
    decisions: ['How flat to run', 'Where to consolidate layers', 'Which managers to re-balance'],
    enablesNext: 'Job levels — the layer model becomes the level framework the job architecture formalizes.',
    mistakes: ['One span fits all work types', 'Counting layers without accountability', 'Flattening to save cost while ignoring capability', 'Leaving spans and layers untouched because "it is too political"'],
  },
];

export const ORG_DESIGN_SCENARIOS: Scenario[] = [
  {
    id: 'od-s1',
    prompt: 'One manager at RegulaTech has two direct reports; another has fifteen. What is the right way to think about span of control?',
    options: [
      { label: 'One number for everyone.', correct: false, feedback: 'Span depends on work type — managerial, technical, and transactional work need different ranges.' },
      { label: 'Target ranges by work type, then re-balance outliers.', correct: true, feedback: 'Correct. Set ranges by work complexity and re-balance the outliers the audit exposed.' },
      { label: 'Always maximize span to cut managers.', correct: false, feedback: 'Maximizing span to save cost under-manages teams and hides capability gaps.' },
    ],
  },
  {
    id: 'od-s2',
    prompt: 'A function runs eight layers from front-line to executive. Why does that matter for the architecture?',
    options: [
      { label: 'It slows decisions and flattens accountability.', correct: true, feedback: 'Correct. Every extra layer adds a hand-off and dilutes accountability — the layer model becomes the level framework.' },
      { label: 'More layers always mean better quality.', correct: false, feedback: 'Layers add hand-offs and cost; quality comes from clear accountability, not depth.' },
      { label: 'Layers are unrelated to job levels.', correct: false, feedback: 'The layer model is exactly what the job architecture formalizes into levels.' },
    ],
  },
  {
    id: 'od-s3',
    prompt: 'Consulting and Implementation both configure the platform. How should the function boundary be drawn?',
    options: [
      { label: 'Merge them to simplify.', correct: false, feedback: 'Merging hides the advisory-vs-delivery distinction the business needs; the boundary is about purpose and economics, not convenience.' },
      { label: 'Keep them separate and assign clear decision rights for the boundary.', correct: true, feedback: 'Correct. Keep distinct purposes, then define who owns the boundary between advisory and delivery.' },
      { label: 'Let each team decide case by case.', correct: false, feedback: 'Case-by-case ownership diffuses accountability — the audit already flagged this blur.' },
    ],
  },
  {
    id: 'od-s4',
    prompt: 'The executive sponsor asks for an org chart before any operating-model discussion. What do you do?',
    options: [
      { label: 'Produce the org chart immediately.', correct: false, feedback: 'A chart without the operating model recreates the current confusion — boxes with no purpose.' },
      { label: 'Anchor to strategy and operating model first, then design the structure.', correct: true, feedback: 'Correct. Structure follows the operating model, which follows strategy — otherwise the design answers the wrong question.' },
      { label: 'Skip structure and go straight to titles.', correct: false, feedback: 'Skipping structure entirely leaves the job architecture with nothing to build on.' },
    ],
  },
  {
    id: 'od-s5',
    prompt: 'After organization design, what is the immediate next input the Job Architecture stage needs?',
    options: [
      { label: 'The validated function structure, spans, and layers.', correct: true, feedback: 'Correct. Job architecture builds families, sub-families, jobs, and levels on top of the structure.' },
      { label: 'A list of job titles.', correct: false, feedback: 'Titles come later; the spine needs the structure first, then jobs are grouped and leveled.' },
      { label: 'A compensation benchmark.', correct: false, feedback: 'Compensation is downstream of evaluation — not an input to organization design.' },
    ],
  },
];

export const ORG_DESIGN_QUIZ: QuizQuestion[] = [
  {
    id: 'od-q1',
    question: 'Organization design is best described as…',
    options: [
      'Drawing the org chart',
      'Structuring functions, spans, layers, and decision rights to deliver the operating model',
      'Writing job descriptions',
      'Choosing titles',
    ],
    correctIndex: 1,
    explanation: 'Organization design arranges how work is grouped and governed so the operating model can deliver strategy.',
  },
  {
    id: 'od-q2',
    question: 'Span of control is…',
    options: [
      'The number of direct reports a manager leads',
      'The number of layers in the hierarchy',
      'The number of functions',
      'The budget a manager controls',
    ],
    correctIndex: 0,
    explanation: 'Span of control is the number of direct reports; layers is a separate concept — levels from front-line to executive.',
  },
  {
    id: 'od-q3',
    question: 'Why does the number of layers matter to Job Architecture?',
    options: [
      'It does not matter',
      'The layer model becomes the level framework the spine formalizes',
      'Layers determine pay',
      'Layers replace job families',
    ],
    correctIndex: 1,
    explanation: 'The layer model (how many levels of work exist) is what job architecture turns into standardized job levels.',
  },
  {
    id: 'od-q4',
    question: 'The correct design sequence is…',
    options: [
      'Titles → functions → strategy',
      'Strategy → operating model → organization design → job architecture',
      'Org chart → strategy → job architecture',
      'Compensation → structure → strategy',
    ],
    correctIndex: 1,
    explanation: 'Structure follows the operating model, which follows strategy — then job architecture builds on the structure.',
  },
  {
    id: 'od-q5',
    question: 'A single Accountable per structural decision is important because…',
    options: [
      'Diffused ownership means no ownership',
      'More owners make faster decisions',
      'Decisions should be collective',
      'Accountability is optional',
    ],
    correctIndex: 0,
    explanation: 'Every structural decision needs one owner; otherwise the decision does not resolve.',
  },
  {
    id: 'od-q6',
    question: 'Which is a common mistake in organization design?',
    options: [
      'Designing from the operating model',
      'Setting span ranges by work type',
      'Designing the org chart without the operating model',
      'Validating with business leaders',
    ],
    correctIndex: 2,
    explanation: 'Designing boxes without the operating model recreates the current confusion rather than fixing it.',
  },
];

// The Apply phase: the practitioner makes RegulaTech's organization-design
// decisions, then reveals the recommendation and its rationale.
export const ORG_DESIGN_DECISIONS: DecisionChoice[] = [
  {
    id: 'grouping',
    title: 'Group work into functions',
    description: 'Consulting and Implementation both configure the platform. How do you resolve the blur between advisory and delivery?',
    options: ['Merge them into one function', 'Keep them separate and assign decision rights for the boundary', 'Leave the boundary undefined'],
    recommendedIndex: 1,
    rationale: 'Advisory and delivery serve different purposes and economics. Keep distinct functions and define who owns the boundary — merging hides the distinction the business needs.',
  },
  {
    id: 'span',
    title: 'Set target spans of control',
    description: 'RegulaTech spans range from 2 to 15 direct reports. What is the right target approach?',
    options: ['One fixed number for every manager', 'Target ranges by work type, then re-balance outliers', 'Maximize every span to reduce manager count'],
    recommendedIndex: 1,
    rationale: 'Span depends on work complexity. Set ranges by work type (managerial, technical, transactional) and re-balance the outliers the audit exposed.',
  },
  {
    id: 'layers',
    title: 'Right-size the layers',
    description: 'Some functions run eight layers deep. What is the layer model to design toward?',
    options: ['Keep eight layers for consistency', 'Consolidate to a 4–6 layer model with clear accountability per layer', 'Add a layer for oversight'],
    recommendedIndex: 1,
    rationale: 'Every extra layer adds a hand-off and dilutes accountability. Consolidate to 4–6 layers and give each layer a clear accountability that the job levels will formalize.',
  },
  {
    id: 'decision-rights',
    title: 'Assign decision rights',
    description: 'Who should hold a single Accountable for changes to the function structure?',
    options: ['Every leader equally', 'A single Accountable (executive sponsor) with leaders Consulted', 'The HR team alone'],
    recommendedIndex: 1,
    rationale: 'One owner per structural change, with leaders consulted. Diffused ownership is why the current structure drifted into inconsistency.',
  },
  {
    id: 'handoff',
    title: 'Hand off to Job Architecture',
    description: 'What is the correct hand-off to the Job Architecture stage?',
    options: ['A validated function structure with spans, layers, and decision rights', 'A list of preferred job titles', 'A compensation benchmark'],
    recommendedIndex: 0,
    rationale: 'Job Architecture consumes the validated structure — it groups jobs into families and levels on top of the functions, spans, and layers you just designed.',
  },
];
