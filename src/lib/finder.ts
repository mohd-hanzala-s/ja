// AI Problem Solver / Framework Finder engine.
//
// Local, deterministic, grounded entirely in the application's own data
// (frameworks.ts, tools.ts, topics.ts, stages.ts). No external services, no
// LLM calls, no hallucination: every recommendation traces to a real record.
//
// The engine works in three steps:
//   1. detect CONCEPTS in the user's problem text (finder-concepts.ts)
//   2. score every framework by text overlap + concept membership
//   3. return an outcome: empty | no-match | low-confidence | result

import type { Framework } from '../data/frameworks';
import type { ToolItem } from '../data/tools';
import type { Topic } from '../data/types';
import type { Stage } from '../data/types';
import { FRAMEWORKS } from '../data/frameworks';
import { getTool } from '../data/tools';
import { TOPICS } from '../data/topics';
import { STAGES } from '../data/stages';
import {
  FINDER_CONCEPTS,
  getConcept,
  type FinderConcept,
} from '../data/finder-concepts';
import { getFrameworkOutputs } from '../data/finder-outputs';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Confidence = 'High' | 'Strong' | 'Moderate' | 'Weak';

export interface DetectedConcept {
  concept: FinderConcept;
  matches: string[];
  weight: number;
}

export interface FrameworkScore {
  framework: Framework;
  score: number;
  textScore: number;
  conceptScore: number;
}

export interface Recommendation {
  framework: Framework;
  confidence: Confidence;
  score: number;
  why: string;
  evidence: {
    problem: string[]; // concept labels detected in the user's problem
    framework: string[]; // concept labels the framework actually addresses
  };
}

export interface ToolRecommendation {
  tool: ToolItem;
  phase: string; // methodology phase the tool supports (e.g. DISCOVER)
  role: string; // short explanation of what the tool does
}

export interface FinderLearnMore {
  frameworks: Framework[];
  tools: ToolItem[];
  topics: Topic[];
  stages: Stage[];
}

export interface FinderResult {
  interpretation: string;
  concepts: string[]; // detected concept labels
  best: Recommendation;
  supporting: Recommendation[];
  tools: ToolRecommendation[];
  implementation: string[];
  outputs: string[];
  learnMore: FinderLearnMore;
}

export interface FollowUpOption {
  id: string;
  label: string;
  concepts: string[]; // concept ids to boost when selected
}

export interface FollowUp {
  question: string;
  options: FollowUpOption[];
}

export type FinderOutcome =
  | { kind: 'empty' }
  | { kind: 'no-match'; related: string[] }
  | { kind: 'low-confidence'; followUp: FollowUp; partial: Recommendation[] }
  | { kind: 'result'; result: FinderResult };

export const FOLLOW_UP: FollowUp = {
  question: 'Are you solving this at…',
  options: [
    { id: 'organisation', label: 'Organisation level', concepts: ['analytics', 'governance', 'workforce', 'capability', 'change'] },
    { id: 'business-unit', label: 'Business-unit level', concepts: ['capability', 'learning', 'performance', 'job-architecture'] },
    { id: 'individual-role', label: 'Individual-role level', concepts: ['career', 'skills', 'competency', 'role-mapping', 'mobility', 'talent'] },
  ],
};

export function getFollowUpOption(id: string): FollowUpOption | undefined {
  return FOLLOW_UP.options.find((o) => o.id === id);
}

/* ------------------------------------------------------------------ */
/* Text helpers                                                        */
/* ------------------------------------------------------------------ */

function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(s: string): string[] {
  return s ? s.split(' ').filter(Boolean) : [];
}

function keywordMatches(keyword: string, text: string, tokens: string[]): boolean {
  const kw = normalize(keyword);
  if (!kw) return false;
  if (kw.includes(' ')) {
    return text.includes(kw);
  }
  return tokens.some((t) => t.startsWith(kw));
}

/* ------------------------------------------------------------------ */
/* Step 1 — detect concepts                                            */
/* ------------------------------------------------------------------ */

