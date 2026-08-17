import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';

// Stage 22 (AI & Digital HR). Grounded in research/06-ai-digital-hr.md and
// docs/cheatsheets/ai-in-people-practice-risks-guardrails.md. AI is positioned
// as augmentation, not a replacement for organizational judgment, with the
// regulatory and bias risks made explicit (EU AI Act high-risk employment uses,
// NYC LL 144 bias audits).

export interface AiUseCase {
  id: string;
  title: string;
  description: string;
  risk: 'Low' | 'Medium' | 'High';
  recommended: 'Augment' | 'Automate';
  rationale: string;
}

export const AI_USE_CASES: AiUseCase[] = [
  {
    id: 'jd-analysis',
    title: 'Job description drafting',
    description: 'Draft and normalize job profiles from messy source descriptions.',
    risk: 'Low',
    recommended: 'Augment',
    rationale: 'A drafting aid for practitioners — a human approves every profile. Low risk, high leverage.',
  },
  {
    id: 'duplicate-role',
    title: 'Duplicate-role detection',
    description: 'Cluster similar positions to find duplicates and overlap for consolidation.',
    risk: 'Low',
    recommended: 'Automate',
    rationale: 'Clustering is a detection aid; a human confirms before anything is merged. Safe to automate the flagging.',
  },
  {
    id: 'skill-extraction',
    title: 'Skill extraction',
    description: 'Infer skills from postings, resumes, and internal records into the taxonomy.',
    risk: 'Medium',
    recommended: 'Augment',
    rationale: 'Raw extraction is noisy — it needs human curation against the governed taxonomy.',
  },
  {
    id: 'taxonomy-generation',
    title: 'Taxonomy generation',
    description: 'Suggest skill taxonomies and crosswalks to standards like ESCO or SFIA.',
    risk: 'Medium',
    recommended: 'Augment',
    rationale: 'A strong starting draft, but governance and SMEs must validate before adoption.',
  },
  {
    id: 'job-skill-mapping',
    title: 'Job-to-skill mapping',
    description: 'Propose which skills and proficiencies a role requires.',
    risk: 'Medium',
    recommended: 'Augment',
    rationale: 'Recommendations are useful but require manager and SME validation against the real work.',
  },
  {
    id: 'career-path',
    title: 'Career-path recommendations',
    description: 'Suggest adjacent roles and development paths from skill overlap.',
    risk: 'Low',
    recommended: 'Augment',
    rationale: 'A helpful suggestion engine — but mobility decisions stay with the person and manager.',
  },
  {
    id: 'learning-recs',
    title: 'Learning recommendations',
    description: 'Recommend pathways to close a measured skill gap.',
    risk: 'Low',
    recommended: 'Automate',
    rationale: 'Low stakes and easily corrected; automation scales personalization safely.',
  },
  {
    id: 'skill-gap',
    title: 'Skill-gap analysis',
    description: 'Compute demand vs supply of skills and flag gaps.',
    risk: 'Low',
    recommended: 'Automate',
    rationale: 'An arithmetic comparison over governed data — automation with human review of the output.',
  },
  {
    id: 'workforce-forecast',
    title: 'Workforce forecasting',
    description: 'Forecast demand, supply, and gap under different scenarios.',
    risk: 'Medium',
    recommended: 'Augment',
    rationale: 'Forecasts inform strategy but must carry assumptions and human judgment, not be taken as fact.',
  },
  {
    id: 'talent-insights',
    title: 'Talent insights / HiPo flagging',
    description: 'Flag high-potential people from performance and potential signals.',
    risk: 'High',
    recommended: 'Augment',
    rationale: 'Profiling individuals for promotion is high-risk — always human-validated and bias-audited.',
  },
  {
    id: 'knowledge-assistant',
    title: 'Employee knowledge assistant',
    description: 'Answer employee questions about roles, levels, and paths from governed content.',
    risk: 'Low',
    recommended: 'Automate',
    rationale: 'Answers from governed, factual content with a clear escalation path to a human.',
  },
  {
    id: 'candidate-screening',
    title: 'Candidate screening & ranking',
    description: 'Screen, rank, and match candidates for selection.',
    risk: 'High',
    recommended: 'Augment',
    rationale: 'Regulated high-risk use (EU AI Act Annex III, NYC LL 144) — requires bias audits, notice, and human oversight.',
  },
];

export const AI_RISKS = [
  { id: 'bias', risk: 'Bias', detail: 'Training on skewed data bakes in historical bias and excludes people.', mitigation: 'Representative, error-checked data; annual independent bias audits.' },
  { id: 'data-quality', risk: 'Data quality', detail: 'Garbage in → confident, wrong answers out.', mitigation: 'Clean, labeled, governed data before any model work.' },
  { id: 'explainability', risk: 'Explainability', detail: 'Employees cannot see why a decision was made.', mitigation: 'Human oversight, documented overrides, and explanation paths.' },
  { id: 'privacy', risk: 'Privacy & profiling', detail: 'Profiling individuals triggers high-risk legal duties.', mitigation: 'Pre-use notice, consent where required, and minimized data.' },
  { id: 'human-validation', risk: 'No human validation', detail: 'Automation substitutes for methodology and judgment.', mitigation: 'Human-in-the-loop for any consequential decision.' },
  { id: 'over-automation', risk: 'Over-automation', detail: 'Technology bolted on without redesigning work yields no ROI.', mitigation: 'Design work around human × machine collaboration, not tool-first.' },
] as const;

