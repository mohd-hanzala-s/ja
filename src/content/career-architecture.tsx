import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { CareerMap } from '../components/content/career/CareerMap';
import { PromotionCriteriaBuilder } from '../components/content/career/PromotionCriteriaBuilder';
import {
  VERTICAL_LADDER,
  DUAL_LADDER,
  CAREER_PROBLEMS,
  PROMOTION_CRITERIA_OPTIONS,
  READINESS_LEVELS,
  CAREER_ARCHITECTURE_CONCEPTS,
  CAREER_SCENARIOS,
  CAREER_QUIZ,
  readCareerDraft,
} from '../data/career-architecture';

export const CAREER_ARCHITECTURE_MODULE_ID = 'career-architecture';

function concept(id: string) {
  return CAREER_ARCHITECTURE_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Career architecture turns the levels from Job Architecture into visible, fair pathways. It defines
        how people progress — vertically within a track, laterally across tracks, and through parallel expert
        and management ladders — and it publishes the criteria that make promotion defensible.
      </Lead>

      <div className="reflect-grid">
        {CAREER_PROBLEMS.map((p) => (
          <div key={p.id} className="reflect-card">
            <h4>{p.name}</h4>
            <p>{p.body}</p>
          </div>
        ))}
      </div>

      <div>
        <span className="eyebrow">Promotion criteria</span>
        <p className="small muted">
          Observable, published criteria tied to the next level’s work — examples from the toolkit:
        </p>
        <ul className="org-brief__list" style={{ marginTop: 8 }}>
          {PROMOTION_CRITERIA_OPTIONS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <div>
        <span className="eyebrow">Readiness signals</span>
        <div className="readiness-strip">
          {READINESS_LEVELS.map((r) => (
            <div key={r.id} className="readiness-strip__item">
              <span className="readiness-strip__label">{r.label}</span>
              <span className="small muted">{r.hint}</span>
            </div>
          ))}
        </div>
      </div>

      <ConceptCard concept={concept('career-architecture')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Two career maps, built with the diagram component. First a single vertical ladder, then the dual
        ladder that keeps experts advancing without forcing them into management. Select any level to see its
        scope and how to advance.
      </Lead>
      <CareerMap ladder={VERTICAL_LADDER} />
      <CareerMap ladder={DUAL_LADDER} />
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your career-architecture judgment — dual ladders, title inflation, promotion criteria, lateral
        moves, and matching the path to the person.
      </Lead>
      <ScenarioExercise scenarios={CAREER_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Design promotion and readiness criteria for RegulaTech roles. Each saved path is added to your Career
        Architecture draft.
      </Lead>
      <PromotionCriteriaBuilder moduleId={CAREER_ARCHITECTURE_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Career Architecture.</Lead>
      <Quiz moduleId={CAREER_ARCHITECTURE_MODULE_ID} questions={CAREER_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[CAREER_ARCHITECTURE_MODULE_ID]?.score;
  const draft = readCareerDraft(progress[CAREER_ARCHITECTURE_MODULE_ID]?.data);

  return (
    <div className="content-stack">
      <Lead>
        Career architecture is where fairness becomes visible. Reflect on why published criteria and parallel
        tracks matter more than the diagram itself.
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
        <Badge variant={draft.paths.length ? 'success' : 'info'}>
          {draft.paths.length
            ? `${draft.paths.length} path${draft.paths.length === 1 ? '' : 's'} defined`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>The dual ladder removes the bottleneck</h4>
          <p>
            When the only way up is management, technical talent is forced into roles it neither wants nor
            excels at. A parallel expert path keeps them advancing on their strengths.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Criteria beat discretion</h4>
          <p>
            Published, observable promotion criteria tied to the next level’s work are what make promotion
            fair, consistent, and defensible — instead of political or tenure-based.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Levels describe work; tracks describe direction</h4>
          <p>
            A level says how big the job is; a track says which path the career follows. Confusing the two is
            how title inflation and manager-only progression creep in.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Careers need lateral room too</h4>
          <p>
            Not all progression is upward. Lateral moves broaden skills and enable cross-functional mobility —
            the same enabler Internal Mobility will build on later.
          </p>
        </div>
      </div>

      {draft.paths.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your career paths</span>
          <div className="je-eval-list">
            {draft.paths.map((p, i) => (
              <div key={i} className="je-eval-row">
                <span className="je-eval-row__role">{p.role}</span>
                <span className="small muted">{p.criteria.length} criteria</span>
                <Badge variant="primary">{p.readiness}</Badge>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With pathways and progression defined, the next stage describes what each level requires — the
        competency framework that makes “ready” observable.
      </p>
    </div>
  );
}

export function renderCareerArchitectureStep(step: LearningStep): ReactNode {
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
