// Interactive exercises for Stage 0 (Fundamentals): mini scenario exercises
// (PRACTICE) and the knowledge-check quiz (CHECK).

export interface Scenario {
  id: string;
  prompt: string;
  options: ScenarioOption[];
}

export interface ScenarioOption {
  label: string;
  correct: boolean;
  feedback: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'job-vs-position',
    prompt:
      'A company has three open “Senior Software Engineer” headcount slots on the Engineering team. What is “Senior Software Engineer” here?',
    options: [
      {
        label: 'A Position',
        correct: false,
        feedback:
          'Each of the three open slots is a Position. The title itself describes standardized work, not one slot.',
      },
      {
        label: 'A Job',
        correct: true,
        feedback:
          'Correct. “Senior Software Engineer” is a Job — a standardized grouping of substantially similar work. Each of the three openings is a separate Position of that same Job.',
      },
      {
        label: 'A Role',
        correct: false,
        feedback:
          'A Role adds the specific accountability a person holds in context (e.g., leading a squad). Here we are describing standardized work, not one person’s assignment.',
      },
    ],
  },
  {
    id: 'competency-vs-skill',
    prompt: '“Customer Focus” is best described as a…',
    options: [
      {
        label: 'Skill',
        correct: false,
        feedback:
          'Skills are specific learned abilities (like SQL). “Customer Focus” is broader — it combines knowledge, behavior, and ability.',
      },
      {
        label: 'Competency',
        correct: true,
        feedback:
          'Correct. Customer Focus is a combination of knowledge, behavior, and ability — the definition of a competency.',
      },
      {
        label: 'Capability',
        correct: false,
        feedback:
          'A capability is an organizational ability to produce a business outcome, not an individual attribute.',
      },
    ],
  },
  {
    id: 'proficiency',
    prompt: 'A job profile says “SQL — Proficient (Level 3 of 5)”. The “Level 3 of 5” is a measure of…',
    options: [
      {
        label: 'Skill',
        correct: false,
        feedback: '“SQL” is the skill. The “3 of 5” describes how well it must be mastered.',
      },
      {
        label: 'Proficiency',
        correct: true,
        feedback: 'Correct. Proficiency is the expected degree of mastery of a skill or competency.',
      },
      {
        label: 'Competency',
        correct: false,
        feedback: 'This is a specific technical ability with a degree of mastery — proficiency on a skill.',
      },
    ],
  },
  {
    id: 'family-vs-subfamily',
    prompt: 'In “Technology → Software Engineering → Backend Engineer”, which part is the Job Sub-Family?',
    options: [
      {
        label: 'Technology',
        correct: false,
        feedback: 'Technology is the broad Job Family.',
      },
      {
        label: 'Software Engineering',
        correct: true,
        feedback: 'Correct. Software Engineering is the Job Sub-Family within the Technology family.',
      },
      {
        label: 'Backend Engineer',
        correct: false,
        feedback: 'Backend Engineer is a Job within the Software Engineering sub-family.',
      },
    ],
  },
  {
    id: 'level-by-experience',
    prompt: 'A manager proposes defining Job Levels purely by years of experience. What is the right response?',
    options: [
      {
        label: 'Agree — years are objective and easy',
        correct: false,
        feedback:
          'Years of experience measure time, not the work. Two people with ten years can do very different work.',
      },
      {
        label: 'Disagree — level by scope, complexity, and accountability',
        correct: true,
        feedback:
          'Correct. Levels should reflect the work — scope, complexity, accountability, autonomy, impact — not tenure.',
      },
    ],
  },
];