export const AI_NOTE =
  'AI augments People Architecture — it drafts, detects, extracts, and recommends — but it does not replace organizational judgment. The dividing line is simple: low-stakes, easily-corrected work can be automated; consequential decisions about people stay human-validated, explainable, and bias-audited.';

export const AI_CONCEPTS: Concept[] = [
  {
    id: 'ai-digital-hr',
    term: 'AI & Digital HR',
    short: 'Applying AI to people practice — drafting, detecting, extracting, and recommending.',
    what: 'The use of AI across the People Architecture lifecycle: drafting and normalizing job profiles, clustering duplicate roles, extracting skills into a taxonomy, mapping jobs to skills, recommending career paths and learning, forecasting workforce demand, and flagging talent insights.',
    why: 'It removes the repetitive drafting and detection work so practitioners can focus on judgment — but only where the data is clean and a human stays in the loop.',
    when: 'After the frameworks and governed data exist — AI amplifies a good architecture, it does not rescue a bad one.',
    inputs: ['Governed taxonomy and role data', 'Clean, labeled records', 'An AI use-case inventory', 'A governance and risk framework'],
    how: ['Inventory use cases by decision type', 'Assess risk and regulation', 'Ensure clean data and human oversight', 'Pilot and measure', 'Audit bias and log overrides'],
    output: 'An AI use-case portfolio with per-case risk, guardrails, and human-in-the-loop controls.',
    who: ['People Analytics', 'HR Leadership', 'Data/ML teams', 'Legal & compliance', 'Managers'],
    decisions: ['What to augment vs automate', 'What stays human-validated', 'Where AI is too risky to use'],
    enablesNext: 'Governance for algorithms, bias audits, and continuous improvement.',
    mistakes: ['Treating automation as a substitute for leveling/evaluation methodology', 'Model-first AI over messy, unlabeled data', 'Ignoring explainability and accountability', 'Believing vendor compliance claims'],
  },
  {
    id: 'responsible-ai',
    term: 'Responsible AI',
    short: 'The guardrails — bias, explainability, privacy, and human oversight — that make AI safe to use on people.',
    what: 'The governance discipline for AI in people practice: maintaining an AI system inventory mapped to decision types, enforcing data governance, mandating human oversight and documented overrides, running annual bias audits, and providing notice and explanation paths.',
    why: 'Employment AI is high-risk under regulation (EU AI Act Annex III; NYC LL 144). Responsibility is not optional — the deployer, not the vendor, carries the legal duty.',
    when: 'Before any AI touches screening, ranking, performance, promotion, or allocation decisions.',
    inputs: ['AI system inventory', 'Risk classification', 'Data governance', 'Audit and logging capability'],
    how: ['Classify each use by decision type', 'Apply human oversight and logging', 'Run independent bias audits', 'Provide notice and explanation', 'Review continuously'],
    output: 'A governed AI portfolio with documented guardrails, audits, and override logs.',
    who: ['Legal & compliance', 'HR Leadership', 'People Analytics', 'Data/ML teams'],
    decisions: ['Which uses are acceptable', 'What oversight is required', 'What is audited and how often'],
    enablesNext: 'Trustworthy scaling of AI across the people lifecycle.',
    mistakes: ['Profiling individuals without notice or audit', 'No documented overrides or log retention', 'Outsourcing responsibility to the vendor', 'Automating consequential decisions with no human in the loop'],
  },
];

