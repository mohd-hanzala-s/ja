import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Modal } from '../components/ui/Modal';
import { ArrowRightIcon } from '../components/ui/Icon';
import { useProgress } from '../context/ProgressContext';
import { STAGES, getStageStatus } from '../data/stages';
import { INDEX_SIZE } from '../lib/search';
import type { StageStatus } from '../data/types';

const STATUS_BADGE: Record<StageStatus, { variant: 'neutral' | 'primary' | 'info' | 'success'; label: string }> = {
  locked: { variant: 'neutral', label: 'Locked' },
  available: { variant: 'primary', label: 'Available' },
  'in-progress': { variant: 'info', label: 'In progress' },
  completed: { variant: 'success', label: 'Completed' },
};

export function DashboardPage() {
  const { progress, overallPercent, completedCount, totalModules, nextStage, resetAll } =
    useProgress();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const scored = STAGES.filter((s) => progress[s.id]?.score);

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">Dashboard</span>
        <h1>Your progress</h1>
        <p className="lede">Track your path through the academy, stage by stage.</p>
      </div>

      <div className="container section">
        <div className="stat-grid">
          <Card className="stat-card" padded>
            <div className="stat-card__value">{overallPercent}%</div>
            <div className="stat-card__label">Overall completion</div>
          </Card>
          <Card className="stat-card" padded>
            <div className="stat-card__value">{completedCount}</div>
            <div className="stat-card__label">Stages completed</div>
          </Card>
          <Card className="stat-card" padded>
            <div className="stat-card__value">{totalModules}</div>
            <div className="stat-card__label">Total stages</div>
          </Card>
          <Card className="stat-card" padded>
            <div className="stat-card__value">{INDEX_SIZE}</div>
            <div className="stat-card__label">Searchable entries</div>
          </Card>
        </div>

        <Card className="next-stage" padded style={{ marginTop: 24 }}>
          {nextStage ? (
            <>
              <div>
                <span className="eyebrow">Next recommended stage</span>
                <h2 className="next-stage__title">
                  {String(nextStage.number).padStart(2, '0')} · {nextStage.title}
                </h2>
                <p className="muted small" style={{ maxWidth: '60ch' }}>
                  {nextStage.description}
                </p>
              </div>
              <div className="next-stage__meta">
                <Badge variant="info">{nextStage.effort} estimated</Badge>
                <Link to={`/journey/${nextStage.id}`} className="btn btn--primary">
                  Continue learning
                  <ArrowRightIcon size={16} />
                </Link>
              </div>
            </>
          ) : (
            <div className="next-stage__done">
              <h2>All stages complete</h2>
              <p className="muted small">You have finished the entire curriculum. Nice work.</p>
            </div>
          )}
        </Card>

        <div className="dashboard-grid" style={{ marginTop: 24 }}>
          <Card padded>
            <div className="card__header">
              <div>
                <div className="card__eyebrow">Stages</div>
                <div className="card__title">Completion by stage</div>
              </div>
            </div>
            <div className="topic-list">
              {STAGES.map((s) => {
                const p = progress[s.id];
                const status = getStageStatus(s, progress);
                const badge = STATUS_BADGE[status];
                return (
                  <div key={s.id} className="topic-row">
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 500 }}>
                        {s.title}
                        <span className="small muted" style={{ marginLeft: 8 }}>
                          {s.effort}
                        </span>
                      </div>
                      <div className="small muted">
                        Stage {s.number} · <Badge variant={badge.variant}>{badge.label}</Badge>
                      </div>
                    </div>
                    <div style={{ width: 180 }}>
                      <ProgressBar
                        value={p?.progress ?? 0}
                        showValue={Boolean(p)}
                        success={Boolean(p?.completed)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <div className="stack">
            <Card padded>
              <div className="card__eyebrow">Actions</div>
              <div className="card__title" style={{ marginBottom: 12 }}>
                Keep going
              </div>
              <div className="stack">
                <Link to="/journey" className="btn btn--primary btn--block">
                  Open the learning journey
                </Link>
                <Link to="/architecture" className="btn btn--secondary btn--block">
                  View the architecture map
                </Link>
                <Button variant="danger" block onClick={() => setConfirmOpen(true)}>
                  Reset all progress
                </Button>
              </div>
            </Card>

            <Card padded>
              <div className="card__eyebrow">Knowledge checks</div>
              <div className="card__title" style={{ marginBottom: 12 }}>
                Quiz scores
              </div>
              {scored.length === 0 ? (
                <p className="muted small">No knowledge checks completed yet.</p>
              ) : (
                <div className="stack">
                  {scored.map((s) => {
                    const sc = progress[s.id].score!;
                    return (
                      <div key={s.id} className="topic-row">
                        <div>
                          <div style={{ fontWeight: 500 }}>{s.title}</div>
                          <div className="small muted">
                            {sc.correct} of {sc.total} correct
                          </div>
                        </div>
                        <Badge variant={sc.pct >= 80 ? 'success' : 'info'}>{sc.pct}%</Badge>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Reset all progress?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                resetAll();
                setConfirmOpen(false);
              }}
            >
              Reset everything
            </Button>
          </>
        }
      >
        <p>
          This clears all saved stage completion across the academy. This cannot be undone.
        </p>
      </Modal>
    </>
  );
}
