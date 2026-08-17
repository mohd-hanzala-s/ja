import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { DiscoveryAssessment } from '../components/content/DiscoveryAssessment';
import { OrganizationBrief } from '../components/content/OrganizationBrief';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { DISCOVERY_CONCEPTS, DISCOVERY_STEPS, DISCOVERY_SCENARIOS, DISCOVERY_QUIZ } from '../data/discovery';

export const DISCOVERY_MODULE_ID = 'discovery';

function concept(id: string) {
  return DISCOVERY_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Before designing any people framework, you must understand the business. Discovery turns strategy,
        the operating model, and the current organization into a grounded starting point — and it ends with
        <strong> design principles</strong> that govern every later decision.
      </Lead>

      <div className="steps-list">
        {DISCOVERY_STEPS.map((s) => (
          <div key={s.number} className="steps-list__item">
            <span className="steps-list__num">{s.number}</span>
            <div>
              <div className="steps-list__title">{s.title}</div>
              <div className="small muted">{s.description}</div>
            </div>
          </div>
        ))}
      </div>

      <ConceptCard concept={concept('business-discovery')} />
      <ConceptCard concept={concept('operating-model')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        This is the organization you will transform across every stage from here on. Memorize it — you will
        build its job architecture, evaluate its roles, and design its people systems against this same brief.
      </Lead>
      <OrganizationBrief />
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test the discovery vocabulary — business model, revenue stream, customer segment, delivery model,
        and the discovery sequence — on controlled examples.
      </Lead>
      <ScenarioExercise scenarios={DISCOVERY_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now conduct the discovery assessment against RegulaTech. Answer the discovery questions, then select
        the design principles you would adopt.
      </Lead>
      <DiscoveryAssessment moduleId={DISCOVERY_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of discovery.</Lead>
      <Quiz moduleId={DISCOVERY_MODULE_ID} questions={DISCOVERY_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[DISCOVERY_MODULE_ID]?.score;
  const result = progress[DISCOVERY_MODULE_ID]?.result;

  return (
    <div className="content-stack">
      <Lead>
        Discovery only matters if it changes what you do next. Reflect on why each step exists and how the
        conclusions carry forward.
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
          <h4>Strategy comes first</h4>
          <p>
            A people architecture that is not grounded in strategy is internally tidy but strategically
            irrelevant. Every discovery step exists to keep the design anchored to the business.
          </p>
        </div>
        <div className="reflect-card">
          <h4>An org chart is not an operating model</h4>
          <p>
            The operating model also covers the delivery model, processes, governance, and capabilities. You
            need all of it to design a people architecture that fits how work is actually delivered.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Design principles are the guardrails</h4>
          <p>
            Principles like “level by scope, not tenure” and “one job, one profile” are decided now — and
            then enforced consistently across every later stage.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Discovery feeds the audit</h4>
          <p>
            Discovery tells you where the business is going; the current-state audit tells you how far today’s
            people architecture is from being able to take it there.
          </p>
        </div>
      </div>

      <p className="muted small">
        Next, you will audit RegulaTech’s current-state people architecture to turn what you learned here into
        a prioritized list of gaps.
      </p>
    </div>
  );
}

export function renderDiscoveryStep(step: LearningStep): ReactNode {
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
