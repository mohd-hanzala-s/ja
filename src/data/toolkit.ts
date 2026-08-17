import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';
import type { DecisionChoice } from './decision-tool';

// Stage 24 (Toolkit). The consulting toolkit — the playbook, templates, cheat
// sheets, and sample documents a practitioner actually uses. Grounded in
// research/08-execution-sample-documents.md and docs/sample-documents/ (nine
// original illustrative templates; none reproduce proprietary scoring tables).

// The playbook: what each methodology phase actually produces and how.
export const PLAYBOOK_STEPS = [
  { phase: 'DISCOVER', output: 'Strategy map + stakeholder map + business implications', how: 'Interview leaders, translate strategy into people implications, and frame the case for change.' },
  { phase: 'DIAGNOSE', output: 'Current-state audit + pain-point register', how: 'Inventory jobs, levels, and titles; expose duplicates, gaps, and risks.' },
  { phase: 'DESIGN', output: 'Job catalogue, levels, tracks, competency and skills models', how: 'Build the spine in sequence — job architecture before the frameworks that hang off it.' },
  { phase: 'VALIDATE', output: 'Validated drafts with SME and leader sign-off', how: 'Co-create with SMEs and business leaders; confirm before finalizing.' },
  { phase: 'IMPLEMENT', output: 'Governance charter + change plan + system config', how: 'Deploy with decision rights, a change-request path, and a change plan.' },
  { phase: 'ADOPT', output: 'Adoption plan + training + usage metrics', how: 'Explain the why, pilot small, train, and measure real usage.' },
  { phase: 'GOVERN', output: 'Standing cadence + versioned change log', how: 'Run the review cadence, route changes, and keep data clean.' },
  { phase: 'IMPROVE', output: 'Metrics + baselines + targets + improvement backlog', how: 'Measure outcomes against baselines and targets; iterate.' },
] as const;

// The toolkit: which template or cheat sheet belongs with which phase.
export const TOOLKIT_TOOL_CHOICES: DecisionChoice[] = [
  {
    id: 'discover',
    title: 'DISCOVER — Framing the case',
    description: 'You need to translate RegulaTech’s strategy into people implications and win sponsorship. Which tool do you reach for?',
    options: ['Business Case Deck Outline', 'Capability Heatmap', 'Skills Matrix'],
    recommendedIndex: 0,
    rationale: 'Discovery needs a business case — situation, vision, approach, benefits, and ask. The heatmap and matrix come later, once you have a gap to visualize.',
  },
  {
    id: 'diagnose',
    title: 'DIAGNOSE — Auditing the current state',
    description: 'You are inventorying jobs, levels, and titles to expose inconsistencies. Which tool structures the audit?',
    options: ['Job Profile Template', 'Succession Plan Template', 'Governance Charter'],
    recommendedIndex: 0,
    rationale: 'The Job Profile Template is the unit of the audit — standardizing each job reveals duplicates and gaps. Succession and governance come after the spine exists.',
  },
  {
    id: 'design',
    title: 'DESIGN — Building the spine',
    description: 'You are defining how work is grouped and leveled. Which tool supports the leveling decision?',
    options: ['Job Evaluation Scoring Sheet (generic factor-based)', 'Learning Pathway Map', '9-Box Grid'],
    recommendedIndex: 0,
    rationale: 'Leveling jobs consistently needs a factor-based evaluation sheet — scope, complexity, accountability. The learning map and 9-box are downstream.',
  },
  {
    id: 'validate',
    title: 'VALIDATE — Checking the design',
    description: 'You need SMEs and leaders to confirm jobs, competencies, and skills. Which tool captures their input?',
    options: ['Competency Dictionary Entry', 'Capability Heatmap', 'Business Case Deck Outline'],
    recommendedIndex: 0,
    rationale: 'Validating competencies needs the dictionary entry format — definition plus behavioral indicators by level — for SMEs to react to.',
  },
  {
    id: 'implement',
    title: 'IMPLEMENT — Standing up governance',
    description: 'You are launching and need decision rights and cadence in place. Which tool defines them?',
    options: ['Governance Charter', 'Skills Matrix', 'Job Evaluation Scoring Sheet'],
    recommendedIndex: 0,
    rationale: 'The Governance Charter (purpose, membership, decision rights, cadence) is the implementation artifact that prevents drift.',
  },
  {
    id: 'adopt',
    title: 'ADOPT — Driving usage',
    description: 'Managers and employees need to see how to progress. Which tool communicates the path?',
    options: ['Learning Pathway Map', 'Capability Heatmap', 'Business Case Deck Outline'],
    recommendedIndex: 0,
    rationale: 'Adoption needs a visible path (foundation → advanced → expert → certification) so people see where they are going.',
  },
  {
    id: 'govern',
    title: 'GOVERN — Managing critical roles',
    description: 'The Head of Regulatory Analytics role remains a risk. Which tool tracks readiness?',
    options: ['Succession Plan Template', 'Competency Dictionary Entry', 'Skills Matrix'],
    recommendedIndex: 0,
    rationale: 'Succession planning (critical roles, successors, readiness, development actions) is the governance tool for critical-role risk.',
  },
  {
    id: 'improve',
    title: 'IMPROVE — Visualizing gaps',
    description: 'You need to show the board where capability is thin. Which tool visualizes it?',
    options: ['Capability Heatmap', 'Business Case Deck Outline', 'Governance Charter'],
    recommendedIndex: 0,
    rationale: 'The Capability Heatmap (capabilities scored against maturity and importance) makes gaps legible to leadership for investment decisions.',
  },
];

