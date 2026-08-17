import { Badge } from '../../ui/Badge';
import type { Framework } from '../../../data/frameworks';

const FLAG_VARIANT: Record<Framework['flag'], 'warning' | 'success' | 'accent'> = {
  PROPRIETARY: 'warning',
  OPEN: 'success',
  SYNTHESIS: 'accent',
};

interface FrameworkCardProps {
  framework: Framework;
  onOpen: (id: string) => void;
}

export function FrameworkCard({ framework, onOpen }: FrameworkCardProps) {
  return (
    <article className="fw-card card card--flat">
      <div className="fw-card__head">
        <div className="fw-card__titles">
          <span className="card__eyebrow">{framework.category}</span>
          <h3 className="fw-card__title">{framework.name}</h3>
        </div>
        <Badge variant={FLAG_VARIANT[framework.flag]} title={framework.license}>
          {framework.flag}
        </Badge>
      </div>

      <p className="fw-card__note">{framework.note}</p>

      <dl className="fw-card__facts">
        <div>
          <dt>Purpose</dt>
          <dd>{framework.purpose}</dd>
        </div>
        <div>
          <dt>When to use</dt>
          <dd>{framework.usage}</dd>
        </div>
      </dl>

      <div className="fw-card__actions">
        <button
          type="button"
          className="btn btn--primary btn--sm"
          onClick={() => onOpen(framework.id)}
        >
          Open framework
        </button>
      </div>
    </article>
  );
}
