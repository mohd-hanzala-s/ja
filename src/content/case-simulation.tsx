import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { DecisionTool } from '../components/content/DecisionTool';
import { readChoiceDraft } from '../data/decision-tool';
import { CASE_CONTEXT, CASE_PHASES, CASE_CONCEPTS, CASE_SCENARIOS, CASE_QUIZ, CASE_SPINE } from '../data/case-simulation';

export const CASE_MODULE_ID = 'case-simulation';

function concept(id: string) {
  return CASE_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        The Case Simulation runs <strong>one company</strong> — {CASE_CONTEXT.name}, a{' '}
        {CASE_CONTEXT.sector} — through the entire methodology and spine. Every decision you make here
        is the same decision a practitioner makes on a real engagement.
      </Lead>

      <div className="example-box">
        <span className="eyebrow">The trigger</span>
        <p>{CASE_CONTEXT.trigger}</p>
      </div>

      <div className="example-box">
        <span className="eyebrow">The 17-step spine you will traverse</span>
        <p className="muted small" style={{ marginTop: 0 }}>
          Business strategy, the operating model, and organization design feed the spine. These seventeen
          frameworks hang off Job Architecture — the central spine — and each consumes the one before it.
        </p>
        <div className="steps-list" style={{ marginTop: 12 }}>
          {CASE_SPINE.map((s) => (
            <div key={s.step} className="steps-list__item">
              <span className="steps-list__num">{s.step}</span>
              <div>
                <div className="steps-list__title">
                  {s.title} <span className="small muted">→ {s.output}</span>
                </div>
                <div className="small muted">{s.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConceptCard concept={concept('end-to-end-case')} />
      <ConceptCard concept={concept('case-study-patterns')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        RegulaTech, end to end — the eight methodology phases and the one key decision each surfaces.
        This is the same shape as the DISCOVER → IMPROVE flow you will walk in the Apply phase.
      </Lead>

      <div className="steps-list">
        {CASE_PHASES.map((p, i) => (
          <div key={p.id} className="steps-list__item">
            <span className="steps-list__num">{i + 1}</span>
            <div>
              <div className="steps-list__title">{p.title}</div>
              <div className="small muted">{p.description}</div>
            </div>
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
        Test your diagnosis — the missing spine, the career bottleneck, and the unfilled critical role —
        before you make RegulaTech’s own phase-by-phase decisions.
      </Lead>
      <ScenarioExercise scenarios={CASE_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now run the engagement: choose the right approach at each of the eight methodology phases, then
        reveal the recommendation. Your decision log is saved to progress.
      </Lead>
      <DecisionTool
        moduleId={CASE_MODULE_ID}
        decisions={CASE_PHASES}
        intro="For each phase, choose how you would proceed with RegulaTech, then reveal the recommended approach and its rationale."
      />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your grasp of the end-to-end case.</Lead>
      <Quiz moduleId={CASE_MODULE_ID} questions={CASE_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[CASE_MODULE_ID]?.score;
  const draft = readChoiceDraft(progress[CASE_MODULE_ID]?.data);
  const matches = draft.choices.filter((c) => {
    const d = CASE_PHASES.find((p) => p.id === c.id);
    return d && c.choice === d.recommendedIndex;
  }).length;

  return (
    <div className="content-stack">
      <Lead>
        One company, one connected architecture. Reflect on why the spine is designed in sequence — and why
        a decision made early constrains every decision after it.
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
        <Badge variant={draft.choices.length ? 'success' : 'info'}>
          {draft.choices.length
            ? `${matches}/${CASE_PHASES.length} decisions match the recommendation`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>The spine has an order</h4>
          <p>
            Job Architecture comes before evaluation, careers, competencies, and skills — each framework
            consumes the one before it. Designing out of order creates rework and inconsistency.
          </p>
        </div>
        <div className="reflect-card">
          <h4>One root cause, many symptoms</h4>
          <p>
            Duplicate titles, pay drift, and IC flight are all symptoms of the same missing spine. Diagnose
            the root cause before treating symptoms.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Critical roles need a plan</h4>
          <p>
            A strategic, scarce, hard-to-fill role is a capability problem — solve it with build/buy/borrow,
            not a longer job ad.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Governance is what makes it stick</h4>
          <p>
            The engagement is not done at launch. Decision rights, cadence, and a change-request path are
            what keep the architecture clean in year two.
          </p>
        </div>
      </div>

      <p className="muted small">
        You have applied every framework to one organization. Next, assemble the consulting toolkit — the
        templates, cheat sheets, and sample documents a practitioner actually uses.
      </p>
    </div>
  );
}

export function renderCaseSimulationStep(step: LearningStep): ReactNode {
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
