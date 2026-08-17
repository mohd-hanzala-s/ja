import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { AnalyticsDashboard } from '../components/content/analytics/AnalyticsDashboard';
import { BoardScorecard } from '../components/content/analytics/BoardScorecard';
import {
  ANALYTICS_DOMAINS,
  ANALYTICS_NOTE,
  ANALYTICS_CONCEPTS,
  ANALYTICS_SCENARIOS,
  ANALYTICS_QUIZ,
  readAnalyticsDraft,
} from '../data/analytics';

export const ANALYTICS_MODULE_ID = 'analytics';

function concept(id: string) {
  return ANALYTICS_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        People analytics is <strong>evidence for the architecture</strong> — not a spreadsheet of HR activity.
        It turns the frameworks you built into a measurable system you can steer.
      </Lead>

      <div className="example-box">
        <span className="eyebrow">Descriptive → Predictive → Prescriptive</span>
        <p>{ANALYTICS_NOTE}</p>
      </div>

      <div className="steps-list">
        {ANALYTICS_DOMAINS.map((d, i) => (
          <div key={d.id} className="steps-list__item">
            <span className="steps-list__num">{i + 1}</span>
            <div>
              <div className="steps-list__title">{d.title}</div>
              <div className="small muted">{d.blurb}</div>
            </div>
          </div>
        ))}
      </div>

      <ConceptCard concept={concept('people-analytics')} />
      <ConceptCard concept={concept('metrics-iso-30414')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        RegulaTech’s dashboards across the six domains, seeded from the work of earlier stages — capability
        gaps, workforce shortages, and succession coverage.
      </Lead>
      <AnalyticsDashboard />
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your judgment — activity vs outcome, comparability, and correlation vs causation — before you
        choose your own KPIs.
      </Lead>
      <ScenarioExercise scenarios={ANALYTICS_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now build your board scorecard: pick the single KPI per domain you would report to leadership. Your
        scorecard is saved to progress.
      </Lead>
      <BoardScorecard moduleId={ANALYTICS_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of People Analytics.</Lead>
      <Quiz moduleId={ANALYTICS_MODULE_ID} questions={ANALYTICS_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[ANALYTICS_MODULE_ID]?.score;
  const draft = readAnalyticsDraft(progress[ANALYTICS_MODULE_ID]?.data);

  return (
    <div className="content-stack">
      <Lead>
        A metric only matters if it changes a decision. Reflect on why outcomes beat activity, and why a
        baseline and target turn data into evidence.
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
        <Badge variant={draft.kpis.length ? 'success' : 'info'}>
          {draft.kpis.length ? `${draft.kpis.length}/${ANALYTICS_DOMAINS.length} KPIs chosen` : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Outcomes beat activity</h4>
          <p>
            A 94% completion rate means nothing if capability does not improve. Measure the outcome —
            proficiency or capability uplift — not the number of courses finished.
          </p>
        </div>
        <div className="reflect-card">
          <h4>One definition, everywhere</h4>
          <p>
            Two teams reporting “mobility” differently produce numbers that cannot be compared. A common
            taxonomy like ISO 30414 makes metrics defensible.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Baseline and target make a trend meaningful</h4>
          <p>
            A trend without a baseline and target cannot tell you if you are winning or losing. Context is
            the whole game.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Correlation is not causation</h4>
          <p>
            Two metrics moving together does not prove one causes the other — a third factor often drives
            both. Analytics is disciplined, not decorative.
          </p>
        </div>
      </div>

      {draft.kpis.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your board scorecard</span>
          <div className="je-eval-list">
            {draft.kpis.map((k) => {
              const domain = ANALYTICS_DOMAINS.find((d) => d.id === k.domainId);
              const metric = domain?.metrics.find((m) => m.id === k.metricId);
              return (
                <div key={k.domainId} className="je-eval-row">
                  <span className="je-eval-row__role">{domain?.title ?? k.domainId}</span>
                  <span className="small muted">{metric?.label ?? k.metricId}</span>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With evidence to steer by, the final stage asks where AI can safely augment the work — and where it
        must not.
      </p>
    </div>
  );
}

export function renderAnalyticsStep(step: LearningStep): ReactNode {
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
