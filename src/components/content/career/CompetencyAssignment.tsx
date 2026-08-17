import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useProgress } from '../../../context/ProgressContext';
import { readDraft, PROFILE_TEMPLATES } from '../../../data/job-architecture';
import { COMPETENCIES, PROFICIENCY_SCALE, COMPETENCY_CATEGORIES } from '../../../data/competencies';

interface RoleOption {
  title: string;
  family: string;
  summary: string;
}

export function CompetencyAssignment({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const roleOptions = useMemo<RoleOption[]>(() => {
    const profiles = readDraft(progress['job-architecture']?.data).profiles;
    if (profiles.length) {
      return profiles.map((p) => ({ title: p.title, family: p.family, summary: p.purpose }));
    }
    return PROFILE_TEMPLATES.map((t) => ({ title: t.title, family: t.family, summary: t.purpose }));
  }, [progress]);

  const [roleTitle, setRoleTitle] = useState<string>(roleOptions[0]?.title ?? '');
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const role = roleOptions.find((r) => r.title === roleTitle) ?? roleOptions[0];

  function selectRole(title: string) {
    setRoleTitle(title);
    setAssignments({});
    setSaved(false);
  }

  function setProficiency(id: string, level: string) {
    setAssignments((prev) => ({ ...prev, [id]: level }));
    setSaved(false);
  }

  function save() {
    const assigned = COMPETENCIES.filter((c) => assignments[c.id]).map((c) => ({
      name: c.name,
      proficiency: assignments[c.id],
    }));

    recordData(moduleId, { assignments: [{ role: role.title, family: role.family, competencies: assigned }] });

    const archDraft = readDraft(progress['job-architecture']?.data);
    if (archDraft.profiles.some((p) => p.title === role.title)) {
      recordData('job-architecture', {
        ...archDraft,
        profiles: archDraft.profiles.map((p) => (p.title === role.title ? { ...p, competencies: assigned } : p)),
      });
    }

    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Assign competencies — and a required proficiency — to a RegulaTech role. The assignment is written
          back into the role’s Job Profile.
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

        {role ? (
          <div className="example-box" style={{ marginTop: 12 }}>
            <span className="eyebrow">Role</span>
            <p>{role.summary}</p>
          </div>
        ) : null}

        <div className="comp-assign">
          {COMPETENCY_CATEGORIES.map((category) => {
            const list = COMPETENCIES.filter((c) => c.category === category);
            if (!list.length) return null;
            return (
              <div key={category} className="comp-assign__group">
                <span className="eyebrow">{category}</span>
                {list.map((c) => (
                  <div key={c.id} className="comp-assign__row">
                    <div className="comp-assign__name" title={c.definition}>
                      {c.name}
                    </div>
                    <select
                      className="comp-assign__select"
                      value={assignments[c.id] ?? ''}
                      onChange={(e) => setProficiency(c.id, e.target.value)}
                    >
                      <option value="">Not assigned</option>
                      {PROFICIENCY_SCALE.map((p) => (
                        <option key={p.level} value={p.level}>
                          {p.level}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        <div className="da__nav">
          <span className="small muted">
            {Object.keys(assignments).filter((k) => assignments[k]).length} competencies assigned
          </span>
          {saved ? (
            <Badge variant="success">Assignment saved to {role.title}</Badge>
          ) : (
            <Button size="sm" onClick={save}>
              Save assignment
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
