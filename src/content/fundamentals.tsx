import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { TerminologyGrid } from '../components/content/TerminologyGrid';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { FUNDAMENTAL_CONCEPTS, HR_LAYERS, DISCIPLINE_DISTINCTIONS, CONCEPT_FRAMEWORK_PROCESS } from '../data/concepts';
import { SCENARIOS, APPLY_SCENARIOS, QUIZ_QUESTIONS } from '../data/fundamentals-exercises';

export const FUNDAMENTALS_MODULE_ID = 'fundamentals';

// The "one connected architecture" spine, in flow order.
const SPINE = [
  'Business Strategy',
  'Operating Model',
  'Organization Design',
  'Job Architecture',
  'Job Evaluation',
  'Career Architecture',
  'Competencies',
  'Skills',
  'Role Mapping',
  'Capabilities',
  'Capability Gaps',
  'Learning',
  'Performance',
  'Talent',
  'Succession',
  'Workforce Planning',
  'Internal Mobility',
  'Employee Experience',
  'Analytics',
  'Governance & Improvement',
];

function concept(id: string) {
  return FUNDAMENTAL_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        People Architecture is the integrated system that connects <strong>how work is structured, sized,
        and developed</strong> to the business strategy. It is not a set of disconnected HR projects — it is
        one connected architecture with Job Architecture at its center.
      </Lead>

      <div className="spine" role="img" aria-label="The connected architecture spine, from business strategy to governance">
        {SPINE.map((label, i) => (
          <div key={label} className="spine__item">
            <span className="spine__num">{i + 1}</span>
            <span className="spine__label">{label}</span>
          </div>
        ))}
      </div>
      <p className="muted small">
        Every people decision — hiring, leveling, paying, developing — should trace back along this spine to
        strategy. Stage by stage, this academy builds each link so they fit together, not as silos.
      </p>

      <ConceptCard concept={concept('people-architecture')} />
      <ConceptCard concept={concept('job-architecture')} />

      <div>
        <span className="eyebrow">Concept vs Framework vs Process</span>
        <p className="small muted" style={{ marginTop: 4 }}>
          These three are often used interchangeably, but they are different layers:
        </p>
        <div className="distinctions" style={{ marginTop: 12 }}>
          {CONCEPT_FRAMEWORK_PROCESS.map((d) => (
            <div key={d.name} className="distinctions__card">
              <div className="distinctions__head">
                <h4>{d.name}</h4>
              </div>
              <p className="small muted">{d.description}</p>
              <p className="small">
                <strong>Example:</strong> {d.example}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">HR vs HR Operations vs HR Transformation</span>
        <div className="distinctions" style={{ marginTop: 8 }}>
          {HR_LAYERS.map((d) => (
            <div key={d.name} className="distinctions__card">
              <div className="distinctions__head">
                <h4>{d.name}</h4>
              </div>
              <p className="small muted">{d.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">OD vs Talent vs Capability Building vs Workforce Capability</span>
        <div className="distinctions" style={{ marginTop: 8 }}>
          {DISCIPLINE_DISTINCTIONS.map((d) => (
            <div key={d.name} className="distinctions__card">
              <div className="distinctions__head">
                <h4>{d.name}</h4>
              </div>
              <p className="small muted">{d.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">The frameworks — how they differ and connect</span>
        <p className="small muted" style={{ marginTop: 4 }}>
          Each framework below answers a different question, and each hands its output to the next along the
          spine — jobs feed careers, careers feed competencies and skills, skills feed capabilities, and gaps
          feed learning.
        </p>
        <div className="distinctions" style={{ marginTop: 12 }}>
          {FUNDAMENTAL_CONCEPTS.map((c) => (
            <div key={c.id} className="distinctions__card">
              <div className="distinctions__head">
                <h4>{c.term}</h4>
              </div>
              <p className="small muted">{c.short}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Meet the fictional organization you will transform throughout this academy: a growing RegTech/SaaS
        company with three client-facing groups — <strong>Business &amp; Product</strong> (regulatory reporting,
        banking technology, enterprise SaaS, product, engineering, data), <strong>Customer</strong> (sales,
        pre-sales, consulting, implementation, success, support), and <strong>Corporate</strong> (finance, HR,
        legal, marketing, operations, procurement).
      </Lead>

      <div className="example-box">
        <span className="eyebrow">A realistic problem</span>
        <p>
          After two years of rapid hiring, the org has <strong>38 different titles</strong> for what is really
          six jobs, engineers who leave because the only promotion path is management, and pay that was set
          case-by-case. “Senior” means something different in every team.
        </p>
        <p className="muted small">
          Before any framework can be built, everyone must share the same vocabulary. That is what the
          canonical terminology below establishes — the first building block of a People Architecture.
        </p>
      </div>

      <TerminologyGrid />
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test the core distinctions on controlled examples. Choose the best answer for each; you will get
        immediate feedback explaining why it is correct or incorrect.
      </Lead>
      <ScenarioExercise scenarios={SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now apply the same distinctions to the fictional RegTech organization. Each scenario is drawn from the
        real decisions you will make in later stages.
      </Lead>
      <ScenarioExercise scenarios={APPLY_SCENARIOS} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Eight questions to check your understanding. Your result is saved to your progress and shown on your
        dashboard scorecard.
      </Lead>
      <Quiz moduleId={FUNDAMENTALS_MODULE_ID} questions={QUIZ_QUESTIONS} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[FUNDAMENTALS_MODULE_ID]?.score;

  return (
    <div className="content-stack">
      <Lead>
        Understanding <em>why</em> an answer is correct — or incorrect — is what turns facts into usable
        judgment. Reflect on the distinctions that cause the most confusion.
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
        <Badge variant={score && score.pct >= 80 ? 'success' : 'info'}>
          {score ? (score.pct >= 80 ? 'Strong foundation' : 'Keep going') : 'Complete the Check phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>Position vs. Job</h4>
          <p>
            A <strong>Job</strong> is standardized work; a <strong>Position</strong> is one headcount slot of
            it. You describe and level a job once, then attach many positions to it. Confusing the two makes
            every hire a bespoke re-design.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Competency vs. Skill vs. Capability</h4>
          <p>
            A <strong>Skill</strong> is a specific ability (SQL). A <strong>Competency</strong> combines
            knowledge, behavior, and ability (Customer Focus). A <strong>Capability</strong> is organizational —
            an outcome the business reliably produces (regulatory analytics).
          </p>
        </div>
        <div className="reflect-card">
          <h4>Levels are about work, not tenure</h4>
          <p>
            Job Levels describe <strong>scope, complexity, accountability, autonomy, impact, and influence</strong>.
            Defining them by years of experience rewards time, not the work — and produces unfair, inconsistent pay.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Work structures from broad to specific</h4>
          <p>
            The correct ordering is <strong>Job Family → Job Sub-Family → Job → Position</strong>, with a{' '}
            <strong>Role</strong> adding accountability in a specific context. Getting the hierarchy wrong cascades
            into every framework that follows.
          </p>
        </div>
      </div>

      <p className="muted small">
        With a shared vocabulary and the spine in view, you are ready for the next stage — translating business
        strategy into people implications in Discovery.
      </p>
    </div>
  );
}

export function renderFundamentalsStep(step: LearningStep): ReactNode {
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
