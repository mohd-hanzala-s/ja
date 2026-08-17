import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { EvaluationCalculator } from '../components/content/jobeval/EvaluationCalculator';
import {
  EVALUATION_CHAIN,
  EVALUATION_GOVERNANCE,
  EVALUATION_CONCEPTS,
  EVALUATION_SCENARIOS,
  EVALUATION_QUIZ,
  readEvaluationDraft,
} from '../data/job-evaluation';

export const JOB_EVALUATION_MODULE_ID = 'job-evaluation';

const WORKED_EXAMPLE = [
  { name: 'Knowledge & expertise', weight: 20, degree: 4, weighted: 80 },
  { name: 'Complexity & problem-solving', weight: 15, degree: 4, weighted: 60 },
  { name: 'Accountability', weight: 15, degree: 3, weighted: 45 },
  { name: 'Decision-making & autonomy', weight: 10, degree: 3, weighted: 30 },
  { name: 'Business & financial impact', weight: 20, degree: 3, weighted: 60 },
  { name: 'Leadership', weight: 5, degree: 2, weighted: 10 },
  { name: 'Communication & influence', weight: 10, degree: 3, weighted: 30 },
  { name: 'Risk', weight: 5, degree: 2, weighted: 10 },
];

const WORKED_TOTAL = WORKED_EXAMPLE.reduce((s, r) => s + r.weighted, 0);

function concept(id: string) {
  return EVALUATION_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Job evaluation measures the <strong>relative size of a job</strong> — not the person in it. It turns
        the structure you built in Job Architecture into a defensible ranking that levels, pay, and careers can
        all reference. And it explicitly must <em>not</em> become a pure salary exercise.
      </Lead>

      <div className="steps-list">
        {EVALUATION_CHAIN.map((c, i) => (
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
        <span className="eyebrow">The methodologies (from the research library)</span>
        <p>
          Practitioners use licensed point-factor methods. Korn Ferry’s Hay method scores three factors in an
          input → throughput → output sequence — <strong>Know-How → Problem Solving → Accountability</strong>.
          Mercer IPE uses four to five factors, with <strong>Impact</strong> dominant (roughly 60% in public
          accounts), plus Knowledge, Innovation, Communication, and optional Risk. WTW GGS uses up to seven
          factors. This academy teaches the <em>mechanics</em> with an original eight-factor model so you
          learn the method — the proprietary point tables are deliberately not reproduced.
        </p>
      </div>

      <ConceptCard concept={concept('job-evaluation')} />
      <ConceptCard concept={concept('job-leveling')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Here is a worked evaluation of RegulaTech’s <strong>Backend Engineer</strong>. Each factor gets a
        weight and a degree (1–5); the weighted score sums to a relative size that maps to a level.
      </Lead>

      <div className="je-matrix">
        <div className="je-matrix__row je-matrix__head">
          <span>Factor</span>
          <span>Weight</span>
          <span>Degree</span>
          <span>Weighted score</span>
        </div>
        {WORKED_EXAMPLE.map((r) => (
          <div key={r.name} className="je-matrix__row">
            <span>{r.name}</span>
            <span>{r.weight}%</span>
            <span>{r.degree} / 5</span>
            <span>{r.weighted}</span>
          </div>
        ))}
        <div className="je-matrix__row je-matrix__total">
          <span>Total weighted score</span>
          <span />
          <span />
          <span>{WORKED_TOTAL}</span>
        </div>
      </div>
      <p className="small muted">
        {WORKED_TOTAL} points maps to the <strong>Senior</strong> band (260–339): leads workstreams and solves
        complex problems — a defensible, explainable level.
      </p>

      <div>
        <span className="eyebrow">Governance — who owns evaluation and how it stays consistent</span>
        <div className="gov-list">
          {EVALUATION_GOVERNANCE.map((g) => (
            <div key={g.heading} className="gov-item">
              <h4 className="gov-item__heading">{g.heading}</h4>
              <p className="small muted">{g.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your judgment — evaluating the role (not the person), spotting level inflation, and choosing the
        right method — before you evaluate RegulaTech’s roles yourself.
      </Lead>
      <ScenarioExercise scenarios={EVALUATION_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now run the Job Evaluation Calculator against roles from RegulaTech’s Job Architecture. The level you
        assign is written back into the role’s profile.
      </Lead>
      <EvaluationCalculator moduleId={JOB_EVALUATION_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Eight questions to check your understanding of Job Evaluation and Leveling.</Lead>
      <Quiz moduleId={JOB_EVALUATION_MODULE_ID} questions={EVALUATION_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[JOB_EVALUATION_MODULE_ID]?.score;
  const draft = readEvaluationDraft(progress[JOB_EVALUATION_MODULE_ID]?.data);

  return (
    <div className="content-stack">
      <Lead>
        Evaluation is where the spine gets its numbers. Reflect on why the discipline — role not person,
        calibration, documentation — matters more than the formula.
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
        <Badge variant={draft.evaluations.length ? 'success' : 'info'}>
          {draft.evaluations.length
            ? `${draft.evaluations.length} role${draft.evaluations.length === 1 ? '' : 's'} evaluated`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>You evaluate the job, never the person</h4>
          <p>
            Credentials, tenure, and performance describe the incumbent. A defensible grade comes from the
            role’s requirements alone — and survives equal-pay and pay-transparency scrutiny.
          </p>
        </div>
        <div className="reflect-card">
          <h4>The score is only as good as the calibration</h4>
          <p>
            Without anchor jobs and a shared interpretation of each factor, four different committees would
            produce four different grades for the same role.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Pay is the last step, not the purpose</h4>
          <p>
            When job architecture is reduced to a salary exercise, levels inflate to justify raises and the
            spine loses its integrity. The level feeds careers and development too.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Levels describe work, never tenure</h4>
          <p>
            The calculator produces a level from scope, complexity, accountability, and impact — never from
            years of experience. That is the whole point of the methodology.
          </p>
        </div>
      </div>

      {draft.evaluations.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your evaluations</span>
          <div className="je-eval-list">
            {draft.evaluations.map((e) => (
              <div key={e.role} className="je-eval-row">
                <span className="je-eval-row__role">{e.role}</span>
                <span className="small muted">{e.family}</span>
                <span className="small muted">{e.score} pts</span>
                <Badge variant="primary">{e.level}</Badge>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With jobs measured and leveled, the next stage attaches career pathways and competencies to those
        levels — turning the spine into a visible, fair way to progress.
      </p>
    </div>
  );
}

export function renderJobEvaluationStep(step: LearningStep): ReactNode {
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
