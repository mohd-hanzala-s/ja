// Shared data shape for the generic "choose an approach, reveal the recommendation"
// interactive tool used by the Case Simulation and Toolkit stages. Each item is a
// single decision with options and a recommended answer plus its rationale.

export interface DecisionChoice {
  id: string;
  title: string;
  description: string;
  options: string[];
  recommendedIndex: number;
  rationale: string;
}

export interface ChoiceRecord {
  id: string;
  choice: number;
}

export interface ChoiceDraft {
  choices: ChoiceRecord[];
}

export function emptyChoiceDraft(): ChoiceDraft {
  return { choices: [] };
}

export function readChoiceDraft(data: unknown): ChoiceDraft {
  if (!data || typeof data !== 'object') return emptyChoiceDraft();
  const d = data as Partial<ChoiceDraft>;
  return { choices: Array.isArray(d.choices) ? d.choices : [] };
}