export const TOOLKIT_CONCEPTS: Concept[] = [
  {
    id: 'consulting-toolkit',
    term: 'The Consulting Toolkit',
    short: 'The working documents a practitioner actually uses — templates, cheat sheets, and sample documents.',
    what: 'A set of reusable artifacts mapped to the consulting methodology: templates (job profile, evaluation sheet, competency entry, skills matrix, capability heatmap, learning pathway, succession plan, governance charter, business case) plus one-page cheat sheets for evaluation, skills selection, competency/capability maturity, talent review, change, and AI.',
    why: 'Frameworks are abstract until you have the document in front of you. Templates turn the methodology into repeatable work and consistent outputs.',
    when: 'At the matching phase of an engagement — the right tool for the right step, never all tools at once.',
    inputs: ['The consulting methodology', 'The architecture spine', 'Each framework’s outputs'],
    how: ['Map each tool to its phase', 'Adapt the template to the organization', 'Fill it with real, governed data', 'Version and store it for reuse'],
    output: 'A curated, phase-mapped toolkit of templates, cheat sheets, and sample documents.',
    who: ['Practitioners', 'HR and COEs', 'Managers', 'Business leaders'],
    decisions: ['Which tool fits which phase', 'What to adapt vs keep standard', 'How to keep templates versioned'],
    enablesNext: 'The capstone, where the toolkit is applied to a complete design.',
    mistakes: ['Using every tool at once', 'Treating a template as the methodology', 'Letting templates drift without version control', 'Copying proprietary scoring tables'],
  },
  {
    id: 'sample-documents',
    term: 'Sample Documents',
    short: 'Illustrative templates that show “what good looks like” — original to the academy, not proprietary.',
    what: 'Nine original illustrative documents — job profile, evaluation scoring sheet, competency dictionary entry, skills matrix, capability heatmap, learning pathway, succession plan, governance charter, and business-case deck outline — that demonstrate the finished form of each artifact.',
    why: 'A blank template is hard to fill without seeing a worked example. Sample documents show the standard to aim for.',
    when: 'When designing a new artifact, to anchor expectations and ensure consistency.',
    inputs: ['The templates', 'RegulaTech example data'],
    how: ['Review the sample for structure', 'Note what is standardized vs adapted', 'Reproduce the structure with your own data'],
    output: 'A reference set of completed, illustrative documents.',
    who: ['Practitioners', 'HR and COEs'],
    decisions: ['What the standard output looks like', 'What to standardize vs localize'],
    enablesNext: 'Confident production of your own artifacts in the capstone.',
    mistakes: ['Reproducing proprietary scoring tables', 'Treating a sample as the only valid form', 'Skipping adaptation to the real organization'],
  },
];

