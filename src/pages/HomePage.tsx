import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ArchitectureMap } from '../components/diagram/ArchitectureMap';
import { useProgress } from '../context/ProgressContext';
import { LEARNING_PHASES } from '../data/topics';

interface Cta {
  label: string;
  to: string;
  primary?: boolean;
}

const PRIMARY_CTA: Cta = { label: 'Start Learning', to: '/journey', primary: true };

const SECONDARY_CTAS: Cta[] = [
  { label: 'Architecture Map', to: '/architecture' },
  { label: 'Learning Journey', to: '/journey' },
  { label: 'Framework Library', to: '/frameworks' },
  { label: 'Templates & Tools', to: '/tools' },
  { label: 'Case Simulation', to: '/simulation' },
  { label: 'Progress Dashboard', to: '/dashboard' },
];

export function HomePage() {
  const { overallPercent, completedCount, totalModules } = useProgress();
  const navigate = useNavigate();
  const [problem, setProblem] = useState('');

  function askFinder() {
    const q = problem.trim();
    navigate(q ? `/finder?q=${encodeURIComponent(q)}` : '/finder');
  }

  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div>
            <span className="eyebrow">People Architecture Academy</span>
            <h1>
              Build the People Architecture Behind a <em>High-Performing Organization</em>.
            </h1>
            <p className="home-hero__lede">
              Learn how to design jobs, careers, skills, competencies, capabilities, learning,
              performance, and talent systems from the ground up.
            </p>
            <div className="home-hero__cta">
              <Link to={PRIMARY_CTA.to} className="btn btn--primary btn--lg">
                {PRIMARY_CTA.label}
              </Link>
              {SECONDARY_CTAS.map((c) => (
                <Link key={c.label} to={c.to} className="btn btn--secondary">
                  {c.label}
                </Link>
              ))}
            </div>
          </div>

          <Card className="home-hero__aside">
            <span className="eyebrow">Your progress</span>
            <h3 style={{ marginBottom: 8 }}>Design the whole, not the parts.</h3>
            <p className="muted small" style={{ marginBottom: 16 }}>
              {completedCount} of {totalModules} stages complete.
            </p>
            <ProgressBar value={overallPercent} label="Overall completion" />
            <hr className="divider" />
            <p className="small muted">
              Every framework is grounded in real practice — consultancies, standards bodies, and
              research — with one fictional RegTech/SaaS organization you transform as you learn.
            </p>
            <div style={{ marginTop: 16 }}>
              <Link to="/dashboard" className="btn btn--secondary btn--block">
                Open your dashboard
              </Link>
            </div>
          </Card>
        </div>
      </section>

      <section className="finder-band">
        <div className="container finder-band__grid">
          <div className="finder-band__copy">
            <span className="eyebrow">Not sure which framework you need?</span>
            <h2 className="finder-band__title">Describe the problem. Find the framework.</h2>
            <p className="finder-band__lede">
              Type the problem in your own words and the finder will search the academy's own
              framework library, recommend the best match, and explain why.
            </p>
          </div>
          <form
            className="finder-band__form"
            onSubmit={(e) => {
              e.preventDefault();
              askFinder();
            }}
          >
            <label htmlFor="home-finder-problem" className="sr-only">
              Describe your people problem
            </label>
            <input
              id="home-finder-problem"
              className="finder-band__input"
              placeholder="e.g. We have inconsistent job titles across departments…"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
            />
            <button type="submit" className="btn btn--primary btn--lg">
              Find a framework
            </button>
          </form>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How to build it</span>
            <h2 className="section-title">One spine, built step by step</h2>
            <p className="section-sub">
              Understand the need, assess what exists today, build the central spine, describe the
              people, close the gaps, validate, run the system, and govern it. Select any stage to
              open it on the map and explore what it produces.
            </p>
          </div>
          <Card padded flat>
            <ArchitectureMap
              expandedPhaseId={null}
              onTogglePhase={(id) => navigate(`/architecture?phase=${id}`)}
              selectedTopicId={null}
              onSelectTopic={(id) => navigate(`/architecture?node=${id}`)}
              compact
            />
          </Card>
          <div style={{ marginTop: 16 }}>
            <Link to="/architecture" className="btn btn--secondary">
              Open the interactive architecture map
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How you learn</span>
            <h2 className="section-title">Learn, see, practice, apply, check, reflect</h2>
            <p className="section-sub">
              Every major topic follows the same six-step methodology, so you know both what each
              framework is and how to actually build it.
            </p>
          </div>
          <div className="grid grid--3">
            {LEARNING_PHASES.map((p) => (
              <Card key={p.key} padded flat>
                <span className="eyebrow">{p.key}</span>
                <h3 style={{ marginBottom: 4 }}>{p.label}</h3>
                <p className="muted small">{p.hint}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
