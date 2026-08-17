import { Link } from 'react-router-dom';
import { Modal } from '../../ui/Modal';
import { Badge } from '../../ui/Badge';
import { getFramework, type Framework } from '../../../data/frameworks';
import { getTool } from '../../../data/tools';
import { TOPICS } from '../../../data/topics';

const FLAG_VARIANT: Record<Framework['flag'], 'warning' | 'success' | 'accent'> = {
  PROPRIETARY: 'warning',
  OPEN: 'success',
  SYNTHESIS: 'accent',
};

function ListBlock({
  title,
  items,
  ordered,
}: {
  title: string;
  items: string[];
  ordered?: boolean;
}) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <section className="fw-detail__section">
      <h3 className="fw-detail__section-title">{title}</h3>
      <List className={`fw-detail__list${ordered ? ' fw-detail__list--ordered' : ''}`}>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </List>
    </section>
  );
}

interface FrameworkDetailModalProps {
  framework: Framework;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function FrameworkDetailModal({ framework, onClose, onNavigate }: FrameworkDetailModalProps) {
  const relatedFrameworks = framework.related
    .map((id) => getFramework(id))
    .filter((f): f is Framework => Boolean(f));
  const relatedTools = framework.relatedTools
    .map((id) => getTool(id))
    .filter((t): t is NonNullable<ReturnType<typeof getTool>> => Boolean(t));
  const relatedTopics = TOPICS.filter((t) => framework.relatedTopics.includes(t.id));

  return (
    <Modal open onClose={onClose} title={framework.name}>
      <div className="fw-detail">
        <div className="fw-detail__meta">
          <Badge variant={FLAG_VARIANT[framework.flag]}>{framework.flag}</Badge>
          <Badge variant="neutral">{framework.license}</Badge>
          <Badge variant="info">{framework.category}</Badge>
        </div>

        <section className="fw-detail__section">
          <h3 className="fw-detail__section-title">Overview</h3>
          {framework.content.overview.map((p, i) => (
            <p key={i} className="fw-detail__paragraph">
              {p}
            </p>
          ))}
        </section>

        <ListBlock title="Components" items={framework.content.components} />
        <ListBlock title="How it works" items={framework.content.howItWorks} ordered />

        <section className="fw-detail__section fw-detail__section--example">
          <h3 className="fw-detail__section-title">Example</h3>
          <p className="fw-detail__paragraph">{framework.content.example}</p>
        </section>

        <section className="fw-detail__section">
          <h3 className="fw-detail__section-title">Application</h3>
          <p className="fw-detail__paragraph">{framework.content.application}</p>
        </section>

        {relatedFrameworks.length > 0 || relatedTools.length > 0 || relatedTopics.length > 0 ? (
          <section className="fw-detail__section">
            <h3 className="fw-detail__section-title">Related content</h3>

            {relatedFrameworks.length > 0 ? (
              <div className="fw-related-group">
                <span className="fw-related-label">Frameworks</span>
                <div className="node-chips">
                  {relatedFrameworks.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className="pill is-active"
                      onClick={() => onNavigate(f.id)}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {relatedTools.length > 0 ? (
              <div className="fw-related-group">
                <span className="fw-related-label">Tools &amp; templates</span>
                <div className="node-chips">
                  {relatedTools.map((t) => (
                    <Link key={t.id} to={`/tools?tool=${t.id}`} className="pill">
                      {t.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {relatedTopics.length > 0 ? (
              <div className="fw-related-group">
                <span className="fw-related-label">Architecture map</span>
                <div className="node-chips">
                  {relatedTopics.map((t) => (
                    <Link key={t.id} to={`/architecture?node=${t.id}`} className="pill">
                      {t.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </section>
        ) : null}
      </div>
    </Modal>
  );
}
