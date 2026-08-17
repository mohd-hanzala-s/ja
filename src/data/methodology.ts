import { METHODOLOGY_PHASES } from './topics';
import { PLAYBOOK_STEPS, TOOLKIT_TOOL_CHOICES } from './toolkit';
import { WORKSHOP_AGENDAS } from './consulting-playbook';
import { TOOL_CATEGORIES } from './tools';

// The consulting methodology (DISCOVER → IMPROVE) assembled into one navigable
// structure. Each phase pulls together the objective, attendees, agenda, output,
// and "how" from the single sources of truth (topics, toolkit, playbook, tools)
// so the map never duplicates content.

export interface MethodologyPhase {
  key: string; // 'DISCOVER'
  number: number; // 1..8
  label: string; // 'Discover'
  hint: string; // one-line description
  objective: string; // what the phase is trying to achieve
  how: string; // how a practitioner executes it
  attendees: string; // who should be in the room
  agenda: string[]; // workshop agenda items
  output: string; // what the phase produces
  decision: { question: string; recommended: string } | null; // the key decision to make
  relationshipToNext: string; // connector label to the next phase
  toolIds: string[]; // tool category ids used at this phase
  prevKey: string | null;
  nextKey: string | null;
}

// Connector labels read as: "<previous phase> <relationship> <next phase>".
const RELATIONSHIPS: Record<string, string> = {
  DISCOVER: 'frames the problem',
  DIAGNOSE: 'exposes the gaps',
  DESIGN: 'builds the spine',
  VALIDATE: 'confirms the design',
  IMPLEMENT: 'deploys with governance',
  ADOPT: 'drives real usage',
  GOVERN: 'keeps it consistent',
  IMPROVE: 'locks in the loop',
};

export const METHODOLOGY: MethodologyPhase[] = METHODOLOGY_PHASES.map((p, i) => {
  const step = PLAYBOOK_STEPS.find((s) => s.phase === p.key);
  const workshop = WORKSHOP_AGENDAS.find((w) => w.phase === p.key);
  const toolIds = TOOL_CATEGORIES.filter((c) => c.phase === p.key).map((c) => c.id);
  const choice = TOOLKIT_TOOL_CHOICES.find((c) => c.title.startsWith(p.key));
  const prev = i > 0 ? METHODOLOGY_PHASES[i - 1] : undefined;
  const next = i < METHODOLOGY_PHASES.length - 1 ? METHODOLOGY_PHASES[i + 1] : undefined;
  return {
    key: p.key,
    number: i + 1,
    label: p.label,
    hint: p.hint,
    objective: workshop?.objective ?? '',
    how: step?.how ?? '',
    attendees: workshop?.attendees ?? '',
    agenda: workshop?.items ?? [],
    output: step?.output ?? workshop?.output ?? '',
    decision: choice
      ? {
          question: choice.description,
          recommended: choice.options[choice.recommendedIndex] ?? '',
        }
      : null,
    relationshipToNext: RELATIONSHIPS[p.key] ?? '',
    toolIds,
    prevKey: prev?.key ?? null,
    nextKey: next?.key ?? null,
  };
});

export function getMethodologyPhase(key: string): MethodologyPhase | undefined {
  return METHODOLOGY.find((p) => p.key === key);
}

export function getMethodologyPhaseForTool(toolId: string): MethodologyPhase | undefined {
  return METHODOLOGY.find((p) => p.toolIds.includes(toolId));
}
