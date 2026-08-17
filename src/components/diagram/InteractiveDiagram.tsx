import { useId, useMemo, useState } from 'react';

export interface DiagramNode {
  id: string;
  label: string;
  kind?: 'default' | 'primary' | 'accent' | 'muted';
  description?: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
}

interface InteractiveDiagramProps {
  nodes: DiagramNode[];
  edges?: DiagramEdge[];
  direction?: 'LR' | 'TB';
  perLine?: number;
  nodeWidth?: number;
  nodeHeight?: number;
  gapX?: number;
  gapY?: number;
  onNodeClick?: (node: DiagramNode) => void;
  ariaLabel?: string;
}

interface Positioned {
  node: DiagramNode;
  x: number; // center x
  y: number; // center y
  w: number;
  h: number;
}

function wrapText(label: string, maxCharsPerLine: number): string[] {
  const words = label.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length > 2) {
    const first = lines[0];
    let second = lines.slice(1).join(' ');
    if (second.length > maxCharsPerLine - 1) second = second.slice(0, maxCharsPerLine - 2) + '…';
    return [first, second];
  }
  return lines;
}

function layoutFlow(
  nodes: DiagramNode[],
  direction: 'LR' | 'TB',
  perLine: number,
  w: number,
  h: number,
  gapX: number,
  gapY: number
): Positioned[] {
  return nodes.map((node, i) => {
    if (direction === 'TB') {
      const col = Math.floor(i / perLine);
      const row = i % perLine;
      return { node, x: col * (w + gapX) + w / 2, y: row * (h + gapY) + h / 2, w, h };
    }
    const row = Math.floor(i / perLine);
    const col = i % perLine;
    return { node, x: col * (w + gapX) + w / 2, y: row * (h + gapY) + h / 2, w, h };
  });
}

export function InteractiveDiagram({
  nodes,
  edges,
  direction = 'LR',
  perLine = 5,
  nodeWidth = 172,
  nodeHeight = 58,
  gapX = 44,
  gapY = 40,
  onNodeClick,
  ariaLabel,
}: InteractiveDiagramProps) {
  const markerId = useId().replace(/[:]/g, '');
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const positioned = useMemo(
    () => layoutFlow(nodes, direction, perLine, nodeWidth, nodeHeight, gapX, gapY),
    [nodes, direction, perLine, nodeWidth, nodeHeight, gapX, gapY]
  );

  const resolvedEdges: DiagramEdge[] = useMemo(() => {
    if (edges && edges.length > 0) return edges;
    return nodes.slice(0, -1).map((n, i) => ({ from: n.id, to: nodes[i + 1].id }));
  }, [edges, nodes]);

  const bounds = useMemo(() => {
    let maxX = 0;
    let maxY = 0;
    for (const p of positioned) {
      maxX = Math.max(maxX, p.x + p.w / 2);
      maxY = Math.max(maxY, p.y + p.h / 2);
    }
    return { width: maxX + 24, height: maxY + 24 };
  }, [positioned]);

  const byId = useMemo(() => {
    const m = new Map<string, Positioned>();
    for (const p of positioned) m.set(p.node.id, p);
    return m;
  }, [positioned]);

  const maxChars = Math.floor(nodeWidth / 7.4);

  function edgePath(e: DiagramEdge): { d: string; active: boolean } {
    const s = byId.get(e.from);
    const t = byId.get(e.to);
    if (!s || !t) return { d: '', active: false };
    let sx: number, sy: number, tx: number, ty: number, c1x: number, c1y: number, c2x: number, c2y: number;
    if (direction === 'TB') {
      sx = s.x;
      sy = s.y + s.h / 2;
      tx = t.x;
      ty = t.y - t.h / 2;
      const dy = (ty - sy) / 2;
      c1x = sx; c1y = sy + dy;
      c2x = tx; c2y = ty - dy;
    } else {
      sx = s.x + s.w / 2;
      sy = s.y;
      tx = t.x - t.w / 2;
      ty = t.y;
      const dx = (tx - sx) / 2;
      c1x = sx + dx; c1y = sy;
      c2x = tx - dx; c2y = ty;
    }
    const active = hovered === e.from || selected === e.from || hovered === e.to || selected === e.to;
    return { d: `M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${tx} ${ty}`, active };
  }

  return (
    <svg
      className="diagram"
      viewBox={`0 0 ${bounds.width} ${bounds.height}`}
      role="img"
      aria-label={ariaLabel || 'Interactive diagram'}
    >
      <defs>
        <marker
          id={`arrow-${markerId}`}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" className="diagram-edge__arrow" />
        </marker>
      </defs>

      {resolvedEdges.map((e, i) => {
        const { d, active } = edgePath(e);
        return (
          <path
            key={`${e.from}-${e.to}-${i}`}
            d={d}
            className={`diagram-edge ${active ? 'diagram-edge--active' : ''}`.trim()}
            markerEnd={`url(#arrow-${markerId})`}
          />
        );
      })}

      {positioned.map((p) => {
        const lines = wrapText(p.node.label, maxChars);
        const cls = [
          'diagram-node',
          p.node.kind === 'primary' ? 'diagram-node--primary' : '',
          p.node.kind === 'muted' ? 'diagram-node--muted' : '',
          p.node.kind === 'accent' ? 'diagram-node__accent' : '',
          selected === p.node.id ? 'diagram-node--selected' : '',
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <g
            key={p.node.id}
            className={cls}
            transform={`translate(${p.x - p.w / 2}, ${p.y - p.h / 2})`}
            role="button"
            tabIndex={0}
            aria-label={p.node.description || p.node.label}
            onClick={() => {
              setSelected(p.node.id);
              onNodeClick?.(p.node);
            }}
            onMouseEnter={() => setHovered(p.node.id)}
            onMouseLeave={() => setHovered(null)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(p.node.id);
                onNodeClick?.(p.node);
              }
            }}
          >
            {p.node.description ? <title>{p.node.description}</title> : null}
            <rect width={p.w} height={p.h} />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              x={p.w / 2}
              y={lines.length > 1 ? p.h / 2 - 7 : p.h / 2}
            >
              {lines.map((line, i) => (
                <tspan key={i} x={p.w / 2} dy={i === 0 ? 0 : 14}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
