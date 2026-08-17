import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useProgress } from '../../../context/ProgressContext';
import { readDraft, PROFILE_TEMPLATES } from '../../../data/job-architecture';
import { SKILLS, SKILL_DOMAINS } from '../../../data/skills';
import { PROFICIENCY_SCALE } from '../../../data/competencies';

interface RoleOption {
  title: string;
  family: string;
  summary: string;
}

export function SkillAssignment({ moduleId }: { moduleId: string }) {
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
    const assigned = SKILLS.filter((s) => assignments[s.id]).map((s) => ({
      name: s.name,
      proficiency: assignments[s.id],
    }));

    recordData(moduleId, { assignments: [{ role: role.title, family: role.family, skills: assigned }] });

    const archDraft = readDraft(progress['job-architecture']?.data);
    if (archDraft.profiles.some((p) => p.title === role.title)) {
      recordData('job-architecture', {
        ...archDraft,
        profiles: archDraft.profiles.map((p) => (p.title === role.title ? { ...p, skillMap: assigned } : p)),
      });
    }

    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Map skills — and a required proficiency — to a RegulaTech role. The mapping is written back into the
          role’s Job Profile and stored in your Role Mapping draft.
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
          {SKILL_DOMAINS.map((domain) => {
            const list = SKILLS.filter((s) => s.domain === domain);
            if (!list.length) return null;
            return (
              <div key={domain} className="comp-assign__group">
                <span className="eyebrow">{domain}</span>
                {list.map((s) => (
                  <div key={s.id} className="comp-assign__row">
                    <div className="comp-assign__name" title={s.description}>
                      {s.name}
                      <span className="small muted"> · {s.criticality}</span>
                    </div>
                    <select
                      className="comp-assign__select"
                      value={assignments[s.id] ?? ''}
                      onChange={(e) => setProficiency(s.id, e.target.value)}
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
            {Object.keys(assignments).filter((k) => assignments[k]).length} skills assigned
          </span>
          {saved ? (
            <Badge variant="success">Mapping saved to {role.title}</Badge>
          ) : (
            <Button size="sm" onClick={save}>
              Save mapping
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
