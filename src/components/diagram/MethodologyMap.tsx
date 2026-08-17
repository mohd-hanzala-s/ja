import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDownIcon } from '../ui/Icon';
import { METHODOLOGY, getMethodologyPhase } from '../../data/methodology';

interface MethodologyMapProps {
  /** Which phase is currently expanded (progressive disclosure). */
  expandedPhaseKey: string | null;
  /** Toggle a phase open/closed (accordion). */
  onTogglePhase: (phaseKey: string) => void;
  /** Always open a phase without closing it (used by the quick-nav). */
  onExpandPhase?: (phaseKey: string) => void;
  /** Slim version: no progress track, quick-nav, legend, or START/DONE chrome. */
  compact?: boolean;
  showLegend?: boolean;
}

/* ---- Small inline icon set for the eight methodology phases ---- */
interface IconProps {
  size?: number;
}

function MethodologyIcon({ name, size = 20 }: { name: string } & IconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 20 20',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (name) {
    case 'target':
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.5" />
          <circle cx="10" cy="10" r="4.5" />
          <circle cx="10" cy="10" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'search':
      return (
        <svg {...common}>
          <circle cx="8.5" cy="8.5" r="5" />
          <path d="m12.5 12.5 4 4" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...common}>
          <path d="M10 3 17 7l-7 4-7-4 7-4Z" />
          <path d="m4.5 10.5 5.5 3 5.5-3" />
          <path d="m4.5 13.5 5.5 3 5.5-3" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.5" />
          <path d="m6.8 10.2 2 2 4.4-4.6" />
        </svg>
      );
    case 'rocket':
      return (
        <svg {...common}>
          <path d="M10 2.5c2.5 1.6 3.8 4 3.8 7l-3.8 4-3.8-4C6.2 6.5 7.5 4.1 10 2.5Z" />
          <circle cx="10" cy="7.6" r="1.4" />
          <path d="M7.4 13.4 5 16M12.6 13.4 15 16M10 13.4V18" />
        </svg>
      );
    case 'users':
      return (
        <svg {...common}>
          <circle cx="7" cy="6.5" r="2.6" />
          <circle cx="13.5" cy="7.5" r="2" />
          <path d="M2.5 15.5c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4" />
          <path d="M12.5 12.2c2.2 0 4 1.2 4 3.3" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M10 2.8 16 5v4.5c0 3.8-2.6 6.5-6 7.7-3.4-1.2-6-3.9-6-7.7V5l6-2.2Z" />
          <path d="m7.2 10 1.8 1.8 3.8-3.8" />
        </svg>
      );
    case 'loop':
      return (
        <svg {...common}>
          <path d="M16.5 8a6.5 6.5 0 0 0-12.2-1.6" />
          <path d="M3.5 12a6.5 6.5 0 0 0 12.2 1.6" />
          <path d="M15.5 2.8v3.6h-3.6M4.5 17.2v-3.6h3.6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7" />
        </svg>
      );
  }
}

