import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { FICTIONAL_ORG, type OrgGroup } from '../../data/organization';

const GROUP_ORDER: OrgGroup[] = ['Business & Product', 'Customer', 'Corporate'];

export function OrganizationBrief() {
  const functionsByGroup = GROUP_ORDER.map((group) => ({
    group,
    functions: FICTIONAL_ORG.functions.filter((f) => f.group === group),
  }));

  return (
    <div className="org-brief">
      <Card padded>
        <div className="org-brief__head">
          <div>
            <span className="eyebrow">The canonical organization</span>
            <h3 className="org-brief__name">{FICTIONAL_ORG.name}</h3>
          </div>
          <Badge variant="primary">{FICTIONAL_ORG.sector}</Badge>
        </div>
        <p className="muted small">
          Founded {FICTIONAL_ORG.founded} · {FICTIONAL_ORG.size} · {FICTIONAL_ORG.headquarters}
        </p>

        <div className="org-brief__grid">
          <div>
            <h4 className="org-brief__label">Business model</h4>
            <p className="muted small">{FICTIONAL_ORG.businessModel}</p>
          </div>
          <div>
            <h4 className="org-brief__label">Delivery model</h4>
            <p className="muted small">{FICTIONAL_ORG.deliveryModel}</p>
          </div>
          <div>
            <h4 className="org-brief__label">Revenue streams</h4>
            <ul className="org-brief__list">
              {FICTIONAL_ORG.revenueStreams.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="org-brief__label">Customer segments</h4>
            <ul className="org-brief__list">
              {FICTIONAL_ORG.customerSegments.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="org-brief__label">Product lines</h4>
            <ul className="org-brief__list">
              {FICTIONAL_ORG.productLines.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="org-brief__label">Geography</h4>
            <p className="muted small">{FICTIONAL_ORG.geography.join(', ')}</p>
          </div>
        </div>

        <div className="org-brief__grid">
          <div>
            <h4 className="org-brief__label">Strategic priorities</h4>
            <ul className="org-brief__list">
              {FICTIONAL_ORG.strategicPriorities.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="org-brief__label">Future capabilities</h4>
            <ul className="org-brief__list">
              {FICTIONAL_ORG.futureCapabilities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      <div className="org-brief__functions">
        {functionsByGroup.map(({ group, functions }) => (
          <Card key={group} padded flat>
            <div className="org-brief__group-head">
              <span className="eyebrow">{group}</span>
              <span className="small muted">{functions.length} functions</span>
            </div>
            <div className="org-brief__func-grid">
              {functions.map((f) => (
                <div key={f.id} className="org-brief__func">
                  <div className="org-brief__func-name">{f.name}</div>
                  <div className="small muted">{f.purpose}</div>
                  <div className="org-brief__func-teams">
                    {f.exampleTeams.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
