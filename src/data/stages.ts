import type { Stage, StageStatus, ProgressMap } from './types';

// The curriculum: 25 stages in learning order. Progress is tracked against
// these units. Content is delivered stage-by-stage across development stages
// 3-14; this file defines navigation and structure only.
export const STAGES: Stage[] = [
  {
    id: 'fundamentals',
    number: 1,
    title: 'Fundamentals',
    shortTitle: 'Fundamentals',
    description: 'What People Architecture is, the canonical terminology (Position, Job, Role, Level, Track), and why Job Architecture is the central spine.',
    effort: '2–3 hrs',
    prerequisite: null,
    delivery: 3,
    topicIds: ['business-strategy', 'operating-model', 'organization-design'],
  },
  {
    id: 'discovery',
    number: 2,
    title: 'Discovery',
    shortTitle: 'Discovery',
    description: 'Translate business strategy into people implications: interviewing leaders, mapping strategy to structure, and framing the case for change.',
    effort: '3–4 hrs',
    prerequisite: 'fundamentals',
    delivery: 4,
    topicIds: ['business-strategy'],
  },
  {
    id: 'current-state-audit',
    number: 3,
    title: 'Current-State Audit',
    shortTitle: 'Current State',
    description: 'Assess what exists today: inventory jobs, levels, and titles, and expose inconsistencies, gaps, and risks.',
    effort: '3–4 hrs',
    prerequisite: 'discovery',
    delivery: 4,
    topicIds: ['organization-design'],
  },
  {
    id: 'organization-design',
    number: 4,
    title: 'Organization Design',
    shortTitle: 'Org Design',
    description: 'Design functions, spans of control, and decision rights to deliver the operating model.',
    effort: '3–4 hrs',
    prerequisite: 'current-state-audit',
    delivery: 4,
    topicIds: ['organization-design', 'operating-model'],
  },
  {
    id: 'job-architecture',
    number: 5,
    title: 'Job Architecture',
    shortTitle: 'Job Architecture',
    description: 'Build the central spine: job families, sub-families, jobs, levels, and career tracks.',
    effort: '5–6 hrs',
    prerequisite: 'organization-design',
    delivery: 5,
    topicIds: ['job-architecture'],
  },
  {
    id: 'job-evaluation',
    number: 6,
    title: 'Job Evaluation',
    shortTitle: 'Job Evaluation',
    description: 'Measure the relative size of jobs to level and grade them consistently and defensibly.',
    effort: '4–5 hrs',
    prerequisite: 'job-architecture',
    delivery: 6,
    topicIds: ['job-evaluation'],
  },
  {
    id: 'career-architecture',
    number: 7,
    title: 'Career Architecture',
    shortTitle: 'Career Architecture',
    description: 'Design pathways and ladders — including dual tracks — through which work and careers progress.',
    effort: '4–5 hrs',
    prerequisite: 'job-evaluation',
    delivery: 7,
    topicIds: ['career-architecture'],
  },
  {
    id: 'competencies',
    number: 8,
    title: 'Competencies',
    shortTitle: 'Competencies',
    description: 'Define the knowledge, behavior, and ability required for effective performance, with proficiency levels.',
    effort: '4–5 hrs',
    prerequisite: 'career-architecture',
    delivery: 7,
    topicIds: ['competencies'],
  },
  {
    id: 'skills',
    number: 9,
    title: 'Skills',
    shortTitle: 'Skills',
    description: 'Build a governed skills taxonomy and select or adapt an open standard (SFIA, ESCO, O*NET).',
    effort: '4–5 hrs',
    prerequisite: 'competencies',
    delivery: 8,
    topicIds: ['skills'],
  },
  {
    id: 'role-mapping',
    number: 10,
    title: 'Role Mapping',
    shortTitle: 'Role Mapping',
    description: 'Connect roles to the skills and competencies they require, producing role profiles.',
    effort: '3–4 hrs',
    prerequisite: 'skills',
    delivery: 8,
    topicIds: ['role-mapping'],
  },
  {
    id: 'capability',
    number: 11,
    title: 'Capability',
    shortTitle: 'Capability',
    description: 'Define the organizational abilities required to consistently produce desired business outcomes.',
    effort: '4–5 hrs',
    prerequisite: 'role-mapping',
    delivery: 9,
    topicIds: ['capabilities'],
  },
  {
    id: 'capability-gaps',
    number: 12,
    title: 'Capability Gaps',
    shortTitle: 'Capability Gaps',
    description: 'Assess current versus required capability and visualize gaps as heatmaps to prioritize investment.',
    effort: '3–4 hrs',
    prerequisite: 'capability',
    delivery: 9,
    topicIds: ['capability-gaps'],
  },
  {
    id: 'learning-academy',
    number: 13,
    title: 'Learning & Academy',
    shortTitle: 'Learning',
    description: 'Turn gaps into sequenced development pathways and an internal academy.',
    effort: '4–5 hrs',
    prerequisite: 'capability-gaps',
    delivery: 10,
    topicIds: ['learning'],
  },
  {
    id: 'performance',
    number: 14,
    title: 'Performance',
    shortTitle: 'Performance',
    description: 'Align goals and measurement to the architecture — outcomes, goals, and competencies.',
    effort: '4–5 hrs',
    prerequisite: 'learning-academy',
    delivery: 11,
    topicIds: ['performance'],
  },
  {
    id: 'talent',
    number: 15,
    title: 'Talent',
    shortTitle: 'Talent',
    description: 'Identify and develop potential against critical roles using performance and potential.',
    effort: '4–5 hrs',
    prerequisite: 'performance',
    delivery: 11,
    topicIds: ['talent'],
  },
  {
    id: 'succession',
    number: 16,
    title: 'Succession',
    shortTitle: 'Succession',
    description: 'Ensure readiness for critical roles over time — bench, readiness ratings, and development.',
    effort: '3–4 hrs',
    prerequisite: 'talent',
    delivery: 11,
    topicIds: ['succession'],
  },
  {
    id: 'workforce-planning',
    number: 17,
    title: 'Workforce Planning',
    shortTitle: 'Workforce Planning',
    description: 'Demand → supply → gap, then build, buy, or borrow to close it.',
    effort: '4–5 hrs',
    prerequisite: 'succession',
    delivery: 12,
    topicIds: ['workforce-planning'],
  },
  {
    id: 'mobility',
    number: 18,
    title: 'Mobility',
    shortTitle: 'Mobility',
    description: 'Move people through adjacent skills into target roles — internal mobility.',
    effort: '3–4 hrs',
    prerequisite: 'workforce-planning',
    delivery: 12,
    topicIds: ['internal-mobility'],
  },
  {
    id: 'employee-experience',
    number: 19,
    title: 'Employee Experience',
    shortTitle: 'Employee Experience',
    description: 'Design the lifecycle and the moments that shape how work feels.',
    effort: '3–4 hrs',
    prerequisite: 'mobility',
    delivery: 12,
    topicIds: ['employee-experience'],
  },
  {
    id: 'governance',
    number: 20,
    title: 'Governance',
    shortTitle: 'Governance',
    description: 'Keep the architecture consistent through a charter, cadence, and decision rights.',
    effort: '4–5 hrs',
    prerequisite: 'employee-experience',
    delivery: 13,
    topicIds: ['governance'],
  },
  {
    id: 'analytics',
    number: 21,
    title: 'Analytics',
    shortTitle: 'Analytics',
    description: 'Use metrics and evidence (ISO 30414) to govern and improve the system.',
    effort: '4–5 hrs',
    prerequisite: 'governance',
    delivery: 13,
    topicIds: ['analytics'],
  },
  {
    id: 'ai',
    number: 22,
    title: 'AI',
    shortTitle: 'AI',
    description: 'Apply AI to people practice responsibly — use cases, risks, and governance.',
    effort: '3–4 hrs',
    prerequisite: 'analytics',
    delivery: 13,
    topicIds: ['analytics', 'governance'],
  },
  {
    id: 'case-simulation',
    number: 23,
    title: 'Case Simulation',
    shortTitle: 'Case Simulation',
    description: 'Apply every framework end to end to the fictional RegTech/SaaS organization.',
    effort: '6–8 hrs',
    prerequisite: 'ai',
    delivery: 14,
    topicIds: [],
  },
  {
    id: 'toolkit',
    number: 24,
    title: 'Toolkit',
    shortTitle: 'Toolkit',
    description: 'The consulting toolkit: playbook, templates, cheat sheets, and sample documents.',
    effort: '3–4 hrs',
    prerequisite: 'case-simulation',
    delivery: 14,
    topicIds: [],
  },
  {
    id: 'capstone',
    number: 25,
    title: 'Capstone',
    shortTitle: 'Capstone',
    description: 'A final integrated project: design and govern a complete People Architecture.',
    effort: '8–10 hrs',
    prerequisite: 'toolkit',
    delivery: 14,
    topicIds: [],
  },
];

export function getStage(id: string): Stage | undefined {
  return STAGES.find((s) => s.id === id);
}

export function getStageByNumber(n: number): Stage | undefined {
  return STAGES.find((s) => s.number === n);
}

// A stage is unlocked when its prerequisite is null or the prerequisite stage
// is completed. This drives the lock/unlock chain across the curriculum.
export function isStageUnlocked(stage: Stage, progress: ProgressMap): boolean {
  if (stage.prerequisite === null) return true;
  return progress[stage.prerequisite]?.completed === true;
}

export function getStageStatus(stage: Stage, progress: ProgressMap): StageStatus {
  const p = progress[stage.id];
  if (p?.completed) return 'completed';
  if (isStageUnlocked(stage, progress)) {
    return p && p.progress > 0 ? 'in-progress' : 'available';
  }
  return 'locked';
}

// The first stage that is unlocked but not yet completed — the learner's next step.
export function nextRecommendedStage(progress: ProgressMap): Stage | null {
  for (const stage of STAGES) {
    const status = getStageStatus(stage, progress);
    if (status === 'available' || status === 'in-progress') return stage;
  }
  return null;
}
