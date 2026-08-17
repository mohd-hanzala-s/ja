import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useProgress } from '../../../context/ProgressContext';
import { CAPABILITY_TYPES, type CapabilityType } from '../../../data/capability';

const STRATEGIC_MOVES = [
  'Expand into APAC markets',
  'Launch real-time regulatory reporting',
  'Halve time-to-value for new clients',
  'Introduce AI-assisted rule interpretation',
  'Move upmarket into tier-1 banks',
];

function splitLines(text: string): string[] {
  return text
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function CapabilityBuilder({ moduleId }: { moduleId: string }) {
  const { recordData } = useProgress();
  const [outcome, setOutcome] = useState<string>(STRATEGIC_MOVES[0]);
  const [name, setName] = useState('');
  const [type, setType] = useState<CapabilityType>('Core');
  const [people, setPeople] = useState('');
  const [process, setProcess] = useState('');
  const [technology, setTechnology] = useState('');
  const [saved, setSaved] = useState(false);

  function save() {
    if (!name.trim()) return;
    recordData(moduleId, {
      capabilities: [
        {
          name: name.trim(),
          outcome,
          type,
          people: splitLines(people),
          process: splitLines(process),
          technology: splitLines(technology),
        },
      ],
    });
    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Decompose a strategic move into a capability. Pick the business outcome, name the capability that
          delivers it, classify it, and list its people, process, and technology components.
        </p>

        <div className="field" style={{ marginBottom: 16 }}>
          <label className="field__label" htmlFor="cap-outcome">
            Business outcome
          </label>
          <select
            id="cap-outcome"
            className="field__input"
            value={outcome}
            onChange={(e) => {
              setOutcome(e.target.value);
              setSaved(false);
            }}
          >
            {STRATEGIC_MOVES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="field-row">
          <div className="field">
            <label className="field__label" htmlFor="cap-name">
              Capability name
            </label>
            <input
              id="cap-name"
              className="field__input"
              placeholder="e.g., APAC Regulatory Coverage"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSaved(false);
              }}
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="cap-type">
              Type
            </label>
            <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
              {CAPABILITY_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`pill ${type === t ? 'is-active' : ''}`.trim()}
                  onClick={() => {
                    setType(t);
                    setSaved(false);
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="field-row" style={{ marginTop: 16 }}>
          <div className="field">
            <label className="field__label" htmlFor="cap-people">
              People (one per line)
            </label>
            <textarea
              id="cap-people"
              className="field__input"
              rows={3}
              placeholder={'Regulatory analysts\nLegal counsel'}
              value={people}
              onChange={(e) => {
                setPeople(e.target.value);
                setSaved(false);
              }}
            />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="cap-process">
              Process (one per line)
            </label>
            <textarea
              id="cap-process"
              className="field__input"
              rows={3}
              placeholder={'Change scanning\nHorizon review'}
              value={process}
              onChange={(e) => {
                setProcess(e.target.value);
                setSaved(false);
              }}
            />
          </div>
        </div>

        <div className="field" style={{ marginTop: 16 }}>
          <label className="field__label" htmlFor="cap-tech">
            Technology (one per line)
          </label>
          <textarea
            id="cap-tech"
            className="field__input"
            rows={2}
            placeholder={'Regulatory news feeds\nChange-intake tooling'}
            value={technology}
            onChange={(e) => {
              setTechnology(e.target.value);
              setSaved(false);
            }}
          />
        </div>

        <div className="da__nav">
          <span className="small muted">
            {splitLines(people).length + splitLines(process).length + splitLines(technology).length} components
            listed
          </span>
          {saved ? (
            <Badge variant="success">Capability added to draft</Badge>
          ) : (
            <Button size="sm" onClick={save} disabled={!name.trim()}>
              Add capability
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
