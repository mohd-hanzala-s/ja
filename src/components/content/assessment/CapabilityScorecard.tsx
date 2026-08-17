import { useMemo } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { useProgress } from '../../../context/ProgressContext';
import {
  ASSESSMENT_DOMAINS,
  ASSESSMENT_QUESTIONS,
  ASSESSMENT_LEVELS,
  levelModuleId,
  readAnswers,
  type AssessmentDomain,
} from '../../../data/assessments';

function band(pct: number): { label: string; variant: 'danger' | 'warning' | 'info' | 'success' } {
  if (pct >= 80) return { label: 'Strong', variant: 'success' };
  if (pct >= 60) return { label: 'Developing', variant: 'info' };
  if (pct >= 40) return { label: 'Emerging', variant: 'warning' };
  return { label: 'Foundation', variant: 'danger' };
}

interface DomainScore {
  domain: AssessmentDomain;
  correct: number;
  total: number;
  pct: number;
}

export function CapabilityScorecard() {
  const { progress } = useProgress();

  const { scores, overallPct } = useMemo(() => {
    const merged: Record<string, boolean> = {};
    for (const l of ASSESSMENT_LEVELS) {
      const answers = readAnswers(progress[levelModuleId(l.id)]?.data);
      Object.assign(merged, answers);
    }

    const byDomain = new Map<AssessmentDomain, { correct: number; total: number }>();
    for (const q of ASSESSMENT_QUESTIONS) {
      const cur = byDomain.get(q.domain) ?? { correct: 0, total: 0 };
      cur.total += 1;
      if (merged[q.id] === true) cur.correct += 1;
      byDomain.set(q.domain, cur);
    }

    const scores: DomainScore[] = ASSESSMENT_DOMAINS.map((domain) => {
      const s = byDomain.get(domain) ?? { correct: 0, total: 0 };
      const pct = s.total === 0 ? 0 : Math.round((s.correct / s.total) * 100);
      return { domain, correct: s.correct, total: s.total, pct };
    });

    const totalCorrect = Object.values(merged).filter(Boolean).length;
    const totalQuestions = Object.keys(merged).length;
    const overallPct = totalQuestions === 0 ? 0 : Math.round((totalCorrect / totalQuestions) * 100);

    return { scores, overallPct };
  }, [progress]);

  const answered = Object.values(
    ASSESSMENT_LEVELS.map((l) => readAnswers(progress[levelModuleId(l.id)]?.data))
  ).some((a) => Object.keys(a).length > 0);

  return (
    <Card padded>
      <div className="card__header">
        <div>
          <div className="card__eyebrow">Capability scorecard</div>
          <div className="card__title">Across all twelve domains</div>
        </div>
        {answered ? (
          <Badge variant={overallPct >= 80 ? 'success' : 'info'}>
            {overallPct}% overall
          </Badge>
        ) : (
          <Badge variant="neutral">Not started</Badge>
        )}
      </div>

      <p className="muted small" style={{ marginTop: 8, marginBottom: 16 }}>
        Complete the three levels above to build your scorecard. Each domain is tested twice — once at
        each of two levels — so your capability across the whole architecture is visible at a glance.
      </p>

      <div className="capscore">
        {scores.map((s) => {
          const b = band(s.pct);
          const answeredDomain = s.total > 0;
          return (
            <div key={s.domain} className="capscore__row">
              <div className="capscore__label">
                <span>{s.domain}</span>
                <span className="small muted">
                  {answeredDomain ? `${s.correct}/${s.total}` : '—'}
                </span>
              </div>
              <div className="capscore__bar">
                <div
                  className={`capscore__fill capscore__fill--${b.variant}`}
                  style={{ width: `${answeredDomain ? s.pct : 0}%` }}
                />
              </div>
              <Badge variant={answeredDomain ? b.variant : 'neutral'}>
                {answeredDomain ? b.label : '—'}
              </Badge>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
