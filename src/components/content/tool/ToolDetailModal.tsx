import { useState } from 'react';
import { Modal } from '../../ui/Modal';
import { Badge } from '../../ui/Badge';
import { Markdown } from '../../../lib/markdown';
import { downloadTextFile, copyText } from '../../../lib/download';
import type { ToolItem } from '../../../data/tools';

const KIND_VARIANT: Record<ToolItem['kind'], 'primary' | 'info' | 'accent'> = {
  Template: 'primary',
  'Cheat Sheet': 'info',
  'Sample Document': 'accent',
};

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="tl-detail__fact">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

interface ToolDetailModalProps {
  tool: ToolItem;
  onClose: () => void;
}

export function ToolDetailModal({ tool, onClose }: ToolDetailModalProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleDownload() {
    downloadTextFile(tool.filename, tool.source);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 1800);
  }

  async function handleCopy() {
    const ok = await copyText(tool.source);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={tool.title}
      footer={
        <div className="tl-detail__footer">
          <button type="button" className="btn btn--ghost" onClick={handleCopy}>
            {copied ? 'Copied' : 'Copy source'}
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className={`btn btn--primary ${downloaded ? 'is-success' : ''}`.trim()}
            onClick={handleDownload}
          >
            {downloaded ? 'Downloaded' : `Download .md`}
          </button>
        </div>
      }
    >
      <div className="tl-detail">
        <div className="tl-detail__meta">
          <Badge variant={KIND_VARIANT[tool.kind]}>{tool.kind}</Badge>
          <Badge variant="neutral">{tool.fileType}</Badge>
          <Badge variant="info">{tool.filename}</Badge>
        </div>

        <dl className="tl-detail__facts">
          <Fact label="What it is" value={tool.purpose} />
          <Fact label="When to use" value={tool.whenToUse} />
          <Fact label="Who uses it" value={tool.whoUses} />
          <Fact label="How to use it" value={tool.howToUse} />
        </dl>

        <section className="tl-detail__preview">
          <h3 className="tl-detail__section-title">Preview</h3>
          <div className="tl-detail__preview-body">
            <Markdown source={tool.source} />
          </div>
        </section>
      </div>
    </Modal>
  );
}
