import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ArrowRightIcon, CheckIcon } from '../ui/Icon';
import { useProgress } from '../../context/ProgressContext';
import { STAGES, getStage, getStageStatus } from '../../data/stages';
import { JOURNEY_PHASES } from '../../data/phases';
import type { Stage, StageStatus } from '../../data/types';

const STATUS_BADGE: Record<
  StageStatus,
  { variant: 'neutral' | 'primary' | 'info' | 'success'; label: string }
> = {
  locked: { variant: 'neutral', label: 'Locked' },
  available: { variant: 'primary', label: 'Available' },
  'in-progress': { variant: 'info', label: 'In progress' },
  completed: { variant: 'success', label: 'Completed' },
};

function prerequisiteLabel(stage: Stage): string {
  if (stage.prerequisite === null) return 'None — start here';
  const prereq = getStage(stage.prerequisite);
  return prereq ? prereq.title : 'Previous stage';
}

interface JourneyMapProps {
  highlightId?: string | null;
}

export function JourneyMap({ highlightId }: JourneyMapProps) {
  const { progress, reset } = useProgress();
  const highlightRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (highlightId && highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightId]);

  const nextStage = STAGES.find(
    (s) => getStageStatus(s, progress) === 'available' || getStageStatus(s, progress) === 'in-progress'
  );

  return (
    <div className="jm" role="list" aria-label="The learning journey, grouped into seven phases">
      <div className="jm__rail" aria-hidden="true" />
      <div className="jm__phases">
        {JOURNEY_PHASES.map((phase, pi) => {
          const stages = phase.stageIds
            .map((sid) => getStage(sid))
            .filter((s): s is Stage => Boolean(s));
          const completed = stages.filter((s) => getStageStatus(s, progress) === 'completed').length;
          const pct = Math.round((completed / stages.length) * 100);
          return (
            <section key={phase.id} className={`jm-phase jm-phase--${pi}`}>
              <div className="jm-phase__head">
                <span className="jm-phase__marker" aria-hidden="true">
                  {String(pi + 1).padStart(2, '0')}
                </span>
                <div className="jm-phase__meta">
                  <h3 className="jm-phase__name">{phase.name}</h3>
                  <p className="jm-phase__blurb">{phase.blurb}</p>
                </div>
                <div className="jm-phase__progress">
                  <span className="jm-phase__progress-label">
                    {completed}/{stages.length}
                  </span>
                  <span className="jm-phase__track" aria-hidden="true">
                    <span className="jm-phase__fill" style={{ width: `${pct}%` }} />
                  </span>
                </div>
              </div>

              <ol className="jm-phase__stages">
                {stages.map((stage) => {
                  const status = getStageStatus(stage, progress);
                  const badge = STATUS_BADGE[status];
                  const isNext = nextStage?.id === stage.id;
                  const isHighlighted = stage.id === highlightId;
                  return (
                    <li
                      key={stage.id}
                      ref={isHighlighted ? highlightRef : undefined}
                      className={[
                        'jm-stage',
                        `jm-stage--${status}`,
                        isNext ? 'jm-stage--next' : '',
                        isHighlighted ? 'jm-stage--highlight' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      <div className="jm-stage__rail">
                        <span className="jm-stage__dot" aria-hidden="true">
                          {status === 'completed' ? <CheckIcon size={13} /> : String(stage.number)}
                        </span>
                      </div>

                      <div className="jm-stage__body">
                        <div className="jm-stage__top">
                          <div className="jm-stage__titles">
                            <span className="jm-stage__eyebrow">Stage {stage.number}</span>
                            {status === 'locked' ? (
                              <h4 className="jm-stage__title jm-stage__title--locked">{stage.title}</h4>
                            ) : (
                              <Link to={`/journey/${stage.id}`} className="jm-stage__title">
                                {stage.title}
                              </Link>
                            )}
                          </div>
                          <div className="jm-stage__badges">
                            {isNext ? <Badge variant="info">Next</Badge> : null}
                            <Badge variant={badge.variant}>{badge.label}</Badge>
                          </div>
                        </div>

                        <p className="jm-stage__desc">{stage.description}</p>

                        <div className="jm-stage__meta">
                          <span className="jm-stage__meta-item">
                            <strong>Effort</strong> {stage.effort}
                          </span>
                          <span className="jm-stage__meta-item">
                            <strong>Prerequisite</strong> {prerequisiteLabel(stage)}
                          </span>
                        </div>

                        {status === 'locked' ? (
                          <p className="jm-stage__lock">
                            Complete “{prerequisiteLabel(stage)}” to unlock this stage.
                          </p>
                        ) : (
                          <div className="jm-stage__actions">
                            <Link to={`/journey/${stage.id}`} className="btn btn--primary btn--sm">
                              {status === 'completed' ? 'Review stage' : 'Open stage'}
                              <ArrowRightIcon size={14} />
                            </Link>
                            {status === 'completed' ? (
                              <Button variant="ghost" size="sm" onClick={() => reset(stage.id)}>
                                Mark incomplete
                              </Button>
                            ) : null}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
