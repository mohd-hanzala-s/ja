import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { MethodologyMap } from '../components/diagram/MethodologyMap';

const SEGMENTS = [
  {
    title: 'Business & Product',
    parts: ['Regulatory Reporting', 'Banking Technology', 'Enterprise SaaS', 'Product', 'Engineering', 'Data & Analytics'],
  },
  {
    title: 'Customer',
    parts: ['Sales', 'Pre-Sales', 'Consulting', 'Implementation', 'Customer Success', 'Support'],
  },
  {
    title: 'Corporate',
    parts: ['Finance', 'HR', 'Legal', 'Marketing', 'Operations', 'Procurement'],
  },
];

export function SimulationPage() {
  const [expandedPhaseKey, setExpandedPhaseKey] = useState<string | null>(null);

  function togglePhase(key: string) {
    setExpandedPhaseKey((prev) => (prev === key ? null : key));
  }

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">Case Simulation</span>
        <h1>Transform a real organization</h1>
        <p className="lede">
          Apply every framework to one realistic, growing RegTech/SaaS organization. You will
          progressively design and govern its People Architecture end to end — the same company
          throughout the academy.
        </p>
      </div>

      <div className="container section">
        <div className="grid grid--3">
          {SEGMENTS.map((s) => (
            <Card key={s.title} padded>
              <span className="eyebrow">{s.title}</span>
              <h3 style={{ margin: '8px 0 12px' }}>{s.title}</h3>
              <div className="row" style={{ flexWrap: 'wrap' }}>
                {s.parts.map((p) => (
                  <Badge key={p} variant="neutral">
                    {p}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <Card padded style={{ marginTop: 24 }}>
          <div className="section-head">
            <span className="eyebrow">How the case runs</span>
            <h2 className="section-title">DISCOVER → IMPROVE</h2>
            <p className="section-sub">
              The case simulation follows the consulting methodology, running RegulaTech end to end —
              one key decision at each phase, then the full architecture spine to governance.
            </p>
          </div>
          <MethodologyMap
            compact
            expandedPhaseKey={expandedPhaseKey}
            onTogglePhase={togglePhase}
          />
        </Card>

        <div className="center" style={{ marginTop: 32, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/journey/case-simulation" className="btn btn--primary">
            Run the case simulation
          </Link>
          <Link to="/consulting" className="btn btn--secondary">
            Read the consulting playbook
          </Link>
        </div>
      </div>
    </>
  );
}
