import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';
import type { DecisionChoice } from './decision-tool';

// Stage 23 (Case Simulation). The learner applies every framework end to end to
// the canonical fictional organization (RegulaTech — data/organization.ts).
// Grounded in research/07-case-studies.md: real marketplace/leveling cases
// (Standard Chartered, Schneider Electric, NHS Agenda for Change, Buffer, GitLab)
// plus the clearly-labeled composite RegTech/SaaS dual-track case that mirrors
// RegulaTech itself.

export const CASE_CONTEXT = {
  name: 'RegulaTech',
  sector: 'RegTech / enterprise SaaS for banking',
  size: '~420 employees',
  trigger:
    'Fast growth left RegulaTech with ad-hoc titles, manager-driven promotions, and no senior technical path. The board has approved a People Architecture programme and asked for a plan that runs end to end — from business strategy to governance.',
} as const;

// The 17-step spine, walked in order for RegulaTech. Business strategy, the
// operating model, and organization design are the context that feeds the spine;
// these seventeen are the frameworks that hang off Job Architecture, the central
// spine, and each consumes the one before it.
export const CASE_SPINE = [
  { step: 1, title: 'Job Architecture', detail: '38 titles collapse into six job families, each with sub-families, jobs, and standardized levels. The missing central spine.', output: 'Job catalogue — families, sub-families, jobs, and levels.' },
  { step: 2, title: 'Job Evaluation', detail: 'Every job is leveled against the same generic factors — scope, complexity, accountability — so “Lead” means one thing everywhere.', output: 'Consistent leveling and grading, no proprietary point tables.' },
  { step: 3, title: 'Career Architecture', detail: 'A dual track is introduced so senior engineers and analysts can advance without being forced into management.', output: 'IC and manager/expert tracks with progression criteria.' },
  { step: 4, title: 'Competencies', detail: 'A competency dictionary defines what good looks like — knowledge, behavior, and ability — with indicators by level.', output: 'A governed competency dictionary.' },
  { step: 5, title: 'Skills', detail: 'A skills taxonomy (adapted from an open standard) lists the specific learned abilities each role needs, with proficiency levels.', output: 'A governed skills taxonomy.' },
  { step: 6, title: 'Role Mapping', detail: 'Roles are connected to the skills and competencies they require, producing role profiles rather than free-text JDs.', output: 'Role profiles: role → skills → competencies.' },
  { step: 7, title: 'Capabilities', detail: 'Regulatory Analytics is named as the strategic capability — the organizational ability the roadmap depends on.', output: 'A capability model aligned to strategy.' },
  { step: 8, title: 'Capability Gaps', detail: 'The heatmap shows Regulatory Analytics is both the most important and the least mature capability — the gap to close.', output: 'A prioritized capability-gap heatmap.' },
  { step: 9, title: 'Learning', detail: 'The capability gap is turned into sequenced pathways and an internal academy — not a catalogue of courses.', output: 'Learning pathways that close measured gaps.' },
  { step: 10, title: 'Performance', detail: 'Goals and outcomes align to the architecture; expectations are calibrated so reviews stop feeling subjective.', output: 'Performance definitions aligned to roles and competencies.' },
  { step: 11, title: 'Talent', detail: 'Critical roles are identified (Head of Regulatory Analytics first), and potential is defined separately from performance.', output: 'Critical-role register and a potential definition.' },
  { step: 12, title: 'Succession', detail: 'Each critical role gets successors, a readiness rating, and development actions — so no single point of failure.', output: 'Succession plans for critical roles.' },
  { step: 13, title: 'Workforce Planning', detail: 'Demand → supply → gap is forecast; the data-engineering shortfall is met with build, buy, and borrow.', output: 'A sequenced build/buy/borrow plan.' },
  { step: 14, title: 'Internal Mobility', detail: 'People move from their current role, through adjacent skills, to target roles — filling openings internally first.', output: 'Mobility paths: role → skills → adjacent skills → target.' },
  { step: 15, title: 'Employee Experience', detail: 'The lifecycle moments where the architecture touches an employee — hiring, leveling, promotion — are made transparent and fair.', output: 'An employee-experience view of the architecture.' },
  { step: 16, title: 'Analytics', detail: 'A handful of metrics — mobility, pay equity, time-to-fill, capability uplift — are baselined and reported quarterly.', output: 'Metrics with baselines and targets, each tied to a decision.' },
  { step: 17, title: 'Governance & Continuous Improvement', detail: 'One charter assigns decision rights, cadence, and a change-request path across the whole spine — what keeps it alive.', output: 'A governance charter and an improvement backlog.' },
] as const;

