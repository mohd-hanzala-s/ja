import type { Concept } from './concepts';
import type { Scenario, QuizQuestion } from './fundamentals-exercises';
import { ALL_CAPABILITIES } from './capability';

// Stage 12 (Capability Gaps). Grounded in the capability-maturity and
// capability-heatmap guidance in research/03-competency-capability.md. The
// maturity scale uses the five levels specified in the module brief (Reactive
// → Optimized); the heatmap exposes the gap between current and target maturity
// and a multi-driver priority backlog directs investment.

export interface MaturityLevel {
  value: number;
  label: string;
  description: string;
}

export const MATURITY_LEVELS: MaturityLevel[] = [
  { value: 1, label: 'Reactive', description: 'Ad hoc and reactive; work is unpredictable and depends on individuals.' },
  { value: 2, label: 'Basic', description: 'Some structure exists, but it is local and undocumented.' },
  { value: 3, label: 'Defined', description: 'Standardized and documented across the organization.' },
  { value: 4, label: 'Integrated', description: 'Connected end-to-end with other capabilities and data-driven.' },
  { value: 5, label: 'Optimized', description: 'Continuously improving and adaptive.' },
];

export interface CapabilityBaseline {
  current: number;
  target: number;
}

// RegulaTech's starting baseline: current vs target maturity per capability,
// reflecting the growth-stage pain points surfaced in the current-state audit.
// Values use the five-level scale above (1 Reactive → 5 Optimized).
export const CAPABILITY_BASELINE: Record<string, CapabilityBaseline> = {
  'regulatory-monitoring': { current: 3, target: 4 },
  'regulatory-interpretation': { current: 3, target: 4 },
  'taxonomy-management': { current: 2, target: 4 },
  'product-development': { current: 3, target: 4 },
  'data-engineering': { current: 2, target: 5 },
  'platform-operations': { current: 3, target: 4 },
  'quality-engineering': { current: 2, target: 3 },
  'ai-automation': { current: 1, target: 4 },
  'client-implementation': { current: 2, target: 4 },
  'customer-success': { current: 3, target: 4 },
  'consulting-advisory': { current: 1, target: 3 },
  'enterprise-sales': { current: 3, target: 4 },
  'marketing-demand': { current: 2, target: 3 },
  partnerships: { current: 1, target: 3 },
  'financial-management': { current: 3, target: 3 },
  'people-talent': { current: 2, target: 4 },
  'governance-risk': { current: 2, target: 4 },
};

// Gap types — diagnosing the nature of a gap before prescribing the fix. A
// skill gap needs development, a capacity gap needs hiring or prioritization,
// a technology gap needs tooling, and a process gap needs redesign.
export const GAP_TYPES = [
  { key: 'Skill', description: 'A missing learned ability (e.g., XBRL validation).' },
  { key: 'Knowledge', description: 'Missing conceptual or regulatory understanding.' },
  { key: 'Experience', description: 'Understanding without applied practice or track record.' },
  { key: 'Capacity', description: 'Not enough people or hours to meet demand.' },
  { key: 'Leadership', description: 'Insufficient direction, sponsorship, or management capability.' },
  { key: 'Technology', description: 'Missing or outdated tooling and automation.' },
  { key: 'Process', description: 'Missing, inconsistent, or undocumented ways of working.' },
] as const;

export const GAP_TYPES_NOTE =
  'A gap is not one thing. Diagnose the type before prescribing the fix: a skill gap needs development, a capacity gap needs hiring or prioritization, a technology gap needs tooling, and a process gap needs redesign. Prescribing training for a process problem wastes the investment.';

// Prioritization is driven by six factors, not gap size alone.
export const PRIORITY_FACTORS = [
  { key: 'businessImpact', label: 'Business impact', description: 'How much this capability moves revenue, cost, or risk.' },
  { key: 'strategicImportance', label: 'Strategic importance', description: 'How central it is to strategy and differentiation.' },
  { key: 'risk', label: 'Risk', description: 'The downside exposure if the gap stays open.' },
  { key: 'urgency', label: 'Urgency', description: 'How soon the gap must close.' },
  { key: 'scarcity', label: 'Scarcity', description: 'How hard the required people or skills are to obtain.' },
  { key: 'customerImpact', label: 'Customer impact', description: 'How directly clients feel the gap.' },
] as const;

export type PriorityFactorKey = (typeof PRIORITY_FACTORS)[number]['key'];

export type PriorityFactors = Record<PriorityFactorKey, number>;

// A reasonable starting point: seed every driver from strategic importance so
// the learner can then refine risk, urgency, scarcity, and customer impact.
export function defaultFactors(strategicImportance: number): PriorityFactors {
  return {
    businessImpact: strategicImportance,
    strategicImportance,
    risk: strategicImportance,
    urgency: strategicImportance,
    scarcity: strategicImportance,
    customerImpact: strategicImportance,
  };
}

export function gapSize(current: number, target: number): number {
  return Math.max(0, target - current);
}

