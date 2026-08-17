import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { GoalBuilder } from '../components/content/performance/GoalBuilder';
import {
  PERFORMANCE_CHAIN,
  MEASUREMENT_TERMS,
  SMART_CRITERIA,
  WEAK_ARCHITECTURE_NOTE,
  WORKED_GOAL,
  PERFORMANCE_CONCEPTS,
  PERFORMANCE_SCENARIOS,
  PERFORMANCE_QUIZ,
  readPerformanceDraft,
} from '../data/performance';

export const PERFORMANCE_MODULE_ID = 'performance';

function concept(id: string) {
  return PERFORMANCE_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Performance management turns the job profile you built into <strong>goals, measures, and reviews</strong>.
        It is only fair — and only meaningful — because the architecture underneath it is clear. The chain runs
        from the job to the review.
      </Lead>

      <div className="steps-list">
        {PERFORMANCE_CHAIN.map((c, i) => (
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
        <span className="eyebrow">KPI · KRA · OKR — three tools, three jobs</span>
        <div className="measure-grid">
          {MEASUREMENT_TERMS.map((t) => (
            <div key={t.name} className="measure-grid__item">
              <div className="measure-grid__name">{t.name} <span className="muted">· {t.short}</span></div>
              <p>{t.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="example-box">
        <span className="eyebrow">Why weak architecture means weak performance</span>
        <p>{WEAK_ARCHITECTURE_NOTE}</p>
      </div>

      <ConceptCard concept={concept('performance-management')} />
      <ConceptCard concept={concept('calibration')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Here is a worked goal for RegulaTech’s <strong>Backend Engineer</strong>, tracing the full chain from
        the KRA to the behavioral expectation.
      </Lead>

      <div className="goal-worked">
        <div className="goal-worked__row">
          <span className="goal-worked__label">Role</span>
          <span>{WORKED_GOAL.role}</span>
        </div>
        <div className="goal-worked__row">
          <span className="goal-worked__label">KRA</span>
          <span>{WORKED_GOAL.kra}</span>
        </div>
        <div className="goal-worked__row">
          <span className="goal-worked__label">KPI</span>
          <span>{WORKED_GOAL.kpi}</span>
        </div>
        <div className="goal-worked__row">
          <span className="goal-worked__label">Objective (SMART)</span>
          <span>{WORKED_GOAL.objective}</span>
        </div>
        <div className="goal-worked__row">
          <span className="goal-worked__label">Behavioral</span>
          <span>{WORKED_GOAL.behavioral}</span>
        </div>
      </div>

      <div>
        <span className="eyebrow">SMART — the test every goal should pass</span>
        <div className="smart-strip">
          {SMART_CRITERIA.map((c) => (
            <div key={c.letter} className="smart-strip__item">
              <Badge variant="primary">{c.letter}</Badge>
              <span className="smart-strip__name">{c.name}</span>
              <span className="small muted">{c.description}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your judgment — choosing the right measure, spotting vague goals, and fixing rating drift —
        before you write RegulaTech’s goals yourself.
      </Lead>
      <ScenarioExercise scenarios={PERFORMANCE_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now write a performance goal for a RegulaTech role, tracing from the KRA to the measure. Each goal is
        saved to your progress.
      </Lead>
      <GoalBuilder moduleId={PERFORMANCE_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Performance Management.</Lead>
      <Quiz moduleId={PERFORMANCE_MODULE_ID} questions={PERFORMANCE_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[PERFORMANCE_MODULE_ID]?.score;
  const draft = readPerformanceDraft(progress[PERFORMANCE_MODULE_ID]?.data);

  return (
    <div className="content-stack">
      <Lead>
        Performance is where the spine gets judged fairly. Reflect on why the discipline — role-based
        measures, SMART goals, and calibration — matters more than any single metric.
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
        <Badge variant={draft.goals.length ? 'success' : 'info'}>
          {draft.goals.length ? `${draft.goals.length} goal${draft.goals.length === 1 ? '' : 's'} written` : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>You cannot rate what was never defined</h4>
          <p>
            If the job profile never defined responsibilities and outcomes, any review is subjective and
            indefensible. Performance starts with the architecture, not the conversation.
          </p>
        </div>
        <div className="reflect-card">
          <h4>KPI, KRA, OKR are different tools</h4>
          <p>
            A KRA names what the role owns, a KPI measures steady-state health, and an OKR drives change.
            Confusing them produces goals that measure the wrong thing.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Calibration makes ratings fair</h4>
          <p>
            Without aligning managers against shared anchors, ratings reflect the manager’s leniency — not the
            work. Calibration is the discipline that keeps reviews defensible.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Goals and development are two sides of the same coin</h4>
          <p>
            A good goal also names the behavioral expectation — so the review covers not just what was
            delivered, but how. That behavioral signal feeds the next stage: talent.
          </p>
        </div>
      </div>

      {draft.goals.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your goals</span>
          <div className="je-eval-list">
            {draft.goals.map((g, i) => (
              <div key={i} className="je-eval-row">
                <span className="je-eval-row__role">{g.role}</span>
                <span className="small muted">{g.kra}</span>
                <span className="small muted">{g.kpi}</span>
                <Badge variant={Object.values(g.smart).filter(Boolean).length === SMART_CRITERIA.length ? 'success' : 'neutral'}>
                  {Object.values(g.smart).filter(Boolean).length}/{SMART_CRITERIA.length} SMART
                </Badge>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With goals and measures in place, the next stage assesses the people behind the work — performance
        and potential — and plans talent accordingly.
      </p>
    </div>
  );
}

export function renderPerformanceStep(step: LearningStep): ReactNode {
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
