import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { ANALYTICS_DOMAINS, readAnalyticsDraft } from '../../../data/analytics';

export function BoardScorecard({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const [kpis, setKpis] = useState<Record<string, string>>(() => {
    const draft = readAnalyticsDraft(progress[moduleId]?.data);
    const map: Record<string, string> = {};
    for (const k of draft.kpis) map[k.domainId] = k.metricId;
    return map;
  });
  const [saved, setSaved] = useState(false);

  function setFor(domainId: string, metricId: string) {
    setKpis((prev) => ({ ...prev, [domainId]: metricId }));
    setSaved(false);
  }

  function save() {
    recordData(moduleId, {
      kpis: ANALYTICS_DOMAINS.map((d) => ({ domainId: d.id, metricId: kpis[d.id] ?? d.metrics[0].id })),
    });
    setSaved(true);
  }

  return (
    <Card padded>
      <p className="da__prompt">
        Build your board scorecard: choose the single KPI per domain you would report to leadership. The
        choice forces the discipline — one number that signals whether that part of the architecture is
        working.
      </p>

      <div className="succ-assign">
        {ANALYTICS_DOMAINS.map((d) => (
          <div key={d.id} className="succ-assign__row" style={{ gridTemplateColumns: 'minmax(160px,1.3fr) 1fr' }}>
            <div className="succ-assign__role">
              <span className="succ-assign__role-title">{d.title}</span>
            </div>
            <select
              className="comp-assign__select"
              value={kpis[d.id] ?? d.metrics[0].id}
              onChange={(e) => setFor(d.id, e.target.value)}
            >
              {d.metrics.map((m) => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="da__nav">
        <span className="small muted">
          A board scorecard reports outcomes, not activity — one defensible KPI per domain.
        </span>
        {saved ? (
          <Badge variant="success"><CheckIcon size={14} /> Scorecard saved</Badge>
        ) : (
          <Button size="sm" onClick={save}>Save scorecard</Button>
        )}
      </div>
    </Card>
  );
}
