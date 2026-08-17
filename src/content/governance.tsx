import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { RaciMatrix } from '../components/content/governance/RaciMatrix';
import {
  CHANGE_CHAIN,
  GOVERNANCE_ROLES,
  GOVERNANCE_CADENCE,
  GOVERNANCE_CONCEPTS,
  GOVERNANCE_SCENARIOS,
  GOVERNANCE_QUIZ,
  readGovernanceDraft,
} from '../data/governance';

export const GOVERNANCE_MODULE_ID = 'governance';

function concept(id: string) {
  return GOVERNANCE_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Governance is what keeps the architecture <strong>consistent and continuously improving</strong>. Change
        management is how you get there — moving people from current to future state, and making it stick.
      </Lead>

      <div className="steps-list">
        {CHANGE_CHAIN.map((c, i) => (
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
        <span className="eyebrow">Who governs</span>
        <div className="measure-grid">
          {GOVERNANCE_ROLES.map((r) => (
            <div key={r.id} className="measure-grid__item">
              <div className="measure-grid__name">{r.role}</div>
              <p>{r.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="example-box">
        <span className="eyebrow">Review cadence</span>
        <div className="measure-grid">
          {GOVERNANCE_CADENCE.map((c) => (
            <div key={c.id} className="measure-grid__item">
              <div className="measure-grid__name">{c.cadence}</div>
              <p>{c.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <ConceptCard concept={concept('change-management')} />
      <ConceptCard concept={concept('governance-model')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        RegulaTech’s governance model — the roles that own the architecture, the decisions they make, and
        the cadence that keeps it honest.
      </Lead>

      <div className="example-box">
        <span className="eyebrow">A governance decision needs a single Accountable</span>
        <p>
          For every decision — approving a job family, changing a level, adding a skill — exactly one role is
          Accountable (the “A”), one or more are Responsible for the work (the “R”), subject-matter experts
          are Consulted (the “C”), and everyone who needs to know is Informed (the “I”).
        </p>
      </div>

      <div className="critical-list">
        {GOVERNANCE_ROLES.slice(0, 6).map((r) => (
          <div key={r.id} className="critical-list__item" style={{ borderLeftColor: 'var(--color-info)' }}>
            <span className="critical-list__title">{r.role}</span>
            <span className="small muted">{r.detail}</span>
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
        Test your judgment — diffused ownership, change that skips the why, and governance that never
        enforces — before you build RegulaTech’s RACI.
      </Lead>
      <ScenarioExercise scenarios={GOVERNANCE_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now assign RACI to RegulaTech’s governance decisions — one Accountable per activity, then reveal the
        recommendation to check your decision rights. Your RACI is saved to progress.
      </Lead>
      <RaciMatrix moduleId={GOVERNANCE_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Governance and Change.</Lead>
      <Quiz moduleId={GOVERNANCE_MODULE_ID} questions={GOVERNANCE_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[GOVERNANCE_MODULE_ID]?.score;
  const draft = readGovernanceDraft(progress[GOVERNANCE_MODULE_ID]?.data);
  const cells = draft.assignments.length;
  const filled = draft.assignments.filter((a) => a.value).length;

  return (
    <div className="content-stack">
      <Lead>
        Governance is the difference between a framework that lasts and one that drifts. Reflect on why
        decision rights and cadence matter more than the document itself.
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
        <Badge variant={cells ? 'success' : 'info'}>
          {cells ? `${filled}/${cells} RACI cells assigned` : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>One Accountable per decision</h4>
          <p>
            Diffused ownership means no ownership. The single “A” is the load-bearing rule of decision
            rights — it is what keeps a disputed job evaluation resolvable.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Change starts with the why</h4>
          <p>
            Training before awareness produces low adoption. People must understand why the change matters
            before they are taught how.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Governance is cadence, not one meeting</h4>
          <p>
            An annual review alone lets the architecture drift in between. A quarterly cadence plus a live
            change-request path keeps it current.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Version control makes change safe</h4>
          <p>
            Titles, levels, and skills need an owner and a versioned record — otherwise local changes
            accumulate into an inconsistent, untrustworthy framework.
          </p>
        </div>
      </div>

      <p className="muted small">
        With governance in place, the next stage measures whether the architecture is actually working —
        people analytics and dashboards.
      </p>
    </div>
  );
}

export function renderGovernanceStep(step: LearningStep): ReactNode {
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
