import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { AssessmentRunner } from '../components/content/assessment/AssessmentRunner';
import { CapabilityScorecard } from '../components/content/assessment/CapabilityScorecard';
import { ASSESSMENT_LEVELS, type AssessmentLevelId } from '../data/assessments';

export function AssessmentsPage() {
  const [level, setLevel] = useState<AssessmentLevelId>('beginner');
  const active = ASSESSMENT_LEVELS.find((l) => l.id === level)!;

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">Assessments</span>
        <h1>Prove your capability</h1>
        <p className="lede">
          Three levels of assessment — Beginner explains concepts, Practitioner builds frameworks, and
          Consultant diagnoses an organization and recommends an integrated solution. Your results feed
          a capability scorecard across all twelve domains.
        </p>
      </div>

      <div className="container section">
        <div className="row" style={{ flexWrap: 'wrap', marginBottom: 24 }}>
          {ASSESSMENT_LEVELS.map((l) => (
            <button
              key={l.id}
              type="button"
              className={`pill ${level === l.id ? 'is-active' : ''}`.trim()}
              onClick={() => setLevel(l.id)}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="grid grid--3" style={{ marginBottom: 24 }}>
          {ASSESSMENT_LEVELS.map((l) => (
            <Card key={l.id} padded flat interactive onClick={() => setLevel(l.id)}>
              <span className="eyebrow">{l.effort}</span>
              <h3 style={{ margin: '8px 0' }}>{l.label}</h3>
              <p className="muted small">{l.hint}</p>
            </Card>
          ))}
        </div>

        <Card padded style={{ marginBottom: 24 }}>
          <span className="eyebrow">{active.label}</span>
          <h3 style={{ margin: '8px 0' }}>{active.hint}</h3>
          <AssessmentRunner level={level} />
        </Card>

        <CapabilityScorecard />
      </div>
    </>
  );
}
