import type { ReactNode } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { Concept } from '../../data/concepts';

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="concept__field">
      <div className="concept__label">{label}</div>
      {children}
    </div>
  );
}

export function ConceptCard({ concept }: { concept: Concept }) {
  return (
    <Card padded className="concept">
      <div className="concept__head">
        <h4 className="concept__term">{concept.term}</h4>
        <p className="muted small">{concept.short}</p>
      </div>

      <div className="concept__grid">
        <Section label="What is it?">
          <p className="concept__text">{concept.what}</p>
        </Section>
        <Section label="Why does it matter?">
          <p className="concept__text">{concept.why}</p>
        </Section>
        <Section label="When is it used?">
          <p className="concept__text">{concept.when}</p>
        </Section>
        <Section label="What does the output look like?">
          <p className="concept__text">{concept.output}</p>
        </Section>
      </div>

      <div className="concept__grid">
        <Section label="Required inputs">
          <ul className="concept__list">
            {concept.inputs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
        <Section label="How is it created?">
          <ol className="concept__list concept__list--numbered">
            {concept.how.map((item, i) => (
              <li key={item}>
                <span className="concept__num">{i + 1}</span> {item}
              </li>
            ))}
          </ol>
        </Section>
      </div>

      <div className="concept__grid">
        <Section label="Who uses it?">
          <div className="concept__chips">
            {concept.who.map((w) => (
              <Badge key={w} variant="neutral">
                {w}
              </Badge>
            ))}
          </div>
        </Section>
        <Section label="What decisions does it support?">
          <ul className="concept__list">
            {concept.decisions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      </div>

      <Section label="What does it enable next?">
        <p className="concept__text concept__next">{concept.enablesNext}</p>
      </Section>

      <Section label="Common mistakes to avoid">
        <ul className="concept__list concept__list--mistakes">
          {concept.mistakes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    </Card>
  );
}
