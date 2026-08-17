import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { AiGovernance } from '../components/content/ai/AiGovernance';
import {
  AI_USE_CASES,
  AI_RISKS,
  AI_NOTE,
  AI_CONCEPTS,
  AI_SCENARIOS,
  AI_QUIZ,
  readAiDraft,
} from '../data/ai';

export const AI_MODULE_ID = 'ai';

function concept(id: string) {
  return AI_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

const RISK_TONE: Record<string, 'success' | 'warning' | 'danger'> = {
  Low: 'success',
  Medium: 'warning',
  High: 'danger',
};

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        AI <strong>augments</strong> People Architecture — it drafts, detects, extracts, and recommends. It
        does not replace organizational judgment, especially for consequential decisions about people.
      </Lead>

      <div className="example-box">
        <span className="eyebrow">The dividing line</span>
        <p>{AI_NOTE}</p>
      </div>

      <div className="example-box">
        <span className="eyebrow">Six risks to govern</span>
        <div className="measure-grid">
          {AI_RISKS.map((r) => (
            <div key={r.id} className="measure-grid__item">
              <div className="measure-grid__name">{r.risk}</div>
              <p>{r.detail}</p>
              <p className="small muted">{r.mitigation}</p>
            </div>
          ))}
        </div>
      </div>

      <ConceptCard concept={concept('ai-digital-hr')} />
      <ConceptCard concept={concept('responsible-ai')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        The AI use cases across the People Architecture lifecycle, each with its risk and the recommended
        posture — augment or automate.
      </Lead>

      <div className="critical-list">
        {AI_USE_CASES.map((u) => (
          <div key={u.id} className="critical-list__item" style={{ borderLeftColor: 'var(--color-info)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="critical-list__title">{u.title}</span>
              <Badge variant={RISK_TONE[u.risk]}>{u.risk} risk</Badge>
              <Badge variant="primary">{u.recommended}</Badge>
            </div>
            <span className="small muted">{u.rationale}</span>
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
        Test your judgment — high-risk automation, biased data, and regulated screening — before you decide
        RegulaTech’s own posture.
      </Lead>
      <ScenarioExercise scenarios={AI_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now decide each AI use case for RegulaTech — augment or automate — then reveal the recommendation.
        Your decisions are saved to progress.
      </Lead>
      <AiGovernance moduleId={AI_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of AI & Digital HR.</Lead>
      <Quiz moduleId={AI_MODULE_ID} questions={AI_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[AI_MODULE_ID]?.score;
  const draft = readAiDraft(progress[AI_MODULE_ID]?.data);

  const matches = draft.decisions.filter((d) => {
    const u = AI_USE_CASES.find((x) => x.id === d.useCaseId);
    return u && d.decision === u.recommended;
  }).length;

  return (
    <div className="content-stack">
      <Lead>
        AI amplifies a good architecture — it does not rescue a bad one. Reflect on why the human stays in
        the loop for anything consequential.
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
          <h4>Augment, don’t substitute</h4>
          <p>
            AI drafts job profiles, but a human validates them. A drafting aid must never become the
            authority on how work is defined.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Data first, model second</h4>
          <p>
            A model trained on skewed data bakes in bias. Clean, representative, labeled data comes before
            any algorithm.
          </p>
        </div>
        <div className="reflect-card">
          <h4>High-risk decisions stay human</h4>
          <p>
            Screening, ranking, and promotion are regulated high-risk uses — they need bias audits, notice,
            oversight, and explanation paths.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Responsibility is not outsourced</h4>
          <p>
            You, the deployer, carry the legal duty — a vendor’s compliance claim does not transfer it. Own
            the governance, the audits, and the overrides.
          </p>
        </div>
      </div>

      {draft.decisions.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your AI posture</span>
          <div className="je-eval-list">
            {draft.decisions.map((d) => {
              const u = AI_USE_CASES.find((x) => x.id === d.useCaseId);
              return (
                <div key={d.useCaseId} className="je-eval-row">
                  <span className="je-eval-row__role">{u?.title ?? d.useCaseId}</span>
                  <Badge variant={u?.risk === 'High' ? 'danger' : u?.risk === 'Medium' ? 'warning' : 'success'}>
                    {u?.risk ?? ''} risk
                  </Badge>
                  <Badge variant={d.decision === u?.recommended ? 'success' : 'warning'}>{d.decision}</Badge>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        This completes the frameworks. Next, apply everything end to end in the Case Simulation, then the
        Consulting Playbook, Toolkit, Assessments, and Capstone.
      </p>
    </div>
  );
}

export function renderAiStep(step: LearningStep): ReactNode {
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
