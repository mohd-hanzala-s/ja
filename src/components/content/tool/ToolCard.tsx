import { useState } from 'react';
import { Badge } from '../../ui/Badge';
import type { ToolItem } from '../../../data/tools';
import { downloadTextFile } from '../../../lib/download';

const KIND_VARIANT: Record<ToolItem['kind'], 'primary' | 'info' | 'accent'> = {
  Template: 'primary',
  'Cheat Sheet': 'info',
  'Sample Document': 'accent',
};

interface ToolCardProps {
  tool: ToolItem;
  onOpen: (id: string) => void;
}

export function ToolCard({ tool, onOpen }: ToolCardProps) {
  const [downloaded, setDownloaded] = useState(false);

  function handleDownload() {
    downloadTextFile(tool.filename, tool.source);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 1800);
  }

  return (
    <article className="tl-card card card--flat">
      <div className="tl-card__head">
        <div className="tl-card__badges">
          <Badge variant={KIND_VARIANT[tool.kind]}>{tool.kind}</Badge>
          <Badge variant="neutral">{tool.fileType}</Badge>
        </div>
        <button
          type="button"
          className="tl-card__title"
          onClick={() => onOpen(tool.id)}
          aria-label={`Open details for ${tool.title}`}
        >
          {tool.title}
        </button>
        <p className="tl-card__note">{tool.note}</p>
      </div>

      <dl className="tl-card__facts">
        <div>
          <dt>What it is</dt>
          <dd>{tool.purpose}</dd>
        </div>
        <div>
          <dt>When to use</dt>
          <dd>{tool.whenToUse}</dd>
        </div>
      </dl>

      <div className="tl-card__actions">
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => onOpen(tool.id)}>
          Preview
        </button>
        <button
          type="button"
          className={`btn btn--primary btn--sm ${downloaded ? 'is-success' : ''}`.trim()}
          onClick={handleDownload}
        >
          {downloaded ? 'Downloaded' : 'Download'}
        </button>
      </div>
    </article>
  );
}
