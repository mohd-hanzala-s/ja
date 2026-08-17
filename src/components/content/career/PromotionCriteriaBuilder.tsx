import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { readDraft, PROFILE_TEMPLATES } from '../../../data/job-architecture';
import { PROMOTION_CRITERIA_OPTIONS, READINESS_LEVELS, readCareerDraft } from '../../../data/career-architecture';

interface RoleOption {
  title: string;
  family: string;
}

export function PromotionCriteriaBuilder({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const roleOptions = useMemo<RoleOption[]>(() => {
    const profiles = readDraft(progress['job-architecture']?.data).profiles;
    if (profiles.length) {
      return profiles.map((p) => ({ title: p.title, family: p.family }));
    }
    return PROFILE_TEMPLATES.map((t) => ({ title: t.title, family: t.family }));
  }, [progress]);

  const [roleTitle, setRoleTitle] = useState<string>(roleOptions[0]?.title ?? '');
  const [criteria, setCriteria] = useState<string[]>([]);
  const [readiness, setReadiness] = useState<string>('');
  const [saved, setSaved] = useState(false);

  const role = roleOptions.find((r) => r.title === roleTitle) ?? roleOptions[0];

  function selectRole(title: string) {
    setRoleTitle(title);
    setCriteria([]);
    setReadiness('');
    setSaved(false);
  }

  function toggleCriterion(c: string) {
    setCriteria((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
    setSaved(false);
  }

  function save() {
    const draft = readCareerDraft(progress[moduleId]?.data);
    recordData(moduleId, {
      paths: [...draft.paths, { role: role.title, criteria, readiness }],
    });
    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Design promotion and readiness criteria for a RegulaTech role. These are the published, observable
          rules that make progression fair instead of political.
        </p>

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
              <span className="je-role__meta">{r.family}</span>
            </button>
          ))}
        </div>

        <div className="je-section">
          <span className="eyebrow">Promotion criteria</span>
          <p className="small muted">Select the observable criteria required to advance from this role.</p>
          <div className="chip-list" style={{ marginTop: 12 }}>
            {PROMOTION_CRITERIA_OPTIONS.map((c) => {
              const isChosen = criteria.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  className={['chip-select', isChosen ? 'chip-select--chosen' : ''].filter(Boolean).join(' ')}
                  onClick={() => toggleCriterion(c)}
                >
                  <span>{c}</span>
                  {isChosen ? <CheckIcon size={14} /> : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="je-section">
          <span className="eyebrow">Readiness signal</span>
          <p className="small muted">How would you classify a successor’s readiness for this role?</p>
          <div className="je-readiness" style={{ marginTop: 12 }}>
            {READINESS_LEVELS.map((r) => (
              <button
                key={r.id}
                type="button"
                className={['je-readiness__card', readiness === r.label ? 'je-readiness__card--chosen' : '']
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => setReadiness(r.label)}
              >
                <span className="je-readiness__label">{r.label}</span>
                <span className="je-readiness__hint small muted">{r.hint}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="da__nav">
          <span className="small muted">
            {criteria.length} criteria · {readiness || 'no readiness signal'}
          </span>
          {saved ? (
            <Badge variant="success">Path saved for {role.title}</Badge>
          ) : (
            <Button size="sm" onClick={save} disabled={criteria.length === 0 || !readiness}>
              Save path
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
