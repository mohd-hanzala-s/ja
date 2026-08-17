import type { DiagramNode } from '../components/diagram/InteractiveDiagram';
import { TOPICS, METHODOLOGY_PHASES } from '../data/topics';

// The "one connected architecture" spine. Job Architecture is marked as the
// central spine (primary) in the visualization.
export function spineNodes(): DiagramNode[] {
  return TOPICS.map((t) => ({
    id: t.id,
    label: t.title,
    kind: t.id === 'job-architecture' ? 'primary' : 'default',
    description: t.blurb,
  }));
}

// The consulting methodology: DISCOVER → … → IMPROVE.
export function methodologyNodes(): DiagramNode[] {
  return METHODOLOGY_PHASES.map((p, i) => ({
    id: p.key,
    label: p.label,
    kind: i === 0 ? 'accent' : 'default',
    description: p.hint,
  }));
}