// The 8 consulting-methodology phases applied to RegulaTech. Each phase carries
// one representative key decision the practitioner must make.
export const CASE_PHASES: DecisionChoice[] = [
  {
    id: 'discover',
    title: 'DISCOVER — Frame the engagement',
    description: 'RegulaTech has 38 titles for six jobs, an unfilled Head of Regulatory Analytics, and engineers who “manage or leave”. Where do you start?',
    options: ['Interview leaders and map strategy to structure first', 'Build the job catalogue immediately', 'Begin compensation benchmarking'],
    recommendedIndex: 0,
    rationale: 'Discovery anchors everything to business intent. You need the strategy-to-structure line before any framework, or the architecture answers the wrong question.',
  },
  {
    id: 'diagnose',
    title: 'DIAGNOSE — Read the current state',
    description: 'The audit surfaces duplicate roles, level inconsistencies (“Lead” means two things), and pay set case-by-case. What is the core diagnosis?',
    options: ['A missing central spine — no standardized jobs, levels, or tracks', 'Underpaid engineers', 'Too many managers'],
    recommendedIndex: 0,
    rationale: 'The symptoms all trace to one root cause: work is grouped, leveled, and titled inconsistently. The fix is a Job Architecture spine, not a pay tweak.',
  },
  {
    id: 'design',
    title: 'DESIGN — Sequence the design',
    description: 'You have limited time. What do you design first?',
    options: ['Job Architecture — families, sub-families, jobs, levels, tracks', 'The learning academy', 'The analytics dashboard'],
    recommendedIndex: 0,
    rationale: 'Job Architecture is the central spine. Every downstream framework (evaluation, careers, competencies, skills) hangs off it, so it must come first.',
  },
  {
    id: 'validate',
    title: 'VALIDATE — Engage the right people',
    description: 'Before finalizing levels and titles, who must validate the design?',
    options: ['Functional SMEs and business leaders co-create and validate', 'HR only', 'An external consultant only'],
    recommendedIndex: 0,
    rationale: 'SMEs know the real work; business leaders approve how work is grouped in their function. Validation without them produces an architecture nobody owns.',
  },
  {
    id: 'implement',
    title: 'IMPLEMENT — Roll out without drift',
    description: 'RegulaTech must adopt the new catalogue without titles multiplying again. What do you put in place at launch?',
    options: ['A governance charter with decision rights and a change-request path', 'A one-off training session', 'A longer title list'],
    recommendedIndex: 0,
    rationale: 'Implementation without governance drifts immediately. The change-request path and single Accountable per change is what keeps the catalogue clean.',
  },
  {
    id: 'adopt',
    title: 'ADOPT — Drive real usage',
    description: 'Managers keep using old titles informally. What drives adoption?',
    options: ['Explain the why, pilot small, and measure usage — not just training', 'Mandate by policy memo', 'Ignore it and move on'],
    recommendedIndex: 0,
    rationale: 'People adopt a change they understand. Awareness and desire come before knowledge; a policy memo with no “why” produces paper compliance.',
  },
  {
    id: 'govern',
    title: 'GOVERN — Keep it consistent',
    description: 'Six months in, a new “AI Engineer” title appears out of nowhere. What is the response?',
    options: ['Route it through the change-request process with a single Accountable', 'Let it stay for flexibility', 'Add a matching title for every team'],
    recommendedIndex: 0,
    rationale: 'Governance means every change is requested, routed, and versioned. Letting one title slip re-opens the drift the whole programme was built to stop.',
  },
  {
    id: 'improve',
    title: 'IMPROVE — Close the loop with evidence',
    description: 'The architecture is live. How do you know it is working?',
    options: ['Track outcomes against baselines and targets (ISO 30414-aligned metrics)', 'Wait for complaints', 'Run it once and archive it'],
    recommendedIndex: 0,
    rationale: 'Continuous improvement needs evidence: mobility, pay-equity, time-to-fill, and capability uplift measured against baselines — not anecdotes.',
  },
];

