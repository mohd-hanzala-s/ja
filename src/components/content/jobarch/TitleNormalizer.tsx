import { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { TITLE_NORMALIZATIONS, readDraft } from '../../../data/job-architecture';

export function TitleNormalizer({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [results, setResults] = useState<{ original: string; normalized: string }[]>([]);
  const [finished, setFinished] = useState(false);

  const item = TITLE_NORMALIZATIONS[index];
  const answered = selected !== null;
  const isLast = index === TITLE_NORMALIZATIONS.length - 1;

  function choose(i: number) {
    if (answered) return;
    setSelected(i);
    if (item.options[i] === item.normalized) setCorrect((c) => c + 1);
    setResults((prev) => [...prev, { original: item.original, normalized: item.options[i] }]);
  }

  function next() {
    if (isLast) setFinished(true);
    else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  }

  function save() {
    const draft = readDraft(progress[moduleId]?.data);
    recordData(moduleId, { ...draft, titleNormalizations: results });
    setFinished(true);
  }

  if (finished) {
    return (
      <Card padded className="assess-summary">
        <span className="eyebrow">Title normalization</span>
        <h3>
          Normalized {correct} of {TITLE_NORMALIZATIONS.length} titles correctly
        </h3>
        <p className="muted small">
          The normalized titles are saved to your Job Architecture draft. One job, one standardized title —
          the foundation of the spine.
        </p>
        <Button
          onClick={() => {
            setIndex(0);
            setSelected(null);
            setCorrect(0);
            setResults([]);
            setFinished(false);
          }}
        >
          Retry
        </Button>
      </Card>
    );
  }

  return (
    <div>
      <div className="da__progress small muted">
        Title {index + 1} of {TITLE_NORMALIZATIONS.length}
      </div>
      <Card padded>
        <p className="da__prompt">Normalize this messy title from the inventory:</p>
        <div className="normalizer__original">
          <span className="small muted">Found in the inventory</span>
          <span className="normalizer__title">{item.original}</span>
        </div>

        <div className="da__options">
          {item.options.map((opt, i) => {
            const cls = [
              'da__option',
              answered && opt === item.normalized ? 'da__option--correct' : '',
              answered && opt !== item.normalized && selected === i ? 'da__option--wrong' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button key={opt} type="button" className={cls} onClick={() => choose(i)} disabled={answered}>
                <span>{opt}</span>
                {answered && opt === item.normalized ? <CheckIcon size={16} /> : null}
              </button>
            );
          })}
        </div>

        {answered ? (
          <div className="da__feedback">
            {item.options[selected as number] === item.normalized
              ? 'Correct — this matches the naming convention.'
              : `Not quite — the standardized title is “${item.normalized}”.`}
          </div>
        ) : null}

        <div className="da__nav">
          <span className="small muted">{correct} correct so far</span>
          {isLast ? (
            <Button size="sm" onClick={save} disabled={!answered}>
              Save to my architecture
            </Button>
          ) : (
            <Button size="sm" onClick={next} disabled={!answered}>
              Next
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
