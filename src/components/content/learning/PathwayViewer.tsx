import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import {
  MODALITY_702010,
  MODALITY_VARIANT,
  SEVENTY_TWENTY_TEN_NOTE,
  type LearningPathway,
} from '../../../data/learning';

export function PathwayViewer({ pathway }: { pathway: LearningPathway }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <Card padded>
      <div className="pathway__head">
        <span className="eyebrow">Worked learning pathway</span>
        <h4 className="pathway__title">{pathway.title}</h4>
        <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
          <Badge variant="neutral">{pathway.role}</Badge>
          <Badge variant="primary">{pathway.structure} path</Badge>
        </div>
        <p className="small muted" style={{ marginTop: 8 }}>
          {pathway.target}
        </p>
      </div>

      <div className="pathway__702010">
        {MODALITY_702010.map((m) => (
          <div key={m.modality} className="pathway__layer">
            <Badge variant={MODALITY_VARIANT[m.modality]}>
              {m.modality} {m.share}
            </Badge>
            <span className="small muted">{m.description}</span>
          </div>
        ))}
      </div>
      <p className="small muted" style={{ marginTop: 8 }}>
        {SEVENTY_TWENTY_TEN_NOTE}
      </p>

      <div className="pathway__stages">
        {pathway.stages.map((s, i) => (
          <button
            key={i}
            type="button"
            className={['pathway__stage', selectedIndex === i ? 'is-selected' : '']
              .filter(Boolean)
              .join(' ')}
            onClick={() => setSelectedIndex(i)}
          >
            <span className="pathway__num">{i + 1}</span>
            <span className="pathway__stage-name">{s.name}</span>
            <Badge variant={MODALITY_VARIANT[s.modality]}>{s.modality}</Badge>
            <span className="pathway__mode">{s.mode}</span>
          </button>
        ))}
      </div>

      {selectedIndex !== null ? (
        <div className="pathway__detail">
          <h5 className="pathway__detail-title">{pathway.stages[selectedIndex].name}</h5>
          <p className="small muted">{pathway.stages[selectedIndex].description}</p>
        </div>
      ) : (
        <p className="small muted" style={{ marginTop: 12 }}>
          Select a stage to read what it delivers.
        </p>
      )}
    </Card>
  );
}
