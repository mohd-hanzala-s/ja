import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useProgress } from '../../../context/ProgressContext';
import { LEVEL_LADDER_TEMPLATE, LEVEL_FACTORS, LEVEL_WARNING, readDraft } from '../../../data/job-architecture';

export function LevelBuilder({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();
  const [levels, setLevels] = useState(LEVEL_LADDER_TEMPLATE.map((l) => ({ ...l })));
  const [saved, setSaved] = useState(false);

  function updateName(i: number, name: string) {
    setLevels((prev) => prev.map((l, idx) => (idx === i ? { ...l, name } : l)));
  }

  function updateSummary(i: number, summary: string) {
    setLevels((prev) => prev.map((l, idx) => (idx === i ? { ...l, summary } : l)));
  }

  function save() {
    const draft = readDraft(progress[moduleId]?.data);
    recordData(moduleId, {
      ...draft,
      levels: levels.filter((l) => l.name.trim()).map((l) => ({ name: l.name.trim(), summary: l.summary.trim() })),
    });
    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Define RegulaTech’s job levels. Start from the template and adjust the names and summaries to fit.
        </p>

        <div className="level-factors">
          <span className="eyebrow">Leveling factors</span>
          <p className="small muted">
            Levels are distinguished by these factors — not years of experience:
          </p>
          <div className="level-factors__chips">
            {LEVEL_FACTORS.map((f) => (
              <span key={f.id} className="chip" title={f.question}>
                {f.name}
              </span>
            ))}
          </div>
        </div>

        <div className="level-list">
          {levels.map((l, i) => (
            <div key={i} className="level-row">
              <div className="level-row__num">{i + 1}</div>
              <div className="level-row__fields">
                <input
                  className="level-row__name"
                  value={l.name}
                  onChange={(e) => updateName(i, e.target.value)}
                  aria-label={`Level ${i + 1} name`}
                />
                <input
                  className="level-row__summary"
                  value={l.summary}
                  onChange={(e) => updateSummary(i, e.target.value)}
                  aria-label={`Level ${i + 1} summary`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="example-box" style={{ marginTop: 16 }}>
          <span className="eyebrow">A critical rule</span>
          <p>{LEVEL_WARNING}</p>
        </div>

        <div className="da__nav">
          <span className="small muted">Adjust the ladder to fit RegulaTech, then save.</span>
          {saved ? (
            <Badge variant="success">Saved to your architecture</Badge>
          ) : (
            <Button size="sm" onClick={save}>
              Save levels
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