// Priority = average of the six driver scores × gap size. A large gap on a
// high-impact, high-urgency, scarce capability rises to the top.
export function priorityScore(factors: PriorityFactors, current: number, target: number): number {
  const gap = gapSize(current, target);
  const keys = PRIORITY_FACTORS.map((f) => f.key);
  const sum = keys.reduce((acc, k) => acc + (factors[k] ?? 1), 0);
  const average = sum / keys.length;
  return Math.round(average * gap * 10) / 10;
}

export function gapTone(current: number, target: number): 'ok' | 'watch' | 'gap' {
  const gap = gapSize(current, target);
  if (gap <= 0) return 'ok';
  if (gap === 1) return 'watch';
  return 'gap';
}

export const HEATMAP_NOTE =
  'A capability heatmap plots each capability’s current vs target maturity, color-coded by the size of the gap. The priority backlog weighs each gap by business impact, strategic importance, risk, urgency, scarcity, and customer impact — invest first in the high-driver, high-gap corner, protect capabilities already at target, and rationalize low-driver, high-maturity areas.';

export const GAP_CONCEPTS: Concept[] = [
  {
    id: 'capability-gaps',
    term: 'Capability Gap Analysis',
    short: 'Comparing current vs required capability maturity to reveal where investment is needed most.',
    what: 'The assessment of each capability’s current maturity against its target maturity, combined with a multi-driver prioritization (business impact, strategic importance, risk, urgency, scarcity, customer impact), to produce a prioritized gap backlog.',
    why: 'Resources are finite. The gap analysis tells you which capabilities to invest in, protect, or rationalize — instead of spreading effort evenly across everything.',
    when: 'After the capability map exists, before learning and workforce investment is committed.',
    inputs: ['Capability map', 'Maturity scale (Reactive → Optimized)', 'Strategic importance ratings', 'Current-state evidence'],
    how: ['Score current maturity per capability', 'Set target maturity', 'Diagnose the gap type', 'Compute the gap', 'Weight by the six priority drivers', 'Prioritize the backlog'],
    output: 'A capability heatmap and a prioritized investment backlog, tagged with gap type.',
    who: ['Business leaders', 'Function heads', 'HR', 'Architecture teams'],
    decisions: ['What to build vs buy vs borrow', 'Where to invest first', 'What to protect', 'What to rationalize'],
    enablesNext: 'Learning pathways, workforce planning, and capability-building programs.',
    mistakes: ['Scoring maturity as a compliance badge instead of evidence', 'Prioritizing by gap size alone', 'Prescribing training for a technology or process gap', 'Treating every gap as equally urgent', 'No plan to re-assess over time'],
  },
];

export const GAP_SCENARIOS: Scenario[] = [
  {
    id: 'gap-s1',
    prompt: 'Two capabilities both have a gap of 2. One is Core (strategic importance 5), the other Enabling (2). Which do you fund first?',
    options: [
      { label: 'The Core capability — the priority drivers outweigh the table-stakes one.', correct: true, feedback: 'Correct. The same gap on a strategically important capability outweighs one on a table-stakes capability.' },
      { label: 'The Enabling one, because it is cheaper.', correct: false, feedback: 'Cost matters, but strategic importance is the primary weighting, not cost.' },
      { label: 'Split equally between both.', correct: false, feedback: 'Splitting evenly ignores strategic importance and dilutes the investment.' },
    ],
  },
  {
    id: 'gap-s2',
    prompt: 'A capability is already at target maturity but has high importance. What should you do?',
    options: [
      { label: 'Protect it — sustain the investment so it does not slip.', correct: true, feedback: 'Correct. High-importance, at-target capabilities must be protected, not neglected.' },
      { label: 'Ignore it and fund gaps only.', correct: false, feedback: 'Ignoring it lets a differentiator decay — the next heatmap will show a new gap.' },
      { label: 'Over-invest to push it higher.', correct: false, feedback: 'If it is at target, extra investment has diminishing returns; protect, don’t gold-plate.' },
    ],
  },
  {
    id: 'gap-s3',
    prompt: 'RegulaTech scores “Data Engineering & Integrity” at 2 (Basic) against a target of 5 (Optimized). What does that gap mean?',
    options: [
      { label: 'Data integrity is a high-priority build — a strategic, high-gap investment.', correct: true, feedback: 'Correct. A 3-point gap on a Core, high-importance capability is a top investment priority.' },
      { label: 'It is fine because it is at 2 of 5.', correct: false, feedback: 'A large gap to a high target is exactly the signal to invest.' },
      { label: 'Lower the target instead.', correct: false, feedback: 'Lowering the target hides the risk rather than addressing it.' },
    ],
  },
  {
    id: 'gap-s4',
    prompt: 'What does “Integrated” (level 4) mean on the maturity scale?',
    options: [
      { label: 'Connected end-to-end with other capabilities and data-driven.', correct: true, feedback: 'Correct. Integrated means the capability connects across the organization and runs on data.' },
      { label: 'Ad hoc and reactive.', correct: false, feedback: 'Ad hoc and reactive is level 1 (Reactive).' },
      { label: 'Continuously improving.', correct: false, feedback: 'Continuous improvement is level 5 (Optimized).' },
    ],
  },
  {
    id: 'gap-s5',
    prompt: 'Why re-assess the heatmap periodically?',
    options: [
      { label: 'Capabilities and targets change as the business changes — the heatmap is a snapshot, not a one-off.', correct: true, feedback: 'Correct. Re-assessment keeps priorities aligned to a moving strategy.' },
      { label: 'Because auditors require it.', correct: false, feedback: 'It is a strategy discipline, not a compliance exercise.' },
      { label: 'You don’t — it is a one-time exercise.', correct: false, feedback: 'A one-time heatmap goes stale and stops guiding investment.' },
    ],
  },
  {
    id: 'gap-s6',
    prompt: 'RegulaTech’s data-integrity gap is mostly outdated tooling and manual steps, not missing people. Which gap type is this?',
    options: [
      { label: 'Technology and Process — tooling and ways of working, not people or skills.', correct: true, feedback: 'Correct. When tooling and steps are the constraint, training alone will not close the gap.' },
      { label: 'Skill — the analysts need more training.', correct: false, feedback: 'If the constraint is tooling and manual process, more training is the wrong prescription.' },
      { label: 'Capacity — hire more analysts.', correct: false, feedback: 'Adding headcount to a tooling/process problem scales the waste, not the outcome.' },
    ],
  },
];

