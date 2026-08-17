import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { CapabilityHeatmap } from '../components/content/capability/CapabilityHeatmap';
import { GapPrioritizer } from '../components/content/capability/GapPrioritizer';
import {
  MATURITY_LEVELS,
  GAP_TYPES,
  GAP_TYPES_NOTE,
  PRIORITY_FACTORS,
  HEATMAP_NOTE,
  GAP_CONCEPTS,
  GAP_SCENARIOS,
  GAP_QUIZ,
  readGapDraft,
} from '../data/capability-gaps';

export const CAPABILITY_GAPS_MODULE_ID = 'capability-gaps';

function concept(id: string) {
  return GAP_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        The capability map tells you what the organization must be able to do. Gap analysis tells you how
        well it does each one today versus where it needs to be — and where to invest first.
      </Lead>

      <div>
        <span className="eyebrow">The capability maturity scale</span>
        <div className="steps-list" style={{ marginTop: 8 }}>
          {MATURITY_LEVELS.map((m) => (
            <div key={m.value} className="steps-list__item">
              <span className="steps-list__num">{m.value}</span>
              <div>
                <div className="steps-list__title">{m.label}</div>
                <div className="small muted">{m.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">How the heatmap works</span>
        <div className="example-box">
          <p>{HEATMAP_NOTE}</p>
        </div>
      </div>

      <div>
        <span className="eyebrow">Diagnose the gap type first</span>
        <p className="small muted" style={{ marginTop: 4 }}>
          {GAP_TYPES_NOTE}
        </p>
        <div className="distinctions" style={{ marginTop: 12 }}>
          {GAP_TYPES.map((t) => (
            <div key={t.key} className="distinctions__card">
              <div className="distinctions__head">
                <h4>{t.key}</h4>
              </div>
              <p className="small muted">{t.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">Priority = six drivers × gap</span>
        <p className="small muted" style={{ marginTop: 4 }}>
          Gap size alone is not enough. Weight each gap by six drivers before you rank it:
        </p>
        <ul className="org-brief__list" style={{ marginTop: 8 }}>
          {PRIORITY_FACTORS.map((f) => (
            <li key={f.key}>
              <strong>{f.label}</strong> — {f.description}
            </li>
          ))}
        </ul>
        <p className="small muted" style={{ marginTop: 8 }}>
          Two capabilities can share the same gap, but the one that is high-impact, strategically central,
          risky if left open, urgent, scarce to fill, and visible to customers ranks first.
        </p>
      </div>

      <ConceptCard concept={concept('capability-gaps')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        RegulaTech’s capability heatmap, sorted by priority. Green is at target, amber is one behind, red is
        two or more behind. Select a row to see its components.
      </Lead>
      <CapabilityHeatmap />
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your gap-analysis judgment — priority, protecting at-target capabilities, and reading the
        maturity scale.
      </Lead>
      <ScenarioExercise scenarios={GAP_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Set current and target maturity for RegulaTech’s capabilities and watch the backlog re-prioritize.
        Your assessment is saved to the Capability Gaps draft.
      </Lead>
      <GapPrioritizer moduleId={CAPABILITY_GAPS_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Capability Gap Analysis.</Lead>
      <Quiz moduleId={CAPABILITY_GAPS_MODULE_ID} questions={GAP_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[CAPABILITY_GAPS_MODULE_ID]?.score;
  const draft = readGapDraft(progress[CAPABILITY_GAPS_MODULE_ID]?.data);
  const gapCount = draft.assessments.filter((a) => a.target - a.current > 0).length;

  return (
    <div className="content-stack">
      <Lead>
        Gap analysis turns a static capability map into an investment decision. Reflect on why the six
        priority drivers — not gap size alone — should set the order.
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
        <Badge variant={draft.assessments.length ? 'success' : 'info'}>
          {draft.assessments.length
            ? `${gapCount} gap${gapCount === 1 ? '' : 's'} identified`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Priority is drivers × gap, not gap alone</h4>
          <p>
            A two-point gap on a high-impact, scarce, urgent capability outweighs the same gap on a table-stakes
            one. Weighting by the six drivers is what turns the heatmap into a decision, not a picture.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Protect what is already at target</h4>
          <p>
            High-importance capabilities at target need sustained investment, not neglect. Neglect just
            creates tomorrow’s gap.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Maturity is evidence, not a badge</h4>
          <p>
            “Level 3” only means something if it is grounded in how work actually happens. A maturity score
            without evidence is wishful thinking.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Re-assess, don’t frame it</h4>
          <p>
            Strategy moves and so do targets. The heatmap is a snapshot that should be refreshed, not a
            one-time certificate.
          </p>
        </div>
      </div>

      <p className="muted small">
        With gaps identified and prioritized, the next stage turns them into development pathways — the
        Learning Architecture and internal Academy.
      </p>
    </div>
  );
}

export function renderCapabilityGapsStep(step: LearningStep): ReactNode {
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
