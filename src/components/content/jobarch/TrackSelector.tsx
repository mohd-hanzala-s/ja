import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { CAREER_TRACKS, DUAL_LADDER_NOTE, readDraft } from '../../../data/job-architecture';

export function TrackSelector({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [saved, setSaved] = useState(false);

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function save() {
    const draft = readDraft(progress[moduleId]?.data);
    const names = CAREER_TRACKS.filter((t) => selected.has(t.id)).map((t) => t.name);
    recordData(moduleId, { ...draft, tracks: names });
    setSaved(true);
  }

  const missingDualLadder = !selected.has('ic') || !selected.has('expert');

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Select the career tracks RegulaTech should adopt. A healthy architecture almost always needs the
          dual ladder — an individual-contributor path and an expert path alongside management.
        </p>

        <div className="track-list">
          {CAREER_TRACKS.map((t) => {
            const isSelected = selected.has(t.id);
            const cls = ['track-card', isSelected ? 'track-card--chosen' : ''].filter(Boolean).join(' ');
            return (
              <button key={t.id} type="button" className={cls} onClick={() => toggle(t.id)}>
                <span className="track-card__check">{isSelected ? <CheckIcon size={14} /> : null}</span>
                <span className="track-card__body">
                  <span className="track-card__name">{t.name}</span>
                  <span className="track-card__desc">{t.description}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="example-box" style={{ marginTop: 16 }}>
          <span className="eyebrow">Why the dual ladder matters</span>
          <p>{DUAL_LADDER_NOTE}</p>
        </div>

        <div className="da__nav">
          <span className="small muted">
            {missingDualLadder && selected.size > 0
              ? 'Consider including both an IC path and a Technical Expert path.'
              : `${selected.size} track${selected.size === 1 ? '' : 's'} selected`}
          </span>
          {saved ? (
            <Badge variant="success">Saved to your architecture</Badge>
          ) : (
            <Button size="sm" onClick={save} disabled={selected.size === 0}>
              Save tracks
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
