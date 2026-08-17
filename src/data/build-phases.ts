import type { BuildPhase } from './types';

// The "How to Build It" journey shown on the Architecture Map.
//
// This is NOT a second copy of the architecture content: it groups the real
// architecture topics (data/topics.ts) into the order you would actually build
// them, and its resource links point only at frameworks, tools, and learning
// stages that already exist in the application.
//
// The 8 stages follow the consulting methodology already used across the
// academy (Discover → Diagnose → Design → Validate → Implement → Adopt →
// Govern → Improve), translated into the build order a practitioner follows.
export const BUILD_PHASES: BuildPhase[] = [
  {
    id: 'understand-the-need',
    name: 'Understand the need',
    what: 'Connect the architecture to business strategy and win the mandate to build.',
    why: 'Every people decision must trace back to business intent. If the need is not clear, the build has no purpose, no sponsor, and no way to measure success.',
    output: 'A clear mandate and strategic targets',
    icon: 'target',
    topicIds: ['business-strategy'],
    activities: [
      'Articulate the strategic objectives',
      'Identify the capabilities the strategy requires',
      'Translate the strategy into people implications',
      'Secure sponsorship and define scope',
    ],
    inputs: ['Company vision and mission', 'Market and competitive position', 'Growth and product goals', 'Executive priorities'],
    decisions: ['What problem is this architecture solving?', 'What is in scope — and what is not?', 'Who sponsors and owns the build?', 'What does success look like?'],
    outputs: ['Strategic objectives', 'Required organizational capabilities', 'Clear scope and sponsorship'],
    done: 'You can state in one sentence why the architecture exists and who asked for it.',
    relationshipToNext: 'defines what to examine',
    relatedFrameworks: [],
    relatedTools: ['business-case'],
    example:
      'The RegTech/SaaS company is expanding from regulatory reporting into banking-technology SaaS, so leadership asks for a people architecture that can support deeper data and analytics capability.',
  },
  {
    id: 'assess-current-state',
    name: 'Assess the current state',
    what: 'Map the operating model and organization design you are building on — and what exists today.',
    why: 'You cannot design a target architecture without knowing the current structure, how work flows, and how accountabilities are arranged.',
    output: 'A current-state picture to build on',
    icon: 'clipboard',
    topicIds: ['operating-model', 'organization-design'],
    activities: [
      'Map the value-creating activities',
      'Group work into functions and units',
      'Define how units coordinate and hand off work',
      'Inventory existing roles and titles',
    ],
    inputs: ['Business strategy', 'Current organizational structure', 'Value chain and delivery processes', 'Inventory of existing roles and titles'],
    decisions: ['Which functions are in scope?', 'Where is the same work described inconsistently today?'],
    outputs: ['Current-state baseline', 'Function map', 'Inventory of existing roles and titles'],
    done: 'You know the current structure, can list today\u2019s titles, and can see where descriptions are inconsistent.',
    relationshipToNext: 'supplies the raw material',
    relatedFrameworks: [],
    relatedTools: [],
    example:
      'The audit of hundreds of ad-hoc titles shows the same kind of work described differently across teams — the raw material the new architecture must clean up.',
  },
  {
    id: 'build-central-spine',
    name: 'Build the central spine',
    what: 'Create the standardized structure of job families, jobs, levels, and career tracks — the heart of the architecture.',
    why: 'This is the spine every other layer hangs off. One consistent way to describe and compare all work makes evaluation, careers, skills, and rewards defensible.',
    output: 'Job families, jobs, levels, and job profiles',
    icon: 'layers',
    topicIds: ['job-architecture', 'job-evaluation'],
    activities: [
      'Define job families and sub-families',
      'Group substantially similar jobs',
      'Define job levels and career tracks',
      'Write job profiles',
      'Evaluate jobs and assign consistent grades',
    ],
    inputs: ['Organization design', 'Inventory of current roles and titles', 'Job profiles', 'Evaluation factors and criteria', 'Leveling principles'],
    decisions: ['How many families and levels?', 'Which evaluation method — point factor, ranking, or market?', 'Where does each job sit?'],
    outputs: ['Job families and sub-families', 'Job catalogue', 'Job levels and grades', 'Job profiles'],
    done: 'Every job has a profile, a family, and a consistent level.',
    relationshipToNext: 'defines the work people do',
    relatedFrameworks: ['hay', 'ipe', 'ggs', 'gradar', 'point-factor', 'market-pricing'],
    relatedTools: ['job-profile', 'evaluation-sheet', 'cs-job-evaluation', 'sd-job-profile', 'sd-evaluation-sheet'],
    example:
      'The company standardizes ad-hoc titles into families — Product, Engineering, Customer Success — and evaluates each job on scope, complexity, accountability, and impact to place it on a consistent grade.',
  },
  {
    id: 'describe-the-people',
    name: 'Describe the people',
    what: 'Add career pathways, competencies, and skills so the architecture describes the people who do the work.',
    why: 'Work structures say what a job is; competencies and skills say what good looks like and what people can actually do.',
    output: 'Career tracks, competencies, skills, and role profiles',
    icon: 'users',
    topicIds: ['career-architecture', 'competencies', 'skills', 'role-mapping'],
    activities: [
      'Define career tracks (IC, manager, technical expert)',
      'Build or adopt a competency dictionary',
      'Curate the skills taxonomy',
      'Map roles to the skills and competencies they need',
      'Set proficiency expectations',
    ],
    inputs: ['Job levels and tracks', 'Proficiency-level definitions', 'Skill taxonomies (SFIA, ESCO, O*NET)', 'Role requirements'],
    decisions: ['Which career tracks do you need?', 'Adopt an existing taxonomy or build your own?', 'What proficiency scale do you use?'],
    outputs: ['Career tracks and ladders', 'Competency dictionary', 'Skills taxonomy', 'Role-to-skill mapping'],
    done: 'Every role knows its pathway and the skills and competencies it needs — and at what level.',
    relationshipToNext: 'reveals the gaps',
    relatedFrameworks: ['dual-ladder', 'lominger', 'onet', 'esco', 'sfia'],
    relatedTools: ['competency-entry', 'skills-matrix', 'cs-competency', 'cs-skills', 'sd-competency-entry', 'sd-skills-matrix'],
    example:
      'A senior engineer can advance on a technical-expert track without becoming a manager, and the Data Analyst role lists the skills it needs — SQL, statistics, data visualization — with target proficiencies.',
  },
  {
    id: 'close-capability-gaps',
    name: 'Close the capability gaps',
    what: 'Measure organizational capabilities against the strategy and turn the gaps into learning.',
    why: 'The architecture must produce business outcomes. You need to know which abilities the organization lacks and build them deliberately.',
    output: 'Capability map, gap heatmap, and learning pathways',
    icon: 'gauge',
    topicIds: ['capabilities', 'capability-gaps', 'learning'],
    activities: [
      'Define the capability map and owners',
      'Score maturity and strategic importance',
      'Identify and prioritize gaps',
      'Design learning pathways',
      'Close gaps with build, buy, or borrow',
    ],
    inputs: ['Business strategy', 'Capability model (maturity levels)', 'Current state', 'Capability and skill gaps', 'Delivery model (70-20-10)'],
    decisions: ['Which gaps do you close first?', 'Build, buy, or borrow for each?', 'Who owns each capability?'],
    outputs: ['Capability map', 'Capability heatmap', 'Gap register', 'Learning pathways'],
    done: 'You know the top gaps and have a learning pathway or plan to close each one.',
    relationshipToNext: 'produces the design to sign off',
    relatedFrameworks: ['cmmi', 'heatmap', '702010'],
    relatedTools: ['capability-heatmap', 'learning-pathway', 'sd-capability-heatmap', 'sd-learning-pathway'],
    example:
      'The heatmap shows \u201cRegulatory Analytics\u201d as high-importance but low-maturity — the top gap — so the company builds a data-analytics learning pathway to close it.',
  },
  {
    id: 'validate-calibrate',
    name: 'Validate & calibrate',
    what: 'Check the design with stakeholders and subject-matter experts, calibrate grades, and pilot before rolling out.',
    why: 'An architecture that no one recognizes or trusts will not be used. Validation catches mistakes while they are still cheap to fix.',
    output: 'Calibrated grades and signed-off role profiles',
    icon: 'shield',
    topicIds: ['job-evaluation', 'role-mapping'],
    activities: [
      'Calibrate job grades across the organization',
      'Validate role profiles with owners and SMEs',
      'Stress-test the design against real people and roles',
      'Pilot before full rollout',
    ],
    inputs: ['Draft job profiles and grades', 'Stakeholder and subject-matter-expert input', 'Real role data'],
    decisions: ['Who needs to sign off?', 'Which roles do you pilot with?', 'What changes before rollout?'],
    outputs: ['Calibrated grades', 'Signed-off role profiles', 'Pilot results'],
    done: 'Stakeholders agree the architecture is accurate, fair, and workable — and you have sign-off.',
    relationshipToNext: 'unlocks implementation',
    relatedFrameworks: [],
    relatedTools: ['evaluation-sheet', 'cs-job-evaluation'],
    example:
      'Calibration sessions find two \u201cSenior\u201d roles sitting at very different levels; they are re-scored so the grades are consistent before rollout.',
  },
  {
    id: 'run-the-system',
    name: 'Run the system',
    what: 'Put the architecture to work: performance, talent, succession, workforce planning, mobility, and the employee experience.',
    why: 'The architecture creates value only once it shapes how people are managed, developed, moved, and experienced day to day.',
    output: 'An operating people system',
    icon: 'rocket',
    topicIds: ['performance', 'talent', 'succession', 'workforce-planning', 'internal-mobility', 'employee-experience'],
    activities: [
      'Align goals to the strategy and architecture',
      'Identify critical roles and assess potential',
      'Plan succession for critical roles',
      'Forecast demand versus supply; choose build, buy, borrow, or bridge',
      'Enable internal mobility through adjacent skills',
      'Design the key lifecycle moments',
    ],
    inputs: ['Job architecture', 'Competency and skills data', 'Business goals', 'Critical roles', 'Workforce and attrition data', 'Open roles and pathways'],
    decisions: ['What gets measured?', 'Which roles are critical?', 'How do you fill gaps — build, buy, borrow, or bridge?'],
    outputs: ['Goal framework', 'Critical-role register', 'Succession plans', 'Resourcing plan', 'Mobility paths'],
    done: 'Hiring, development, promotion, and retention decisions run on the architecture.',
    relationshipToNext: 'needs measurement & rules',
    relatedFrameworks: ['9box', 'bbbb'],
    relatedTools: ['succession-plan', 'cs-talent', 'sd-succession-plan'],
    example:
      'Goals cascade from strategy, the talent review surfaces a bench for the critical \u201cHead of Regulatory Analytics\u201d role, and a support analyst moves into junior data analytics through adjacent skills.',
  },
  {
    id: 'measure-govern-improve',
    name: 'Measure, govern & improve',
    what: 'Track the metrics that prove value, and keep the architecture consistent as the organization changes.',
    why: 'Without governance the architecture decays back into ad-hoc titles; without analytics nobody can see whether it works.',
    output: 'A governed, measured, continuously improving system',
    icon: 'loop',
    topicIds: ['analytics', 'governance'],
    activities: [
      'Define the metrics that matter',
      'Collect and report people data',
      'Establish a governance charter and cadence',
      'Assign decision rights',
      'Review and improve the architecture',
    ],
    inputs: ['People data', 'Standards (ISO 30414)', 'Architecture standards', 'Stakeholder structure'],
    decisions: ['Which metrics do you track?', 'Who approves changes to the architecture?', 'How often do you review?'],
    outputs: ['Metrics dashboard', 'Governance charter', 'Decision rights', 'Improvement roadmap'],
    done: 'A governance board meets on a cadence, metrics are reported, and the architecture keeps improving.',
    relationshipToNext: 'locks in continuous improvement',
    relatedFrameworks: ['iso30414', 'adkar', 'kotter'],
    relatedTools: ['governance-charter', 'cs-ai', 'sd-governance-charter'],
    example:
      'A governance board meets quarterly to approve job-family changes and new skills, and the company tracks internal-mobility rate to prove the architecture\u2019s value.',
  },
];

export function getBuildPhase(id: string): BuildPhase | undefined {
  return BUILD_PHASES.find((p) => p.id === id);
}

export function getBuildPhaseForTopic(topicId: string): BuildPhase | undefined {
  return BUILD_PHASES.find((p) => p.topicIds.includes(topicId));
}
