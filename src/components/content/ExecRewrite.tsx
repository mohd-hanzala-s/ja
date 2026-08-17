import { useEffect, useState } from 'react';
import { Badge } from '../ui/Badge';
import { useProgress } from '../../context/ProgressContext';
import { EXEC_REWRITES, type ExecRewrite } from '../../data/consulting-playbook';

const MODULE_ID = 'consulting-playbook';

interface RewriteDraft {
  rewrites: Record<string, string>;
  revealed: Record<string, boolean>;
}

function readDraft(data: unknown): RewriteDraft {
  if (!data || typeof data !== 'object') return { rewrites: {}, revealed: {} };
  const d = data as Partial<RewriteDraft>;
  return {
    rewrites: d.rewrites && typeof d.rewrites === 'object' ? d.rewrites : {},
    revealed: d.revealed && typeof d.revealed === 'object' ? d.revealed : {},
  };
}

function ExecRewriteCard({ item }: { item: ExecRewrite }) {
  const { progress, recordData } = useProgress();
  const [text, setText] = useState('');
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const d = readDraft(progress[MODULE_ID]?.data);
    setText(d.rewrites[item.id] ?? '');
    setRevealed(Boolean(d.revealed[item.id]));
  }, [item.id]); // eslint-disable-line react-hooks/exhaustive-deps

  function save(nextText: string, nextRevealed: boolean) {
    const d = readDraft(progress[MODULE_ID]?.data);
    recordData(MODULE_ID, {
      rewrites: { ...d.rewrites, [item.id]: nextText },
      revealed: { ...d.revealed, [item.id]: nextRevealed },
    });
  }

  return (
    <div className="exec-rewrite">
      <p className="exec-rewrite__before">
        <Badge variant="danger">Jargon</Badge>
        <span>{item.before}</span>
      </p>

      <textarea
        className="exec-rewrite__textarea"
        rows={3}
        placeholder="Rewrite this for an executive: lead with the decision and the outcome."
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          save(e.target.value, revealed);
        }}
      />

      {!revealed ? (
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() => {
            setRevealed(true);
            save(text, true);
          }}
        >
          Reveal model answer
        </button>
      ) : (
        <div className="exec-rewrite__answer">
          <Badge variant="success">Model answer</Badge>
          <p>{item.after}</p>
          <p className="small muted">{item.note}</p>
        </div>
      )}
    </div>
  );
}

export function ExecRewrite() {
  return (
    <div className="content-stack">
      <p className="content-lead">
        Rewrite each statement for an executive, then reveal the model answer. Your drafts are saved to
        progress, so you can return and refine them.
      </p>
      {EXEC_REWRITES.map((item) => (
        <ExecRewriteCard key={item.id} item={item} />
      ))}
    </div>
  );
}
