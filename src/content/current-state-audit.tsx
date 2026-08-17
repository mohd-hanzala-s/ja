import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { DiagnosticScorecard } from '../components/content/DiagnosticScorecard';
import { MaturityModel } from '../components/content/MaturityModel';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { AUDIT_CONCEPTS, ASSESS_DIMENSIONS, AUDIT_SCENARIOS, AUDIT_QUIZ } from '../data/current-state-audit';
import { CURRENT_STATE_PAIN_POINTS } from '../data/organization';

export const AUDIT_MODULE_ID = 'current-state-audit';

function concept(id: string) {
  return AUDIT_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        The current-state audit establishes a factual baseline before anything is designed. It turns vague
        complaints (“titles are a mess”) into a prioritized list of gaps across twelve dimensions.
      </Lead>

      <div className="assess-grid">
        {ASSESS_DIMENSIONS.map((d) => (
          <div key={d.id} className="assess-item">
            <div className="assess-item__title">{d.title}</div>
            <div className="small muted">{d.description}</div>
          </div>
        ))}
      </div>

      <ConceptCard concept={concept('current-state-audit')} />
      <ConceptCard concept={concept('maturity-model')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Here is what the audit uncovers at RegulaTech. Each finding is a red flag you will need to diagnose —
        and eventually fix — as you build the architecture.
      </Lead>

      <div className="pain-grid">
        {CURRENT_STATE_PAIN_POINTS.map((p) => (
          <div key={p.id} className="pain-card">
            <Badge variant="danger">{p.category}</Badge>
            <h4 className="pain-card__headline">{p.headline}</h4>
            <p className="small muted">{p.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Classify each symptom into the correct audit dimension. Precise diagnosis is the difference between
        fixing the cause and treating the symptom.
      </Lead>
      <ScenarioExercise scenarios={AUDIT_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now run the diagnosis on RegulaTech. First score the diagnostic scorecard, then assess the overall
        maturity across six dimensions.
      </Lead>
      <DiagnosticScorecard moduleId={AUDIT_MODULE_ID} />
      <MaturityModel moduleId={AUDIT_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of the current-state audit.</Lead>
      <Quiz moduleId={AUDIT_MODULE_ID} questions={AUDIT_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[AUDIT_MODULE_ID]?.score;
  const result = progress[AUDIT_MODULE_ID]?.result;

  return (
    <div className="content-stack">
      <Lead>
        The audit is only useful if it changes what you build. Reflect on the difference between a symptom and
        a root cause — and what the maturity rating really tells you.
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
        {result ? (
          <Badge variant="primary">{result.label}</Badge>
        ) : (
          <Badge variant="info">Complete the Apply phase</Badge>
        )}
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Diagnose the cause, not the symptom</h4>
          <p>
            Thirty-eight titles is a symptom; the cause is that titles were invented at hire time with no
            standard. The fix is normalization and governance, not renaming.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Maturity is a guide, not a scorecard to game</h4>
          <p>
            A “Defined” rating means the frameworks exist but are not yet connected. The value of the model is
            the target it sets, not the number itself.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Structure problems hide capability problems</h4>
          <p>
            The unfilled “Head of Regulatory Analytics” role is not just a vacancy — it is the symptom of a
            missing future capability the strategy already requires.
          </p>
        </div>
        <div className="reflect-card">
          <h4>The audit prioritizes the build</h4>
          <p>
            The largest, most strategic gaps — inconsistent levels and missing career paths — are exactly where
            the next stages (organization design, then job architecture) will start.
          </p>
        </div>
      </div>

      <p className="muted small">
        With discovery and the audit complete, you have the business context and the gap list. Next comes
        organization design and then the spine itself: job architecture.
      </p>
    </div>
  );
}

export function renderAuditStep(step: LearningStep): ReactNode {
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
