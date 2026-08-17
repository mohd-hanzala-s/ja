import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { SUB_FAMILY_EXERCISES, SUB_FAMILIES, readDraft } from '../../../data/job-architecture';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function SubFamilyBuilder({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [checked, setChecked] = useState(false);
  const [saved, setSaved] = useState(false);

  const exercise = SUB_FAMILY_EXERCISES[index];
  const options = useMemo(() => shuffle([...exercise.correct, ...exercise.distractors]), [exercise]);

  function toggle(name: string) {
    if (checked) return;
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }

  function next() {
    setIndex((i) => i + 1);
    setSelected(new Set());
    setChecked(false);
  }

  function save() {
    const draft = readDraft(progress[moduleId]?.data);
    recordData(moduleId, { ...draft, subFamilies: SUB_FAMILIES });
    setSaved(true);
  }

  const isLast = index === SUB_FAMILY_EXERCISES.length - 1;

  return (
    <div>
      <div className="da__progress small muted">
        Family {index + 1} of {SUB_FAMILY_EXERCISES.length}
      </div>
      <Card padded>
        <p className="da__prompt">
          For the <strong>{exercise.family}</strong> family, select the sub-families that belong to it.
        </p>

        <div className="chip-list">
          {options.map((name) => {
            const isSelected = selected.has(name);
            const isCorrect = exercise.correct.includes(name);
            const cls = [
              'chip-select',
              isSelected ? 'chip-select--chosen' : '',
              checked && isCorrect && isSelected ? 'chip-select--good' : '',
              checked && !isCorrect && isSelected ? 'chip-select--bad' : '',
              checked && isCorrect && !isSelected ? 'chip-select--missed' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button key={name} type="button" className={cls} onClick={() => toggle(name)} disabled={checked}>
                <span>{name}</span>
                {checked && isCorrect && isSelected ? <CheckIcon size={14} /> : null}
              </button>
            );
          })}
        </div>

        {checked ? (
          <div className="da__feedback">
            The correct sub-families for <strong>{exercise.family}</strong> are:{' '}
            {exercise.correct.join(', ')}.
          </div>
        ) : null}

        <div className="da__nav">
          <span className="small muted">Select all that apply</span>
          {checked ? (
            <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
              {isLast ? (
                saved ? (
                  <Badge variant="success">Saved to your architecture</Badge>
                ) : (
                  <Button size="sm" onClick={save}>
                    Save sub-families
                  </Button>
                )
              ) : (
                <Button size="sm" onClick={next}>
                  Next family
                </Button>
              )}
            </div>
          ) : (
            <Button size="sm" onClick={() => setChecked(true)} disabled={selected.size === 0}>
              Check
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
