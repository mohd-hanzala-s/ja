import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { RoleSkillMapView } from '../components/content/role-mapping/RoleSkillMapView';
import { SkillAssignment } from '../components/content/role-mapping/SkillAssignment';
import {
  TRACE_CHAIN,
  ROLE_MAPPING_CONCEPTS,
  ROLE_MAPPING_SCENARIOS,
  ROLE_MAPPING_QUIZ,
  readRoleMappingDraft,
} from '../data/role-mapping';

export const ROLE_MAPPING_MODULE_ID = 'role-mapping';

function concept(id: string) {
  return ROLE_MAPPING_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Role mapping connects each role to the specific skills and competencies it requires, at a defined
        proficiency. The result is a role profile — the single reference for hiring, development, mobility,
        and succession.
      </Lead>

      <div>
        <span className="eyebrow">The role-profile trace</span>
        <p className="small muted">
          A role profile is a chain, not a flat list. Each link answers a specific question:
        </p>
        <div className="steps-list" style={{ marginTop: 8 }}>
          {TRACE_CHAIN.map((t, i) => (
            <div key={t.key} className="steps-list__item">
              <span className="steps-list__num">{i + 1}</span>
              <div>
                <div className="steps-list__title">{t.key}</div>
                <div className="small muted">
                  <strong>{t.question}</strong> — {t.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">What a role profile contains</span>
        <ul className="org-brief__list" style={{ marginTop: 8 }}>
          <li>Job family, level, and career track (from Job Architecture)</li>
          <li>Responsibilities and criticality (Critical / Important / Core)</li>
          <li>Required competencies (from the Competency Framework)</li>
          <li>Required skills with proficiency (from the Skills Taxonomy)</li>
          <li>Learning requirements, KPIs, career paths, adjacent roles, and future skills</li>
        </ul>
      </div>

      <ConceptCard concept={concept('role-skill-mapping')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Explore four worked role profiles. Follow the trace — Job → Role → Competency → Skill → Proficiency →
        Learning — by selecting each step.
      </Lead>
      <RoleSkillMapView />
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your role-mapping judgment — proficiency anchors, the trace, generic profiles, adjacent roles,
        and future skills.
      </Lead>
      <ScenarioExercise scenarios={ROLE_MAPPING_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Build the skill half of a role profile for RegulaTech: map skills and required proficiency to a role.
        The mapping is written back into the role’s Job Profile.
      </Lead>
      <SkillAssignment moduleId={ROLE_MAPPING_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Role Mapping.</Lead>
      <Quiz moduleId={ROLE_MAPPING_MODULE_ID} questions={ROLE_MAPPING_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[ROLE_MAPPING_MODULE_ID]?.score;
  const draft = readRoleMappingDraft(progress[ROLE_MAPPING_MODULE_ID]?.data);
  const skillCount = draft.assignments.reduce((n, a) => n + a.skills.length, 0);

  return (
    <div className="content-stack">
      <Lead>
        A role profile is where the architecture becomes actionable. Reflect on why proficiency anchors and
        validation matter more than the profile’s length.
      </Lead>

      <div className="scorecard">
        <div>
          <span className="eyebrow">Your score</span>
          {score ? (
            <h3>
              {score.correct} / {score.total} <span className="muted">({score.pct}%)</span>
            </h3>
          ) : (
            <h3 className="muted">Not taken yet</h3>
          )}
        </div>
        <Badge variant={skillCount ? 'success' : 'info'}>
          {skillCount ? `${skillCount} skill mapping${skillCount === 1 ? '' : 's'} made` : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Proficiency makes it measurable</h4>
          <p>
            A skill with no proficiency cannot drive hiring or development — it cannot tell required from
            nice-to-have or measure readiness to progress.
          </p>
        </div>
        <div className="reflect-card">
          <h4>The trace connects every framework</h4>
          <p>
            Job → Role → Competency → Skill → Proficiency → Learning is the same spine that flows through the
            whole academy — role mapping is where it all snaps together for one role.
          </p>
        </div>
        <div className="reflect-card">
          <h4>One profile per role</h4>
          <p>
            A generic “Analyst” profile reused across five roles loses the specificity that hiring, mobility,
            and succession depend on.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Validate with the people doing the work</h4>
          <p>
            Managers and SMEs are the ground truth for what a role actually requires. A profile written
            without them is a document, not an accurate one.
          </p>
        </div>
      </div>

      {draft.assignments.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your role mappings</span>
          <div className="je-eval-list">
            {draft.assignments.map((a, i) => (
              <div key={i} className="je-eval-row">
                <span className="je-eval-row__role">{a.role}</span>
                <span className="small muted">{a.skills.length} skills</span>
                <Badge variant="primary">{a.family}</Badge>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With roles mapped to skills and competencies, the next stage lifts the view to the organization — the
        capability architecture that combines people, process, and technology.
      </p>
    </div>
  );
}

export function renderRoleMappingStep(step: LearningStep): ReactNode {
  switch (step.id) {
    case 'LEARN':
      return <LearnPhase />;
    case 'SEE':
      return <SeePhase />;
    case 'PRACTICE':
      return <PracticePhase />;
    case 'APPLY':
      return <ApplyPhase />;
    case 'CHECK':
      return <CheckPhase />;
    case 'REFLECT':
      return <ReflectPhase />;
    default:
      return null;
  }
}
