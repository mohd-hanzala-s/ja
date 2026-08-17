import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { readDraft } from '../../../data/job-architecture';
import {
  EVALUATION_FACTORS,
  EVALUATION_ROLES,
  LEVEL_BANDS,
  computeScore,
  scoreToLevel,
  readEvaluationDraft,
  type EvaluationResult,
} from '../../../data/job-evaluation';

interface RoleOption {
  title: string;
  family: string;
  subFamily: string;
  summary: string;
}

export function EvaluationCalculator({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const roleOptions = useMemo<RoleOption[]>(() => {
    const profiles = readDraft(progress['job-architecture']?.data).profiles;
    if (profiles.length) {
      return profiles.map((p) => ({
        title: p.title,
        family: p.family,
        subFamily: p.subFamily,
        summary: p.purpose,
      }));
    }
    return EVALUATION_ROLES;
  }, [progress]);

  const [roleTitle, setRoleTitle] = useState<string>(roleOptions[0]?.title ?? '');
  const [weights, setWeights] = useState<number[]>(EVALUATION_FACTORS.map((f) => f.defaultWeight));
  const [degrees, setDegrees] = useState<number[]>(EVALUATION_FACTORS.map(() => 1));
  const [saved, setSaved] = useState(false);

  const role = roleOptions.find((r) => r.title === roleTitle) ?? roleOptions[0];

  const totalWeight = weights.reduce((s, w) => s + w, 0);
  const score = computeScore(weights, degrees);
  const band = scoreToLevel(score);
  const bandIndex = LEVEL_BANDS.findIndex((b) => b.level === band.level);

  function selectRole(title: string) {
    setRoleTitle(title);
    setDegrees(EVALUATION_FACTORS.map(() => 1));
    setSaved(false);
  }

  function adjustWeight(i: number, delta: number) {
    setWeights((prev) => prev.map((w, idx) => (idx === i ? Math.max(0, Math.min(100, w + delta)) : w)));
    setSaved(false);
  }

  function setDegree(i: number, degree: number) {
    setDegrees((prev) => prev.map((d, idx) => (idx === i ? degree : d)));
    setSaved(false);
  }

  function save() {
    const result: EvaluationResult = {
      role: role.title,
      family: role.family,
      score,
      level: band.level,
      weights: EVALUATION_FACTORS.map((f, i) => ({ name: f.name, weight: weights[i] })),
      degrees: EVALUATION_FACTORS.map((f, i) => ({ name: f.name, degree: degrees[i] })),
      evaluatedAt: new Date().toISOString(),
    };

    const evalDraft = readEvaluationDraft(progress[moduleId]?.data);
    recordData(moduleId, { evaluations: [...evalDraft.evaluations, result] });

    const archDraft = readDraft(progress['job-architecture']?.data);
    if (archDraft.profiles.some((p) => p.title === role.title)) {
      recordData('job-architecture', {
        ...archDraft,
        profiles: archDraft.profiles.map((p) => (p.title === role.title ? { ...p, level: band.level } : p)),
      });
    }

    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Evaluate a RegulaTech role the way a Job Evaluation Committee would: pick the role, set factor
          weights, then score each factor against its anchor. The tool computes a weighted score and a
          suggested level — and writes that level back into the role.
        </p>

        <div className="je-role">
          <span className="eyebrow">1 · Select the role</span>
          <div className="je-role__grid">
            {roleOptions.map((r) => (
              <button
                key={r.title}
                type="button"
                className={['je-role__card', r.title === roleTitle ? 'je-role__card--chosen' : '']
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => selectRole(r.title)}
              >
                <span className="je-role__title">{r.title}</span>
                <span className="je-role__meta">
                  {r.family} · {r.subFamily}
                </span>
              </button>
            ))}
          </div>
          {role ? (
            <div className="example-box" style={{ marginTop: 12 }}>
              <span className="eyebrow">Role summary (the work, not the person)</span>
              <p>{role.summary || 'Review the role’s purpose and responsibilities from your Job Architecture draft.'}</p>
            </div>
          ) : null}
        </div>

        <div className="je-section">
          <div className="je-section__head">
            <span className="eyebrow">2 · Set factor weights</span>
            <Badge variant={totalWeight === 100 ? 'success' : 'warning'}>{totalWeight}% total</Badge>
          </div>
          <p className="small muted">
            Adjust how much each factor matters for RegulaTech. Weights should total 100%.
          </p>
          <div className="je-factors">
            {EVALUATION_FACTORS.map((f, i) => (
              <div key={f.id} className="je-factor-row">
                <div className="je-factor-row__name" title={f.short}>
                  {f.name}
                </div>
                <div className="je-factor-row__stepper">
                  <button type="button" onClick={() => adjustWeight(i, -5)} disabled={weights[i] <= 0}>
                    −
                  </button>
                  <span className="je-factor-row__value">{weights[i]}%</span>
                  <button type="button" onClick={() => adjustWeight(i, 5)} disabled={weights[i] >= 100}>
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="je-section">
          <span className="eyebrow">3 · Score each factor (1–5)</span>
          <p className="small muted">
            Score the <em>job</em> against each anchor — not the person in it.
          </p>
          <div className="je-score-list">
            {EVALUATION_FACTORS.map((f, i) => (
              <div key={f.id} className="je-score-row">
                <div className="je-score-row__name">{f.name}</div>
                <div className="je-score-row__scale">
                  {[1, 2, 3, 4, 5].map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={['je-score-btn', degrees[i] === d ? 'is-active' : ''].filter(Boolean).join(' ')}
                      onClick={() => setDegree(i, d)}
                    >
                      {d}
                    </button>
                  ))}
                </div>
                <div className="je-score-row__anchor small muted">{f.degrees[degrees[i] - 1]}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="je-result">
          <div className="je-result__left">
            <span className="eyebrow">Result</span>
            <div className="je-result__score">
              <span className="je-result__value">{score}</span>
              <span className="small muted">weighted points (100–500)</span>
            </div>
            <div className="je-result__level">
              <Badge variant="primary">{band.level}</Badge>
              <span className="small muted">{band.note}</span>
            </div>
          </div>
          <div className="je-result__meter">
            {LEVEL_BANDS.map((b, i) => (
              <div
                key={b.level}
                className={['je-meter__band', i <= bandIndex ? 'is-filled' : ''].filter(Boolean).join(' ')}
                title={b.level}
              >
                {b.level}
              </div>
            ))}
          </div>
        </div>

        <div className="da__nav">
          <span className="small muted">
            {totalWeight === 100
              ? 'Weights total 100%. Score maps to the suggested level.'
              : `Weights total ${totalWeight}% — the score is normalized, but aim for 100%.`}
          </span>
          {saved ? (
            <Badge variant="success">
              <CheckIcon size={14} /> Evaluated {role.title} as {band.level}
            </Badge>
          ) : (
            <Button size="sm" onClick={save}>
              Save evaluation
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