export function detectConcepts(problem: string): DetectedConcept[] {
  const text = normalize(problem);
  const tokens = tokenize(text);
  if (!text) return [];
  const found: DetectedConcept[] = [];
  for (const concept of FINDER_CONCEPTS) {
    const matches = concept.keywords.filter((kw) => keywordMatches(kw, text, tokens));
    if (matches.length > 0) {
      found.push({ concept, matches, weight: matches.length });
    }
  }
  return found.sort((a, b) => b.weight - a.weight);
}

/* ------------------------------------------------------------------ */
/* Step 2 — score frameworks                                           */
/* ------------------------------------------------------------------ */

function frameworkText(f: Framework): string {
  return [
    f.name,
    f.category,
    f.note,
    f.purpose,
    f.usage,
    ...f.content.overview,
    ...f.content.components,
  ].join(' ');
}

function textScoreFor(f: Framework, problemTokens: string[]): number {
  const hay = normalize(frameworkText(f));
  const hayTokens = new Set(tokenize(hay));
  let score = 0;
  for (const t of problemTokens) {
    if (t.length < 3) continue;
    if (hayTokens.has(t)) score += 15;
    else if (hay.includes(t)) score += 4;
    else if ([...hayTokens].some((h) => h.startsWith(t))) score += 3;
  }
  return score;
}

// A framework that owns a concept (listed first) is the strongest signal, so
// concept score must dominate over incidental text overlap. Weight per concept
// is normalised so a single-framework concept (e.g. 70-20-10) is as strong a
// signal as the best framework in a crowded concept (e.g. skills taxonomies).
function conceptScoreFor(frameworkId: string, detected: DetectedConcept[]): number {
  let score = 0;
  for (const d of detected) {
    const idx = d.concept.frameworks.indexOf(frameworkId);
    if (idx >= 0) {
      const len = d.concept.frameworks.length;
      score += Math.round((150 * (len - idx)) / len);
    }
  }
  return score;
}

export function rankFrameworks(
  problem: string,
  detected: DetectedConcept[],
): FrameworkScore[] {
  const text = normalize(problem);
  const tokens = tokenize(text);

  return FRAMEWORKS.map((f) => {
    const textScore = textScoreFor(f, tokens);
    const conceptScore = conceptScoreFor(f.id, detected);
    return { framework: f, score: textScore + conceptScore, textScore, conceptScore };
  }).sort((a, b) => b.score - a.score);
}

function confidenceFor(score: number): Confidence {
  if (score >= 190) return 'High';
  if (score >= 110) return 'Strong';
  if (score >= 45) return 'Moderate';
  return 'Weak';
}

/* ------------------------------------------------------------------ */
/* Step 3 — assemble the recommendation                                */
/* ------------------------------------------------------------------ */

function conceptLabelsForFramework(frameworkId: string): string[] {
  return FINDER_CONCEPTS.filter((c) => c.frameworks.includes(frameworkId)).map((c) => c.label);
}

function buildWhy(f: Framework, detected: DetectedConcept[]): string {
  const labels = detected.map((d) => d.concept.label);
  const overlap = labels.filter((l) => conceptLabelsForFramework(f.id).includes(l));
  const shown = overlap.length > 0 ? overlap : labels;
  if (shown.length === 0) {
    return `The ${f.name} framework's purpose — ${f.purpose} — directly matches what you described. In practice, ${f.usage}`;
  }
  return `Your problem matches ${shown.join('; ').toLowerCase()}. The ${f.name} framework's purpose — ${f.purpose} — addresses exactly that: ${f.usage}`;
}

