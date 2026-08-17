import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import {
  CAPSTONE_DELIVERABLES,
  readCapstoneDraft,
  type CapstoneItemState,
} from '../../../data/capstone';

function readinessLabel(readyCount: number): { label: string; detail: string } {
  const total = CAPSTONE_DELIVERABLES.length;
  const pct = Math.round((readyCount / total) * 100);
  if (pct >= 90) {
    return { label: 'Ready to lead', detail: 'You can design and govern a complete People Architecture end to end.' };
  }
  if (pct >= 70) {
    return { label: 'Almost ready', detail: 'A few deliverables need work — revisit the matching stages and retry.' };
  }
  return { label: 'Needs practice', detail: 'Revisit the stages behind the deliverables you marked as needing work.' };
}

export function CapstoneChecklist({ moduleId }: { moduleId: string }) {
  const { progress, recordData, recordResult } = useProgress();

  const [states, setStates] = useState<Record<string, CapstoneItemState>>(() => {
    const draft = readCapstoneDraft(progress[moduleId]?.data);
    const map: Record<string, CapstoneItemState> = {};
    for (const it of draft.items) map[it.id] = it.state;
    return map;
  });
  const [assessed, setAssessed] = useState(false);

  function setFor(id: string, state: CapstoneItemState) {
    setStates((prev) => ({ ...prev, [id]: state }));
    setAssessed(false);
  }

  function save() {
    recordData(moduleId, {
      items: CAPSTONE_DELIVERABLES.map((d) => ({ id: d.id, state: states[d.id] ?? 'needs-work' })),
    });
  }

  function assess() {
    const ready = CAPSTONE_DELIVERABLES.filter((d) => (states[d.id] ?? 'needs-work') === 'ready').length;
    recordResult(moduleId, readinessLabel(ready));
    recordData(moduleId, {
      items: CAPSTONE_DELIVERABLES.map((d) => ({ id: d.id, state: states[d.id] ?? 'needs-work' })),
    });
    setAssessed(true);
  }

  const readyCount = CAPSTONE_DELIVERABLES.filter((d) => (states[d.id] ?? 'needs-work') === 'ready').length;
  const total = CAPSTONE_DELIVERABLES.length;

  return (
    <Card padded>
      <p className="da__prompt">
        Self-assess your capstone readiness against the nineteen deliverables, in spine order. Mark each as{' '}
        <strong>Ready</strong> (you could produce it now) or <strong>Needs work</strong>, then assess your
        overall readiness. Your assessment is saved to progress.
      </p>

      <div className="wfp-list">
        {CAPSTONE_DELIVERABLES.map((d) => {
          const state = states[d.id] ?? 'needs-work';
          return (
            <div key={d.id} className="wfp-row">
              <div className="wfp-row__info">
                <div className="wfp-row__title" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  {d.title}
                  <Badge variant="neutral">{d.category}</Badge>
                </div>
                <div className="small muted">{d.good}</div>
              </div>
              <div className="wfp-row__controls">
                <div className="wfp-strategies">
                  <button
                    type="button"
                    className={['wfp-chip', state === 'ready' ? 'wfp-chip--build' : ''].filter(Boolean).join(' ')}
                    onClick={() => setFor(d.id, 'ready')}
                  >
                    Ready
                  </button>
                  <button
                    type="button"
                    className={['wfp-chip', state === 'needs-work' ? 'wfp-chip--borrow' : ''].filter(Boolean).join(' ')}
                    onClick={() => setFor(d.id, 'needs-work')}
                  >
                    Needs work
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="da__nav">
        <span className="small muted">
          {readyCount} of {total} deliverables marked ready.
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" onClick={save}>
            Save checklist
          </Button>
          {assessed ? (
            <Badge variant="success"><CheckIcon size={14} /> Readiness assessed</Badge>
          ) : (
            <Button size="sm" onClick={assess}>Assess my readiness</Button>
          )}
        </div>
      </div>
    </Card>
  );
}