export function MethodologyMap({
  expandedPhaseKey,
  onTogglePhase,
  onExpandPhase,
  compact = false,
  showLegend = false,
}: MethodologyMapProps) {
  // Visited phases power a subtle progress indicator. It is a session-level
  // nicety (reset on navigation), not a persisted completion state.
  const [visited, setVisited] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (expandedPhaseKey) {
      setVisited((prev) => {
        if (prev.has(expandedPhaseKey)) return prev;
        const next = new Set(prev);
        next.add(expandedPhaseKey);
        return next;
      });
    }
  }, [expandedPhaseKey]);

  const explored = visited.size;
  const pct = Math.round((explored / METHODOLOGY.length) * 100);

  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  function jumpTo(key: string) {
    const expand = onExpandPhase ?? onTogglePhase;
    expand(key);
    // Scroll to the card once it is open (or already visible).
    requestAnimationFrame(() => {
      const el = cardRefs.current[key];
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  return (
    <div className="mm" aria-label="The consulting methodology: eight phases from discover to improve">
      {!compact ? (
        <>
          <div className="mm__track">
            <div className="abm__track-meta">
              <span className="abm__track-label">Methodology progress</span>
              <span className="abm__track-count">
                {explored} of {METHODOLOGY.length} phases explored
              </span>
            </div>
            <div className="abm__track-bar" aria-hidden="true">
              <span className="abm__track-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <nav className="mm-quicknav" aria-label="Jump to a phase">
            {METHODOLOGY.map((p) => (
              <button
                key={p.key}
                type="button"
                className={[
                  'mm-quicknav__item',
                  `mm-quicknav__item--n${(p.number - 1) % 8}`,
                  expandedPhaseKey === p.key ? 'is-active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => jumpTo(p.key)}
                aria-expanded={expandedPhaseKey === p.key}
              >
                <span className="mm-quicknav__num">{String(p.number).padStart(2, '0')}</span>
                {p.label}
              </button>
            ))}
          </nav>
        </>
      ) : null}

      <div className="abm__journey">
        {!compact ? (
          <div className="abm-end abm-end--start">
            <span className="abm-end__icon">
              <MethodologyIcon name="target" size={18} />
            </span>
            <span className="abm-end__label">Start here</span>
            <span className="abm-end__text">
              Every engagement runs the same disciplined method, end to end.
            </span>
          </div>
        ) : null}

        {!compact ? (
          <div className="abm-connector" aria-hidden="true">
            <span className="abm-connector__line" />
            <span className="abm-connector__label">enter the method</span>
          </div>
        ) : null}

        {METHODOLOGY.map((phase, pi) => {
          const isOpen = expandedPhaseKey === phase.key;
          const prev = phase.prevKey ? getMethodologyPhase(phase.prevKey) : undefined;
          const next = phase.nextKey ? getMethodologyPhase(phase.nextKey) : undefined;

          return (
            <div className="abm-step" key={phase.key}>
              <article
                ref={(el) => {
                  cardRefs.current[phase.key] = el;
                }}
                className={[
                  'abm-stage',
                  `abm-stage--s${pi % 8}`,
                  isOpen ? 'abm-stage--open' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <button
                  type="button"
                  className="abm-stage__head"
                  onClick={() => onTogglePhase(phase.key)}
                  aria-expanded={isOpen}
                >
                  <span className="abm-stage__icon">
                    <MethodologyIcon name={phaseIconName(phase.key)} size={20} />
                  </span>
                  <span className="abm-stage__titles">
                    <span className="abm-stage__step">
                      Phase {phase.number} of {METHODOLOGY.length}
                    </span>
                    <span className="abm-stage__name">{phase.label}</span>
                    {!compact ? (
                      <span className="abm-stage__what">{phase.hint}</span>
                    ) : null}
                  </span>
                  <span className="abm-stage__meta" aria-hidden="true">
                    <span className="abm-stage__output">
                      Produces: <strong>{phase.output}</strong>
                    </span>
                    <ChevronDownIcon size={18} />
                  </span>
                </button>

                {isOpen ? (
                  <div className="abm-stage__body">
                    <p className="abm-stage__why">
                      <span className="abm-stage__why-label">Why — </span>
                      {phase.objective}
                    </p>

                    <div className="abm-grid">
                      <section className="abm-block">
                        <h5 className="abm-block__label">Who is in the room</h5>
                        <div className="abm-chips">
                          <span className="abm-chip abm-chip--input">{phase.attendees}</span>
                        </div>
                      </section>
                      <section className="abm-block">
                        <h5 className="abm-block__label">What you produce</h5>
                        <div className="abm-chips">
                          <span className="abm-chip abm-chip--output">{phase.output}</span>
                        </div>
                      </section>
                    </div>

                    <div className="abm-grid">
                      <section className="abm-block">
                        <h5 className="abm-block__label">How it is done</h5>
                        <p className="mm-copy">{phase.how}</p>
                      </section>
                      {phase.decision ? (
                        <section className="abm-block">
                          <h5 className="abm-block__label">Key decision</h5>
                          <div className="abm-chips">
                            <span className="abm-chip abm-chip--decision">{phase.decision.question}</span>
                          </div>
                          <p className="mm-copy" style={{ marginTop: 8 }}>
                            Recommended — <strong>{phase.decision.recommended}</strong>
                          </p>
                        </section>
                      ) : (
                        <section className="abm-block">
                          <h5 className="abm-block__label">Workshop agenda</h5>
                          <ol className="abm-actions">
                            {phase.agenda.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ol>
                        </section>
                      )}
                    </div>

                    {phase.decision ? (
                      <section className="abm-block">
                        <h5 className="abm-block__label">Workshop agenda</h5>
                        <ol className="abm-actions">
                          {phase.agenda.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ol>
                      </section>
                    ) : null}

                    {phase.toolIds.length > 0 ? (
                      <section className="abm-block abm-block--resources">
                        <h5 className="abm-block__label">Related resources</h5>
                        <div className="abm-resources">
                          <div className="abm-resource">
                            <span className="abm-resource__type">Tools &amp; templates</span>
                            <div className="abm-resource__links">
                              {phase.toolIds.map((tid) => (
                                <Link key={tid} to={`/tools?tool=${tid}`} className="abm-resource__link">
                                  {tid.replace(/-/g, ' ')}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </section>
                    ) : null}

                    <nav className="mm-nav" aria-label={`Navigate phases around ${phase.label}`}>
                      <button
                        type="button"
                        className="mm-nav__btn"
                        disabled={!prev}
                        onClick={() => prev && onTogglePhase(prev.key)}
                      >
                        <span className="mm-nav__dir">Previous</span>
                        <span className="mm-nav__name">{prev ? `Phase ${prev.number} · ${prev.label}` : '—'}</span>
                      </button>
                      <button
                        type="button"
                        className="mm-nav__btn mm-nav__btn--next"
                        disabled={!next}
                        onClick={() => next && onTogglePhase(next.key)}
                      >
                        <span className="mm-nav__dir">Next</span>
                        <span className="mm-nav__name">{next ? `Phase ${next.number} · ${next.label}` : '—'}</span>
                      </button>
                    </nav>
                  </div>
                ) : null}
              </article>

              {!compact && phase.nextKey ? (
                <div className="abm-connector" aria-hidden="true">
                  <span className="abm-connector__line" />
                  <span className="abm-connector__label">{phase.relationshipToNext}</span>
                </div>
              ) : null}
            </div>
          );
        })}

        {!compact ? (
          <>
            <div className="abm-connector" aria-hidden="true">
              <span className="abm-connector__line" />
              <span className="abm-connector__label">lock in continuous improvement</span>
            </div>
            <div className="abm-end abm-end--outcome">
              <span className="abm-end__icon">
                <MethodologyIcon name="loop" size={18} />
              </span>
              <span className="abm-end__label">Done</span>
              <span className="abm-end__text">
                A governed, measured People Architecture that keeps improving — the method behind every stage.
              </span>
            </div>
          </>
        ) : null}
      </div>

      {showLegend ? (
        <div className="abm-legend" aria-label="Legend">
          <span className="abm-legend__title">Reading the map</span>
          <span className="abm-legend__item abm-legend__item--start">
            <span className="abm-legend__swatch" /> Start here
          </span>
          <span className="abm-legend__item">
            <span className="mm-legend-action" aria-hidden="true">1</span> Action — what the team does
          </span>
          <span className="abm-legend__item">
            <span className="abm-chip abm-chip--input abm-chip--demo">Input</span> What you need
          </span>
          <span className="abm-legend__item">
            <span className="abm-chip abm-chip--decision abm-chip--demo">Decision</span> A choice to make
          </span>
          <span className="abm-legend__item">
            <span className="abm-chip abm-chip--output abm-chip--demo">Output</span> What you produce
          </span>
          <span className="abm-legend__item abm-legend__item--done">
            <span className="abm-legend__swatch" /> Done — the outcome
          </span>
        </div>
      ) : null}
    </div>
  );
}

// Map a methodology phase to its phase icon. Kept as a small lookup on the
// data layer so the component stays declarative.
function phaseIconName(key: string): string {
  const ICONS: Record<string, string> = {
    DISCOVER: 'target',
    DIAGNOSE: 'search',
    DESIGN: 'layers',
    VALIDATE: 'check',
    IMPLEMENT: 'rocket',
    ADOPT: 'users',
    GOVERN: 'shield',
    IMPROVE: 'loop',
  };
  return ICONS[key] ?? 'target';
}
