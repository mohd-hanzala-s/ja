import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ToolCard } from '../components/content/tool/ToolCard';
import { ToolDetailModal } from '../components/content/tool/ToolDetailModal';
import { TOOL_CATEGORIES, TOOLS, getTool } from '../data/tools';

export function ToolsPage() {
  const [params, setParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState<string | null>(params.get('tool'));

  useEffect(() => {
    const id = params.get('tool');
    if (id && getTool(id)) {
      setSelectedId(id);
    }
  }, [params]);

  const selected = selectedId ? getTool(selectedId) : undefined;

  function open(id: string) {
    setSelectedId(id);
    setParams({ tool: id }, { replace: true });
  }

  function close() {
    setSelectedId(null);
    setParams({}, { replace: true });
  }

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">Tools &amp; Templates</span>
        <h1>A resource library, ready to preview and download</h1>
        <p className="lede">
          The working documents a practitioner actually uses, organized into nine artifact
          categories. Each category includes a reusable <Badge variant="primary">template</Badge>,
          a <Badge variant="accent">worked example</Badge> grounded in the fictional RegTech/SaaS
          organization, and where relevant a one-page{' '}
          <Badge variant="info">cheat sheet</Badge>. Preview any resource before you download it.
        </p>
      </div>

      <div className="container section">
        <div className="stack">
          {TOOL_CATEGORIES.map((cat) => {
            const items = TOOLS.filter((t) => t.category === cat.id);
            return (
              <Card key={cat.id} padded>
                <div className="card__header">
                  <div>
                    <div className="card__eyebrow">{cat.phase}</div>
                    <div className="card__title">{cat.title}</div>
                  </div>
                  <Badge variant="neutral">{items.length} items</Badge>
                </div>
                <p className="muted small" style={{ marginTop: 8 }}>
                  {cat.description}
                </p>
                <div className="grid grid--3" style={{ marginTop: 12 }}>
                  {items.map((t) => (
                    <ToolCard key={t.id} tool={t} onOpen={open} />
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <p className="muted small center" style={{ marginTop: 24 }}>
          {TOOLS.length} resources · every file previews in the browser and downloads as a Markdown
          (.md) file you can open in any editor or import into Notion, Confluence, or a wiki.
        </p>
      </div>

      {selected ? <ToolDetailModal tool={selected} onClose={close} /> : null}
    </>
  );
}