export const AI_SCENARIOS: Scenario[] = [
  {
    id: 'ai-s1',
    prompt: 'RegulaTech wants AI to auto-promote employees based on a performance score. What is the right response?',
    options: [
      { label: 'Promotion is a high-risk, consequential decision — AI can flag, but a human must validate and the process must be bias-audited.', correct: true, feedback: 'Correct. Promotion profiling is high-risk and must stay human-validated and audited.' },
      { label: 'Automate it fully to save time.', correct: false, feedback: 'Automating a consequential people decision without human oversight is exactly the over-automation risk.' },
      { label: 'Never use AI near performance data.', correct: false, feedback: 'AI can assist (e.g., pay-equity auditing), but not with full automation of promotion.' },
    ],
  },
  {
    id: 'ai-s2',
    prompt: 'AI-generated job profiles are rolling out with no human review. What is the risk?',
    options: [
      { label: 'Automation substitutes for methodology — profiles must be validated by SMEs and managers before adoption.', correct: true, feedback: 'Correct. AI drafts; humans validate. A drafting aid must never become the authority.' },
      { label: 'No risk — AI is accurate.', correct: false, feedback: 'AI drafts can hallucinate and miss context; they need validation.' },
      { label: 'Only a formatting risk.', correct: false, feedback: 'The risk is substantive — wrong or biased requirements propagate downstream.' },
    ],
  },
  {
    id: 'ai-s3',
    prompt: 'RegulaTech uses AI to screen candidates. What obligations apply?',
    options: [
      { label: 'Bias audits, notice to candidates, human oversight, and explanation paths (high-risk employment use).', correct: true, feedback: 'Correct. Screening/ranking is regulated high-risk use under the EU AI Act and NYC LL 144.' },
      { label: 'None — it is just software.', correct: false, feedback: 'Candidate screening is explicitly regulated; the deployer carries the legal duty.' },
      { label: 'Only vendor compliance matters.', correct: false, feedback: 'You cannot outsource legal responsibility to the vendor.' },
    ],
  },
  {
    id: 'ai-s4',
    prompt: 'The talent-intelligence model is trained on internal data that over-represents one geography. What is the fix?',
    options: [
      { label: 'Fix the data — representative, error-checked training data — before trusting any output.', correct: true, feedback: 'Correct. Skewed training data bakes in bias; data governance comes first.' },
      { label: 'Ship it and fix later.', correct: false, feedback: 'Shipping a biased model institutionalizes discrimination before it is caught.' },
      { label: 'Add more of the same data.', correct: false, feedback: 'More skewed data makes the bias worse, not better.' },
    ],
  },
  {
    id: 'ai-s5',
    prompt: 'Which use case is safe to automate end-to-end?',
    options: [
      { label: 'Learning recommendations for a measured skill gap — low stakes, easily corrected.', correct: true, feedback: 'Correct. Low-stakes, easily-corrected recommendations are safe to automate.' },
      { label: 'Promotion decisions.', correct: false, feedback: 'Promotion is consequential and high-risk — human-validated.' },
      { label: 'Candidate ranking.', correct: false, feedback: 'Ranking for selection is regulated high-risk use.' },
    ],
  },
];

export const AI_QUIZ: QuizQuestion[] = [
  {
    id: 'ai-q1',
    question: 'What is the core positioning of AI in People Architecture?',
    options: [
      'A full replacement for HR judgment',
      'Augmentation — drafting, detecting, and recommending with a human in the loop',
      'A compliance checklist',
      'Only for payroll',
    ],
    correctIndex: 1,
    explanation: 'AI augments; consequential decisions stay human-validated and audited.',
  },
  {
    id: 'ai-q2',
    question: 'Which use case is regulated high-risk under the EU AI Act?',
    options: [
      'Learning recommendations',
      'Candidate screening and ranking',
      'Job description drafting',
      'Duplicate-role detection',
    ],
    correctIndex: 1,
    explanation: 'Screening, ranking, and selection are Annex III high-risk employment uses.',
  },
  {
    id: 'ai-q3',
    question: '“Garbage in → confident, wrong answers out” refers to…',
    options: ['Bias audits', 'Data quality', 'Log retention', 'Vendor compliance'],
    correctIndex: 1,
    explanation: 'Model quality depends on clean, representative, labeled data.',
  },
  {
    id: 'ai-q4',
    question: 'Which best describes a safe-to-automate use case?',
    options: [
      'Consequential and hard to reverse',
      'Low stakes and easily corrected',
      'Profiling individuals',
      'Promotion decisions',
    ],
    correctIndex: 1,
    explanation: 'Low-stakes, easily-corrected work (e.g., learning recommendations) is safe to automate.',
  },
  {
    id: 'ai-q5',
    question: 'NYC Local Law 144 requires…',
    options: [
      'Nothing',
      'Annual independent bias audits and public summaries for automated employment decision tools',
      'A vendor license',
      'Only a privacy policy',
    ],
    correctIndex: 1,
    explanation: 'LL 144 requires annual independent bias audits, public summaries, and pre-use notice.',
  },
  {
    id: 'ai-q6',
    question: 'Who carries legal responsibility for an AI people decision?',
    options: [
      'The vendor only',
      'The deployer (you) — it cannot be outsourced',
      'The employee',
      'No one',
    ],
    correctIndex: 1,
    explanation: 'As deployer you carry the legal duty; vendor compliance claims do not transfer it.',
  },
];

export interface AiDecision {
  useCaseId: string;
  decision: 'Augment' | 'Automate';
}

export interface AiDraft {
  decisions: AiDecision[];
}

export function emptyAiDraft(): AiDraft {
  return { decisions: [] };
}

export function readAiDraft(data: unknown): AiDraft {
  if (!data || typeof data !== 'object') return emptyAiDraft();
  const d = data as Partial<AiDraft>;
  return { decisions: Array.isArray(d.decisions) ? d.decisions : [] };
}
