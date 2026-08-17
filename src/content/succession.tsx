import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { SuccessionHeatmap } from '../components/content/succession/SuccessionHeatmap';
import {
  SUCCESSION_CHAIN,
  READINESS_LEVELS,
  CRITICAL_ROLES,
  SUCCESSION_CONCEPTS,
  SUCCESSION_SCENARIOS,
  SUCCESSION_QUIZ,
  readSuccessionDraft,
} from '../data/succession';

export const SUCCESSION_MODULE_ID = 'succession';

function concept(id: string) {
  return SUCCESSION_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Succession planning makes sure the <strong>critical roles</strong> — the ones whose vacancy would hurt
        most — have a ready bench before they are needed. It is proactive, not reactive.
      </Lead>

      <div className="steps-list">
        {SUCCESSION_CHAIN.map((c, i) => (
          <div key={c.term} className="steps-list__item">
            <span className="steps-list__num">{i + 1}</span>
            <div>
              <div className="steps-list__title">{c.term}</div>
              <div className="small muted">{c.detail}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="example-box">
        <span className="eyebrow">Readiness categories</span>
        <div className="readiness-strip">
          {READINESS_LEVELS.map((r) => (
            <div key={r.id} className="readiness-strip__item">
              <Badge variant={r.tone}>{r.label}</Badge>
              <span className="small muted">{r.detail}</span>
            </div>
          ))}
        </div>
      </div>

      <ConceptCard concept={concept('succession-planning')} />
      <ConceptCard concept={concept('critical-role')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        RegulaTech’s critical roles — the ones where a sudden vacancy would concentrate business risk. These
        are the roles the succession heatmap protects.
      </Lead>

      <div className="critical-list">
        {CRITICAL_ROLES.map((r) => (
          <div key={r.id} className="critical-list__item">
            <span className="critical-list__title">{r.title}</span>
            <span className="small muted">{r.reason}</span>
          </div>
        ))}
      </div>

      <div className="example-box">
        <span className="eyebrow">What makes a role critical</span>
        <p>
          Critical is about the role, not the person in it — and it is not the same as senior. A scarce
          specialist can be more critical than a VP. Look for single points of failure, scarce skills,
          revenue concentration, and strategic importance.
        </p>
      </div>
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your judgment — spotting critical roles, diagnosing a broken bench, and matching readiness to
        action — before you build RegulaTech’s plan.
      </Lead>
      <ScenarioExercise scenarios={SUCCESSION_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now build RegulaTech’s succession heatmap: name a successor for each critical role, rate readiness,
        and note the development plan. Your plan is saved to progress.
      </Lead>
      <SuccessionHeatmap moduleId={SUCCESSION_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Succession Planning.</Lead>
      <Quiz moduleId={SUCCESSION_MODULE_ID} questions={SUCCESSION_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[SUCCESSION_MODULE_ID]?.score;
  const draft = readSuccessionDraft(progress[SUCCESSION_MODULE_ID]?.data);
  const readyNow = draft.plans.filter((p) => p.readiness === 'ready-now' && p.successorId).length;
  const covered = draft.plans.filter((p) => p.successorId).length;

  return (
    <div className="content-stack">
      <Lead>
        Succession is preparedness, not paperwork. Reflect on why the discipline — critical roles, named
        successors, and a living plan — protects the business before it is tested.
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
        <Badge variant={draft.plans.length ? 'success' : 'info'}>
          {draft.plans.length
            ? `${covered}/${CRITICAL_ROLES.length} roles covered · ${readyNow} Ready Now`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Critical is not the same as senior</h4>
          <p>
            A scarce XBRL analyst can be more critical than a VP. Succession resources must follow importance
            and risk, not hierarchy.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Readiness is a status, not a promise</h4>
          <p>
            A “Ready Now” successor still needs continued development and exposure — and a conversation about
            aspiration, or the plan falls apart when the role opens.
          </p>
        </div>
        <div className="reflect-card">
          <h4>A plan is only as good as its cadence</h4>
          <p>
            Roles, people, and strategy shift. A succession plan that is not reviewed regularly is false
            security, not protection.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Bench strength is the real metric</h4>
          <p>
            The heatmap exposes where coverage is thin — no successor, or no one Ready Now. That gap, not the
            document, is what the board cares about.
          </p>
        </div>
      </div>

      {draft.plans.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your succession plan</span>
          <div className="je-eval-list">
            {draft.plans.map((p) => {
              const role = CRITICAL_ROLES.find((r) => r.id === p.roleId);
              const readiness = READINESS_LEVELS.find((r) => r.id === p.readiness);
              return (
                <div key={p.roleId} className="je-eval-row">
                  <span className="je-eval-row__role">{role?.title ?? p.roleId}</span>
                  <span className="small muted">{p.successorId ? 'Covered' : 'No successor'}</span>
                  {readiness ? <Badge variant={readiness.tone}>{readiness.label}</Badge> : null}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With performance, talent, and succession in place, the next stage looks outward and forward —
        planning the workforce as a whole to meet future demand.
      </p>
    </div>
  );
}

export function renderSuccessionStep(step: LearningStep): ReactNode {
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