export const CASE_CONCEPTS: Concept[] = [
  {
    id: 'end-to-end-case',
    term: 'The End-to-End Case',
    short: 'One transformation, from business strategy to governed architecture.',
    what: 'A single fictional engagement — RegulaTech — that runs the full consulting methodology (DISCOVER → IMPROVE) and the full architecture spine (strategy → job architecture → careers → skills → capabilities → learning → talent → workforce → governance) on one consistent company.',
    why: 'Frameworks learned in isolation do not transfer. The case forces you to connect every stage — a decision at one stage constrains the next — exactly as a real engagement does.',
    when: 'After all frameworks are learned, as the capstone application that ties them together.',
    inputs: ['The full architecture spine', 'RegulaTech’s strategy and current state', 'The consulting methodology'],
    how: ['Discover strategy and current state', 'Diagnose the root cause', 'Design the spine in sequence', 'Validate with SMEs and leaders', 'Implement with governance', 'Adopt and measure'],
    output: 'A coherent, defensible People Architecture for one organization — from job catalogue to governance charter.',
    who: ['The practitioner (you)', 'Business leaders', 'Functional SMEs', 'HR and COEs'],
    decisions: ['What to design first', 'Who validates', 'How to govern', 'How to measure success'],
    enablesNext: 'The consulting toolkit (templates and cheat sheets) and the final capstone.',
    mistakes: ['Skipping discovery and designing blind', 'Designing in the wrong order', 'Treating each stage as a separate project', 'Stopping at launch instead of governing'],
  },
  {
    id: 'case-study-patterns',
    term: 'Patterns from Real Cases',
    short: 'What regulated firms and tech companies actually did — and what transferred to RegulaTech.',
    what: 'The reusable patterns from documented cases: banks launching internal talent marketplaces to match supply to demand (Standard Chartered, HSBC, Novartis); tech firms publishing transparent leveling and pay formulas (Buffer, GitLab); and the NHS consolidating pay into a single job-evaluated band structure (Agenda for Change).',
    why: 'Real cases show the same spine in action — leveling feeds mobility, career-path data exposes job-architecture gaps, and standardized evaluation supports equal pay.',
    when: 'Whenever you need to justify an approach or anticipate how one framework will interact with another.',
    inputs: ['Named case studies (vendor-reported; read as directional)', 'Your own organization’s context'],
    how: ['Read the trigger and what they did', 'Extract the transferable pattern', 'Map it to your stage', 'Adapt, do not copy'],
    output: 'Grounded judgment for your own design decisions.',
    who: ['Practitioners', 'Business leaders', 'HR and COEs'],
    decisions: ['Whether to supplement job architecture with a skills layer', 'How to make leveling transparent', 'How to justify mobility investment'],
    enablesNext: 'Confident application in the capstone.',
    mistakes: ['Treating vendor-reported numbers as audited', 'Copying a case without adapting to context', 'Ignoring the trigger that made each case necessary'],
  },
];

