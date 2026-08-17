import jobProfile from '../../docs/sample-documents/1-job-profile-template.md?raw';
import jobProfileWorked from '../../docs/sample-documents/1-job-profile-worked-example.md?raw';
import evaluationSheet from '../../docs/sample-documents/2-job-evaluation-scoring-sheet.md?raw';
import evaluationWorked from '../../docs/sample-documents/2-job-evaluation-worked-example.md?raw';
import competencyEntry from '../../docs/sample-documents/3-competency-dictionary-entry.md?raw';
import competencyWorked from '../../docs/sample-documents/3-competency-worked-example.md?raw';
import skillsMatrix from '../../docs/sample-documents/4-skills-matrix.md?raw';
import skillsWorked from '../../docs/sample-documents/4-skills-matrix-worked-example.md?raw';
import capabilityHeatmap from '../../docs/sample-documents/5-capability-heatmap.md?raw';
import capabilityWorked from '../../docs/sample-documents/5-capability-heatmap-worked-example.md?raw';
import learningPathway from '../../docs/sample-documents/6-learning-pathway-map.md?raw';
import learningWorked from '../../docs/sample-documents/6-learning-pathway-worked-example.md?raw';
import successionPlan from '../../docs/sample-documents/7-succession-plan-template.md?raw';
import successionWorked from '../../docs/sample-documents/7-succession-plan-worked-example.md?raw';
import governanceCharter from '../../docs/sample-documents/8-governance-charter.md?raw';
import governanceWorked from '../../docs/sample-documents/8-governance-charter-worked-example.md?raw';
import businessCase from '../../docs/sample-documents/9-executive-summary-business-case-deck-outline.md?raw';
import businessCaseWorked from '../../docs/sample-documents/9-business-case-worked-example.md?raw';
import csJobEvaluation from '../../docs/cheatsheets/job-evaluation.md?raw';
import csSkills from '../../docs/cheatsheets/skills-taxonomy-selection.md?raw';
import csCompetency from '../../docs/cheatsheets/competency-model-capability-maturity.md?raw';
import csTalent from '../../docs/cheatsheets/talent-review-succession.md?raw';
import csChange from '../../docs/cheatsheets/change-management-adkar-kotter.md?raw';
import csAi from '../../docs/cheatsheets/ai-in-people-practice-risks-guardrails.md?raw';

// The resource library. Every category carries a reusable template, a worked
// example grounded in the fictional RegTech/SaaS organization, and (where
// relevant) a one-page cheat sheet — each with preview and download.

export interface ToolCategory {
  id: string;
  title: string;
  phase: string;
  description: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  { id: 'business-case', title: 'Business Case', phase: 'DISCOVER', description: 'Frame the case for change and win sponsorship.' },
  { id: 'capability-heatmap', title: 'Capability Heatmap', phase: 'DIAGNOSE', description: 'Score capabilities against maturity and importance to expose gaps.' },
  { id: 'job-profile', title: 'Job Profile', phase: 'DESIGN', description: 'The structured representation of a standardized job.' },
  { id: 'job-evaluation', title: 'Job Evaluation', phase: 'DESIGN', description: 'Level jobs consistently with a generic factor-based sheet.' },
  { id: 'competency-dictionary', title: 'Competency Dictionary', phase: 'DESIGN', description: 'Definition plus behavioral indicators by proficiency level.' },
  { id: 'skills-matrix', title: 'Skills Matrix', phase: 'DESIGN', description: 'Roles × skills with proficiency ratings from a governed taxonomy.' },
  { id: 'learning-pathway', title: 'Learning Pathway', phase: 'IMPLEMENT', description: 'Foundation → Advanced → Expert → Certification.' },
  { id: 'governance-charter', title: 'Governance & Change', phase: 'GOVERN', description: 'Decision rights, cadence, change management, and AI guardrails.' },
  { id: 'succession-plan', title: 'Succession Plan', phase: 'GOVERN', description: 'Critical roles, successors, readiness, and development actions.' },
];

export type ToolKind = 'Template' | 'Cheat Sheet' | 'Sample Document';
export type ToolFileType = 'Markdown';