// APPLY scenarios: the same skills applied to the canonical fictional
// organization — a growing RegTech/SaaS company (regulatory reporting, banking
// technology, enterprise SaaS).
export const APPLY_SCENARIOS: Scenario[] = [
  {
    id: 'apply-backend-job',
    prompt:
      'The fictional org is hiring three Backend Engineers in Product Engineering. What is the standardized “Backend Engineer” itself?',
    options: [
      { label: 'A Position', correct: false, feedback: 'Each of the three open headcount slots is a Position of the same Job.' },
      { label: 'A Job', correct: true, feedback: 'Correct. “Backend Engineer” is a Job — a standardized grouping of substantially similar work.' },
      { label: 'A Job Family', correct: false, feedback: 'A Job Family is broader — here that is “Technology”.' },
    ],
  },
  {
    id: 'apply-subfamily',
    prompt: 'The org groups Technology → Product Engineering → Backend Engineer. What is “Product Engineering” in this hierarchy?',
    options: [
      { label: 'A Job Family', correct: false, feedback: '“Technology” is the Job Family.' },
      { label: 'A Job Sub-Family', correct: true, feedback: 'Correct. Product Engineering is a more specific grouping within the Technology family.' },
      { label: 'A Job', correct: false, feedback: '“Backend Engineer” is the Job; “Product Engineering” is the grouping above it.' },
    ],
  },
  {
    id: 'apply-career-track',
    prompt:
      'Engineers keep leaving because the only way to advance is to become a manager. What does the org need?',
    options: [
      { label: 'More managers', correct: false, feedback: 'Adding managers compounds the problem rather than solving it.' },
      { label: 'A dual Career Track', correct: true, feedback: 'Correct. A Career Track (Individual Contributor and Technical Expert paths) lets engineers advance without managing.' },
      { label: 'Higher salaries only', correct: false, feedback: 'Pay alone does not provide a visible progression path.' },
    ],
  },
  {
    id: 'apply-proficiency',
    prompt: 'A job profile for Backend Engineer lists “SQL — Proficient (Level 3 of 5)”. The “Level 3 of 5” is a measure of…',
    options: [
      { label: 'A Skill', correct: false, feedback: '“SQL” is the Skill; the level describes how well it must be mastered.' },
      { label: 'A Proficiency', correct: true, feedback: 'Correct. Proficiency is the expected degree of mastery of a skill or competency.' },
      { label: 'A Capability', correct: false, feedback: 'Capabilities are organizational, not individual skill levels.' },
    ],
  },
  {
    id: 'apply-capability',
    prompt:
      'The org must “reliably turn regulatory data into client insight” as an organization. This is best described as a…',
    options: [
      { label: 'Competency', correct: false, feedback: 'A competency is an individual attribute, not an organizational outcome.' },
      { label: 'Capability', correct: true, feedback: 'Correct. A capability is an organizational ability to consistently produce a desired business outcome.' },
      { label: 'Skill', correct: false, feedback: 'This is broader than one skill — it is an outcome the organization produces.' },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is People Architecture best described as?',
    options: [
      'The payroll and benefits system',
      'The integrated system connecting work structure and people development to strategy',
      'A single competency framework',
      'The organization chart',
    ],
    correctIndex: 1,
    explanation:
      'People Architecture is the integrated system of frameworks — jobs, careers, skills, competencies, capabilities, learning, performance, and talent — plus the governance that keeps them aligned to strategy.',
  },
  {
    id: 'q2',
    question: 'Which term means “a specific approved or occupied headcount slot”?',
    options: ['Job', 'Role', 'Position', 'Job Profile'],
    correctIndex: 2,
    explanation:
      'A Position is a headcount slot. A Job is the standardized grouping of substantially similar work.',
  },
  {
    id: 'q3',
    question: 'Which term means “a standardized grouping of substantially similar work”?',
    options: ['Job', 'Position', 'Role', 'Career Track'],
    correctIndex: 0,
    explanation:
      'A Job groups substantially similar work. Positions are the individual slots for that job; a Role adds specific accountability in context.',
  },
  {
    id: 'q4',
    question: 'A Competency is best described as…',
    options: [
      'A specific learned ability',
      'A combination of knowledge, behavior, and ability',
      'A headcount slot',
      'An organizational ability',
    ],
    correctIndex: 1,
    explanation:
      'A competency combines knowledge, behavior, and ability. A specific learned ability is a Skill; an organizational ability is a Capability.',
  },
  {
    id: 'q5',
    question: 'Job Levels should primarily be defined by…',
    options: [
      'Years of experience',
      'Scope, complexity, accountability, and impact',
      'Reporting line',
      'Salary band',
    ],
    correctIndex: 1,
    explanation:
      'Levels describe the work — scope, complexity, accountability, autonomy, expertise, impact, and influence — never tenure.',
  },
  {
    id: 'q6',
    question: 'Which of the following is an organizational Capability?',
    options: [
      'SQL proficiency',
      'Reliably turning regulatory data into client insight',
      'The “Customer Focus” competency',
      'A job title',
    ],
    correctIndex: 1,
    explanation:
      'A capability is an organizational ability to consistently produce a business outcome. The others are individual attributes.',
  },
  {
    id: 'q7',
    question: 'What distinguishes HR Operations from HR Transformation?',
    options: [
      'They are the same thing',
      'Operations is the day-to-day transactional running; transformation is a strategic redesign',
      'Operations is only payroll',
      'Transformation is only a technology upgrade',
    ],
    correctIndex: 1,
    explanation:
      'HR Operations is the “run” layer (payroll, records, compliance). HR Transformation is the strategic redesign of how HR delivers value.',
  },
  {
    id: 'q8',
    question: 'Which ordering correctly describes how work is structured, from broadest to most specific?',
    options: [
      'Role → Job → Family',
      'Family → Sub-Family → Job → Position',
      'Position → Sub-Family → Family',
      'Job → Family → Sub-Family',
    ],
    correctIndex: 1,
    explanation:
      'Work is structured as Job Family → Job Sub-Family → Job → Position, with Role adding accountability in context.',
  },
];
