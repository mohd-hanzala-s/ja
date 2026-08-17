import type { GlossaryTerm } from './types';

export interface TerminologyTerm {
  term: string;
  simple: string; // simple explanation
  professional: string; // professional definition
  example: string;
  why: string; // why it matters
  category: 'Work & Structure' | 'Individual' | 'Organizational';
  keywords: string[];
}

// The canonical terminology from the project spec. This is the first place
// these terms are introduced, so each carries all four explanations. This is
// the single source of truth: the global GLOSSARY is derived from it.
export const TERMINOLOGY: TerminologyTerm[] = [
  {
    term: 'Position',
    simple: 'One open (or filled) slot you can hire into.',
    professional: 'A specific approved or occupied headcount slot.',
    example: '"3 × Senior Software Engineer" means three positions, all for one job.',
    why: 'Separating positions from jobs lets you count headcount independently of the work itself.',
    category: 'Work & Structure',
    keywords: ['headcount', 'slot'],
  },
  {
    term: 'Job',
    simple: 'A standard kind of work that groups similar roles together.',
    professional: 'A standardized grouping of substantially similar work.',
    example: '"Senior Software Engineer" is a job, regardless of how many positions exist.',
    why: 'The job is the unit you describe, level, and evaluate once — not per hire.',
    category: 'Work & Structure',
    keywords: ['grouping', 'similar work'],
  },
  {
    term: 'Role',
    simple: 'What a specific person is accountable for, in context.',
    professional: 'The responsibilities and contribution associated with a job in an organizational context.',
    example: 'The Senior Software Engineer role on the Payments team includes leading a small squad.',
    why: 'A role adds the "here and now" context on top of the standardized job.',
    category: 'Work & Structure',
    keywords: ['responsibilities', 'contribution'],
  },
  {
    term: 'Job Profile',
    simple: 'The structured document that describes a job.',
    professional: 'The structured representation of a standardized job.',
    example: 'A one-page profile with title, family, level, purpose, responsibilities, competencies, and skills.',
    why: 'The profile is the source of truth that feeds evaluation, hiring, and development.',
    category: 'Work & Structure',
    keywords: ['profile', 'documentation'],
  },
  {
    term: 'Job Family',
    simple: 'A broad group of related jobs.',
    professional: 'A grouping of jobs performing related types of work.',
    example: 'Technology, Sales, Finance, and HR are typical job families.',
    why: 'Families let you manage and govern work at a useful, high-level unit.',
    category: 'Work & Structure',
    keywords: ['family', 'related work'],
  },
  {
    term: 'Job Sub-Family',
    simple: 'A more specific grouping inside a family.',
    professional: 'A more specific grouping within a Job Family.',
    example: 'Technology → Software Engineering, Data, and Cybersecurity.',
    why: 'Sub-families add precision without having to manage every job individually.',
    category: 'Work & Structure',
    keywords: ['sub-family', 'grouping'],
  },
  {
    term: 'Job Level',
    simple: 'How senior a job is, based on the work — not the person.',
    professional: 'A standardized level of work based on scope, complexity, accountability, autonomy, expertise, impact, and influence.',
    example: 'Level 1 executes tasks under supervision; Level 5 sets direction across a function.',
    why: 'Levels are the backbone of consistent pay, progression, and expectations.',
    category: 'Work & Structure',
    keywords: ['level', 'scope', 'complexity'],
  },
  {
    term: 'Career Track',
    simple: 'A pathway through which work and careers progress.',
    professional: 'A pathway through which work progresses, such as Individual Contributor, Manager, or Technical Expert.',
    example: 'An engineer can stay technical (IC or Expert) rather than being forced into management.',
    why: 'Tracks prevent the "you must manage to advance" trap.',
    category: 'Work & Structure',
    keywords: ['track', 'individual contributor', 'manager'],
  },
  {
    term: 'Competency',
    simple: 'What you need to be good at, beyond just knowing things.',
    professional: 'A combination of knowledge, behavior, and ability required for effective performance.',
    example: '"Customer Focus" = understanding customers + behaving helpfully + prioritizing their needs.',
    why: 'Competencies define "what good looks like" in observable behavior.',
    category: 'Individual',
    keywords: ['knowledge', 'behavior', 'ability'],
  },
  {
    term: 'Skill',
    simple: 'A specific thing you can do.',
    professional: 'A specific learned or developed ability.',
    example: 'SQL, negotiation, and data visualization are skills.',
    why: 'Skills are the concrete building blocks that competencies are made of.',
    category: 'Individual',
    keywords: ['learned ability', 'developed ability'],
  },
  {
    term: 'Proficiency',
    simple: 'How good you need to be at a skill or competency.',
    professional: 'The expected degree of mastery of a skill or competency.',
    example: '"SQL at Proficient (Level 3 of 5)".',
    why: 'Proficiency turns a binary "has the skill" into "how well" — the basis for gaps and development.',
    category: 'Individual',
    keywords: ['mastery', 'degree'],
  },
  {
    term: 'Capability',
    simple: 'What the organization as a whole can reliably do.',
    professional: 'An organizational ability to consistently produce a desired business outcome.',
    example: '"Regulatory Analytics" — reliably turning regulatory data into client insight.',
    why: 'Capabilities are organizational, not individual, and are what strategy actually requires.',
    category: 'Organizational',
    keywords: ['organizational ability', 'business outcome'],
  },
];

export const TERMINOLOGY_CATEGORIES = ['All', 'Work & Structure', 'Individual', 'Organizational'] as const;

// Derived glossary: keeps the global glossary and search index in sync with the
// richer terminology source of truth (single source, no duplication).
export function deriveGlossary(): GlossaryTerm[] {
  return TERMINOLOGY.map((t) => ({
    term: t.term,
    definition: t.professional,
    keywords: t.keywords,
  }));
}
