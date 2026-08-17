import type { SearchEntry } from '../data/types';
import { PAGES } from '../data/navigation';
import { TOPICS, GLOSSARY } from '../data/topics';
import { FRAMEWORKS } from '../data/frameworks';
import { TOOLS } from '../data/tools';
import { STAGES } from '../data/stages';

function norm(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function buildIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const p of PAGES) {
    entries.push({
      id: `page:${p.route}`,
      title: p.title,
      subtitle: 'Section',
      description: p.description,
      route: p.route,
      keywords: p.keywords,
      type: 'page',
    });
  }

  for (const t of TOPICS) {
    entries.push({
      id: `topic:${t.id}`,
      title: t.title,
      subtitle: `Module · Stage ${t.stage}`,
      description: t.blurb,
      route: '/journey',
      keywords: t.keywords,
      type: 'topic',
    });
  }

  for (const s of STAGES) {
    entries.push({
      id: `stage:${s.id}`,
      title: s.title,
      subtitle: `Journey · Stage ${s.number} · ${s.effort}`,
      description: s.description,
      route: `/journey/${s.id}`,
      keywords: [s.shortTitle],
      type: 'stage',
    });
  }

  for (const g of GLOSSARY) {
    entries.push({
      id: `glossary:${g.term}`,
      title: g.term,
      subtitle: 'Glossary',
      description: g.definition,
      route: '/glossary',
      keywords: g.keywords,
      type: 'glossary',
    });
  }

  for (const f of FRAMEWORKS) {
    entries.push({
      id: `framework:${f.id}`,
      title: f.name,
      subtitle: `Framework · ${f.category} · ${f.flag}`,
      description: f.note,
      route: '/frameworks',
      keywords: [f.category, f.flag.toLowerCase()],
      type: 'page',
    });
  }

  for (const t of TOOLS) {
    entries.push({
      id: `tool:${t.id}`,
      title: t.title,
      subtitle: t.kind,
      description: t.note,
      route: '/tools',
      keywords: [t.kind],
      type: 'page',
    });
  }

  return entries;
}

const INDEX: SearchEntry[] = buildIndex();

export interface SearchResult extends SearchEntry {
  score: number;
}

export function search(query: string): SearchResult[] {
  const q = norm(query);
  if (!q) return [];
  const terms = q.split(' ').filter(Boolean);

  return INDEX.map((entry) => {
    const haystack = norm(
      [entry.title, entry.subtitle, entry.description, entry.keywords.join(' ')].join(' ')
    );
    let score = 0;
    for (const term of terms) {
      if (haystack === term) score += 100;
      else if (haystack.includes(term)) score += 20;
      else if (haystack.split(' ').some((w) => w.startsWith(term))) score += 8;
    }
    // title match boost
    const titleN = norm(entry.title);
    if (terms.every((t) => titleN.includes(t))) score += 30;
    return { ...entry, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

export const INDEX_SIZE = INDEX.length;