export interface ToolItem {
  id: string;
  title: string;
  kind: ToolKind;
  category: string;
  note: string;
  purpose: string;
  whenToUse: string;
  whoUses: string;
  howToUse: string;
  filename: string;
  fileType: ToolFileType;
  source: string;
}

export const TOOLS: ToolItem[] = [
  {
    id: 'business-case',
    title: 'Business Case Deck Outline',
    kind: 'Template',
    category: 'business-case',
    note: 'Nine sections that frame the case for a People Architecture program.',
    purpose: 'A reusable outline for the executive deck that secures sponsorship and funding for architecture work.',
    whenToUse: 'At the start of an engagement (DISCOVER) when you need approval to proceed.',
    whoUses: 'HR leaders, architects, and consultants presenting to executives.',
    howToUse: 'Open the deck outline, replace the placeholders with your organization’s situation, and present it to win sponsorship and funding.',    filename: 'business-case-deck-outline.md',
    fileType: 'Markdown',
    source: businessCase,
  },
  {
    id: 'sd-business-case',
    title: 'Business Case Deck Outline — Worked Example',
    kind: 'Sample Document',
    category: 'business-case',
    note: 'The same outline filled in for the fictional RegTech/SaaS organization.',
    purpose: 'Shows what a completed business case looks like — a model to adapt, not copy.',
    whenToUse: 'After drafting your outline, to see how each section is actually written.',
    whoUses: 'Learners practicing their own business case against a realistic example.',
    howToUse: 'Read the worked example to see how each section is written, then draft your own against the same nine sections.',    filename: 'business-case-deck-worked-example.md',
    fileType: 'Markdown',
    source: businessCaseWorked,
  },

  {
    id: 'capability-heatmap',
    title: 'Capability Heatmap',
    kind: 'Template',
    category: 'capability-heatmap',
    note: 'Capabilities scored against maturity and strategic importance.',
    purpose: 'Turns capability gaps into a prioritized, color-coded investment list.',
    whenToUse: 'During DIAGNOSE, once the capability map exists.',
    whoUses: 'HR, strategy, and business leaders during planning.',
    howToUse: 'List your capabilities, score current maturity and strategic importance 1–5, then read the quadrants to set priorities.',    filename: 'capability-heatmap.md',
    fileType: 'Markdown',
    source: capabilityHeatmap,
  },
  {
    id: 'sd-capability-heatmap',
    title: 'Capability Heatmap — Worked Example',
    kind: 'Sample Document',
    category: 'capability-heatmap',
    note: 'Filled in for the fictional org, with an action register.',
    purpose: 'Demonstrates maturity scoring and how gaps become build/buy/borrow decisions.',
    whenToUse: 'When scoring your own capabilities, to calibrate ratings and actions.',
    whoUses: 'Learners and practitioners calibrating their heatmaps.',
    howToUse: 'Compare your own ratings to the worked example to calibrate scores, then write your action register.',    filename: 'capability-heatmap-worked-example.md',
    fileType: 'Markdown',
    source: capabilityWorked,
  },

  {
    id: 'job-profile',
    title: 'Job Profile Template',
    kind: 'Template',
    category: 'job-profile',
    note: 'The structured representation of a standardized job.',
    purpose: 'Captures purpose, responsibilities, competencies, skills, and progression in one consistent form.',
    whenToUse: 'During DESIGN, to write each standardized job in the architecture.',
    whoUses: 'Job architects, HRBPs, and line managers writing profiles.',
    howToUse: 'Fill each field from the job analysis — purpose, responsibilities, competencies, skills, qualifications — and get it approved by the profile owner.',    filename: 'job-profile-template.md',
    fileType: 'Markdown',
    source: jobProfile,
  },
  {
    id: 'sd-job-profile',
    title: 'Job Profile — Worked Example',
    kind: 'Sample Document',
    category: 'job-profile',
    note: 'A completed Senior Regulatory Reporting Analyst profile.',
    purpose: 'Shows the expected quality and level of detail for a real job profile.',
    whenToUse: 'Before writing your first profile, to see a completed one.',
    whoUses: 'Learners and profile authors calibrating their writing.',
    howToUse: 'Use the completed profile as a benchmark for structure and level of detail when writing your own.',    filename: 'job-profile-worked-example.md',
    fileType: 'Markdown',
    source: jobProfileWorked,
  },

  {
    id: 'evaluation-sheet',
    title: 'Job Evaluation Scoring Sheet',
    kind: 'Template',
    category: 'job-evaluation',
    note: 'Generic factor-based scoring sheet (no proprietary points).',
    purpose: 'Scores jobs on factors like knowledge, complexity, and impact to place them on levels.',
    whenToUse: 'During DESIGN, after job profiles exist and before calibration.',
    whoUses: 'Job evaluation committees and trained evaluators.',
    howToUse: 'Rate each job 1–5 per factor from the job profile, justify each rating, sum the totals, and reconcile to the level grid.',    filename: 'job-evaluation-scoring-sheet.md',
    fileType: 'Markdown',
    source: evaluationSheet,
  },
  {
    id: 'sd-evaluation-sheet',
    title: 'Job Evaluation Scoring Sheet — Worked Example',
    kind: 'Sample Document',
    category: 'job-evaluation',
    note: 'A completed generic factor-based scoring sheet.',
    purpose: 'Shows how ratings are justified and reconciled to a level and grade.',
    whenToUse: 'When calibrating evaluators or learning to score consistently.',
    whoUses: 'Evaluation committee members and learners.',
    howToUse: 'Follow the worked example’s justification style to calibrate evaluators before scoring your own roles.',    filename: 'job-evaluation-worked-example.md',
    fileType: 'Markdown',
    source: evaluationWorked,
  },
  {
    id: 'cs-job-evaluation',
    title: 'Job Evaluation Cheat Sheet',
    kind: 'Cheat Sheet',
    category: 'job-evaluation',
    note: 'Key steps, questions, and pitfalls for evaluating jobs.',
    purpose: 'A one-page reference for running a defensible evaluation.',
    whenToUse: 'As a quick reference during evaluation and calibration sessions.',
    whoUses: 'Evaluators, HRBPs, and managers involved in leveling.',
    howToUse: 'Keep it open during evaluation and calibration sessions as a one-page reference.',    filename: 'job-evaluation-cheat-sheet.md',
    fileType: 'Markdown',
    source: csJobEvaluation,
  },

  {
    id: 'competency-entry',
    title: 'Competency Dictionary Entry',
    kind: 'Template',
    category: 'competency-dictionary',
    note: 'Definition plus behavioral indicators by proficiency level.',
    purpose: 'Standardizes one competency so it can be assessed consistently.',
    whenToUse: 'During DESIGN, to build each entry of the competency dictionary.',
    whoUses: 'HR, L&D, and subject-matter experts authoring competencies.',
    howToUse: 'Write a clear definition, then observable behavioral indicators for each proficiency level 1–5.',    filename: 'competency-dictionary-entry.md',
    fileType: 'Markdown',
    source: competencyEntry,
  },
  {
    id: 'sd-competency-entry',
    title: 'Competency Dictionary Entry — Worked Example',
    kind: 'Sample Document',
    category: 'competency-dictionary',
    note: 'Analytical Problem-Solving, defined with behavioral indicators.',
    purpose: 'Demonstrates the quality and structure of a well-written competency.',
    whenToUse: 'When authoring your own competencies, to match the expected structure.',
    whoUses: 'Competency authors and assessors.',
    howToUse: 'Use the worked competency as a model for structure and observable, verb-led language.',    filename: 'competency-dictionary-entry-worked-example.md',
    fileType: 'Markdown',
    source: competencyWorked,
  },
  {
    id: 'cs-competency',
    title: 'Competency & Capability Maturity Cheat Sheet',
    kind: 'Cheat Sheet',
    category: 'competency-dictionary',
    note: 'Anatomy of a competency model and maturity scales.',
    purpose: 'A one-page reference on building competency models and maturity scales.',
    whenToUse: 'When designing or reviewing competency and capability models.',
    whoUses: 'HR, L&D, and capability leads.',
    howToUse: 'Reference the anatomy and proficiency scales when building or reviewing competency models.',    filename: 'competency-capability-maturity-cheat-sheet.md',
    fileType: 'Markdown',
    source: csCompetency,
  },

  {
    id: 'skills-matrix',
    title: 'Skills Matrix',
    kind: 'Template',
    category: 'skills-matrix',
    note: 'Roles × skills with proficiency ratings.',
    purpose: 'Shows who has which skill at what level, exposing gaps and mobility moves.',
    whenToUse: 'During DESIGN and later, to map roles to skills from a governed taxonomy.',
    whoUses: 'Skill owners, managers, and workforce planners.',
    howToUse: 'List roles and skills, rate proficiency using the legend key, then annotate gaps and adjacent-skill moves.',    filename: 'skills-matrix.md',
    fileType: 'Markdown',
    source: skillsMatrix,
  },
  {
    id: 'sd-skills-matrix',
    title: 'Skills Matrix — Worked Example',
    kind: 'Sample Document',
    category: 'skills-matrix',
    note: 'Filled in for the Regulatory Reporting team, with gap notes.',
    purpose: 'Shows how ratings and gap notes drive build and mobility decisions.',
    whenToUse: 'When building your own matrix, to calibrate ratings and follow-up.',
    whoUses: 'Team leads and skill owners.',
    howToUse: 'Use the completed matrix to calibrate ratings and see how gap notes drive build and mobility decisions.',    filename: 'skills-matrix-worked-example.md',
    fileType: 'Markdown',
    source: skillsWorked,
  },
  {
    id: 'cs-skills',
    title: 'Skills Taxonomy Selection Cheat Sheet',
    kind: 'Cheat Sheet',
    category: 'skills-matrix',
    note: 'Criteria for choosing a skills taxonomy.',
    purpose: 'A one-page reference for selecting or adapting a skills taxonomy.',
    whenToUse: 'When deciding which taxonomy (SFIA, ESCO, O*NET, Lightcast) to adopt.',
    whoUses: 'Job architects, HR technology, and talent analytics.',
    howToUse: 'Score candidate taxonomies against the criteria before committing to one.',    filename: 'skills-taxonomy-selection-cheat-sheet.md',
    fileType: 'Markdown',
    source: csSkills,
  },

  {
    id: 'learning-pathway',
    title: 'Learning Pathway Map',
    kind: 'Template',
    category: 'learning-pathway',
    note: 'Foundation → Advanced → Expert → Certification.',
    purpose: 'Sequences development from awareness to certification for a topic or role.',
    whenToUse: 'During IMPLEMENT, to design learning that closes a measured gap.',
    whoUses: 'L&D teams and academy designers.',
    howToUse: 'Define learning outcomes, format, duration, and a checkpoint per stage; enforce the progression rule.',    filename: 'learning-pathway-map.md',
    fileType: 'Markdown',
    source: learningPathway,
  },
  {
    id: 'sd-learning-pathway',
    title: 'Learning Pathway Map — Worked Example',
    kind: 'Sample Document',
    category: 'learning-pathway',
    note: 'Filled in for the Regulatory Reporting skill gap.',
    purpose: 'Shows how a pathway closes a real gap and maps to the 70-20-10 model.',
    whenToUse: 'When designing your first pathway, to see the full arc.',
    whoUses: 'L&D designers and learners.',
    howToUse: 'Mirror the worked pathway’s arc — foundation to certification — for your own topic or role.',    filename: 'learning-pathway-worked-example.md',
    fileType: 'Markdown',
    source: learningWorked,
  },

  {
    id: 'governance-charter',
    title: 'Governance Charter',
    kind: 'Template',
    category: 'governance-charter',
    note: 'Purpose, membership, decision rights, and cadence.',
    purpose: 'Defines who decides what, how, and how often — keeping the architecture consistent.',
    whenToUse: 'During GOVERN, to establish the bodies and rules that maintain the system.',
    whoUses: 'HR leaders and architecture boards.',
    howToUse: 'Define purpose, scope, bodies, decision rights (RACI), cadence, and change control; review annually.',    filename: 'governance-charter.md',
    fileType: 'Markdown',
    source: governanceCharter,
  },
  {
    id: 'sd-governance-charter',
    title: 'Governance Charter — Worked Example',
    kind: 'Sample Document',
    category: 'governance-charter',
    note: 'Filled in for the fictional org, with a decision log.',
    purpose: 'Shows how a charter is written and used in practice.',
    whenToUse: 'When drafting your own charter, to see the expected depth.',
    whoUses: 'Architecture board members and secretariats.',
    howToUse: 'Use the worked charter’s structure and decision log as a template for your own.',    filename: 'governance-charter-worked-example.md',
    fileType: 'Markdown',
    source: governanceWorked,
  },
  {
    id: 'cs-change',
    title: 'Change Management Cheat Sheet',
    kind: 'Cheat Sheet',
    category: 'governance-charter',
    note: 'ADKAR + Kotter in one page.',
    purpose: 'A one-page reference for individual and organizational change.',
    whenToUse: 'When planning adoption of the architecture or any major change.',
    whoUses: 'Change leaders, HR, and managers.',
    howToUse: 'Diagnose readiness with ADKAR one person at a time, and sequence the organization with Kotter’s eight steps.',    filename: 'change-management-adkar-kotter-cheat-sheet.md',
    fileType: 'Markdown',
    source: csChange,
  },
  {
    id: 'cs-ai',
    title: 'AI in People Practice Cheat Sheet',
    kind: 'Cheat Sheet',
    category: 'governance-charter',
    note: 'Use cases, risks, and governance guardrails.',
    purpose: 'A one-page reference on using AI responsibly in people practice.',
    whenToUse: 'When evaluating AI tools or designing AI guardrails.',
    whoUses: 'HR, people analytics, and governance teams.',
    howToUse: 'Ask the key questions before adopting AI tools and apply the guardrails to your people practice.',    filename: 'ai-in-people-practice-risks-guardrails-cheat-sheet.md',
    fileType: 'Markdown',
    source: csAi,
  },

  {
    id: 'succession-plan',
    title: 'Succession Plan Template',
    kind: 'Template',
    category: 'succession-plan',
    note: 'Critical roles, successors, readiness, and development actions.',
    purpose: 'De-risks critical roles by naming successors, readiness, and actions.',
    whenToUse: 'During GOVERN, after the talent review identifies critical roles.',
    whoUses: 'HR, business leaders, and managers of critical roles.',
    howToUse: 'Name critical roles, list successors with readiness ratings, and define development actions and timelines.',    filename: 'succession-plan-template.md',
    fileType: 'Markdown',
    source: successionPlan,
  },
  {
    id: 'sd-succession-plan',
    title: 'Succession Plan — Worked Example',
    kind: 'Sample Document',
    category: 'succession-plan',
    note: 'Filled in for the Head of Regulatory Reporting role.',
    purpose: 'Shows how readiness, risk, and development actions come together.',
    whenToUse: 'When writing a succession plan, to see the full structure.',
    whoUses: 'HR and leaders of critical roles.',
    howToUse: 'Use the worked plan to see how risk, readiness, and actions come together.',    filename: 'succession-plan-worked-example.md',
    fileType: 'Markdown',
    source: successionWorked,
  },
  {
    id: 'cs-talent',
    title: 'Talent Review & Succession Cheat Sheet',
    kind: 'Cheat Sheet',
    category: 'succession-plan',
    note: 'Steps and pitfalls for talent reviews.',
    purpose: 'A one-page reference for running a talent review and building the bench.',
    whenToUse: 'During talent review, calibration, and succession planning.',
    whoUses: 'Managers and HR running talent reviews.',
    howToUse: 'Follow the review sequence — scope, axes, inputs, calibration, readiness, actions, refresh.',    filename: 'talent-review-succession-cheat-sheet.md',
    fileType: 'Markdown',
    source: csTalent,
  },
];

export function getTool(id: string): ToolItem | undefined {
  return TOOLS.find((t) => t.id === id);
}