export const CASE_SCENARIOS: Scenario[] = [
  {
    id: 'case-s1',
    prompt: 'RegulaTech’s board asks for “a job architecture” but the CEO just wants titles fixed fast. What do you do?',
    options: [
      { label: 'Run discovery first — anchor the fix to strategy, then design the spine.', correct: true, feedback: 'Correct. Fixing titles without the spine re-creates the problem; discovery ties the fix to business intent.' },
      { label: 'Rename all titles this week.', correct: false, feedback: 'A title rename with no underlying structure will drift again within months.' },
      { label: 'Buy a skills platform and hope.', correct: false, feedback: 'A skills layer supplements job architecture; it cannot replace a missing spine.' },
    ],
  },
  {
    id: 'case-s2',
    prompt: 'Engineering has 40% turnover among senior ICs. The likely root cause is…',
    options: [
      { label: 'No senior technical path — high performers must manage to advance.', correct: true, feedback: 'Correct. The “manage or leave” bottleneck (career architecture) is the canonical driver of senior IC flight.' },
      { label: 'The office coffee.', correct: false, feedback: 'The signal points to career architecture, not amenities.' },
      { label: 'Too many engineers.', correct: false, feedback: 'Headcount is not the issue; the missing dual-track progression is.' },
    ],
  },
  {
    id: 'case-s3',
    prompt: 'The Head of Regulatory Analytics role has been open six months, blocking the top strategic priority. The correct response is…',
    options: [
      { label: 'Treat it as a critical role, and build the capability rather than waiting for a unicorn hire.', correct: true, feedback: 'Correct. A scarce, strategic, hard-to-fill role is a critical-role problem — solved with build/buy/borrow, not a longer job ad.' },
      { label: 'Keep the job ad open.', correct: false, feedback: 'Waiting for a perfect external hire ignores the capability-gap root cause.' },
      { label: 'Cut the priority.', correct: false, feedback: 'The strategy needs the capability; abandoning it does not solve the gap.' },
    ],
  },
  {
    id: 'case-s4',
    prompt: 'Two managers each approve their own titles and the catalogue doubles. What went wrong?',
    options: [
      { label: 'No governance — no single Accountable and no change-request process.', correct: true, feedback: 'Correct. Without decision rights and a change-request path, the catalogue drifts.' },
      { label: 'The titles were too long.', correct: false, feedback: 'Length is not the problem; uncontrolled change is.' },
      { label: 'Not enough managers.', correct: false, feedback: 'More approvers would compound the drift, not fix it.' },
    ],
  },
  {
    id: 'case-s5',
    prompt: 'Which sequence is correct for the RegulaTech engagement?',
    options: [
      { label: 'Discover → Diagnose → Design → Validate → Implement → Adopt → Govern → Improve.', correct: true, feedback: 'Correct. The consulting methodology runs in that order, with the spine built during Design.' },
      { label: 'Design everything first, then discover.', correct: false, feedback: 'Designing before discovering means designing for a problem you never confirmed.' },
      { label: 'Implement first, then govern.', correct: false, feedback: 'Implementing without governance means the change will not stick.' },
    ],
  },
];

export const CASE_QUIZ: QuizQuestion[] = [
  {
    id: 'case-q1',
    question: 'What is RegulaTech’s single root-cause diagnosis?',
    options: [
      'Underpaid engineers',
      'No standardized jobs, levels, or tracks — a missing central spine',
      'Too many geographies',
      'Weak sales',
    ],
    correctIndex: 1,
    explanation: 'Duplicate roles, level inconsistencies, and pay drift all trace to the missing Job Architecture spine.',
  },
  {
    id: 'case-q2',
    question: 'Which framework must be designed first?',
    options: ['Learning academy', 'Job Architecture', 'Analytics', 'Succession'],
    correctIndex: 1,
    explanation: 'Job Architecture is the central spine — evaluation, careers, competencies, and skills all depend on it.',
  },
  {
    id: 'case-q3',
    question: 'The “manage or leave” bottleneck is solved by…',
    options: ['A dual Career Track (IC and manager/expert)', 'More managers', 'Higher pay only', 'A bigger org chart'],
    correctIndex: 0,
    explanation: 'A dual track lets senior ICs advance without being forced into management.',
  },
  {
    id: 'case-q4',
    question: 'The unfilled Head of Regulatory Analytics is best treated as…',
    options: ['A critical role with a build/buy/borrow plan', 'A normal vacancy', 'A compensation issue', 'A title problem'],
    correctIndex: 0,
    explanation: 'Scarce, strategic, and hard-to-fill roles are critical roles needing a deliberate resourcing plan.',
  },
  {
    id: 'case-q5',
    question: 'What prevents title drift after launch?',
    options: [
      'A one-off training session',
      'Governance — decision rights plus a change-request process',
      'A policy memo',
      'Hiding the catalogue',
    ],
    correctIndex: 1,
    explanation: 'Governance (single Accountable per change, versioned change requests) is what keeps the catalogue clean.',
  },
  {
    id: 'case-q6',
    question: 'The correct end-to-end sequence is…',
    options: [
      'Discover → Diagnose → Design → Validate → Implement → Adopt → Govern → Improve',
      'Implement → Adopt → Discover',
      'Design → Validate → Discover',
      'Govern → Improve → Discover',
    ],
    correctIndex: 0,
    explanation: 'The consulting methodology runs from discovery through continuous improvement in that order.',
  },
];
