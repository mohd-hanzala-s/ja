import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import {
  PEOPLE,
  NINE_BOX_CELLS,
  readTalentDraft,
  type PerformanceBand,
  type PotentialBand,
} from '../../../data/talent';

const POTENTIAL_ORDER: PotentialBand[] = ['High', 'Medium', 'Low'];
const PERFORMANCE_ORDER: PerformanceBand[] = ['Low', 'Medium', 'High'];

const TONE_VARIANT: Record<string, 'success' | 'info' | 'warning' | 'danger' | 'neutral'> = {
  success: 'success',
  info: 'info',
  warning: 'warning',
  danger: 'danger',
  neutral: 'neutral',
};

interface Placement {
  performance: PerformanceBand;
  potential: PotentialBand;
}

export function NineBox({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const [placements, setPlacements] = useState<Record<string, Placement>>(() => {
    const draft = readTalentDraft(progress[moduleId]?.data);
    if (draft.placements.length) {
      const map: Record<string, Placement> = {};
      for (const p of draft.placements) map[p.personId] = { performance: p.performance, potential: p.potential };
      return map;
    }
    const map: Record<string, Placement> = {};
    for (const p of PEOPLE) map[p.id] = { performance: p.performance, potential: p.potential };
    return map;
  });
  const [saved, setSaved] = useState(false);

  function setFor(personId: string, patch: Partial<Placement>) {
    setPlacements((prev) => ({ ...prev, [personId]: { ...prev[personId], ...patch } }));
    setSaved(false);
  }

  function save() {
    recordData(moduleId, {
      placements: PEOPLE.map((p) => ({
        personId: p.id,
        performance: placements[p.id].performance,
        potential: placements[p.id].potential,
      })),
    });
    setSaved(true);
  }

  function peopleInCell(performance: PerformanceBand, potential: PotentialBand) {
    return PEOPLE.filter((p) => placements[p.id].performance === performance && placements[p.id].potential === potential);
  }

  return (
    <Card padded>
      <p className="da__prompt">
        Run a RegulaTech talent review. For each person, set performance (what they deliver today) and
        potential (what they could deliver tomorrow) on separate axes, then read the actions the matrix
        suggests. Remember: the grid is one tool, not the methodology.
      </p>

      <div className="ninebox">
        <div className="ninebox__axis ninebox__axis--top">Potential →</div>
        <div className="ninebox__body">
          <div className="ninebox__axis ninebox__axis--side">Performance →</div>
          <div className="ninebox__grid">
            {POTENTIAL_ORDER.map((potential) =>
              PERFORMANCE_ORDER.map((performance) => {
                const cell = NINE_BOX_CELLS.find((c) => c.performance === performance && c.potential === potential)!;
                const names = peopleInCell(performance, potential);
                return (
                  <div key={`${performance}-${potential}`} className={`ninebox__cell ninebox__cell--${cell.tone}`}>
                    <div className="ninebox__cell-label">{cell.label}</div>
                    <div className="ninebox__cell-action">{cell.action}</div>
                    <div className="ninebox__cell-people">
                      {names.length ? (
                        names.map((n) => (
                          <Badge key={n.id} variant={TONE_VARIANT[cell.tone]}>
                            {n.name}
                          </Badge>
                        ))
                      ) : (
                        <span className="ninebox__cell-empty">—</span>
                      )}
                    </div>
                  </div>
                );
              }),
            )}
          </div>
        </div>
      </div>

      <div className="je-section">
        <span className="eyebrow">Assign performance &amp; potential</span>
        <div className="ninebox__people">
          {PEOPLE.map((p) => (
            <div key={p.id} className="ninebox__person">
              <div className="ninebox__person-info">
                <span className="ninebox__person-name">{p.name}</span>
                <span className="small muted">{p.role}</span>
              </div>
              <select
                className="comp-assign__select"
                value={placements[p.id].performance}
                onChange={(e) => setFor(p.id, { performance: e.target.value as PerformanceBand })}
              >
                {PERFORMANCE_ORDER.map((b) => (
                  <option key={b} value={b}>{b} performance</option>
                ))}
              </select>
              <select
                className="comp-assign__select"
                value={placements[p.id].potential}
                onChange={(e) => setFor(p.id, { potential: e.target.value as PotentialBand })}
              >
                {POTENTIAL_ORDER.map((b) => (
                  <option key={b} value={b}>{b} potential</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="da__nav">
        <span className="small muted">
          Every cell implies an action — retention, development, or repositioning.
        </span>
        {saved ? (
          <Badge variant="success"><CheckIcon size={14} /> Talent review saved</Badge>
        ) : (
          <Button size="sm" onClick={save}>Save review</Button>
        )}
      </div>
    </Card>
  );
}
