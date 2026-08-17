export interface Topic {
  id: string;
  title: string;
  blurb: string;
  stage: number; // development stage 1-15 that will deliver this module
  keywords: string[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  keywords: string[];
}

export interface PageDef {
  route: string;
  title: string;
  shortTitle: string;
  description: string;
  keywords: string[];
  inNav?: boolean;
}

export interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  route: string;
  keywords: string[];
  type: 'page' | 'topic' | 'glossary' | 'stage';
}

// A curriculum stage in the Learning Journey. Progress and lock/unlock are
// tracked against these units.
export interface Stage {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  effort: string;
  prerequisite: string | null; // stage id, or null for the first stage
  delivery: number; // development stage (1-15) that will deliver this content
  topicIds: string[]; // related architecture node ids
}

export type StageStatus = 'locked' | 'available' | 'in-progress' | 'completed';

// Concise but real content for each architecture node on the master map.
export interface ArchitectureNodeContent {
  id: string; // matches a Topic id
  definition: string;
  purpose: string;
  inputs: string[];
  process: string[];
  outputs: string[];
  dependencies: string[]; // Topic ids this node depends on
  example: string; // example grounded in the fictional RegTech/SaaS org
  relatedTemplates: string[]; // Tool ids
  decisions: string[]; // choices that need to be made
  relatedFrameworks: string[]; // Framework ids
}

// One stage of the "How to Build It" journey on the Architecture Map.
// Each stage groups the architecture topics built in that step.
export interface BuildPhase {
  id: string;
  name: string;
  what: string; // what happens in this stage
  why: string; // why this stage is necessary
  output: string; // headline output
  icon: string; // icon key rendered by the map
  topicIds: string[]; // Topic ids built in this stage
  activities: string[]; // key activities (actions the team takes)
  inputs: string[]; // information required before starting
  decisions: string[]; // choices to make
  outputs: string[]; // everything produced at the end
  done: string; // how you know the stage is finished
  relationshipToNext: string; // connector label to the next stage
  relatedFrameworks: string[]; // Framework ids
  relatedTools: string[]; // Tool ids
  example: string; // example grounded in the fictional RegTech/SaaS org
}

export interface ModuleProgress {
  completed: boolean;
  progress: number; // 0-100
  completedAt?: string;
  score?: ScoreEntry; // latest knowledge-check result, if any
  result?: StageResult; // latest assessment outcome, if any (e.g. maturity level)
  data?: unknown; // arbitrary structured result (e.g. job architecture draft)
}

export interface ScoreEntry {
  correct: number;
  total: number;
  pct: number;
}

export interface StageResult {
  label: string;
  detail: string;
}

export type ProgressMap = Record<string, ModuleProgress>;
