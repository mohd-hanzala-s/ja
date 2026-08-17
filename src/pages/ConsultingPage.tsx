import { Link, useSearchParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { MethodologyMap } from '../components/diagram/MethodologyMap';
import { ExecRewrite } from '../components/content/ExecRewrite';
import {
  EXEC_PRINCIPLES,
  WORKSHOP_AGENDAS,
  STAKEHOLDER_QUESTIONS,
} from '../data/consulting-playbook';

export function ConsultingPage() {
  const [params, setParams] = useSearchParams();
  const expandedPhaseKey = params.get('phase');

  function togglePhase(key: string) {
    const next = expandedPhaseKey === key ? null : key;
    setParams(next ? { phase: next } : {}, { replace: true });
  }

  function expandPhase(key: string) {
    if (expandedPhaseKey !== key) {
      setParams({ phase: key }, { replace: true });
    }
  }

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">Consulting Playbook</span>
        <h1>DISCOVER → DIAGNOSE → DESIGN → VALIDATE → IMPLEMENT → ADOPT → GOVERN → IMPROVE</h1>
        <p className="lede">
          The disciplined methodology behind every engagement in the academy — how a practitioner
          moves from understanding the business to a governed, continuously improving architecture.
        </p>
      </div>

      <div className="container section">
        <Card padded>
          <div className="section-head">
            <span className="eyebrow">Consulting methodology</span>
            <h2 className="section-title">The method behind every stage</h2>
            <p className="section-sub">
              Open any phase to see why it exists, who should be in the room, the workshop agenda, the
              key decision, and what it produces. Use the pills above the map to jump straight to a
              phase, or walk the loop top to bottom.
            </p>
          </div>
          <MethodologyMap
            expandedPhaseKey={expandedPhaseKey}
            onTogglePhase={togglePhase}
            onExpandPhase={expandPhase}
            showLegend
          />
        </Card>

        <Card padded style={{ marginTop: 24 }}>
          <span className="eyebrow">Executive communication</span>
          <h2 className="section-title">Lead with the decision, not the framework</h2>
          <p className="muted small" style={{ marginTop: 4 }}>
            Executives buy decisions and outcomes. Here is how a practitioner translates architecture work
            into the language of the boardroom.
          </p>
          <div className="grid grid--3" style={{ marginTop: 12 }}>
            {EXEC_PRINCIPLES.map((p) => (
              <div key={p.title} className="card card--flat" style={{ padding: 16 }}>
                <h3 style={{ margin: '0 0 8px' }}>{p.title}</h3>
                <p className="muted small">{p.detail}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card padded style={{ marginTop: 24 }}>
          <span className="eyebrow">Practice — the executive rewrite</span>
          <h2 className="section-title">Turn jargon into a decision</h2>
          <ExecRewrite />
        </Card>

        <Card padded style={{ marginTop: 24 }}>
          <span className="eyebrow">Workshop agendas</span>
          <h2 className="section-title">Who is in the room, and why</h2>
          <p className="muted small" style={{ marginTop: 4 }}>
            Each phase has a workshop with an objective, the right attendees, and a set of agenda items
            that end in a concrete output. These are the same details surfaced on the map above.
          </p>
          <div className="stack" style={{ marginTop: 12 }}>
            {WORKSHOP_AGENDAS.map((w, i) => (
              <div key={w.phase} className="card card--flat" style={{ padding: 16 }}>
                <div className="steps-list__title">
                  {String(i + 1).padStart(2, '0')} · {w.phase} — {w.objective}
                </div>
                <div className="small muted" style={{ margin: '6px 0' }}>
                  <strong>Attendees:</strong> {w.attendees}
                </div>
                <ul className="concept__list">
                  {w.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <div className="small muted" style={{ marginTop: 6 }}>
                  <strong>Output:</strong> {w.output}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card padded style={{ marginTop: 24 }}>
          <span className="eyebrow">Stakeholder question banks</span>
          <h2 className="section-title">Anticipate every perspective</h2>
          <p className="muted small" style={{ marginTop: 4 }}>
            Prepare interviews and objections by asking the questions each stakeholder will ask of your
            architecture — before they do.
          </p>
          <div className="grid grid--3" style={{ marginTop: 12 }}>
            {STAKEHOLDER_QUESTIONS.map((s) => (
              <div key={s.stakeholder} className="card card--flat" style={{ padding: 16 }}>
                <h3 style={{ margin: '0 0 4px' }}>{s.stakeholder}</h3>
                <p className="muted small" style={{ margin: '0 0 8px' }}>
                  {s.focus}
                </p>
                <ul className="concept__list">
                  {s.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>

        <div className="center" style={{ marginTop: 32 }}>
          <Link to="/journey/toolkit" className="btn btn--secondary">
            Study the consulting toolkit
          </Link>
        </div>
      </div>
    </>
  );
}
