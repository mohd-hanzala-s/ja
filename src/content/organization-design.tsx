import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { DecisionTool } from '../components/content/DecisionTool';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { readChoiceDraft } from '../data/decision-tool';
import { FICTIONAL_ORG } from '../data/organization';
import {
  ORG_DESIGN_STEPS,
  ORG_DESIGN_CONCEPTS,
  ORG_DESIGN_SCENARIOS,
  ORG_DESIGN_QUIZ,
  ORG_DESIGN_DECISIONS,
} from '../data/organization-design';

export const ORG_DESIGN_MODULE_ID = 'organization-design';

function concept(id: string) {
  return ORG_DESIGN_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Organization design is the bridge between the current-state audit and the spine. It decides{' '}
        <strong>how work is grouped</strong> (functions), <strong>how many people each manager leads</strong>{' '}
        (span of control), <strong>how deep the hierarchy runs</strong> (layers), and{' '}
        <strong>who decides what</strong> (decision rights) — all so the operating model can deliver the
        strategy.
      </Lead>

      <div className="steps-list">
        {ORG_DESIGN_STEPS.map((s) => (
          <div key={s.number} className="steps-list__item">
            <span className="steps-list__num">{s.number}</span>
            <div>
              <div className="steps-list__title">{s.title}</div>
              <div className="small muted">{s.description}</div>
            </div>
          </div>
        ))}
      </div>

      <ConceptCard concept={concept('organization-design')} />
      <ConceptCard concept={concept('spans-and-layers')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Here is what organization design targets at {FICTIONAL_ORG.name}, given what the audit uncovered:
        functions already exist but their boundaries blur, spans run from two to fifteen, and some functions
        run eight layers deep.
      </Lead>

      <div className="example-box">
        <span className="eyebrow">Target design — functions, spans, and layers</span>
        <div className="measure-grid" style={{ marginTop: 12 }}>
          {[
            { name: 'Functions', detail: 'Keep the 16 functions in three groups — but assign each boundary a single owner (e.g., Consulting vs Implementation).' },
            { name: 'Span of control', detail: 'Target ranges by work type: 6–10 for technical IC teams, 4–6 for managerial, 8–12 for transactional. Re-balance the 2-report and 15-report outliers.' },
            { name: 'Layers', detail: 'Consolidate from up to eight layers to a 4–6 layer model, with a clear accountability at each layer.' },
            { name: 'Decision rights', detail: 'One Accountable per structural change — the executive sponsor — with business leaders Consulted.' },
          ].map((r) => (
            <div key={r.name} className="measure-grid__item">
              <div className="measure-grid__name">{r.name}</div>
              <p>{r.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="critical-list">
        <div className="critical-list__item" style={{ borderLeftColor: 'var(--color-success)' }}>
          <span className="critical-list__title">Output → Consumer</span>
          <span className="small muted">
            The validated function structure, span and layer targets, and decision rights are consumed
            directly by Job Architecture, which groups jobs into families and formalizes the layers into
            levels.
          </span>
        </div>
      </div>
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your judgment — span ranges, layer depth, function boundaries, and the design sequence — before
        you make RegulaTech&apos;s own organization-design decisions.
      </Lead>
      <ScenarioExercise scenarios={ORG_DESIGN_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now make RegulaTech&apos;s organization-design decisions yourself, then reveal the recommendation.
        Your decision log is saved to progress.
      </Lead>
      <DecisionTool
        moduleId={ORG_DESIGN_MODULE_ID}
        decisions={ORG_DESIGN_DECISIONS}
        intro="For each decision, choose how you would design RegulaTech's structure, then reveal the recommendation and its rationale."
      />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of organization design.</Lead>
      <Quiz moduleId={ORG_DESIGN_MODULE_ID} questions={ORG_DESIGN_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[ORG_DESIGN_MODULE_ID]?.score;
  const draft = readChoiceDraft(progress[ORG_DESIGN_MODULE_ID]?.data);
  const matches = draft.choices.filter((c) => {
    const d = ORG_DESIGN_DECISIONS.find((t) => t.id === c.id);
    return d && c.choice === d.recommendedIndex;
  }).length;

  return (
    <div className="content-stack">
      <Lead>
        Structure is the input the spine consumes. Reflect on why organization design must be deliberate —
        and how a wrong structure quietly corrupts every framework built on top of it.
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
            ? `${matches}/${ORG_DESIGN_DECISIONS.length} decisions match the recommendation`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Structure follows strategy</h4>
          <p>
            An org chart without the operating model recreates the current confusion. The structure exists to
            deliver the strategy — nothing else.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Spans and layers are design choices</h4>
          <p>
            Two reports or fifteen, four layers or eight — these are not given, they are chosen. Wrong choices
            hide capability gaps and slow accountability.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Boundaries need owners</h4>
          <p>
            The Consulting-vs-Implementation blur is fixed by a decision right, not by merging. A boundary
            with no owner is just an argument waiting to happen.
          </p>
        </div>
        <div className="reflect-card">
          <h4>This feeds the spine</h4>
          <p>
            Job Architecture does not start from nothing — it groups jobs into families on these functions and
            formalizes these layers into levels. The audit led here; the spine starts next.
          </p>
        </div>
      </div>

      <p className="muted small">
        With the structure designed, you are ready to build the central spine itself: Job Architecture.
      </p>
    </div>
  );
}

export function renderOrganizationDesignStep(step: LearningStep): ReactNode {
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
