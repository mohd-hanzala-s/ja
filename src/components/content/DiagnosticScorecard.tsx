import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useProgress } from '../../context/ProgressContext';
import { SCORECARD_DIMENSIONS, SCORECARD_ANCHORS } from '../../data/current-state-audit';

function diagnosis(pct: number): { title: string; text: string; variant: 'success' | 'info' | 'warning' | 'danger' } {
  if (pct >= 80)
    return {
      title: 'Relatively healthy',
      text: 'Few structural issues. Focus on governance and continuous improvement rather than redesign.',
      variant: 'success',
    };
  if (pct >= 60)
    return {
      title: 'Mixed',
      text: 'Some areas are solid, others are inconsistent. Prioritize the lowest-scoring dimensions first.',
      variant: 'info',
    };
  if (pct >= 40)
    return {
      title: 'Significant issues',
      text: 'Inconsistency is the norm. The architecture needs a focused build — starting with the spine (jobs and levels).',
      variant: 'warning',
    };
  return {
    title: 'Severe fragmentation',
    text: 'The current state is largely ad hoc. A full current-state audit and redesign is required, sequenced by business impact.',
    variant: 'danger',
  };
}

export function DiagnosticScorecard({ moduleId }: { moduleId: string }) {
  const { recordResult } = useProgress();
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [run, setRun] = useState(false);

  const allRated = SCORECARD_DIMENSIONS.every((d) => ratings[d.id] !== undefined);
  const avg =
    SCORECARD_DIMENSIONS.length === 0
      ? 0
      : SCORECARD_DIMENSIONS.reduce((sum, d) => sum + (ratings[d.id] ?? 0), 0) /
        SCORECARD_DIMENSIONS.length;
  const pct = Math.round((avg / 5) * 100);
  const low = SCORECARD_DIMENSIONS.filter((d) => (ratings[d.id] ?? 0) <= 2).map((d) => d.title);
  const diag = diagnosis(pct);

  function rate(id: string, value: number) {
    if (run) return;
    setRatings((prev) => ({ ...prev, [id]: value }));
  }

  function runDiagnosis() {
    if (!allRated) return;
    setRun(true);
    recordResult(moduleId, {
      label: 'Current-state health',
      detail: `Overall ${pct}% · low-scoring: ${low.length ? low.join(', ') : 'none'}`,
    });
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Score RegulaTech across eight diagnostic dimensions, from 1 (severely inconsistent) to 5 (fully
          consistent), using the evidence from the audit.
        </p>

        <div className="scorecard-tool">
          <div className="scorecard-tool__head scorecard-tool__row">
            <span className="scorecard-tool__dim">Dimension</span>
            <span className="scorecard-tool__scale">
              {SCORECARD_ANCHORS.map((a) => (
                <span key={a.score} className="scorecard-tool__anchor" title={a.label}>
                  {a.score}
                </span>
              ))}
            </span>
          </div>
          {SCORECARD_DIMENSIONS.map((d) => {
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
            {allRated ? `Average ${avg.toFixed(1)} / 5` : 'Rate every dimension to run the diagnosis'}
          </span>
          <Button size="sm" onClick={runDiagnosis} disabled={!allRated || run}>
            Run diagnosis
          </Button>
        </div>
      </Card>

      {run ? (
        <Card padded className="assess-summary" style={{ marginTop: 16 }}>
          <span className="eyebrow">Diagnostic result</span>
          <div className="row" style={{ flexWrap: 'wrap', gap: 12 }}>
            <Badge variant={diag.variant}>{diag.title}</Badge>
            <Badge variant="neutral">{pct}% consistent</Badge>
          </div>
          <p className="muted" style={{ marginTop: 12 }}>
            {diag.text}
          </p>
          {low.length ? (
            <p className="small" style={{ marginTop: 8 }}>
              <strong>Priority dimensions:</strong> {low.join(', ')}.
            </p>
          ) : (
            <p className="small" style={{ marginTop: 8 }}>
              No dimension scored below 3 — the architecture is broadly consistent.
            </p>
          )}
        </Card>
      ) : null}
    </div>
  );
}
