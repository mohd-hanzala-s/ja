import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { SkillMap } from '../components/content/skills/SkillMap';
import { SkillTaxonomyBrowser } from '../components/content/skills/SkillTaxonomyBrowser';
import { TaxonomyStrategyBuilder } from '../components/content/skills/TaxonomyStrategyBuilder';
import {
  SKILL_IDENTIFICATION_METHODS,
  SKILLS_CONCEPTS,
  SKILLS_SCENARIOS,
  SKILLS_QUIZ,
  PROFICIENCY_SCALE,
  readSkillsDraft,
} from '../data/skills';

export const SKILLS_MODULE_ID = 'skills';

function concept(id: string) {
  return SKILLS_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Competencies say what good looks like; skills name the specific, learned abilities underneath. A
        skills taxonomy structures those abilities into a governed vocabulary — with proficiency and
        criticality — that every later stage reads from.
      </Lead>

      <div>
        <span className="eyebrow">Taxonomy structure</span>
        <p className="small muted">
          Skills are organized from broadest to most specific, and each skill carries two tags: a proficiency
          expectation and a criticality tag.
        </p>
        <div className="tax-structure">
          <div className="tax-structure__item">
            <span className="tax-structure__term">Domain</span>
            <span className="tax-structure__ex">Technical, Data &amp; Analytics, Regulatory…</span>
          </div>
          <div className="tax-structure__item">
            <span className="tax-structure__term">Category</span>
            <span className="tax-structure__ex">Software Engineering, Data Engineering…</span>
          </div>
          <div className="tax-structure__item">
            <span className="tax-structure__term">Skill</span>
            <span className="tax-structure__ex">Backend Development, XBRL Reporting…</span>
          </div>
          <div className="tax-structure__item">
            <span className="tax-structure__term">Sub-skill</span>
            <span className="tax-structure__ex">Taxonomy Understanding, Data Validation…</span>
          </div>
        </div>
      </div>

      <div>
        <span className="eyebrow">Where skills come from</span>
        <div className="gov-list">
          {SKILL_IDENTIFICATION_METHODS.map((m) => (
            <div key={m.method} className="gov-item">
              <h4 className="gov-item__heading">{m.method}</h4>
              <p className="small muted">{m.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">Adopt, don’t invent</span>
        <p className="small muted">
          The pragmatic approach adapts open standards — SFIA’s levels of responsibility for the proficiency
          spine, a market-derived vocabulary (Lightcast-style) for skill names, and ESCO/O*NET for
          interoperability — instead of inventing a bespoke vocabulary.
        </p>
      </div>

      <div>
        <span className="eyebrow">Proficiency (reuses the five-level scale)</span>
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

      <ConceptCard concept={concept('skills-taxonomy')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        First trace a role down to its sub-skills, then browse the skills taxonomy seeded for RegulaTech’s
        families — filter by domain and criticality.
      </Lead>
      <SkillMap />
      <SkillTaxonomyBrowser />
    </div>
  );
}

function PracticePhase() {
  return (
    <div className="content-stack">
      <Lead>
        Test the distinctions — skill vs competency, Critical vs Emerging, adopting vs inventing a standard.
      </Lead>
      <ScenarioExercise scenarios={SKILLS_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Choose RegulaTech’s taxonomy strategy and governance owner. Your decision is saved to the Skills
        draft.
      </Lead>
      <TaxonomyStrategyBuilder moduleId={SKILLS_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Six questions to check your understanding of the Skills Taxonomy.</Lead>
      <Quiz moduleId={SKILLS_MODULE_ID} questions={SKILLS_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[SKILLS_MODULE_ID]?.score;
  const draft = readSkillsDraft(progress[SKILLS_MODULE_ID]?.data);

  return (
    <div className="content-stack">
      <Lead>
        A skills taxonomy is infrastructure, not decoration. Reflect on why structure, standards, and
        governance matter more than the number of skills listed.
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
        <Badge variant={draft.strategy.length ? 'success' : 'info'}>
          {draft.strategy.length
            ? `${draft.strategy.length} strategy choice${draft.strategy.length === 1 ? '' : 's'} made`
            : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>A skill is specific and observable</h4>
          <p>
            “Great communicator” is a competency; “technical writing” is a skill. The taxonomy only works when
            skills stay specific learned abilities, not vague virtues.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Adopt, don’t invent</h4>
          <p>
            Adapting SFIA, ESCO, O*NET, and market vocabularies is faster, cheaper, and keeps your taxonomy
            interoperable with tools, data, and the labor market.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Criticality drives investment</h4>
          <p>
            Tagging skills Critical vs Emerging vs Standard vs Obsolete is what turns a flat list into a
            workforce-planning signal for where to build, buy, or borrow.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Governance keeps it alive</h4>
          <p>
            A taxonomy without an owner and a refresh cadence drifts out of date — and an out-of-date taxonomy
            is worse than none at all.
          </p>
        </div>
      </div>

      {draft.strategy.length ? (
        <div className="assess-summary">
          <span className="eyebrow">Your taxonomy strategy</span>
          <div className="je-eval-list">
            {draft.strategy.map((id) => {
              const opt = [{ id: 'sfia', label: 'SFIA responsibility spine' }, { id: 'market', label: 'Market-derived vocabulary' }, { id: 'esco', label: 'ESCO / O*NET mapping' }, { id: 'adopt', label: 'Adopt, don’t invent' }, { id: 'bespoke', label: 'Bespoke vocabulary' }].find(
                (o) => o.id === id
              );
              return (
                <div key={id} className="je-eval-row">
                  <span className="je-eval-row__role">{opt?.label ?? id}</span>
                </div>
              );
            })}
            {draft.governanceOwner ? (
              <div className="je-eval-row">
                <span className="small muted">Governed by</span>
                <Badge variant="primary">{draft.governanceOwner}</Badge>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <p className="muted small">
        With the taxonomy in place, the next stage connects each role to the skills and competencies it
        requires — producing role profiles.
      </p>
    </div>
  );
}

export function renderSkillsStep(step: LearningStep): ReactNode {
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
