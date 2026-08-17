import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import {
  RACI_ROLES,
  RACI_ACTIVITIES,
  RACI_RECOMMENDED,
  readGovernanceDraft,
  type RaciValue,
} from '../../../data/governance';

const VALUES: RaciValue[] = ['', 'R', 'A', 'C', 'I'];
const VALUE_LABEL: Record<RaciValue, string> = { '': '—', R: 'R', A: 'A', C: 'C', I: 'I' };

export function RaciMatrix({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const [cells, setCells] = useState<Record<string, RaciValue>>(() => {
    const draft = readGovernanceDraft(progress[moduleId]?.data);
    const map: Record<string, RaciValue> = {};
    for (const a of draft.assignments) map[`${a.activityId}:${a.roleId}`] = a.value;
    return map;
  });
  const [saved, setSaved] = useState(false);
  const [revealed, setRevealed] = useState(false);

  function key(activityId: string, roleId: string) {
    return `${activityId}:${roleId}`;
  }

  function setCell(activityId: string, roleId: string, value: RaciValue) {
    setCells((prev) => ({ ...prev, [key(activityId, roleId)]: value }));
    setSaved(false);
  }

  function save() {
    recordData(moduleId, {
      assignments: RACI_ACTIVITIES.flatMap((a) =>
        RACI_ROLES.map((r) => ({
          activityId: a.id,
          roleId: r.id,
          value: cells[key(a.id, r.id)] ?? '',
        })),
      ),
    });
    setSaved(true);
  }

  function matches(activityId: string, roleId: string) {
    if (!revealed) return null;
    const rec = RACI_RECOMMENDED[activityId][roleId];
    const actual = cells[key(activityId, roleId)] ?? '';
    if (!rec && !actual) return null;
    return actual === rec;
  }

  function matchCount() {
    let n = 0;
    for (const a of RACI_ACTIVITIES) {
      for (const r of RACI_ROLES) {
        const rec = RACI_RECOMMENDED[a.id][r.id];
        const actual = cells[key(a.id, r.id)] ?? '';
        if (rec === actual) n += 1;
      }
    }
    return n;
  }

  return (
    <Card padded>
      <p className="da__prompt">
        Assign RACI to RegulaTech’s governance decisions. Remember the core rule: a single{' '}
        <strong>Accountable (A)</strong> per activity; <strong>R</strong> does the work, <strong>C</strong> is
        consulted, <strong>I</strong> is informed.
      </p>

      <div className="raci-table">
        <div className="raci-table__head raci-table__row">
          <span className="raci-table__activity">Activity</span>
          {RACI_ROLES.map((r) => (
            <span key={r.id} className="raci-table__role">{r.role}</span>
          ))}
        </div>
        {RACI_ACTIVITIES.map((a) => (
          <div key={a.id} className="raci-table__row">
            <span className="raci-table__activity">{a.activity}</span>
            {RACI_ROLES.map((r) => {
              const match = matches(a.id, r.id);
              return (
                <div key={r.id} className="raci-table__cell">
                  <select
                    className={[
                      'comp-assign__select',
                      match === true ? 'raci-match' : '',
                      match === false ? 'raci-off' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    value={cells[key(a.id, r.id)] ?? ''}
                    onChange={(e) => setCell(a.id, r.id, e.target.value as RaciValue)}
                  >
                    {VALUES.map((v) => (
                      <option key={v} value={v}>{VALUE_LABEL[v]}</option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="da__nav">
        <span className="small muted">
          {revealed
            ? `${matchCount()} of ${RACI_ACTIVITIES.length * RACI_ROLES.length} cells match the recommended RACI.`
            : 'Fill each cell, then reveal the recommended RACI to compare.'}
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" onClick={() => setRevealed(true)}>
            Reveal recommended
          </Button>
          {saved ? (
            <Badge variant="success"><CheckIcon size={14} /> RACI saved</Badge>
          ) : (
            <Button size="sm" onClick={save}>Save RACI</Button>
          )}
        </div>
      </div>
    </Card>
  );
}
