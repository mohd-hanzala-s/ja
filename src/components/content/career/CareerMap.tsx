import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { InteractiveDiagram, type DiagramNode } from '../../diagram/InteractiveDiagram';
import type { CareerLadder } from '../../../data/career-architecture';

export function CareerMap({ ladder }: { ladder: CareerLadder }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = ladder.nodes.find((n) => n.id === selectedId) ?? null;

  const nodes: DiagramNode[] = ladder.nodes.map((n) => ({
    id: n.id,
    label: n.label,
    kind: n.kind,
    description: n.description,
  }));

  return (
    <Card padded>
      <span className="eyebrow">{ladder.title}</span>
      <p className="small muted" style={{ marginTop: 4 }}>
        {ladder.subtitle}
      </p>
      <InteractiveDiagram
        nodes={nodes}
        edges={ladder.edges}
        direction="TB"
        perLine={ladder.perLine}
        nodeWidth={168}
        onNodeClick={(n) => setSelectedId(n.id)}
        ariaLabel={ladder.title}
      />
      <div className="diagram-legend">
        <Badge variant="neutral">Management / standard track</Badge>
        <Badge variant="primary">Apex / leadership</Badge>
        <Badge variant="accent">Expert (dual-ladder) track</Badge>
      </div>
      {selected ? (
        <div className="career-map__detail">
          <h4 className="career-map__detail-head">{selected.label}</h4>
          <p className="small muted">{selected.description}</p>
          <p className="small">
            <strong>Advance by:</strong> {selected.move}
          </p>
        </div>
      ) : (
        <p className="small muted" style={{ marginTop: 12 }}>
          Select a level to see its scope and how to advance from it.
        </p>
      )}
    </Card>
  );
}
