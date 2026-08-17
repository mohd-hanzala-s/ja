import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { ANALYTICS_DOMAINS } from '../../../data/analytics';

const STATUS_TONE: Record<string, 'success' | 'warning' | 'danger'> = {
  good: 'success',
  watch: 'warning',
  gap: 'danger',
};

export function AnalyticsDashboard() {
  const [active, setActive] = useState(ANALYTICS_DOMAINS[0].id);
  const domain = ANALYTICS_DOMAINS.find((d) => d.id === active)!;

  return (
    <div>
      <div className="ex-stage-nav" role="tablist" aria-label="Analytics domains">
        {ANALYTICS_DOMAINS.map((d) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={d.id === active}
            className={['ex-stage-chip', d.id === active ? 'ex-stage-chip--active' : ''].filter(Boolean).join(' ')}
            onClick={() => setActive(d.id)}
          >
            {d.title}
          </button>
        ))}
      </div>

      <Card padded>
        <p className="muted small" style={{ marginTop: 0 }}>{domain.blurb}</p>
        <div className="an-grid">
          {domain.metrics.map((m) => {
            const pct = Math.round((m.value / m.target) * 100);
            return (
              <div key={m.id} className="an-tile">
                <div className="an-tile__head">
                  <span className="an-tile__label">{m.label}</span>
                  <Badge variant={STATUS_TONE[m.status]}>{m.status === 'good' ? 'on track' : m.status === 'watch' ? 'watch' : 'gap'}</Badge>
                </div>
                <div className="an-tile__value">
                  {m.value}
                  <span className="an-tile__unit">{m.unit}</span>
                  <span className="small muted"> target {m.target}{m.unit}</span>
                </div>
                <div className="an-tile__bar">
                  <div
                    className={`an-tile__fill an-tile__fill--${m.status}`}
                    style={{ width: `${Math.min(100, pct)}%` }}
                  />
                </div>
                <p className="small muted" style={{ margin: '8px 0 0' }}>{m.note}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
