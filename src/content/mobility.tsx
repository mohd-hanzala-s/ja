import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { AdjacentRoles } from '../components/content/mobility/AdjacentRoles';
import {
  MOBILITY_CHAIN,
  MOBILITY_NOTE,
  ADJACENCY_MAP,
  MOBILITY_ROLES,
  MOBILITY_CONCEPTS,
  MOBILITY_SCENARIOS,
  MOBILITY_QUIZ,
  readMobilityDraft,
} from '../data/mobility';

export const MOBILITY_MODULE_ID = 'mobility';

function concept(id: string) {
  return MOBILITY_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Internal mobility is <strong>retention by design</strong>: move people to an adjacent role through the
        skills they already share, instead of losing them when they outgrow their role.
      </Lead>

      <div className="steps-list">
        {MOBILITY_CHAIN.map((c, i) => (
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
        <span className="eyebrow">What makes two roles adjacent</span>
        <p>{MOBILITY_NOTE}</p>
      </div>

      <ConceptCard concept={concept('internal-mobility')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Adjacent roles for each RegulaTech role, powered by the Role-to-Skill maps from Stage 10. Shared
        skills carry over; the development path closes the remaining gap.
      </Lead>

      {MOBILITY_ROLES.map((role) => {
        const targets = ADJACENCY_MAP[role] ?? [];
        return (
          <div key={role} className="example-box">
            <span className="eyebrow">From {role}</span>
            <div className="critical-list">
              {targets.map((t) => (
                <div key={t.role} className="critical-list__item" style={{ borderLeftColor: 'var(--color-info)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="critical-list__title">{t.role}</span>
                    <Badge variant="neutral">{t.family}</Badge>
                  </div>
                  <span className="small muted">
                    Shared: {t.sharedSkills.join(', ')} · Gap: {t.missingSkills.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your judgment — what adjacency really means, how to close a gap, and why mobility improves
        retention — before you plan a move.
      </Lead>
      <ScenarioExercise scenarios={MOBILITY_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now plan a move: pick a current role, find its adjacent roles, and select a target. Each planned move
        is saved to your progress.
      </Lead>
      <AdjacentRoles moduleId={MOBILITY_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Internal Mobility.</Lead>
      <Quiz moduleId={MOBILITY_MODULE_ID} questions={MOBILITY_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[MOBILITY_MODULE_ID]?.score;
  const draft = readMobilityDraft(progress[MOBILITY_MODULE_ID]?.data);

  return (
    <div className="content-stack">
      <Lead>
        Mobility is where the skills map earns its keep. Reflect on why “adjacent” is a measured relationship
        — shared skills — not a guess about who might like a different job.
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
        <Badge variant={draft.selections.length ? 'success' : 'info'}>
          {draft.selections.length
            ? `${draft.selections.length} move${draft.selections.length === 1 ? '' : 's'} planned`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Adjacency is measured, not guessed</h4>
          <p>
            Two roles are adjacent when they share a meaningful set of skills. That shared-skill overlap is
            what turns a leap into a small, defined gap.
          </p>
        </div>
        <div className="reflect-card">
          <h4>The development path closes the gap</h4>
          <p>
            Shared skills get you adjacent; the missing skills need a development path. Mobility is a plan,
            not a promotion on the spot.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Mobility feeds the “build” lever</h4>
          <p>
            Internal mobility is workforce planning’s “build” strategy in action — filling hard roles from a
            known, developed internal bench.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Retention needs a visible path</h4>
          <p>
            People leave to change when they cannot see a next role inside. A governed, skills-based mobility
            process gives them a reason to stay.
          </p>
        </div>
      </div>

      {draft.selections.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your planned moves</span>
          <div className="je-eval-list">
            {draft.selections.map((s, i) => (
              <div key={i} className="je-eval-row">
                <span className="je-eval-row__role">{s.currentRole}</span>
                <span className="small muted">→</span>
                <span className="je-eval-row__role">{s.targetRole}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With mobility planned, the next stage looks at the whole journey — how the architecture improves the
        employee experience across the full lifecycle.
      </p>
    </div>
  );
}

export function renderMobilityStep(step: LearningStep): ReactNode {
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
