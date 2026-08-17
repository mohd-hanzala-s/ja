import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { CapstoneChecklist } from '../components/content/capstone/CapstoneChecklist';
import { CAPSTONE_BRIEF, CAPSTONE_DELIVERABLES, CAPSTONE_CONCEPTS, CAPSTONE_QUIZ, CAPSTONE_RUBRIC } from '../data/capstone';

export const CAPSTONE_MODULE_ID = 'capstone';

function concept(id: string) {
  return CAPSTONE_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        The capstone is a single, integrated project: <strong>{CAPSTONE_BRIEF.title}</strong>. It
        consolidates everything — not as nineteen separate tasks, but as one connected architecture.
      </Lead>

      <div className="example-box">
        <span className="eyebrow">The brief</span>
        <p>{CAPSTONE_BRIEF.prompt}</p>
        <div className="concept__grid" style={{ marginTop: 12 }}>
          <div className="concept__field">
            <div className="concept__label">Client</div>
            <div className="concept__text">{CAPSTONE_BRIEF.client}</div>
          </div>
          <div className="concept__field">
            <div className="concept__label">Objective</div>
            <div className="concept__text">{CAPSTONE_BRIEF.objective}</div>
          </div>
          <div className="concept__field">
            <div className="concept__label">Context</div>
            <div className="concept__text">{CAPSTONE_BRIEF.context}</div>
          </div>
          <div className="concept__field">
            <div className="concept__label">Scope</div>
            <div className="concept__text">{CAPSTONE_BRIEF.scope}</div>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <div className="concept__label">Success criteria</div>
          <ul className="concept__list">
            {CAPSTONE_BRIEF.successCriteria.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="example-box">
        <span className="eyebrow">The nineteen deliverables, in spine order</span>
        <div className="measure-grid">
          {CAPSTONE_DELIVERABLES.map((d) => (
            <div key={d.id} className="measure-grid__item">
              <div className="measure-grid__name">{d.title}</div>
              <p>{d.good}</p>
            </div>
          ))}
        </div>
      </div>

      <ConceptCard concept={concept('integrated-design')} />
      <ConceptCard concept={concept('governance-of-the-whole')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        A complete People Architecture at a glance — how the nineteen deliverables connect from strategy to
        governance, with Job Architecture as the spine.
      </Lead>

      <div className="steps-list">
        {CAPSTONE_DELIVERABLES.map((d, i) => (
          <div key={d.id} className="steps-list__item">
            <span className="steps-list__num">{i + 1}</span>
            <div>
              <div className="steps-list__title">
                {d.title} <Badge variant="neutral">{d.category}</Badge>
              </div>
              <div className="small muted">{d.good}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="example-box" style={{ marginTop: 16 }}>
        <span className="eyebrow">The evaluation rubric</span>
        <p>
          Grade any capstone — yours or a peer&apos;s — against five dimensions, each across four levels.
          The standard is the same as the success criteria: one spine, one terminology, sourced evidence,
          governance, and executive clarity.
        </p>
        <div className="rubric-table">
          {CAPSTONE_RUBRIC.map((dim) => (
            <div key={dim.dimension} className="rubric-table__row">
              <div className="rubric-table__dim">
                <div className="rubric-table__name">{dim.dimension}</div>
                <div className="small muted">{dim.question}</div>
              </div>
              <div className="rubric-table__levels">
                {dim.levels.map((l) => (
                  <div key={l.level} className="rubric-table__level">
                    <strong>{l.level}</strong>
                    <span>{l.description}</span>
                  </div>
                ))}
              </div>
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
        A final knowledge check across the whole spine — terminology, leveling, capabilities, mobility, and
        governance. Ten questions, one pass.
      </Lead>
      <Quiz moduleId={CAPSTONE_MODULE_ID} questions={CAPSTONE_QUIZ} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Assess your readiness to lead a complete engagement by marking each deliverable <strong>Ready</strong>{' '}
        or <strong>Needs work</strong>. Your assessment is saved to progress and summarized in Reflect.
      </Lead>
      <CapstoneChecklist moduleId={CAPSTONE_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Ten questions to check your grasp of the integrated whole.</Lead>
      <Quiz moduleId={CAPSTONE_MODULE_ID} questions={CAPSTONE_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[CAPSTONE_MODULE_ID]?.score;
  const result = progress[CAPSTONE_MODULE_ID]?.result;

  return (
    <div className="content-stack">
      <Lead>
        You have designed and governed a complete People Architecture. Reflect on what it means to hold the
        whole — not the parts — in mind.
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
        <Badge variant={result ? 'success' : 'info'}>
          {result ? result.label : 'Complete the Apply phase'}
        </Badge>
      </div>

      {result ? (
        <div className="assess-summary">
          <span className="eyebrow">Your readiness</span>
          <h3>{result.label}</h3>
          <p className="muted">{result.detail}</p>
        </div>
      ) : null}

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>The whole is more than the parts</h4>
          <p>
            Nineteen deliverables that do not connect are nineteen projects that conflict. One spine, one
            terminology, one governance model — that is the architecture.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Consistency is the product</h4>
          <p>
            Employees and managers trust an architecture that gives the same answer every time. Consistency
            — not cleverness — is what makes it valuable.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Governance is the ending, not an afterthought</h4>
          <p>
            The design is only as durable as its governance. Decision rights, cadence, and metrics are what
            keep the architecture alive after you leave the room.
          </p>
        </div>
        <div className="reflect-card">
          <h4>You are now the practitioner</h4>
          <p>
            You can trace strategy to job to skill to capability to learning to talent to workforce to
            governance — and explain why each step depends on the one before it.
          </p>
        </div>
      </div>

      <p className="muted small">
        This completes the curriculum. Return to the dashboard to review your journey, or revisit any stage
        to deepen your understanding.
      </p>
    </div>
  );
}

export function renderCapstoneStep(step: LearningStep): ReactNode {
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
