import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { TRACE_CHAIN, ROLE_SKILL_MAPS, type RoleSkillMap } from '../../../data/role-mapping';
import { PROFICIENCY_SCALE } from '../../../data/competencies';

const CRITICALITY_VARIANT: Record<RoleSkillMap['criticality'], 'danger' | 'warning' | 'neutral'> = {
  Critical: 'danger',
  Important: 'warning',
  Core: 'neutral',
};

export function RoleSkillMapView({ maps = ROLE_SKILL_MAPS }: { maps?: RoleSkillMap[] }) {
  const [roleName, setRoleName] = useState<string>(maps[0]?.role ?? '');
  const [activeStep, setActiveStep] = useState<string>('Role');

  const role = maps.find((m) => m.role === roleName) ?? maps[0];

  const steps = useMemo(() => TRACE_CHAIN.map((t) => t.key), []);

  function stepBody(key: string) {
    if (!role) return null;
    switch (key) {
      case 'Job':
        return (
          <div className="rm-grid">
            <div className="rm-grid__item">
              <span className="eyebrow">Job family</span>
              <p>{role.family}</p>
            </div>
            <div className="rm-grid__item">
              <span className="eyebrow">Level</span>
              <p>{role.level}</p>
            </div>
            <div className="rm-grid__item">
              <span className="eyebrow">Career track</span>
              <p>{role.track}</p>
            </div>
            <div className="rm-grid__item">
              <span className="eyebrow">Criticality</span>
              <p>
                <Badge variant={CRITICALITY_VARIANT[role.criticality]}>{role.criticality} role</Badge>
              </p>
            </div>
          </div>
        );
      case 'Role':
        return (
          <div>
            <span className="eyebrow">Responsibilities</span>
            <ul className="org-brief__list" style={{ marginTop: 8 }}>
              {role.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        );
      case 'Competency':
        return (
          <div>
            <span className="eyebrow">Required competencies</span>
            <div className="skill-badges">
              {role.competencies.map((c) => (
                <Badge key={c} variant="accent">
                  {c}
                </Badge>
              ))}
            </div>
          </div>
        );
      case 'Skill':
        return (
          <div>
            <span className="eyebrow">Required skills</span>
            <div className="skill-badges">
              {role.skills.map((s) => (
                <Badge key={s.name} variant="info">
                  {s.name}
                </Badge>
              ))}
            </div>
          </div>
        );
      case 'Proficiency':
        return (
          <div>
            <span className="eyebrow">Skills with required proficiency</span>
            <div className="rm-prof">
              {role.skills.map((s) => (
                <div key={s.name} className="rm-prof__row">
                  <span className="rm-prof__name">{s.name}</span>
                  <Badge variant="primary">{s.proficiency}</Badge>
                </div>
              ))}
            </div>
            <div className="rm-scale">
              {PROFICIENCY_SCALE.map((p) => (
                <span key={p.level} className="rm-scale__item">
                  {p.level}
                </span>
              ))}
            </div>
          </div>
        );
      case 'Learning':
        return (
          <div className="rm-cols">
            <div>
              <span className="eyebrow">Learning requirements</span>
              <ul className="org-brief__list" style={{ marginTop: 8 }}>
                {role.learningRequirements.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="eyebrow">Career paths</span>
              <ul className="org-brief__list" style={{ marginTop: 8 }}>
                {role.careerPaths.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="eyebrow">Future skills</span>
              <div className="skill-badges">
                {role.futureSkills.map((f) => (
                  <Badge key={f} variant="warning">
                    {f}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  return (
    <div>
      <div className="je-role__grid">
        {maps.map((m) => (
          <button
            key={m.role}
            type="button"
            className={['je-role__card', m.role === roleName ? 'je-role__card--chosen' : '']
              .filter(Boolean)
              .join(' ')}
            onClick={() => setRoleName(m.role)}
          >
            <span className="je-role__title">{m.role}</span>
            <span className="je-role__meta">{m.family} · {m.level}</span>
          </button>
        ))}
      </div>

      {role ? (
        <Card padded style={{ marginTop: 16 }}>
          <span className="eyebrow">Role profile — {role.role}</span>
          <p className="small muted" style={{ marginTop: 4 }}>
            Follow the trace. Select a step to reveal that part of the profile.
          </p>

          <div className="rm-trace">
            {steps.map((s, i) => (
              <div key={s} className="rm-trace__step-wrap">
                {i > 0 ? <div className="rm-trace__arrow" aria-hidden="true">→</div> : null}
                <button
                  type="button"
                  className={['rm-trace__step', activeStep === s ? 'is-active' : ''].filter(Boolean).join(' ')}
                  onClick={() => setActiveStep(s)}
                >
                  {s}
                </button>
              </div>
            ))}
          </div>

          <div className="rm-trace__body">{stepBody(activeStep)}</div>

          <div className="rm-meta" style={{ marginTop: 16 }}>
            <span className="eyebrow">Also on the profile</span>
            <div className="rm-cols">
              <div>
                <span className="small muted">KPIs</span>
                <ul className="org-brief__list">
                  {role.kpis.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="small muted">Adjacent roles</span>
                <ul className="org-brief__list">
                  {role.adjacentRoles.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
