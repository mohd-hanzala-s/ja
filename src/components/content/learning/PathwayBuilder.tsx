import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useProgress } from '../../../context/ProgressContext';
import { readDraft, PROFILE_TEMPLATES } from '../../../data/job-architecture';
import { SKILLS } from '../../../data/skills';
import { ALL_CAPABILITIES } from '../../../data/capability';
import { CAPABILITY_BASELINE, readGapDraft, gapSize } from '../../../data/capability-gaps';
import {
  MODALITY_VARIANT,
  PATHWAY_STRUCTURES,
  type LearningPathway,
  type Modality,
  type PathwayStage,
} from '../../../data/learning';

const MODES_BY_MODALITY: Record<Modality, string[]> = {
  Experience: ['Stretch assignment', 'Job rotation', 'Cross-functional project', 'On-the-job practice', 'Secondment'],
  Social: ['Mentoring', 'Coaching', 'Shadowing', 'Community of practice', 'Peer feedback'],
  Formal: ['Course', 'Workshop', 'Certification', 'E-learning'],
};

const EMPTY_STAGE: PathwayStage = { name: '', modality: 'Formal', mode: 'Course', description: '' };

export function PathwayBuilder({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();

  const roleOptions = useMemo(() => {
    const profiles = readDraft(progress['job-architecture']?.data).profiles;
    if (profiles.length) return profiles.map((p) => p.title);
    return PROFILE_TEMPLATES.map((t) => t.title);
  }, [progress]);

  // Capability gaps carry forward from the Capability Gap stage; fall back to
  // the baseline heatmap if the learner has not saved an assessment yet.
  const gapOptions = useMemo(() => {
    const draft = readGapDraft(progress['capability-gaps']?.data);
    const source = draft.assessments.length
      ? draft.assessments.map((a) => ({ id: a.capabilityId, name: a.name, current: a.current, target: a.target }))
      : ALL_CAPABILITIES.map((c) => {
          const b = CAPABILITY_BASELINE[c.id] ?? { current: 1, target: 3 };
          return { id: c.id, name: c.name, current: b.current, target: b.target };
        });
    return source
      .filter((g) => gapSize(g.current, g.target) > 0)
      .sort((a, b) => gapSize(b.current, b.target) - gapSize(a.current, a.target));
  }, [progress]);

  const [role, setRole] = useState<string>(roleOptions[0] ?? '');
  const [capabilityId, setCapabilityId] = useState<string>(gapOptions[0]?.id ?? '');
  const [skillId, setSkillId] = useState<string>(SKILLS[0]?.id ?? '');
  const [structure, setStructure] = useState<string>('Sequenced path');
  const [title, setTitle] = useState<string>('');
  const [stages, setStages] = useState<PathwayStage[]>([{ ...EMPTY_STAGE }]);
  const [saved, setSaved] = useState(false);

  const skill = SKILLS.find((s) => s.id === skillId) ?? SKILLS[0];
  const capability = gapOptions.find((g) => g.id === capabilityId) ?? gapOptions[0];

  function updateStage(i: number, patch: Partial<PathwayStage>) {
    setStages((prev) => {
      const next = prev.map((s, idx) => {
        if (idx !== i) return s;
        const merged = { ...s, ...patch };
        if (patch.modality && !MODES_BY_MODALITY[patch.modality].includes(merged.mode)) {
          merged.mode = MODES_BY_MODALITY[patch.modality][0];
        }
        return merged;
      });
      return next;
    });
    setSaved(false);
  }

  function addStage() {
    setStages((prev) => [...prev, { ...EMPTY_STAGE }]);
    setSaved(false);
  }

  function removeStage(i: number) {
    setStages((prev) => prev.filter((_, idx) => idx !== i));
    setSaved(false);
  }

  function save() {
    const filled = stages.filter((s) => s.name.trim());
    if (!filled.length) return;
    const pathway: LearningPathway = {
      title: title.trim() || `${skill?.name ?? 'Skill'} for ${role}`,
      role,
      target: `Close the ${capability?.name ?? skill?.name ?? 'capability'} gap`,
      structure: structure === 'Sequenced path' ? 'Sequenced' : 'Choice',
      stages: filled.map((s) => ({ ...s, name: s.name.trim() })),
    };
    recordData(moduleId, { pathways: [pathway] });
    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Build a 70-20-10 learning pathway that closes a capability gap from the Capability Gap stage, using
          the role and skill that gap maps to. Add stages across experience, social, and formal learning.
        </p>

        <div className="field-row">
          <div className="field">
            <label className="field__label" htmlFor="pw-gap">
              Capability gap to close
            </label>
            <select
              id="pw-gap"
              className="field__input"
              value={capabilityId}
              onChange={(e) => {
                setCapabilityId(e.target.value);
                setSaved(false);
              }}
            >
              {gapOptions.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} (gap {gapSize(g.current, g.target)})
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label className="field__label" htmlFor="pw-role">
              Role
            </label>
            <select
              id="pw-role"
              className="field__input"
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setSaved(false);
              }}
            >
              {roleOptions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field-row" style={{ marginTop: 16 }}>
          <div className="field">
            <label className="field__label" htmlFor="pw-skill">
              Skill gap to close
            </label>
            <select
              id="pw-skill"
              className="field__input"
              value={skillId}
              onChange={(e) => {
                setSkillId(e.target.value);
                setSaved(false);
              }}
            >
              {SKILLS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label className="field__label" htmlFor="pw-structure">
              Pathway structure
            </label>
            <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
              {PATHWAY_STRUCTURES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  title={p.description}
                  className={`pill ${structure === p.name ? 'is-active' : ''}`.trim()}
                  onClick={() => {
                    setStructure(p.name);
                    setSaved(false);
                  }}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="field-row" style={{ marginTop: 16 }}>
          <div className="field">
            <label className="field__label" htmlFor="pw-title">
              Pathway title (optional)
            </label>
            <input
              id="pw-title"
              className="field__input"
              placeholder={`${skill?.name ?? 'Skill'} for ${role}`}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSaved(false);
              }}
            />
          </div>
        </div>

        <div className="je-section">
          <div className="je-section__head">
            <span className="eyebrow">Stages</span>
            <Button size="sm" variant="secondary" onClick={addStage}>
              Add stage
            </Button>
          </div>

          <div className="pw-stages">
            {stages.map((s, i) => (
              <div key={i} className="pw-stage">
                <div className="pw-stage__num">{i + 1}</div>
                <div className="pw-stage__fields">
                  <input
                    className="field__input"
                    placeholder="Stage name (e.g., XBRL Validation Workshop)"
                    value={s.name}
                    onChange={(e) => updateStage(i, { name: e.target.value })}
                  />
                  <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
                    <select
                      className="comp-assign__select"
                      value={s.modality}
                      onChange={(e) => updateStage(i, { modality: e.target.value as Modality })}
                    >
                      {(['Experience', 'Social', 'Formal'] as Modality[]).map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <select
                      className="comp-assign__select"
                      value={s.mode}
                      onChange={(e) => updateStage(i, { mode: e.target.value })}
                    >
                      {MODES_BY_MODALITY[s.modality].map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <Badge variant={MODALITY_VARIANT[s.modality]}>{s.modality}</Badge>
                  </div>
                  <input
                    className="field__input"
                    placeholder="What does this stage deliver?"
                    value={s.description}
                    onChange={(e) => updateStage(i, { description: e.target.value })}
                  />
                </div>
                <button
                  type="button"
                  className="pw-stage__remove"
                  onClick={() => removeStage(i)}
                  disabled={stages.length === 1}
                  aria-label="Remove stage"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="da__nav">
          <span className="small muted">
            {stages.filter((s) => s.name.trim()).length} stage{stages.filter((s) => s.name.trim()).length === 1 ? '' : 's'}
          </span>
          {saved ? (
            <Badge variant="success">Pathway added to draft</Badge>
          ) : (
            <Button size="sm" onClick={save} disabled={!stages.some((s) => s.name.trim())}>
              Save pathway
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
