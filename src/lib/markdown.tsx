import { Fragment, type ReactNode } from 'react';

// A small, dependency-free Markdown renderer used to preview the tool/template
// markdown files (job profiles, cheat sheets, sample documents). It supports the
// constructs actually used in those files: headings, tables, lists, blockquotes,
// rules, fenced code, and inline emphasis/code. Unknown/unsafe content is rendered
// as plain text (no raw HTML is ever emitted).

const TOKEN_RE = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

function renderInline(raw: string, keyPrefix: string): ReactNode[] {
  const parts = raw.split(TOKEN_RE).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={key}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={key} href={link[2]} target="_blank" rel="noreferrer">
          {link[1]}
        </a>
      );
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableRow(line: string): boolean {
  return line.trim().startsWith('|') && line.trim().endsWith('|');
}

function isTableSep(line: string): boolean {
  return /^\s*\|?[\s:|-]+\|?\s*$/.test(line) && line.includes('-');
}

function renderTable(rows: string[][]): ReactNode {
  const [head, ...body] = rows;
  return (
    <div className="md-table-wrap">
      <table className="md-table">
        {head ? (
          <thead>
            <tr>
              {head.map((cell, i) => (
                <th key={i}>{renderInline(cell, `th-${i}`)}</th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {body.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci}>{renderInline(cell, `td-${ri}-${ci}`)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Markdown({ source }: { source: string }) {
  // Strip a wrapping ```markdown fence used by the sample-document files.
  const cleaned = source.replace(/^\s*```(?:markdown)?\s*\n?/, '').replace(/\n?```\s*$/, '');

  const lines = cleaned.split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Blank line
    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      blocks.push(<hr key={key++} className="md-hr" />);
      i++;
      continue;
    }

    // Fenced code block
    if (/^```/.test(trimmed)) {
      const fence = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        fence.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      blocks.push(
        <pre key={key++} className="md-pre">
          <code>{fence.join('\n')}</code>
        </pre>
      );
      continue;
    }

    // Heading
    const heading = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      const Tag = `h${Math.min(level + 1, 6)}` as 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
      blocks.push(
        <Tag key={key++} className={`md-heading md-heading--${level}`}>
          {renderInline(text, `h-${key}`)}
        </Tag>
      );
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quote.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote key={key++} className="md-blockquote">
          {quote.map((q, qi) => (
            <p key={qi}>{renderInline(q, `q-${qi}`)}</p>
          ))}
        </blockquote>
      );
      continue;
    }

    // Table
    if (isTableRow(line)) {
      const rows: string[][] = [parseTableRow(line)];
      i++;
      if (i < lines.length && isTableSep(lines[i])) {
        i++; // skip separator row
      }
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(parseTableRow(lines[i]));
        i++;
      }
      blocks.push(<Fragment key={key++}>{renderTable(rows)}</Fragment>);
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items: ReactNode[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const content = lines[i].replace(/^\s*[-*]\s+/, '');
        items.push(<li key={`li-${items.length}`}>{renderInline(content, `li-${items.length}`)}</li>);
        i++;
      }
      blocks.push(
        <ul key={key++} className="md-list">
          {items}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: ReactNode[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        const content = lines[i].replace(/^\s*\d+[.)]\s+/, '');
        items.push(<li key={`ol-${items.length}`}>{renderInline(content, `ol-${items.length}`)}</li>);
        i++;
      }
      blocks.push(
        <ol key={key++} className="md-list md-list--ordered">
          {items}
        </ol>
      );
      continue;
    }

    // Paragraph (collect until blank line or another block start)
    const para: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6})\s/.test(lines[i].trim()) &&
      !isTableRow(lines[i]) &&
      !/^```/.test(lines[i].trim()) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+[.)]\s+/.test(lines[i]) &&
      !/^---+$/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>')
    ) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={key++} className="md-paragraph">
        {para.map((p, pi) => (
          <Fragment key={`p-${pi}`}>
            {pi > 0 ? <br /> : null}
            {renderInline(p, `par-${pi}`)}
          </Fragment>
        ))}
      </p>
    );
  }

  return <div className="md">{blocks}</div>;
}
