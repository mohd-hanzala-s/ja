import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useProgress } from '../../../context/ProgressContext';
import {
  PROFILE_TEMPLATES,
  PROFILE_FIELDS,
  JOB_FAMILIES,
  SUB_FAMILIES,
  CAREER_TRACKS,
  LEVEL_LADDER_TEMPLATE,
  readDraft,
  type JobProfileDraft,
} from '../../../data/job-architecture';

interface FormState {
  title: string;
  family: string;
  subFamily: string;
  track: string;
  level: string;
  purpose: string;
  responsibilities: string;
  scope: string;
  decisionAuthority: string;
  skills: string;
  experience: string;
  qualifications: string;
  kpis: string;
  careerProgression: string;
  relatedRoles: string;
}

const EMPTY: FormState = {
  title: '',
  family: '',
  subFamily: '',
  track: '',
  level: '',
  purpose: '',
  responsibilities: '',
  scope: '',
  decisionAuthority: '',
  skills: '',
  experience: '',
  qualifications: '',
  kpis: '',
  careerProgression: '',
  relatedRoles: '',
};

function templateToForm(t: (typeof PROFILE_TEMPLATES)[number]): FormState {
  return {
    title: t.title,
    family: t.family,
    subFamily: t.subFamily,
    track: t.track,
    level: t.level,
    purpose: t.purpose,
    responsibilities: t.responsibilities.join('\n'),
    scope: t.scope,
    decisionAuthority: t.decisionAuthority,
    skills: t.skills.join(', '),
    experience: t.experience,
    qualifications: t.qualifications,
    kpis: t.kpis.join('\n'),
    careerProgression: t.careerProgression,
    relatedRoles: t.relatedRoles,
  };
}

function splitLines(s: string): string[] {
  return s
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);
}

function splitComma(s: string): string[] {
  return s
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
}

