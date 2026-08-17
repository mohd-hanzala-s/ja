// Phase groupings for the two "maps" of the academy:
//   - ARCH_PHASES groups the 20 connected-architecture topics into logical layers
//     (used by the Architecture Map).
//   - JOURNEY_PHASES groups the 25 curriculum stages into learning phases
//     (used by the Learning Journey map).
//
// Both are derived from the same underlying spine so the maps stay consistent,
// and both read the canonical topic/stage data instead of duplicating it.

export interface ArchPhase {
  id: string;
  name: string;
  blurb: string;
  topicIds: string[];
}

export interface JourneyPhase {
  id: string;
  name: string;
  blurb: string;
  stageIds: string[];
}

export const ARCH_PHASES: ArchPhase[] = [
  {
    id: 'foundation',
    name: 'Foundation',
    blurb: 'The business intent every people decision traces back to.',
    topicIds: ['business-strategy', 'operating-model', 'organization-design'],
  },
  {
    id: 'job-leveling',
    name: 'Job Architecture & Leveling',
    blurb: 'The central spine: one consistent way to describe and compare all work.',
    topicIds: ['job-architecture', 'job-evaluation'],
  },
  {
    id: 'careers-skills',
    name: 'Careers, Competencies & Skills',
    blurb: 'Pathways, behaviors, and abilities that make the architecture live.',
    topicIds: ['career-architecture', 'competencies', 'skills', 'role-mapping'],
  },
  {
    id: 'capability-learning',
    name: 'Capability & Learning',
    blurb: 'Organizational abilities, their gaps, and the development that closes them.',
    topicIds: ['capabilities', 'capability-gaps', 'learning'],
  },
  {
    id: 'talent-workforce',
    name: 'Talent, Succession & Workforce',
    blurb: 'Potential, readiness, and the right workforce for the future.',
    topicIds: ['performance', 'talent', 'succession', 'workforce-planning', 'internal-mobility'],
  },
  {
    id: 'experience-governance',
    name: 'Experience & Governance',
    blurb: 'The moments that shape work, the metrics that prove value, and continuous improvement.',
    topicIds: ['employee-experience', 'analytics', 'governance'],
  },
];

export const JOURNEY_PHASES: JourneyPhase[] = [
  {
    id: 'foundation',
    name: 'Foundation',
    blurb: 'What People Architecture is, and how strategy becomes structure.',
    stageIds: ['fundamentals', 'discovery', 'current-state-audit', 'organization-design'],
  },
  {
    id: 'job-leveling',
    name: 'Job Architecture & Leveling',
    blurb: 'Build the central spine and level it consistently.',
    stageIds: ['job-architecture', 'job-evaluation'],
  },
  {
    id: 'careers-skills',
    name: 'Careers, Competencies & Skills',
    blurb: 'Pathways, proficiency, and the skills each role requires.',
    stageIds: ['career-architecture', 'competencies', 'skills', 'role-mapping'],
  },
  {
    id: 'capability-learning',
    name: 'Capability & Learning',
    blurb: 'Capabilities, gaps, and the academy that closes them.',
    stageIds: ['capability', 'capability-gaps', 'learning-academy'],
  },
  {
    id: 'talent-workforce',
    name: 'Talent, Workforce & Experience',
    blurb: 'Performance, talent, succession, mobility, and experience.',
    stageIds: [
      'performance',
      'talent',
      'succession',
      'workforce-planning',
      'mobility',
      'employee-experience',
    ],
  },
  {
    id: 'governance-analytics',
    name: 'Governance, Analytics & AI',
    blurb: 'Keep the system consistent, measured, and responsibly intelligent.',
    stageIds: ['governance', 'analytics', 'ai'],
  },
  {
    id: 'apply-master',
    name: 'Apply & Master',
    blurb: 'Bring every framework together end to end.',
    stageIds: ['case-simulation', 'toolkit', 'capstone'],
  },
];

export function getArchPhaseForTopic(topicId: string): ArchPhase | undefined {
  return ARCH_PHASES.find((p) => p.topicIds.includes(topicId));
}

export function getJourneyPhaseForStage(stageId: string): JourneyPhase | undefined {
  return JOURNEY_PHASES.find((p) => p.stageIds.includes(stageId));
}
