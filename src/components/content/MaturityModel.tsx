import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useProgress } from '../../context/ProgressContext';
import { MATURITY_DIMENSIONS, MATURITY_LEVELS } from '../../data/current-state-audit';

export function MaturityModel({ moduleId }: { moduleId: string }) {
  const { recordResult } = useProgress();
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [run, setRun] = useState(false);

  const allRated = MATURITY_DIMENSIONS.every((d) => ratings[d.id] !== undefined);
  const avg =
    MATURITY_DIMENSIONS.length === 0
      ? 1
      : MATURITY_DIMENSIONS.reduce((sum, d) => sum + (ratings[d.id] ?? 0), 0) /
        MATURITY_DIMENSIONS.length;
  const rounded = Math.max(1, Math.min(5, Math.round(avg)));
  const level = MATURITY_LEVELS.find((l) => l.level === rounded) ?? MATURITY_LEVELS[0];

  function rate(id: string, value: number) {
    if (run) return;
    setRatings((prev) => ({ ...prev, [id]: value }));
  }

  function assess() {
    if (!allRated) return;
    setRun(true);
    recordResult(moduleId, { label: `Maturity: ${level.name}`, detail: level.blurb });
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Rate RegulaTech’s people architecture across six dimensions on a 1–5 scale, where 1 is Reactive
          and 5 is Optimized. Use the evidence from the audit to score honestly.
        </p>

        <div className="maturity-legend">
          {MATURITY_LEVELS.map((l) => (
            <div key={l.level} className="maturity-legend__item">
              <span className="maturity-legend__num">{l.level}</span>
              <span className="maturity-legend__name">{l.name}</span>
            </div>
          ))}
        </div>

        <div className="scorecard-tool">
          {MATURITY_DIMENSIONS.map((d) => {
            const value = ratings[d.id];
            return (
              <div key={d.id} className="scorecard-tool__row">
                <div className="scorecard-tool__dim">
                  <div style={{ fontWeight: 500 }}>{d.title}</div>
                  <div className="small muted">{d.hint}</div>
                </div>
                <div className="scorecard-tool__scale">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`scale-btn ${value === n ? 'is-active' : ''}`.trim()}
                      onClick={() => rate(d.id, n)}
                      disabled={run}
                      title={MATURITY_LEVELS[n - 1].name}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="da__nav">
          <span className="small muted">
            {allRated ? `Average ${avg.toFixed(1)} / 5` : 'Rate every dimension to assess maturity'}
          </span>
          <Button size="sm" onClick={assess} disabled={!allRated || run}>
            Assess maturity
          </Button>
        </div>
      </Card>

      {run ? (
        <Card padded className="assess-summary" style={{ marginTop: 16 }}>
          <span className="eyebrow">Maturity rating</span>
          <div className="row" style={{ flexWrap: 'wrap', gap: 12 }}>
            <Badge variant="primary">
              Level {level.level} · {level.name}
            </Badge>
            <Badge variant="neutral">{level.blurb}</Badge>
          </div>
          <p className="muted" style={{ marginTop: 12, maxWidth: '70ch' }}>
            {level.feedback}
          </p>
        </Card>
      ) : null}
    </div>
  );
}
