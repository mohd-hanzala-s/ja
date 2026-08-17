import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { CapabilityMap } from '../components/content/capability/CapabilityMap';
import { CapabilityBuilder } from '../components/content/capability/CapabilityBuilder';
import {
  CAPABILITY_COMPONENT_NOTE,
  CAPABILITY_DOMAINS,
  CAPABILITY_DOMAINS_NOTE,
  CAPABILITY_CONCEPTS,
  CAPABILITY_SCENARIOS,
  CAPABILITY_QUIZ,
  readCapabilityDraft,
} from '../data/capability';

export const CAPABILITY_MODULE_ID = 'capability';

function concept(id: string) {
  return CAPABILITY_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Skills and competencies are individual; capabilities are institutional. A capability is the
        organization’s ability to consistently produce a business outcome — the combination of people,
        process, and technology that no single role can deliver alone.
      </Lead>

      <div>
        <span className="eyebrow">What a capability is</span>
        <div className="example-box">
          <p>{CAPABILITY_COMPONENT_NOTE}</p>
        </div>
      </div>

      <div>
        <span className="eyebrow">From individual to organizational</span>
        <div className="steps-list" style={{ marginTop: 8 }}>
          <div className="steps-list__item">
            <span className="steps-list__num">1</span>
            <div>
              <div className="steps-list__title">Skill</div>
              <div className="small muted">A specific learned ability — producing a validated XBRL report.</div>
            </div>
          </div>
          <div className="steps-list__item">
            <span className="steps-list__num">2</span>
            <div>
              <div className="steps-list__title">Competency</div>
              <div className="small muted">
                Knowledge + behavior + ability — Regulatory Analysis applied with judgment.
              </div>
            </div>
          </div>
          <div className="steps-list__item">
            <span className="steps-list__num">3</span>
            <div>
              <div className="steps-list__title">Capability</div>
              <div className="small muted">
                Organizational ability — RegulaTech delivering compliant reporting at scale through people,
                process, and technology.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <span className="eyebrow">Classifying capabilities</span>
        <ul className="org-brief__list" style={{ marginTop: 8 }}>
          <li>
            <strong>Core</strong> — differentiates the business and creates client value.
          </li>
          <li>
            <strong>Enabling</strong> — table stakes, necessary to operate but not a differentiator.
          </li>
          <li>
            <strong>Future</strong> — emerging, strategically important for where the business is going.
          </li>
        </ul>
      </div>

      <div>
        <span className="eyebrow">Capability domains</span>
        <p className="small muted" style={{ marginTop: 4 }}>
          {CAPABILITY_DOMAINS_NOTE}
        </p>
        <div className="row" style={{ flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {CAPABILITY_DOMAINS.map((d) => (
            <Badge key={d} variant="neutral">
              {d}
            </Badge>
          ))}
        </div>
      </div>

      <ConceptCard concept={concept('capability-architecture')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Explore RegulaTech’s capability map — the organizational abilities it needs to deliver its strategy.
        Select any capability to see its outcome and people-process-technology components.
      </Lead>
      <CapabilityMap />
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your capability judgment — individual vs organizational, the three components, and Core vs
        Enabling vs Future.
      </Lead>
      <ScenarioExercise scenarios={CAPABILITY_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Decompose a strategic move into a capability for RegulaTech. Your capability is saved to the
        Capability draft.
      </Lead>
      <CapabilityBuilder moduleId={CAPABILITY_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Capability Architecture.</Lead>
      <Quiz moduleId={CAPABILITY_MODULE_ID} questions={CAPABILITY_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[CAPABILITY_MODULE_ID]?.score;
  const draft = readCapabilityDraft(progress[CAPABILITY_MODULE_ID]?.data);

  return (
    <div className="content-stack">
      <Lead>
        Capabilities are where strategy meets the organization. Reflect on why the people-process-technology
        mix matters more than any single component.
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
        <Badge variant={draft.capabilities.length ? 'success' : 'info'}>
          {draft.capabilities.length
            ? `${draft.capabilities.length} capabilit${draft.capabilities.length === 1 ? 'y' : 'ies'} defined`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Capability is a system, not a hire</h4>
          <p>
            Hiring a great engineer does not create a data-integrity capability. The capability only exists
            when people, process, and technology work together to reliably produce the outcome.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Outcome, not activity</h4>
          <p>
            A capability is named by the outcome it produces, not the activity it performs. “Client
            Implementation” is a capability; “doing configurations” is just an activity.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Core vs Enabling is an investment lens</h4>
          <p>
            The classification tells you where to aim outperformance and where adequacy is enough — the same
            logic the gap analysis will use to prioritize.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Derived from strategy, not the org chart</h4>
          <p>
            The capability map traces to the value chain, so it stays valid even as the org chart changes — a
            stable view of what the business must be able to do.
          </p>
        </div>
      </div>

      {draft.capabilities.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your capabilities</span>
          <div className="je-eval-list">
            {draft.capabilities.map((c, i) => (
              <div key={i} className="je-eval-row">
                <span className="je-eval-row__role">{c.name}</span>
                <Badge variant="primary">{c.type}</Badge>
                <span className="small muted">
                  {c.people.length + c.process.length + c.technology.length} components
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With the capability map in place, the next stage assesses current vs target maturity — the capability
        gaps that reveal where to invest.
      </p>
    </div>
  );
}

export function renderCapabilityStep(step: LearningStep): ReactNode {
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
