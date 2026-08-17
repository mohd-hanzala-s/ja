import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { PathwayViewer } from '../components/content/learning/PathwayViewer';
import { AcademyCatalog } from '../components/content/learning/AcademyCatalog';
import { PathwayBuilder } from '../components/content/learning/PathwayBuilder';
import {
  MODALITY_702010,
  LNA_CHAIN,
  LEARNING_NEEDS_CHAIN,
  LEARNING_CATEGORIES,
  ACADEMY_DESIGN_ELEMENTS,
  ACADEMY_LADDER,
  ACADEMY_GENERALIZATION,
  REGULATORY_DATA_INTEGRITY_PATHWAY,
  LEARNING_CONCEPTS,
  LEARNING_SCENARIOS,
  LEARNING_QUIZ,
  readLearningDraft,
} from '../data/learning';

export const LEARNING_ACADEMY_MODULE_ID = 'learning-academy';

function concept(id: string) {
  return LEARNING_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Capability gaps tell you where the organization is short; learning architecture is how you close the
        gap. It turns each gap into a sequenced pathway of experience, relationships, and formal learning —
        and evaluates whether it actually transferred to work.
      </Lead>

      <div>
        <span className="eyebrow">Learning Needs Analysis</span>
        <p className="small muted" style={{ marginTop: 4 }}>
          Start from the role, not the course catalogue: derive the gap, then prescribe the intervention.
        </p>
        <div className="steps-list" style={{ marginTop: 8 }}>
          {LNA_CHAIN.map((c, i) => (
            <div key={c.key} className="steps-list__item">
              <span className="steps-list__num">{i + 1}</span>
              <div>
                <div className="steps-list__title">{c.key}</div>
                <div className="small muted">{c.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">From gap to learning</span>
        <div className="steps-list" style={{ marginTop: 8 }}>
          {LEARNING_NEEDS_CHAIN.map((c, i) => (
            <div key={c.key} className="steps-list__item">
              <span className="steps-list__num">{i + 1}</span>
              <div>
                <div className="steps-list__title">{c.key}</div>
                <div className="small muted">{c.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">The 70-20-10 mix</span>
        <div className="distinctions">
          {MODALITY_702010.map((m) => (
            <div key={m.modality} className="distinctions__card">
              <div className="distinctions__head">
                <h4>
                  {m.modality} <span className="muted">({m.share})</span>
                </h4>
              </div>
              <p className="small muted">{m.description}</p>
              <p className="small">
                <strong>Modes:</strong> {m.modes.join(', ')}
              </p>
            </div>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 8 }}>
          70-20-10 is a reference model, not a formula: most learning happens in-work and with others, and the
          formal layer amplifies the rest.
        </p>
      </div>

      <div>
        <span className="eyebrow">Learning categories</span>
        <div className="row" style={{ flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {LEARNING_CATEGORIES.map((c) => (
            <Badge key={c.name} variant="neutral" title={c.description}>
              {c.name}
            </Badge>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 8 }}>
          A complete academy spans onboarding through certification — each category maps to a different gap and
          a different audience.
        </p>
      </div>

      <div>
        <span className="eyebrow">What an academy must design</span>
        <ul className="org-brief__list" style={{ marginTop: 8 }}>
          {ACADEMY_DESIGN_ELEMENTS.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </div>

      <ConceptCard concept={concept('learning-architecture')} />
      <ConceptCard concept={concept('internal-academy')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        First, a worked pathway that closes RegulaTech’s highest-priority gap. Then the RegulaTech XBRL Academy
        — the same Foundation → Expert → Certification ladder that generalizes to every domain.
      </Lead>
      <PathwayViewer pathway={REGULATORY_DATA_INTEGRITY_PATHWAY} />

      <div>
        <span className="eyebrow">The academy ladder</span>
        <div className="steps-list" style={{ marginTop: 8 }}>
          {ACADEMY_LADDER.map((l, i) => (
            <div key={l.stage} className="steps-list__item">
              <span className="steps-list__num">{i + 1}</span>
              <div>
                <div className="steps-list__title">{l.stage}</div>
                <div className="small muted">{l.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AcademyCatalog />

      <div className="example-box">
        <span className="eyebrow">One ladder, many academies</span>
        <p style={{ marginTop: 8 }}>{ACADEMY_GENERALIZATION}</p>
      </div>
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test your learning-architecture judgment — gaps to pathways, 70-20-10, sequenced vs choice, and what
        certification should actually certify.
      </Lead>
      <ScenarioExercise scenarios={LEARNING_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Build a 70-20-10 learning pathway that closes a skill gap for a RegulaTech role. Your pathway is
        saved to the Learning draft.
      </Lead>
      <PathwayBuilder moduleId={LEARNING_ACADEMY_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of Learning Architecture and the Academy.</Lead>
      <Quiz moduleId={LEARNING_ACADEMY_MODULE_ID} questions={LEARNING_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[LEARNING_ACADEMY_MODULE_ID]?.score;
  const draft = readLearningDraft(progress[LEARNING_ACADEMY_MODULE_ID]?.data);
  const stageCount = draft.pathways.reduce((n, p) => n + p.stages.length, 0);

  return (
    <div className="content-stack">
      <Lead>
        Learning closes the loop from gap to capability. Reflect on why pathways tied to gaps and evaluated
        for transfer beat a pile of courses.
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
        <Badge variant={draft.pathways.length ? 'success' : 'info'}>
          {draft.pathways.length
            ? `${draft.pathways.length} pathway${draft.pathways.length === 1 ? '' : 's'} with ${stageCount} stages`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Start from the gap</h4>
          <p>
            A pathway only earns its place if it closes a real capability or skill gap. Learning without a
            gap is activity; learning with a gap is development.
          </p>
        </div>
        <div className="reflect-card">
          <h4>70-20-10 is a design lens</h4>
          <p>
            Most learning happens in-work and with others; the formal 10% amplifies it. Design for the blend,
            not the course.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Certify outcomes, not attendance</h4>
          <p>
            Certification is only meaningful when it proves learning transferred to work — a shipped,
            validated report, not a completed seat.
          </p>
        </div>
        <div className="reflect-card">
          <h4>The academy is strategic</h4>
          <p>
            A corporate academy is a strategic function aligned to the business — building culture, organizing
            training at scale, and returning measurable value — not a disconnected cost center.
          </p>
        </div>
      </div>

      {draft.pathways.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your learning pathways</span>
          <div className="je-eval-list">
            {draft.pathways.map((p, i) => (
              <div key={i} className="je-eval-row">
                <span className="je-eval-row__role">{p.title}</span>
                <Badge variant="primary">{p.structure}</Badge>
                <span className="small muted">{p.stages.length} stages</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With development pathways in place, the next stage aligns goals and measurement to the architecture —
        performance.
      </p>
    </div>
  );
}

export function renderLearningAcademyStep(step: LearningStep): ReactNode {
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
