import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { ConceptCard } from '../components/content/ConceptCard';
import { ScenarioExercise } from '../components/content/ScenarioExercise';
import { Quiz } from '../components/content/Quiz';
import { Badge } from '../components/ui/Badge';
import { useProgress } from '../context/ProgressContext';
import { TitleNormalizer } from '../components/content/jobarch/TitleNormalizer';
import { FamilyBuilder } from '../components/content/jobarch/FamilyBuilder';
import { SubFamilyBuilder } from '../components/content/jobarch/SubFamilyBuilder';
import { TrackSelector } from '../components/content/jobarch/TrackSelector';
import { LevelBuilder } from '../components/content/jobarch/LevelBuilder';
import { ProfileBuilder } from '../components/content/jobarch/ProfileBuilder';
import {
  HIERARCHY,
  TERMINOLOGY_NOTE,
  INVENTORY_FIELDS,
  INVENTORY_SAMPLE,
  NAMING_CONVENTIONS,
  CAREER_TRACKS,
  DUAL_LADDER_NOTE,
  LEVEL_FACTORS,
  LEVEL_LADDER_TEMPLATE,
  LEVEL_WARNING,
  PROFILE_FIELDS,
  PROFILE_TEMPLATES,
  JOB_ARCHITECTURE_CONCEPTS,
  HIERARCHY_SCENARIOS,
  JOB_ARCHITECTURE_QUIZ,
  readDraft,
} from '../data/job-architecture';

export const JOB_ARCHITECTURE_MODULE_ID = 'job-architecture';

const BUILD_STEPS = [
  { title: 'Inventory existing jobs', description: 'Collect every current title, department, responsibility, and level.' },
  { title: 'Normalize job titles', description: 'Map messy, duplicate titles to one standardized title per job.' },
  { title: 'Identify job families', description: 'Group jobs into families of related work.' },
  { title: 'Create job sub-families', description: 'Split families into more specific groups.' },
  { title: 'Define career tracks', description: 'Establish the pathways work progresses along — including the dual ladder.' },
  { title: 'Define job levels', description: 'Standardize levels by scope, complexity, and accountability — never tenure.' },
  { title: 'Build job profiles', description: 'Write the structured profile that becomes the source of truth for each job.' },
];

function concept(id: string) {
  return JOB_ARCHITECTURE_CONCEPTS.find((c) => c.id === id)!;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="content-lead">{children}</p>;
}

function LearnPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Job Architecture is the spine that everything else hangs from. It is the controlled vocabulary —
        families, sub-families, jobs, positions, levels, and tracks — that job evaluation, careers,
        competencies, skills, and pay all reference. Get this wrong and every later framework drifts apart.
      </Lead>

      <div className="steps-list">
        {HIERARCHY.map((h, i) => (
          <div key={h.term} className="steps-list__item">
            <span className="steps-list__num">{i + 1}</span>
            <div>
              <div className="steps-list__title">{h.term}</div>
              <div className="small muted">{h.definition}</div>
              <div className="small faint" style={{ marginTop: 2 }}>
                Example: {h.example}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="example-box">
        <span className="eyebrow">A note on terminology</span>
        <p>{TERMINOLOGY_NOTE}</p>
      </div>

      <Lead>The seven steps of the build, in order:</Lead>
      <div className="steps-list">
        {BUILD_STEPS.map((s) => (
          <div key={s.title} className="steps-list__item">
            <span className="steps-list__num">{BUILD_STEPS.indexOf(s) + 1}</span>
            <div>
              <div className="steps-list__title">{s.title}</div>
              <div className="small muted">{s.description}</div>
            </div>
          </div>
        ))}
      </div>

      <ConceptCard concept={concept('job-architecture-deep')} />
    </div>
  );
}

function SeePhase() {
  return (
    <div className="content-stack">
      <Lead>
        This is the raw material you start with at RegulaTech — the messy reality the audit flagged. Watch how
        each build step turns it into a clean, connected architecture.
      </Lead>

      <div>
        <span className="eyebrow">Step 1 — Inventory</span>
        <p className="small muted">
          An inventory captures these fields for every job: {INVENTORY_FIELDS.join(', ')}.
        </p>
        <div className="inventory-table">
          <div className="inventory-table__row inventory-table__head">
            <span>Title</span>
            <span>Department</span>
            <span>Reports to</span>
            <span>People manager</span>
          </div>
          {INVENTORY_SAMPLE.map((r) => (
            <div key={r.title} className="inventory-table__row">
              <span className="inventory-table__title">{r.title}</span>
              <span>{r.dept}</span>
              <span>{r.reports}</span>
              <span>{r.manager}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow">Step 2 — Naming conventions</span>
        <ul className="org-brief__list">
          {NAMING_CONVENTIONS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <div>
        <span className="eyebrow">Step 5 — Career tracks</span>
        <div className="track-list track-list--static">
          {CAREER_TRACKS.map((t) => (
            <div key={t.id} className="track-card">
              <span className="track-card__body">
                <span className="track-card__name">{t.name}</span>
                <span className="track-card__desc">{t.description}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="example-box" style={{ marginTop: 12 }}>
          <span className="eyebrow">Why the dual ladder matters</span>
          <p>{DUAL_LADDER_NOTE}</p>
        </div>
      </div>

      <div>
        <span className="eyebrow">Step 6 — Level ladder</span>
        <div className="level-list">
          {LEVEL_LADDER_TEMPLATE.map((l, i) => (
            <div key={l.name} className="level-row level-row--static">
              <div className="level-row__num">{i + 1}</div>
              <div className="level-row__fields">
                <div className="level-row__name">{l.name}</div>
                <div className="level-row__summary small muted">{l.summary}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="example-box" style={{ marginTop: 12 }}>
          <span className="eyebrow">Levels are defined by work, not tenure</span>
          <p>{LEVEL_WARNING}</p>
        </div>
        <p className="small muted">
          The factors that actually distinguish levels: {LEVEL_FACTORS.map((f) => f.name).join(', ')}.
        </p>
      </div>

      <div>
        <span className="eyebrow">Step 7 — Job profiles</span>
        <p className="small muted">
          Each job gets a profile covering {PROFILE_FIELDS.length} fields:{' '}
          {PROFILE_FIELDS.join(', ')}. Three example templates ship with the toolkit:
        </p>
        <div className="profile-templates">
          {PROFILE_TEMPLATES.map((t) => (
            <span key={t.id} className="profile-templates__item profile-templates__item--static">
              {t.title}
            </span>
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
        Test the hierarchy — families, sub-families, jobs, positions, tracks, and levels — on controlled
        examples before you build RegulaTech’s.
      </Lead>
      <ScenarioExercise scenarios={HIERARCHY_SCENARIOS} />
    </div>
  );
}

function ApplyPhase() {
  return (
    <div className="content-stack">
      <Lead>
        Now build RegulaTech’s Job Architecture, step by step. Each step you complete is saved to your draft —
        and the next step reuses what you built.
      </Lead>
      <TitleNormalizer moduleId={JOB_ARCHITECTURE_MODULE_ID} />
      <FamilyBuilder moduleId={JOB_ARCHITECTURE_MODULE_ID} />
      <SubFamilyBuilder moduleId={JOB_ARCHITECTURE_MODULE_ID} />
      <TrackSelector moduleId={JOB_ARCHITECTURE_MODULE_ID} />
      <LevelBuilder moduleId={JOB_ARCHITECTURE_MODULE_ID} />
      <ProfileBuilder moduleId={JOB_ARCHITECTURE_MODULE_ID} />
    </div>
  );
}

function CheckPhase() {
  return (
    <div className="content-stack">
      <Lead>Eight questions to check your understanding of Job Architecture.</Lead>
      <Quiz moduleId={JOB_ARCHITECTURE_MODULE_ID} questions={JOB_ARCHITECTURE_QUIZ} />
    </div>
  );
}

function ReflectPhase() {
  const { progress } = useProgress();
  const score = progress[JOB_ARCHITECTURE_MODULE_ID]?.score;
  const draft = readDraft(progress[JOB_ARCHITECTURE_MODULE_ID]?.data);
  const subFamilyCount = Object.values(draft.subFamilies).reduce((n, list) => n + list.length, 0);

  return (
    <div className="content-stack">
      <Lead>
        The architecture you just built is the spine. Reflect on why each step exists — and how the connected
        structure prevents the drift the audit uncovered.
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
        <Badge variant={draft.profiles.length ? 'success' : 'info'}>
          {draft.profiles.length ? 'Architecture drafted' : 'Complete the Apply phase'}
        </Badge>
      </div>

      <div className="reflect-grid">
        <div className="reflect-card">
          <h4>One job, one title</h4>
          <p>
            Normalization is not cosmetic. A single standardized title per job is what lets evaluation, pay,
            and career paths reference the same thing instead of 38 invented titles.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Families group work, not people</h4>
          <p>
            A job family groups similar <em>work</em>. When families are built around reporting lines instead
            of the work itself, levels and skills cannot be compared across the organization.
          </p>
        </div>
        <div className="reflect-card">
          <h4>The dual ladder fixes the bottleneck</h4>
          <p>
            Without a Technical Expert track, technical talent is forced into people management to advance —
            the exact “manage or leave” problem identified in the audit.
          </p>
        </div>
        <div className="reflect-card">
          <h4>Levels describe work, never tenure</h4>
          <p>
            Two people with ten years of experience can be doing very different levels of work. Scope,
            complexity, and impact — not years — define the level.
          </p>
        </div>
      </div>

      <div className="assess-summary">
        <span className="eyebrow">Your Job Architecture draft</span>
        <div className="row" style={{ flexWrap: 'wrap', gap: 12, marginTop: 12 }}>
          <Badge variant="neutral">{draft.families.length} families</Badge>
          <Badge variant="neutral">{subFamilyCount} sub-families</Badge>
          <Badge variant="neutral">{draft.tracks.length} tracks</Badge>
          <Badge variant="neutral">{draft.levels.length} levels</Badge>
          <Badge variant="primary">{draft.profiles.length} profiles</Badge>
        </div>
      </div>

      <p className="muted small">
        With the spine in place, the next stages attach evaluation and leveling to it — turning the job
        catalogue into a defensible, consistent basis for pay and progression.
      </p>
    </div>
  );
}

export function renderJobArchitectureStep(step: LearningStep): ReactNode {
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
