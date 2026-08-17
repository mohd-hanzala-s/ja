import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { ACADEMY_TRACKS, ACADEMY_GOALS, MODALITY_VARIANT } from '../../../data/learning';

export function AcademyCatalog() {
  const [trackName, setTrackName] = useState<string>(ACADEMY_TRACKS[0].name);
  const active = ACADEMY_TRACKS.find((t) => t.name === trackName) ?? ACADEMY_TRACKS[0];

  return (
    <div>
      <Card padded>
        <span className="eyebrow">RegulaTech XBRL Academy</span>
        <p className="small muted" style={{ marginTop: 4 }}>
          A strategic, tiered academy for the Regulatory Reporting domain — Foundation → Intermediate →
          Advanced → Practitioner → Expert → Certification. Every track maps back to a capability gap and
          demands that learning transfer to work.
        </p>

        <div className="academy-goals">
          {ACADEMY_GOALS.map((g) => (
            <Badge key={g} variant="neutral">
              {g}
            </Badge>
          ))}
        </div>

        <div className="row" style={{ flexWrap: 'wrap', marginTop: 12 }}>
          {ACADEMY_TRACKS.map((t) => (
            <button
              key={t.name}
              type="button"
              className={`pill ${trackName === t.name ? 'is-active' : ''}`.trim()}
              onClick={() => setTrackName(t.name)}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div className="academy-track" style={{ marginTop: 16 }}>
          <div className="academy-track__head">
            <h4 className="academy-track__title">{active.name}</h4>
            <Badge variant="neutral">{active.audience}</Badge>
          </div>
          <p className="small muted">{active.description}</p>

          <div className="academy-course-list">
            {active.courses.map((c) => (
              <div key={c.name} className="academy-course">
                <span className="academy-course__name">{c.name}</span>
                <Badge variant={MODALITY_VARIANT[c.modality]}>{c.modality}</Badge>
                <span className="academy-course__desc">{c.description}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
