import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDownIcon } from '../ui/Icon';
import { BUILD_PHASES } from '../../data/build-phases';
import { TOPICS } from '../../data/topics';
import { FRAMEWORKS } from '../../data/frameworks';
import { TOOLS } from '../../data/tools';
import { STAGES } from '../../data/stages';

interface ArchitectureMapProps {
  /** Which stage is currently expanded (progressive disclosure). */
  expandedPhaseId: string | null;
  onTogglePhase: (phaseId: string) => void;
  /** Topic selected in the detail panel. */
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string) => void;
  compact?: boolean;
}

function topicTitle(id: string): string {
  return TOPICS.find((t) => t.id === id)?.title ?? id;
}

function frameworkName(id: string): string {
  return FRAMEWORKS.find((f) => f.id === id)?.name ?? id;
}

function toolTitle(id: string): string {
  return TOOLS.find((t) => t.id === id)?.title ?? id;
}

/* ---- Small inline icon set for the journey stages ---- */
interface IconProps {
  size?: number;
}

function PhaseIcon({ name, size = 20 }: { name: string } & IconProps) {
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
    case 'clipboard':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="12" height="13" rx="2" />
          <path d="M8 3.5h4M8 2.8v1.4M12 2.8v1.4" />
          <path d="M7 9.5h6M7 12.5h6" />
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
    case 'users':
      return (
        <svg {...common}>
          <circle cx="7" cy="6.5" r="2.6" />
          <circle cx="13.5" cy="7.5" r="2" />
          <path d="M2.5 15.5c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4" />
          <path d="M12.5 12.2c2.2 0 4 1.2 4 3.3" />
        </svg>
      );
    case 'gauge':
      return (
        <svg {...common}>
          <path d="M3.5 12.5a6.5 6.5 0 0 1 13 0" />
          <path d="M10 12.5 13 8.5" />
          <circle cx="10" cy="12.5" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M10 2.8 16 5v4.5c0 3.8-2.6 6.5-6 7.7-3.4-1.2-6-3.9-6-7.7V5l6-2.2Z" />
          <path d="m7.2 10 1.8 1.8 3.8-3.8" />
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

/* ---- Info-type chips: INPUT / DECISION / OUTPUT are visually distinct ---- */
function InputChip({ label }: { label: string }) {
  return <span className="abm-chip abm-chip--input">{label}</span>;
}

function DecisionChip({ label }: { label: string }) {
  return <span className="abm-chip abm-chip--decision">{label}</span>;
}

function OutputChip({ label }: { label: string }) {
  return <span className="abm-chip abm-chip--output">{label}</span>;
}

export function ArchitectureMap({
  expandedPhaseId,
  onTogglePhase,
  selectedTopicId,
  onSelectTopic,
  compact = false,
}: ArchitectureMapProps) {
  // Visited stages power a subtle progress indicator. It is a session-level
  // nicety (reset on navigation), not a persisted completion state.
  const [visited, setVisited] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (expandedPhaseId) {
      setVisited((prev) => {
        if (prev.has(expandedPhaseId)) return prev;
        const next = new Set(prev);
        next.add(expandedPhaseId);
        return next;
      });
    }
  }, [expandedPhaseId]);

  const explored = visited.size;
  const pct = Math.round((explored / BUILD_PHASES.length) * 100);

  return (
    <div className="abm" aria-label="How to build a connected people architecture: eight stages from understanding the need to governing the finished system">
      {!compact ? (
        <div className="abm__track">
          <div className="abm__track-meta">
            <span className="abm__track-label">Build progress</span>
            <span className="abm__track-count">
              {explored} of {BUILD_PHASES.length} stages explored
            </span>
          </div>
          <div className="abm__track-bar" aria-hidden="true">
            <span className="abm__track-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      ) : null}

      <div className="abm__journey">
        {/* START anchor */}
        <div className="abm-end abm-end--start">
          <span className="abm-end__icon">
            <PhaseIcon name="target" size={18} />
          </span>
          <span className="abm-end__label">Start here</span>
          <span className="abm-end__text">You are going to build one connected People Architecture — step by step.</span>
        </div>

        <div className="abm-connector" aria-hidden="true">
          <span className="abm-connector__line" />
          <span className="abm-connector__label">start the build</span>
        </div>

        {/* The stages */}
        {BUILD_PHASES.map((phase, pi) => {
          const isOpen = expandedPhaseId === phase.id;
          const relatedStages = STAGES.filter((s) => s.topicIds.some((tid) => phase.topicIds.includes(tid)));

          return (
            <div className="abm-step" key={phase.id}>
              <article className={['abm-stage', `abm-stage--s${pi}`, isOpen ? 'abm-stage--open' : ''].filter(Boolean).join(' ')}>
                <button
                  type="button"
                  className="abm-stage__head"
                  onClick={() => onTogglePhase(phase.id)}
                  aria-expanded={isOpen}
                >
                  <span className="abm-stage__icon">
                    <PhaseIcon name={phase.icon} size={20} />
                  </span>
                  <span className="abm-stage__titles">
                    <span className="abm-stage__step">
                      Stage {pi + 1} of {BUILD_PHASES.length}
                    </span>
                    <span className="abm-stage__name">{phase.name}</span>
                    {!compact ? (
                      <span className="abm-stage__what">{phase.what}</span>
                    ) : null}
                  </span>
                  <span className="abm-stage__meta" aria-hidden="true">
                    <span className="abm-stage__output">
                      Produces: <strong>{phase.output}</strong>
                    </span>
                    <ChevronDownIcon size={18} />
                  </span>
                </button>

                {isOpen && !compact ? (
                  <div className="abm-stage__body">
                    <p className="abm-stage__why">
                      <span className="abm-stage__why-label">Why this matters — </span>
                      {phase.why}
                    </p>
                    <p className="abm-stage__done">
                      <span className="abm-stage__done-label">You know this stage is done when </span>
                      {phase.done}
                    </p>

                    <div className="abm-grid">
                      <section className="abm-block">
                        <h5 className="abm-block__label">Activities</h5>
                        <ol className="abm-actions">
                          {phase.activities.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ol>
                      </section>

                      <section className="abm-block">
                        <h5 className="abm-block__label">Decisions</h5>
                        <div className="abm-chips">
                          {phase.decisions.map((d) => (
                            <DecisionChip key={d} label={d} />
                          ))}
                        </div>
                      </section>
                    </div>

                    <div className="abm-grid">
                      <section className="abm-block">
                        <h5 className="abm-block__label">You need before starting</h5>
                        <div className="abm-chips">
                          {phase.inputs.map((i) => (
                            <InputChip key={i} label={i} />
                          ))}
                        </div>
                      </section>

                      <section className="abm-block">
                        <h5 className="abm-block__label">What you produce</h5>
                        <div className="abm-chips">
                          {phase.outputs.map((o) => (
                            <OutputChip key={o} label={o} />
                          ))}
                        </div>
                      </section>
                    </div>

                    <section className="abm-block">
                      <h5 className="abm-block__label">Topics covered in this stage</h5>
                      <div className="abm-topic-chips">
                        {phase.topicIds.map((tid) => (
                          <button
                            key={tid}
                            type="button"
                            className={['pill', selectedTopicId === tid ? 'is-active' : ''].filter(Boolean).join(' ')}
                            onClick={() => onSelectTopic(tid)}
                          >
                            {topicTitle(tid)}
                          </button>
                        ))}
                      </div>
                    </section>

                    <section className="abm-block abm-block--resources">
                      <h5 className="abm-block__label">Resources</h5>
                      <div className="abm-resources">
                        {phase.relatedFrameworks.length > 0 ? (
                          <div className="abm-resource">
                            <span className="abm-resource__type">Frameworks</span>
                            <div className="abm-resource__links">
                              {phase.relatedFrameworks.map((fid) => (
                                <Link key={fid} to={`/frameworks?f=${fid}`} className="abm-resource__link">
                                  {frameworkName(fid)}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : null}
                        {phase.relatedTools.length > 0 ? (
                          <div className="abm-resource">
                            <span className="abm-resource__type">Tools &amp; templates</span>
                            <div className="abm-resource__links">
                              {phase.relatedTools.map((tid) => (
                                <Link key={tid} to={`/tools?tool=${tid}`} className="abm-resource__link">
                                  {toolTitle(tid)}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : null}
                        {relatedStages.length > 0 ? (
                          <div className="abm-resource">
                            <span className="abm-resource__type">Learn more</span>
                            <div className="abm-resource__links">
                              {relatedStages.map((s) => (
                                <Link key={s.id} to={`/journey?stage=${s.id}`} className="abm-resource__link">
                                  {s.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </section>

                    <section className="abm-example">
                      <span className="abm-example__label">Example — the RegTech/SaaS organization</span>
                      <p>{phase.example}</p>
                    </section>
                  </div>
                ) : null}
              </article>

              {/* Connector to the next stage / outcome */}
              <div className="abm-connector" aria-hidden="true">
                <span className="abm-connector__line" />
                <span className="abm-connector__label">{phase.relationshipToNext}</span>
              </div>
            </div>
          );
        })}

        {/* OUTCOME anchor */}
        <div className="abm-end abm-end--outcome">
          <span className="abm-end__icon">
            <PhaseIcon name="shield" size={18} />
          </span>
          <span className="abm-end__label">Done</span>
          <span className="abm-end__text">One connected people architecture — where every decision traces back to strategy and keeps improving.</span>
        </div>
      </div>
    </div>
  );
}
