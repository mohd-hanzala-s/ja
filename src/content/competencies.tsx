import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { CompetencyDictionary } from '../components/content/career/CompetencyDictionary';
import { CompetencyAssignment } from '../components/content/career/CompetencyAssignment';
import {
  COMPETENCY_DISTINCTIONS,
  PROFICIENCY_SCALE,
  COMPETENCY_CONCEPTS,
  COMPETENCY_SCENARIOS,
  COMPETENCY_QUIZ,
  readCompetencyDraft,
} from '../data/competencies';

export const COMPETENCIES_MODULE_ID = 'competencies';

function concept(id: string) {
  return COMPETENCY_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        A competency combines knowledge, behavior, and ability into observable performance. The competency
        framework is what makes “ready for the next level” concrete — it is the bridge between career
        architecture and the skills people actually need.
      </Lead>

      <div>
        <span className="eyebrow">Competency vs Skill vs Knowledge vs Capability</span>
        <div className="distinctions">
          {COMPETENCY_DISTINCTIONS.map((d) => (
            <div key={d.term} className="distinctions__card">
              <div className="distinctions__head">
                <h4>{d.term}</h4>
                <Badge variant="neutral">{d.unit}</Badge>
              </div>
              <p className="small muted">{d.definition}</p>
              <p className="small">
                <strong>Example:</strong> {d.example}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">The five-level proficiency scale</span>
        <div className="steps-list" style={{ marginTop: 8 }}>
          {PROFICIENCY_SCALE.map((p, i) => (
            <div key={p.level} className="steps-list__item">
              <span className="steps-list__num">{i + 1}</span>
              <div>
                <div className="steps-list__title">{p.level}</div>
                <div className="small muted">{p.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConceptCard concept={concept('competency-framework')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Browse the Competency Dictionary — a searchable, filterable catalogue seeded with the competencies
        RegulaTech’s families actually need. Each entry shows its definition, behavioral indicators,
        proficiency anchors, examples, and assessment method.
      </Lead>
      <CompetencyDictionary />
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test the distinctions — competency vs skill vs knowledge vs capability — and the discipline of
        observable, assessable competency definitions.
      </Lead>
      <ScenarioExercise scenarios={COMPETENCY_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Assign competencies and required proficiency to RegulaTech roles. Each assignment is written back
        into the role’s Job Profile.
      </Lead>
      <CompetencyAssignment moduleId={COMPETENCIES_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of the Competency Framework.</Lead>
      <Quiz moduleId={COMPETENCIES_MODULE_ID} questions={COMPETENCY_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[COMPETENCIES_MODULE_ID]?.score;
  const draft = readCompetencyDraft(progress[COMPETENCIES_MODULE_ID]?.data);
  const assignmentCount = draft.assignments.reduce((n, a) => n + a.competencies.length, 0);

  return (
    <div className="content-stack">
      <Lead>
        Competencies are the observable contract of performance. Reflect on why observable indicators and a
        shared proficiency scale matter more than the number of entries in the dictionary.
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
        <Badge variant={assignmentCount ? 'success' : 'info'}>
          {assignmentCount
            ? `${assignmentCount} competency assignment${assignmentCount === 1 ? '' : 's'} made`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Observable beats subjective</h4>
          <p>
            “Good attitude” cannot be assessed; “recovers quickly from setbacks and stays productive amid
            ambiguity” can. Behavioral indicators are what make competency frameworks usable.
          </p>
        </div>
        <div className="reflect-card">
          <h4>A competency is more than a skill</h4>
          <p>
            Knowing XBRL is knowledge; producing a valid report is a skill; Regulatory Analysis — combining
            both with judgment — is a competency. Keeping them distinct keeps the model coherent.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Focused beats exhaustive</h4>
          <p>
            A sixty-entry dictionary is ignored. A focused set mapped to real jobs and levels is used — and
            that usage is what keeps the framework alive.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Competencies connect levels to skills</h4>
          <p>
            The proficiency scale (Foundational → Expert) is the hinge: it links career levels to the skills
            taxonomy and learning that the next stages will build.
          </p>
        </div>
      </div>

      <p className="muted small">
        With competencies defined and mapped to roles, the next stage breaks them down into a governed skills
        taxonomy — the specific, learned abilities each role requires.
      </p>
    </div>
  );
}

export function renderCompetenciesStep(step: LearningStep): ReactNode {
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
