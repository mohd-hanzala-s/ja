// Dev-only harness for the /api/research logic (same pattern as finder-check.ts).
// Bundled and run via scripts/build-check.cjs. Not part of the app build.

import { runResearch } from '../api/research';

const cases = [
  {
    label: 'inconsistent titles',
    request: {
      problem: 'We have inconsistent job titles for similar work across departments.',
      concepts: ['job-architecture'],
      topFrameworkId: 'point-factor',
      topFrameworkName: 'Point-Factor Method',
    },
  },
  {
    label: 'skills for critical roles',
    request: {
      problem: "We don't know what skills are required for our critical roles.",
      concepts: ['skills', 'role-mapping'],
      topFrameworkId: 'sfia',
      topFrameworkName: 'SFIA',
    },
  },
  {
    label: 'no-match (uses related concept areas)',
    request: {
      problem: 'We have a totally unrecognisable people thing happening.',
      concepts: ['job-architecture', 'talent'],
    },
  },
];

for (const c of cases) {
  console.log(`\n=== ${c.label}`);
  const out = await runResearch(c.request as never);
  console.log('  sources:', out.sources.length);
  for (const s of out.sources.slice(0, 3)) {
    console.log(`    - ${s.title}\n      ${s.snippet.slice(0, 100)}\n      ${s.url}`);
  }
  console.log('  synthesis:', out.synthesis ? `present (${out.synthesis.length} chars)` : 'absent (no LLM key)');
}
