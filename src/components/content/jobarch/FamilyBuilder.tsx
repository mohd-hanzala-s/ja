import { useMemo, useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { CheckIcon } from '../../ui/Icon';
import { useProgress } from '../../../context/ProgressContext';
import { JOB_FAMILIES, FUNCTION_TO_FAMILY, readDraft } from '../../../data/job-architecture';
import { FICTIONAL_ORG, type OrgGroup } from '../../../data/organization';

const GROUPS: OrgGroup[] = ['Business & Product', 'Customer', 'Corporate'];

export function FamilyBuilder({ moduleId }: { moduleId: string }) {
  const { progress, recordData } = useProgress();
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [saved, setSaved] = useState(false);

  const functions = useMemo(() => FICTIONAL_ORG.functions, []);
  const allAssigned = functions.every((f) => assignments[f.id]);

  const correctCount = functions.filter((f) => assignments[f.id] === FUNCTION_TO_FAMILY[f.id]).length;

  function assign(id: string, family: string) {
    if (checked) return;
    setAssignments((prev) => ({ ...prev, [id]: family }));
  }

  function check() {
    if (!allAssigned) return;
    setChecked(true);
  }

  function save() {
    const draft = readDraft(progress[moduleId]?.data);
    recordData(moduleId, { ...draft, families: JOB_FAMILIES });
    setSaved(true);
  }

  return (
    <div>
      <Card padded>
        <p className="da__prompt">
          Group RegulaTech’s sixteen functions into job families. Assign each function to a family, then check
          your mapping.
        </p>

        <div className="family-builder">
          {GROUPS.map((group) => (
            <div key={group} className="family-builder__group">
              <div className="family-builder__group-head">
                <span className="eyebrow">{group}</span>
              </div>
              {functions
                .filter((f) => f.group === group)
                .map((f) => {
                  const value = assignments[f.id] ?? '';
                  const correct = value === FUNCTION_TO_FAMILY[f.id];
                  const cls = [
                    'family-builder__row',
                    checked && correct ? 'family-builder__row--good' : '',
                    checked && !correct ? 'family-builder__row--bad' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');
                  return (
                    <div key={f.id} className={cls}>
                      <span className="family-builder__func">{f.name}</span>
                      <span className="family-builder__result">
                        {checked ? (correct ? <CheckIcon size={14} /> : <span className="small muted">→ {FUNCTION_TO_FAMILY[f.id]}</span>) : null}
                      </span>
                      <select
                        className="family-builder__select"
                        value={value}
                        onChange={(e) => assign(f.id, e.target.value)}
                        disabled={checked}
                      >
                        <option value="">Select family…</option>
                        {JOB_FAMILIES.map((fam) => (
                          <option key={fam} value={fam}>
                            {fam}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
            </div>
          ))}
        </div>

        <div className="da__nav">
          <span className="small muted">
            {checked ? `${correctCount} of ${functions.length} correct` : 'Assign every function to a family'}
          </span>
          {checked ? (
            <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
              {correctCount === functions.length ? <Badge variant="success">All correct</Badge> : <Badge variant="info">Review the mismatches</Badge>}
              {saved ? (
                <Badge variant="success">Saved to your architecture</Badge>
              ) : (
                <Button size="sm" onClick={save} disabled={correctCount !== functions.length}>
                  Save families
                </Button>
              )}
            </div>
          ) : (
            <Button size="sm" onClick={check} disabled={!allAssigned}>
              Check mapping
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
