import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { NineBox } from '../components/content/talent/NineBox';
import {
  PERFORMANCE_VS_POTENTIAL,
  NINE_BOX_CELLS,
  NINE_BOX_NOTE,
  TALENT_CHAIN,
  TALENT_CONCEPTS,
  TALENT_SCENARIOS,
  TALENT_QUIZ,
  readTalentDraft,
  type PerformanceBand,
  type PotentialBand,
} from '../data/talent';

export const TALENT_MODULE_ID = 'talent';

const POTENTIAL_ORDER: PotentialBand[] = ['High', 'Medium', 'Low'];
const PERFORMANCE_ORDER: PerformanceBand[] = ['Low', 'Medium', 'High'];

function concept(id: string) {
  return TALENT_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Talent management identifies, develops, and retains the people and roles that matter most. Its core
        discipline is separating <strong>performance</strong> (what they deliver today) from{' '}
        <strong>potential</strong> (what they could deliver tomorrow).
      </Lead>

      <div className="steps-list">
        {TALENT_CHAIN.map((c, i) => (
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
        <span className="eyebrow">Two axes, two different questions</span>
        <div className="measure-grid">
          {PERFORMANCE_VS_POTENTIAL.map((a) => (
            <div key={a.axis} className="measure-grid__item">
              <div className="measure-grid__name">{a.axis}</div>
              <p><strong>{a.question}</strong></p>
              <p className="small muted">{a.source}</p>
              <p className="small muted">Common trap: {a.trap}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="example-box">
        <span className="eyebrow">The 9-box — one tool, not the methodology</span>
        <p>{NINE_BOX_NOTE}</p>
      </div>

      <ConceptCard concept={concept('talent-management')} />
      <ConceptCard concept={concept('potential-assessment')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Here is a worked 9-box for RegulaTech’s people. Read each cell’s label and the action it implies —
        notice that every cell suggests something to <em>do</em>, not just a place to put someone.
      </Lead>

      <div className="ninebox">
        <div className="ninebox__axis ninebox__axis--top">Potential →</div>
        <div className="ninebox__body">
          <div className="ninebox__axis ninebox__axis--side">Performance →</div>
          <div className="ninebox__grid">
            {POTENTIAL_ORDER.map((potential) =>
              PERFORMANCE_ORDER.map((performance) => {
                const cell = NINE_BOX_CELLS.find((c) => c.performance === performance && c.potential === potential)!;
                return (
                  <div key={`${performance}-${potential}`} className={`ninebox__cell ninebox__cell--${cell.tone}`}>
                    <div className="ninebox__cell-label">{cell.label}</div>
                    <div className="ninebox__cell-action">{cell.action}</div>
                  </div>
                );
              }),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your judgment — separating performance from potential, and choosing the right action for each
        cell — before you run RegulaTech’s own review.
      </Lead>
      <ScenarioExercise scenarios={TALENT_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now run RegulaTech’s talent review. Set performance and potential for each person and read the
        actions the matrix suggests. Your placements are saved to progress.
      </Lead>
      <NineBox moduleId={TALENT_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Talent Management.</Lead>
      <Quiz moduleId={TALENT_MODULE_ID} questions={TALENT_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[TALENT_MODULE_ID]?.score;
  const draft = readTalentDraft(progress[TALENT_MODULE_ID]?.data);
  const stars = draft.placements.filter((p) => p.performance === 'High' && p.potential === 'High').length;

  return (
    <div className="content-stack">
      <Lead>
        Talent is where judgments become actions. Reflect on why the discipline — separate axes, calibration,
        and follow-through — matters more than the grid itself.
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
        <Badge variant={draft.placements.length ? 'success' : 'info'}>
          {draft.placements.length
            ? `${draft.placements.length} people placed · ${stars} star${stars === 1 ? '' : 's'}`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Performance is not potential</h4>
          <p>
            A top performer can be a happy expert with low potential, and a rough diamond can be a poor role
            fit with high potential. Confusing them promotes the wrong people and loses the right ones.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Every cell needs an action</h4>
          <p>
            A talent review that places people on a grid without following up is paperwork, not management.
            Retention, development, and repositioning are the point.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Calibrate against evidence</h4>
          <p>
            Without shared anchors, one manager’s “high potential” is another’s “solid performer”.
            Calibration is what makes the review defensible and fair.
          </p>
        </div>
        <div className="reflect-card">
          <h4>The 9-box is one tool, not the methodology</h4>
          <p>
            Many organizations run talent reviews without a grid at all. What matters is separating the axes
            and following every judgment with an action.
          </p>
        </div>
      </div>

      <p className="muted small">
        Talent identifies the people. The next stage turns those judgments into readiness — planning
        successors for the critical roles that matter most.
      </p>
    </div>
  );
}

export function renderTalentStep(step: LearningStep): ReactNode {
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
