import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { useProgress } from '../../../context/ProgressContext';
import { TAXONOMY_OPTIONS, readSkillsDraft } from '../../../data/skills';

const OWNER_OPTIONS = [
  'People / HR team',
  'Centralized Skills Council',
  'Data & Analytics',
  'Learning & Development',
  'No owner yet',
];

export function TaxonomyStrategyBuilder({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();
  const existing = readSkillsDraft(progress[moduleId]?.data);

  const [selected, setSelected] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const o of TAXONOMY_OPTIONS) init[o.id] = existing.strategy.includes(o.id);
    return init;
  });
  const [owner, setOwner] = useState<string>(existing.governanceOwner || '');
  const [saved, setSaved] = useState(false);

  const chosenCount = TAXONOMY_OPTIONS.filter((o) => selected[o.id]).length;
  const recommendedCount = TAXONOMY_OPTIONS.filter((o) => o.recommended && selected[o.id]).length;

  function toggle(id: string) {
    setSelected((s) => ({ ...s, [id]: !s[id] }));
    setSaved(false);
  }

  function save() {
    const strategy = TAXONOMY_OPTIONS.filter((o) => selected[o.id]).map((o) => o.id);
    recordData(moduleId, { strategy, governanceOwner: owner });
    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Choose how RegulaTech should build its skills taxonomy. Prefer adapting open standards over
          inventing a bespoke vocabulary — it is faster, cheaper, and keeps the taxonomy interoperable.
        </p>

        <div className="tax-strategy">
          {TAXONOMY_OPTIONS.map((o) => {
            const isSelected = !!selected[o.id];
            return (
              <button
                key={o.id}
                type="button"
                className={['tax-strategy__option', isSelected ? 'is-selected' : '']
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => toggle(o.id)}
                aria-pressed={isSelected}
              >
                <span className="tax-strategy__label">{o.label}</span>
                <span className="tax-strategy__detail">{o.detail}</span>
                {o.recommended ? <Badge variant="info">Recommended</Badge> : null}
              </button>
            );
          })}
        </div>

        <div className="je-section">
          <span className="eyebrow">Governance owner</span>
          <p className="small muted" style={{ marginTop: 4 }}>
            A taxonomy without an owner drifts out of date. Who should keep it current?
          </p>
          <div className="row" style={{ flexWrap: 'wrap', marginTop: 8 }}>
            {OWNER_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`pill ${owner === opt ? 'is-active' : ''}`.trim()}
                onClick={() => {
                  setOwner(opt);
                  setSaved(false);
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {chosenCount > 0 ? (
          <div className="example-box" style={{ marginTop: 16 }}>
            <span className="eyebrow">Your selection</span>
            <p className="small">
              {recommendedCount === 4
                ? 'You selected the full recommended combination: an open responsibility spine, a market-derived vocabulary, an interoperability mapping, and an adopt-don’t-invent stance.'
                : `You selected ${chosenCount} option${chosenCount === 1 ? '' : 's'} (${recommendedCount} of the recommended set). A pragmatic taxonomy usually combines a responsibility spine, a market vocabulary, and an interoperability mapping.`}
            </p>
          </div>
        ) : null}

        <div className="da__nav">
          <span className="small muted">{chosenCount} option{chosenCount === 1 ? '' : 's'} selected</span>
          {saved ? (
            <Badge variant="success">Taxonomy strategy saved</Badge>
          ) : (
            <Button size="sm" onClick={save} disabled={chosenCount === 0 && !owner}>
              Save strategy
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