export const TOOLKIT_SCENARIOS: Scenario[] = [
  {
    id: 'tk-s1',
    prompt: 'A junior consultant wants to build the Capability Heatmap before discovery is done. What do you say?',
    options: [
      { label: 'Wait — the heatmap needs a gap to visualize; discovery and design come first.', correct: true, feedback: 'Correct. Tools map to phases; using a gap-visualization tool before there is a gap produces decoration, not insight.' },
      { label: 'Go ahead, it never hurts.', correct: false, feedback: 'A heatmap with no defined capabilities or gaps is premature and misleading.' },
      { label: 'Skip discovery entirely.', correct: false, feedback: 'Skipping discovery breaks the whole sequence, not just the heatmap.' },
    ],
  },
  {
    id: 'tk-s2',
    prompt: 'RegulaTech needs to standardize how it levels jobs. Which is the right tool?',
    options: [
      { label: 'A generic factor-based Job Evaluation Scoring Sheet.', correct: true, feedback: 'Correct. A generic factor sheet (skill, effort, responsibility, conditions) levels jobs without reproducing proprietary tables.' },
      { label: 'The Governance Charter.', correct: false, feedback: 'The charter defines decision rights, not how to level a job.' },
      { label: 'The 9-Box Grid.', correct: false, feedback: 'The 9-box assesses people (performance × potential), not jobs.' },
    ],
  },
  {
    id: 'tk-s3',
    prompt: 'A manager asks to copy a Mercer IPE scoring table into the template. What is the right response?',
    options: [
      { label: 'Decline — use the generic factor-based sheet and do not reproduce proprietary tables.', correct: true, feedback: 'Correct. Proprietary point values must not be reproduced; use the open/generic factor approach instead.' },
      { label: 'Copy it for accuracy.', correct: false, feedback: 'Reproducing proprietary scoring tables is exactly what the academy avoids.' },
      { label: 'Invent your own point values.', correct: false, feedback: 'Inventing point values is not needed — a generic factor sheet works without proprietary numbers.' },
    ],
  },
  {
    id: 'tk-s4',
    prompt: 'You are about to launch the new job catalogue. Which tool must be in place first?',
    options: [
      { label: 'The Governance Charter.', correct: true, feedback: 'Correct. Decision rights and cadence must be in place at launch or the catalogue drifts.' },
      { label: 'The Learning Pathway Map.', correct: false, feedback: 'Learning pathways support adoption but come after governance is established.' },
      { label: 'The Business Case Deck.', correct: false, feedback: 'The business case was a discovery artifact — governance is what is needed at launch.' },
    ],
  },
  {
    id: 'tk-s5',
    prompt: 'What is the primary purpose of the sample documents?',
    options: [
      { label: 'To show “what good looks like” — a worked example to aim for.', correct: true, feedback: 'Correct. Samples anchor the standard so templates are filled consistently.' },
      { label: 'To be copied verbatim into every client.', correct: false, feedback: 'Samples are illustrative; they are adapted, not copied.' },
      { label: 'To replace the templates.', correct: false, feedback: 'Samples complement templates — they show the finished form, not the blank one.' },
    ],
  },
];

export const TOOLKIT_QUIZ: QuizQuestion[] = [
  {
    id: 'tk-q1',
    question: 'Which tool supports the leveling decision during design?',
    options: ['Capability Heatmap', 'Job Evaluation Scoring Sheet', '9-Box Grid', 'Learning Pathway Map'],
    correctIndex: 1,
    explanation: 'Leveling uses a factor-based evaluation sheet (scope, complexity, accountability).',
  },
  {
    id: 'tk-q2',
    question: 'Which artifact must be in place at launch to prevent title drift?',
    options: ['Business Case Deck', 'Governance Charter', 'Skills Matrix', 'Succession Plan'],
    correctIndex: 1,
    explanation: 'The Governance Charter defines decision rights, cadence, and the change-request path.',
  },
  {
    id: 'tk-q3',
    question: 'Why does the academy use a generic factor-based evaluation sheet?',
    options: [
      'To avoid reproducing proprietary scoring tables',
      'Because it is the only method',
      'To make it harder',
      'For legal reasons only',
    ],
    correctIndex: 0,
    explanation: 'Proprietary point values (Hay/IPE/GGS) must not be reproduced; a generic factor approach is open and sufficient.',
  },
  {
    id: 'tk-q4',
    question: 'What do the sample documents provide?',
    options: [
      'A worked example of “what good looks like”',
      'A legal contract',
      'A replacement for the methodology',
      'A proprietary dataset',
    ],
    correctIndex: 0,
    explanation: 'Samples are illustrative worked examples that anchor the standard for each artifact.',
  },
  {
    id: 'tk-q5',
    question: 'The Succession Plan Template is the right tool for…',
    options: [
      'Visualizing capability gaps',
      'Tracking critical-role readiness and successors',
      'Framing the business case',
      'Mapping skills to roles',
    ],
    correctIndex: 1,
    explanation: 'Succession planning tracks critical roles, successors, readiness, and development actions.',
  },
  {
    id: 'tk-q6',
    question: 'A Capability Heatmap is most useful when…',
    options: [
      'There are no capabilities defined',
      'Capabilities are scored against maturity and importance to expose gaps',
      'You are writing a job profile',
      'You are running a talent review',
    ],
    correctIndex: 1,
    explanation: 'The heatmap scores capabilities against maturity and strategic importance to make gaps legible.',
  },
];
