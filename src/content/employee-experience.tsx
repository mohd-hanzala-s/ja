import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { EmployeeLifecycle } from '../components/content/experience/EmployeeLifecycle';
import {
  LIFECYCLE_STAGES,
  EX_LEVERS,
  EX_NOTE,
  EX_CONCEPTS,
  EX_SCENARIOS,
  EX_QUIZ,
  readExDraft,
} from '../data/employee-experience';

export const EX_MODULE_ID = 'employee-experience';

function concept(id: string) {
  return EX_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Employee experience is the sum of <strong>ten lifecycle moments</strong> — and almost every one of them
        works better when the work is clearly defined.
      </Lead>

      <div className="steps-list">
        {LIFECYCLE_STAGES.map((s, i) => (
          <div key={s.id} className="steps-list__item">
            <span className="steps-list__num">{i + 1}</span>
            <div>
              <div className="steps-list__title">{s.stage}</div>
              <div className="small muted">{s.employeeNeed}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="example-box">
        <span className="eyebrow">Clarity is the through-line</span>
        <p>{EX_NOTE}</p>
      </div>

      <div className="example-box">
        <span className="eyebrow">Four levers to fix a moment</span>
        <div className="measure-grid">
          {EX_LEVERS.map((l) => (
            <div key={l.id} className="measure-grid__item">
              <div className="measure-grid__name">{l.label}</div>
              <p>{l.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <ConceptCard concept={concept('employee-experience')} />
      <ConceptCard concept={concept('employee-lifecycle')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        RegulaTech’s lifecycle, stage by stage — the need, the business requirement, the pain point, and the
        clarity the architecture brings.
      </Lead>

      {LIFECYCLE_STAGES.map((s) => (
        <div key={s.id} className="example-box">
          <span className="eyebrow">{s.stage}</span>
          <div className="ex-stage__cols">
            <div>
              <span className="adj-card__label">Employee need</span>
              <p>{s.employeeNeed}</p>
            </div>
            <div>
              <span className="adj-card__label">Business need</span>
              <p>{s.businessNeed}</p>
            </div>
          </div>
          <p className="small muted" style={{ marginTop: 8 }}>
            <strong>Pain point:</strong> {s.painPoint}
          </p>
          <p className="small" style={{ marginTop: 4 }}>
            <strong>How the architecture helps:</strong> {s.clarityRole}
          </p>
        </div>
      ))}
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your judgment — tracing symptoms back to the architecture, and knowing which lever fixes the root
        cause rather than the surface.
      </Lead>
      <ScenarioExercise scenarios={EX_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now improve one lifecycle moment at RegulaTech: pick a stage, choose the lever, and write the
        intervention. Each fix is saved to your progress.
      </Lead>
      <EmployeeLifecycle moduleId={EX_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Employee Experience.</Lead>
      <Quiz moduleId={EX_MODULE_ID} questions={EX_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[EX_MODULE_ID]?.score;
  const draft = readExDraft(progress[EX_MODULE_ID]?.data);

  return (
    <div className="content-stack">
      <Lead>
        Experience is the human face of the architecture. Reflect on why clarity — accurate roles, fair
        assessment, and visible paths — beats perks every time.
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
        <Badge variant={draft.moments.length ? 'success' : 'info'}>
          {draft.moments.length
            ? `${draft.moments.length} moment${draft.moments.length === 1 ? '' : 's'} improved`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Perks are not experience</h4>
          <p>
            Snacks and surveys do not fix a role that is unclear or a review that feels arbitrary. Experience
            is designed, and it starts with the architecture.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Every moment traces to clarity</h4>
          <p>
            Attract, recruit, join, perform, progress, move — each one is better when the work, the level, and
            the path are defined.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Fix the cause, not the symptom</h4>
          <p>
            When people complain about fairness or growth, the root cause is usually definitional — fix the
            job profile and the pathway before you buy a new engagement tool.
          </p>
        </div>
        <div className="reflect-card">
          <h4>The lifecycle is one journey</h4>
          <p>
            Stages are not separate HR projects. A broken attract stage shows up as churn at the exit stage —
            the lifecycle is a single, connected experience.
          </p>
        </div>
      </div>

      {draft.moments.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your experience fixes</span>
          <div className="je-eval-list">
            {draft.moments.map((m, i) => {
              const stage = LIFECYCLE_STAGES.find((s) => s.id === m.stageId);
              const lever = EX_LEVERS.find((l) => l.id === m.lever);
              return (
                <div key={i} className="je-eval-row">
                  <span className="je-eval-row__role">{stage?.stage ?? m.stageId}</span>
                  <Badge variant="neutral">{lever?.label ?? m.lever}</Badge>
                  <span className="small muted">{m.action}</span>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With the employee journey designed, the next stage keeps the whole architecture consistent — governance,
        analytics, and continuous improvement.
      </p>
    </div>
  );
}

export function renderEmployeeExperienceStep(step: LearningStep): ReactNode {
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