function buildPairWhy(support: FrameworkScore, primary: Framework): string {
  const topicTitles = new Map(TOPICS.map((t) => [t.id, t.title]));
  const sharedConcepts = FINDER_CONCEPTS
    .filter((c) => c.frameworks.includes(primary.id) && c.frameworks.includes(support.framework.id))
    .map((c) => c.label);
  const sharedTopics = primary.relatedTopics.filter((t) => support.framework.relatedTopics.includes(t));
  const ground =
    sharedConcepts.length > 0
      ? sharedConcepts.join('; ')
      : sharedTopics.length > 0
        ? sharedTopics.map((t) => topicTitles.get(t) ?? t).join('; ')
        : 'the same area of people practice';
  return `Pairs with ${primary.name} because both work on ${ground}: ${support.framework.purpose}`;
}

function buildRecommendation(
  score: FrameworkScore,
  detected: DetectedConcept[],
  primary?: Framework
): Recommendation {
  return {
    framework: score.framework,
    confidence: confidenceFor(score.score),
    score: score.score,
    why: primary ? buildPairWhy(score, primary) : buildWhy(score.framework, detected),
    evidence: {
      problem: detected.slice(0, 4).map((d) => d.concept.label),
      framework: conceptLabelsForFramework(score.framework.id).slice(0, 4),
    },
  };
}

function toolRole(tool: ToolItem): { phase: string; role: string } {
  return {
    phase: tool.whenToUse.includes('DISCOVER')
      ? 'DISCOVER'
      : tool.whenToUse.includes('DIAGNOSE')
        ? 'DIAGNOSE'
        : tool.whenToUse.includes('DESIGN')
          ? 'DESIGN'
          : tool.whenToUse.includes('VALIDATE')
            ? 'VALIDATE'
            : tool.whenToUse.includes('IMPLEMENT')
              ? 'IMPLEMENT'
              : tool.whenToUse.includes('GOVERN')
                ? 'GOVERN'
                : 'USAGE',
    role: tool.note,
  };
}

function resolveTools(primary: Framework, detected: DetectedConcept[]): ToolRecommendation[] {
  const ids = new Set<string>();
  for (const id of primary.relatedTools) ids.add(id);
  // Add the concept's tools for detected concepts so a fresh problem always
  // surfaces at least the directly relevant templates.
  for (const d of detected) for (const id of d.concept.tools) ids.add(id);
  // Safety net: never recommend the same physical tool twice.
  const seen = new Set<string>();
  const tools: ToolRecommendation[] = [];
  for (const id of ids) {
    const tool = getTool(id);
    if (!tool || seen.has(tool.id)) continue;
    seen.add(tool.id);
    const { phase, role } = toolRole(tool);
    tools.push({ tool, phase, role });
  }
  return tools.slice(0, 4);
}

function sharesConcept(a: Framework, b: Framework): boolean {
  const aConcepts = new Set(FINDER_CONCEPTS.filter((c) => c.frameworks.includes(a.id)).map((c) => c.id));
  return FINDER_CONCEPTS.some((c) => c.frameworks.includes(b.id) && aConcepts.has(c.id));
}

function sharesTopic(a: Framework, b: Framework): boolean {
  return a.relatedTopics.some((t) => b.relatedTopics.includes(t));
}

// Supporting frameworks must be genuinely related: linked in the data
// (related), addressing the same concept, or covering the same topic. Never
// surface a framework that merely shares incidental words with the problem.
function resolveSupporting(best: FrameworkScore, ranked: FrameworkScore[]): FrameworkScore[] {
  const chosen = new Set([best.framework.id]);
  const byId = new Map(ranked.map((s) => [s.framework.id, s]));
  const ordered: FrameworkScore[] = [];
  const consider = (s: FrameworkScore | undefined): boolean => {
    if (!s || s.score <= 0 || chosen.has(s.framework.id)) return false;
    const rel = s.framework.id !== best.framework.id &&
      (sharesConcept(best.framework, s.framework) || sharesTopic(best.framework, s.framework));
    if (!rel) return false;
    chosen.add(s.framework.id);
    ordered.push(s);
    return true;
  };
  for (const id of best.framework.related) consider(byId.get(id));
  for (const s of ranked) {
    if (ordered.length >= 2) break;
    consider(s);
  }
  return ordered.slice(0, 2);
}

