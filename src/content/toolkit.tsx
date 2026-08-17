import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { DecisionTool } from '../components/content/DecisionTool';
import { readChoiceDraft } from '../data/decision-tool';
import { PLAYBOOK_STEPS, TOOLKIT_TOOL_CHOICES, TOOLKIT_CONCEPTS, TOOLKIT_SCENARIOS, TOOLKIT_QUIZ } from '../data/toolkit';

export const TOOLKIT_MODULE_ID = 'toolkit';

function concept(id: string) {
  return TOOLKIT_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        The toolkit is the <strong>working layer</strong> of the methodology — the playbook, templates, cheat
        sheets, and sample documents that turn each phase into a concrete, repeatable output.
      </Lead>

      <div className="example-box">
        <span className="eyebrow">The playbook</span>
        <div className="steps-list">
          {PLAYBOOK_STEPS.map((p, i) => (
            <div key={p.phase} className="steps-list__item">
              <span className="steps-list__num">{i + 1}</span>
              <div>
                <div className="steps-list__title">{p.phase} → {p.output}</div>
                <div className="small muted">{p.how}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConceptCard concept={concept('consulting-toolkit')} />
      <ConceptCard concept={concept('sample-documents')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Every phase has a matching tool. Here is the phase-to-tool map for RegulaTech — the same mapping
        you will reproduce in the Apply phase.
      </Lead>

      <div className="critical-list">
        {TOOLKIT_TOOL_CHOICES.map((t) => (
          <div key={t.id} className="critical-list__item" style={{ borderLeftColor: 'var(--color-info)' }}>
            <span className="critical-list__title">{t.title}</span>
            <span className="small muted">→ {t.options[t.recommendedIndex]}</span>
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
        Test your toolkit judgment — premature heatmaps, proprietary scoring, and missing governance —
        before you map tools to phases yourself.
      </Lead>
      <ScenarioExercise scenarios={TOOLKIT_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now assemble your own toolkit: for each phase, choose the tool you would reach for, then reveal the
        recommendation. Your toolkit map is saved to progress.
      </Lead>
      <DecisionTool
        moduleId={TOOLKIT_MODULE_ID}
        decisions={TOOLKIT_TOOL_CHOICES}
        intro="For each methodology phase, choose the most appropriate tool, then reveal the recommendation and its rationale."
      />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your grasp of the consulting toolkit.</Lead>
      <Quiz moduleId={TOOLKIT_MODULE_ID} questions={TOOLKIT_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[TOOLKIT_MODULE_ID]?.score;
  const draft = readChoiceDraft(progress[TOOLKIT_MODULE_ID]?.data);
  const matches = draft.choices.filter((c) => {
    const d = TOOLKIT_TOOL_CHOICES.find((t) => t.id === c.id);
    return d && c.choice === d.recommendedIndex;
  }).length;

  return (
    <div className="content-stack">
      <Lead>
        A tool is only as good as the phase it is used in. Reflect on why the right tool at the right time —
        and a generic factor sheet instead of a proprietary table — matters for defensible work.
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
            ? `${matches}/${TOOLKIT_TOOL_CHOICES.length} tools mapped to the right phase`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Tools map to phases</h4>
          <p>
            A heatmap before there is a gap is decoration. Each tool has a phase where it earns its place —
            using the right one at the right time is the skill.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Generic over proprietary</h4>
          <p>
            A generic factor-based evaluation sheet levels jobs just as defensibly without reproducing
            proprietary point values. Open and original-synthesis beats copied tables.
          </p>
        </div>
        <div className="reflect-card">
          <h4>A template is not the methodology</h4>
          <p>
            Filling a job-profile template is not job architecture. The template captures the output; the
            thinking that produced it is the methodology.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Governance is a tool too</h4>
          <p>
            The governance charter is not a formality — it is the launch artifact that keeps every other
            template’s output consistent and versioned over time.
          </p>
        </div>
      </div>

      <p className="muted small">
        With the toolkit assembled, you are ready for the Capstone — a complete, integrated People
        Architecture designed and governed end to end.
      </p>
    </div>
  );
}

export function renderToolkitStep(step: LearningStep): ReactNode {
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
