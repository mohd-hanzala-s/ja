import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { WorkforceSim } from '../components/content/workforce/WorkforceSim';
import {
  WORKFORCE_CHAIN,
  BUILD_BUY_BORROW,
  WORKFORCE_NOTE,
  WORKFORCE_GAPS,
  WORKFORCE_CONCEPTS,
  WORKFORCE_SCENARIOS,
  WORKFORCE_QUIZ,
  readWorkforceDraft,
} from '../data/workforce-planning';

export const WORKFORCE_MODULE_ID = 'workforce-planning';

function concept(id: string) {
  return WORKFORCE_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Workforce planning turns the capability gaps you already identified into a <strong>demand forecast</strong>,
        compares it to the <strong>supply</strong> you have, and decides — role by role — whether to build, buy, or
        borrow.
      </Lead>

      <div className="steps-list">
        {WORKFORCE_CHAIN.map((c, i) => (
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
        <span className="eyebrow">Build · Buy · Borrow — one question each</span>
        <div className="measure-grid">
          {BUILD_BUY_BORROW.map((b) => (
            <div key={b.key} className="measure-grid__item">
              <div className="measure-grid__name">{b.key} <span className="muted">· {b.question}</span></div>
              <p>{b.approach}</p>
              <p className="small muted">{b.bestWhen}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="example-box">
        <span className="eyebrow">Why it is not a headcount spreadsheet</span>
        <p>{WORKFORCE_NOTE}</p>
      </div>

      <ConceptCard concept={concept('workforce-planning')} />
      <ConceptCard concept={concept('build-buy-borrow')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        RegulaTech’s workforce gaps, derived from the capability-gap priorities and role-skill maps of earlier
        stages. Each gap carries a demand/supply shortfall, a scarcity signal, and a recommendation with its
        rationale.
      </Lead>

      <div className="critical-list">
        {WORKFORCE_GAPS.map((g) => (
          <div key={g.id} className="critical-list__item" style={{ borderLeftColor: 'var(--color-info)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="critical-list__title">{g.role}</span>
              <Badge variant="neutral">{g.family}</Badge>
              <Badge variant={g.scarcity === 'High' ? 'danger' : g.scarcity === 'Medium' ? 'warning' : 'info'}>
                {g.scarcity} scarcity
              </Badge>
              <Badge variant="primary">{g.recommendation}</Badge>
            </div>
            <span className="small muted">
              Demand {g.demand} vs supply {g.supply} — {g.rationale}
            </span>
          </div>
        ))}
      </div>

      <div className="example-box">
        <span className="eyebrow">How to read each gap</span>
        <p>
          The recommendation is not a rule — it is the answer you get when you weigh scarcity and lead time:
          build scarce or emerging skills, buy market-available skills, borrow spiky or non-core demand.
        </p>
      </div>
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your judgment — scarce vs market skills, spiky vs steady demand, and what supply really includes —
        before you set RegulaTech’s plan.
      </Lead>
      <ScenarioExercise scenarios={WORKFORCE_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now run RegulaTech’s workforce plan: choose build, buy, or borrow for each gap, then reveal the
        recommendation to check your reasoning. Your plan is saved to progress.
      </Lead>
      <WorkforceSim moduleId={WORKFORCE_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Workforce Planning.</Lead>
      <Quiz moduleId={WORKFORCE_MODULE_ID} questions={WORKFORCE_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[WORKFORCE_MODULE_ID]?.score;
  const draft = readWorkforceDraft(progress[WORKFORCE_MODULE_ID]?.data);

  const matches = draft.decisions.filter((d) => {
    const gap = WORKFORCE_GAPS.find((g) => g.id === d.gapId);
    return gap && d.strategy === gap.recommendation;
  }).length;

  return (
    <div className="content-stack">
      <Lead>
        Workforce planning is capability planning with numbers. Reflect on why the strategy question — build,
        buy, or borrow — matters more than the spreadsheet it produces.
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
        <Badge variant={draft.decisions.length ? 'success' : 'info'}>
          {draft.decisions.length
            ? `${matches}/${draft.decisions.length} decisions match the recommendation`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Demand is a strategy decision, not a count</h4>
          <p>
            Demand is the workforce the strategy requires — its size, shape, and skills. Get the strategy
            wrong and the count is precise but pointless.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Supply includes attrition and mobility</h4>
          <p>
            Supply is today’s headcount minus attrition, plus internal mobility. Ignoring either overstates
            what you actually have to deploy.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Build, buy, borrow is a decision per gap</h4>
          <p>
            Scarce skills are best built, market skills best bought, and spiky or non-core demand best
            borrowed. A default “buy everything” plan wastes budget and cedes capability.
          </p>
        </div>
        <div className="reflect-card">
          <h4>It is a cycle, not a one-off</h4>
          <p>
            Strategy, capability priorities, and supply reality all shift — so the plan is re-forecast on a
            cadence, feeding reskilling (build), hiring (buy), and automation (borrow).
          </p>
        </div>
      </div>

      {draft.decisions.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your resourcing plan</span>
          <div className="je-eval-list">
            {draft.decisions.map((d) => {
              const gap = WORKFORCE_GAPS.find((g) => g.id === d.gapId);
              return (
                <div key={d.gapId} className="je-eval-row">
                  <span className="je-eval-row__role">{gap?.role ?? d.gapId}</span>
                  <span className="small muted">{gap?.scarcity} scarcity</span>
                  <Badge variant={d.strategy === gap?.recommendation ? 'success' : 'warning'}>{d.strategy}</Badge>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With the workforce planned, the next stage shows how to move people already inside — internal
        mobility through adjacent skills.
      </p>
    </div>
  );
}

export function renderWorkforceStep(step: LearningStep): ReactNode {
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