function buildLearnMore(best: Framework, supporting: Framework[]): FinderLearnMore {
  const frameworkIds = new Set([best.id, ...supporting.map((s) => s.id)]);
  const topicIds = new Set(best.relatedTopics);
  return {
    frameworks: FRAMEWORKS.filter((f) => frameworkIds.has(f.id)),
    tools: best.relatedTools
      .map((id) => getTool(id))
      .filter((t): t is ToolItem => Boolean(t)),
    topics: TOPICS.filter((t) => topicIds.has(t.id)),
    stages: STAGES.filter((s) => s.topicIds.some((tid) => topicIds.has(tid))),
  };
}

/* ------------------------------------------------------------------ */
/* Public entry point                                                  */
/* ------------------------------------------------------------------ */

export interface FindOptions {
  /** Selected follow-up answer id (see FOLLOW_UP.options). */
  scope?: string;
}

export function findRecommendation(problem: string, opts: FindOptions = {}): FinderOutcome {
  const text = normalize(problem);
  if (!text) return { kind: 'empty' };

  // Concepts really present in the user's text (used for display + "why").
  const detected = detectConcepts(problem);

  // When a follow-up scope is chosen, that scope's concepts join the ranking
  // set so its frameworks rise — but display stays grounded in the real text.
  const scopeOption = opts.scope ? getFollowUpOption(opts.scope) : undefined;
  const effectiveDetected = [...detected];
  if (scopeOption) {
    for (const cid of scopeOption.concepts) {
      const c = getConcept(cid);
      if (c && !effectiveDetected.some((d) => d.concept.id === cid)) {
        effectiveDetected.push({ concept: c, matches: [], weight: 1 });
      }
    }
  }

  const ranked = rankFrameworks(problem, effectiveDetected);
  const best = ranked[0];

  // No strong signal at all → no-match (never invent an answer).
  if (detected.length === 0 && best.score < 30) {
    return {
      kind: 'no-match',
      related: FINDER_CONCEPTS.slice(0, 6).map((c) => c.id),
    };
  }

  // Weak/moderate signal — or no recognised concept at all — without a
  // follow-up already applied → ask once before committing to an answer.
  const confidence = confidenceFor(best.score);
  if (!opts.scope && (confidence === 'Weak' || confidence === 'Moderate' || detected.length === 0)) {
    const partial = [best, ...ranked.slice(1, 3)]
      .filter((s) => s.score > 0)
      .slice(0, 2)
      .map((s) => buildRecommendation(s, detected));
    return { kind: 'low-confidence', followUp: FOLLOW_UP, partial };
  }

  const bestRec = buildRecommendation(best, detected);
  const supportingScores = resolveSupporting(best, ranked);
  const supporting = supportingScores.map((s) => buildRecommendation(s, detected, best.framework));

  const scopeLabel = scopeOption?.label;
  const result: FinderResult = {
    interpretation:
      detected.length > 0
        ? `You described a problem that involves ${detected
            .slice(0, 3)
            .map((d) => d.concept.label.toLowerCase())
            .join(', ')}. Here is the framework in the library that most directly addresses it — and why.`
        : scopeLabel
          ? `You described a problem at the ${scopeLabel.toLowerCase()} level. Here is the framework in the library that best supports that level — and why.`
          : 'You described a problem the framework library can help with. Here is the closest match in the library — and why.',
    concepts: detected.map((d) => d.concept.label),
    best: bestRec,
    supporting,
    tools: resolveTools(best.framework, detected),
    implementation: best.framework.content.howItWorks,
    outputs: getFrameworkOutputs(best.framework.id),
    learnMore: buildLearnMore(best.framework, supportingScores.map((s) => s.framework)),
  };

  return { kind: 'result', result };
}

// Reusable primitives exposed for tests / future reuse.
export const finder = {
  normalize,
  detectConcepts,
  rankFrameworks,
  getConcept,
};