export const GAP_QUIZ: QuizQuestion[] = [
  {
    id: 'gap-q1',
    question: 'Capability priority is best computed as…',
    options: [
      'Gap alone',
      'A weighted blend of business impact, strategic importance, risk, urgency, scarcity, and customer impact, times the gap',
      'Current maturity alone',
      'Number of people involved',
    ],
    correctIndex: 1,
    explanation: 'Priority weights the gap by six drivers so big gaps on important, urgent, scarce capabilities rise to the top.',
  },
  {
    id: 'gap-q2',
    question: 'Which maturity level describes “ad hoc and reactive”?',
    options: ['Reactive', 'Integrated', 'Defined', 'Optimized'],
    correctIndex: 0,
    explanation: 'Reactive (level 1) is ad hoc and unpredictable; Optimized (5) is continuously improving.',
  },
  {
    id: 'gap-q3',
    question: 'A capability at target maturity with high importance should be…',
    options: ['Rationalized', 'Protected', 'Ignored', 'Decommissioned'],
    correctIndex: 1,
    explanation: 'High-importance, at-target capabilities must be protected to keep their edge.',
  },
  {
    id: 'gap-q4',
    question: 'The capability heatmap’s two key axes are…',
    options: [
      'Cost and headcount',
      'Current vs target maturity, weighted by strategic importance',
      'Location and tenure',
      'Revenue and profit',
    ],
    correctIndex: 1,
    explanation: 'The heatmap contrasts current vs target maturity and weights gaps by importance.',
  },
  {
    id: 'gap-q5',
    question: 'A large gap on a low-importance capability suggests…',
    options: [
      'Top priority investment',
      'Likely rationalize or defer — low strategic payoff',
      'Immediate headcount increase',
      'Ignoring the capability map',
    ],
    correctIndex: 1,
    explanation: 'Low-importance, high-gap capabilities are candidates to defer or rationalize.',
  },
  {
    id: 'gap-q6',
    question: 'A team understands the rules on paper but has never delivered a client implementation. Which gap type is this?',
    options: ['Experience', 'Knowledge', 'Technology', 'Process'],
    correctIndex: 0,
    explanation: 'Understanding without applied practice is an experience gap, which needs on-the-job exposure rather than a refresher course.',
  },
];

export interface GapAssessment {
  capabilityId: string;
  name: string;
  current: number;
  target: number;
  gapType: string;
  factors: PriorityFactors;
}

export interface GapDraft {
  assessments: GapAssessment[];
}

export function emptyGapDraft(): GapDraft {
  return { assessments: [] };
}

export function readGapDraft(data: unknown): GapDraft {
  if (!data || typeof data !== 'object') return emptyGapDraft();
  const d = data as Partial<GapDraft>;
  if (!Array.isArray(d.assessments)) return emptyGapDraft();
  return {
    assessments: d.assessments.map((a) => ({
      capabilityId: a.capabilityId,
      name: a.name,
      current: typeof a.current === 'number' ? a.current : 1,
      target: typeof a.target === 'number' ? a.target : 3,
      gapType: typeof a.gapType === 'string' ? a.gapType : 'Skill',
      factors: a.factors && typeof a.factors === 'object' ? a.factors : defaultFactors(1),
    })),
  };
}

export function capabilityById(id: string) {
  return ALL_CAPABILITIES.find((c) => c.id === id);
}