export function ProfileBuilder({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();
  const draft = useMemo(() => readDraft(progress[moduleId]?.data), [progress, moduleId]);

  const [form, setForm] = useState<FormState>(EMPTY);
  const [saved, setSaved] = useState(false);

  const familyOptions = draft.families.length ? draft.families : JOB_FAMILIES;
  const subFamilyOptions =
    (draft.subFamilies[form.family]?.length ? draft.subFamilies[form.family] : SUB_FAMILIES[form.family]) ?? [];
  const trackOptions = draft.tracks.length ? draft.tracks : CAREER_TRACKS.map((t) => t.name);
  const levelOptions = draft.levels.length ? draft.levels.map((l) => l.name) : LEVEL_LADDER_TEMPLATE.map((l) => l.name);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === 'family') setForm((prev) => ({ ...prev, family: value as string, subFamily: '' }));
  }

  function loadTemplate(id: string) {
    const t = PROFILE_TEMPLATES.find((p) => p.id === id);
    if (t) setForm(templateToForm(t));
  }

  function buildProfile(): JobProfileDraft {
    return {
      title: form.title.trim(),
      family: form.family,
      subFamily: form.subFamily,
      track: form.track,
      level: form.level,
      purpose: form.purpose.trim(),
      responsibilities: splitLines(form.responsibilities),
      scope: form.scope.trim(),
      decisionAuthority: form.decisionAuthority.trim(),
      skills: splitComma(form.skills),
      experience: form.experience.trim(),
      qualifications: form.qualifications.trim(),
      kpis: splitLines(form.kpis),
      careerProgression: form.careerProgression.trim(),
      relatedRoles: form.relatedRoles.trim(),
    };
  }

  function save() {
    const profile = buildProfile();
    if (!profile.title) return;
    recordData(moduleId, { ...readDraft(progress[moduleId]?.data), profiles: [...draft.profiles, profile] });
    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Assemble a job profile. Start from a template, adjust the fields, then save it to your Job
          Architecture draft.
        </p>

        <div className="profile-templates">
          {PROFILE_TEMPLATES.map((t) => (
            <button key={t.id} type="button" className="profile-templates__item" onClick={() => loadTemplate(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="profile-builder">
          <div className="profile-builder__form">
            <label className="field">
              <span className="field__label">Title</span>
              <input className="field__input" value={form.title} onChange={(e) => set('title', e.target.value)} />
            </label>

            <div className="field-row">
              <label className="field">
                <span className="field__label">Job family</span>
                <select className="field__input" value={form.family} onChange={(e) => set('family', e.target.value)}>
                  <option value="">Select…</option>
                  {familyOptions.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span className="field__label">Sub-family</span>
                <select className="field__input" value={form.subFamily} onChange={(e) => set('subFamily', e.target.value)}>
                  <option value="">Select…</option>
                  {subFamilyOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="field-row">
              <label className="field">
                <span className="field__label">Career track</span>
                <select className="field__input" value={form.track} onChange={(e) => set('track', e.target.value)}>
                  <option value="">Select…</option>
                  {trackOptions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span className="field__label">Level</span>
                <select className="field__input" value={form.level} onChange={(e) => set('level', e.target.value)}>
                  <option value="">Select…</option>
                  {levelOptions.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="field">
              <span className="field__label">Purpose</span>
              <textarea className="field__input" rows={2} value={form.purpose} onChange={(e) => set('purpose', e.target.value)} />
            </label>

            <label className="field">
              <span className="field__label">Key responsibilities (one per line)</span>
              <textarea className="field__input" rows={3} value={form.responsibilities} onChange={(e) => set('responsibilities', e.target.value)} />
            </label>

            <div className="field-row">
              <label className="field">
                <span className="field__label">Scope</span>
                <input className="field__input" value={form.scope} onChange={(e) => set('scope', e.target.value)} />
              </label>
              <label className="field">
                <span className="field__label">Decision authority</span>
                <input className="field__input" value={form.decisionAuthority} onChange={(e) => set('decisionAuthority', e.target.value)} />
              </label>
            </div>

            <label className="field">
              <span className="field__label">Required skills (comma-separated)</span>
              <input className="field__input" value={form.skills} onChange={(e) => set('skills', e.target.value)} />
            </label>

            <div className="field-row">
              <label className="field">
                <span className="field__label">Experience</span>
                <input className="field__input" value={form.experience} onChange={(e) => set('experience', e.target.value)} />
              </label>
              <label className="field">
                <span className="field__label">Qualifications</span>
                <input className="field__input" value={form.qualifications} onChange={(e) => set('qualifications', e.target.value)} />
              </label>
            </div>

            <label className="field">
              <span className="field__label">KPIs (one per line)</span>
              <textarea className="field__input" rows={2} value={form.kpis} onChange={(e) => set('kpis', e.target.value)} />
            </label>

            <div className="field-row">
              <label className="field">
                <span className="field__label">Career progression</span>
                <input className="field__input" value={form.careerProgression} onChange={(e) => set('careerProgression', e.target.value)} />
              </label>
              <label className="field">
                <span className="field__label">Related roles</span>
                <input className="field__input" value={form.relatedRoles} onChange={(e) => set('relatedRoles', e.target.value)} />
              </label>
            </div>
          </div>

          <div className="profile-builder__preview">
            <span className="eyebrow">Live preview</span>
            <div className="profile-preview">
              <h4 className="profile-preview__title">{form.title || 'Untitled job'}</h4>
              <div className="profile-preview__meta">
                <Badge variant="info">{form.family || 'Family'}</Badge>
                <Badge variant="neutral">{form.subFamily || 'Sub-family'}</Badge>
                <Badge variant="neutral">{form.track || 'Track'}</Badge>
                <Badge variant="primary">{form.level || 'Level'}</Badge>
              </div>
              {form.purpose ? <p className="small muted">{form.purpose}</p> : null}
              {form.responsibilities.trim() ? (
                <ul className="org-brief__list">
                  {splitLines(form.responsibilities).map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              ) : null}
              {form.skills.trim() ? (
                <div className="profile-preview__skills">
                  {splitComma(form.skills).map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="da__nav">
          <span className="small muted">
            A job profile covers {PROFILE_FIELDS.length} fields: {PROFILE_FIELDS.join(', ')}.
          </span>
          <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
            {saved ? <Badge variant="success">Profile saved ({draft.profiles.length} total)</Badge> : null}
            <Button size="sm" onClick={save} disabled={!form.title.trim()}>
              Save profile
            </Button>
          </div>
        </div>
      </Card>

      {draft.profiles.length > 0 ? (
        <Card padded className="assess-summary" style={{ marginTop: 16 }}>
          <span className="eyebrow">Profiles in your architecture</span>
          <div className="row" style={{ flexWrap: 'wrap', gap: 12 }}>
            {draft.profiles.map((p) => (
              <Badge key={p.title} variant="success">
                {p.title}
              </Badge>
            ))}
          </div>
        </Card>
      ) : null}
    </div>
  );
}
