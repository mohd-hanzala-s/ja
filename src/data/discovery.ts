import type { Concept } from './concepts';
import type { Scenario } from './fundamentals-exercises';

// Stage 1 (Discovery) content data.

export const DISCOVERY_CONCEPTS: Concept[] = [
  {
    id: 'business-discovery',
    term: 'Business & Organizational Discovery',
    short: 'Understanding the business, its operating model, and its people implications before designing anything.',
    what: 'The structured process of learning the business strategy, operating model, organization structure, current roles and capabilities, future requirements, and pain points — before any framework is designed.',
    why: 'A People Architecture that is not grounded in business intent will be internally tidy but strategically irrelevant. Discovery ensures every design choice traces to strategy.',
    when: 'At the start of any people architecture effort — before building job families, levels, competencies, or skills.',
    inputs: ['Business strategy', 'Operating model', 'Org chart', 'Leadership interviews', 'Current workforce data'],
    how: [
      'Understand business strategy',
      'Understand the operating model',
      'Understand the org structure',
      'Understand current roles',
      'Understand current capabilities',
      'Understand future business requirements',
      'Identify pain points',
      'Define design principles',
    ],
    output: 'A discovery summary: business context, current-state findings, and a set of design principles.',
    who: ['HR / People architecture lead', 'Business leaders', 'Functional heads', 'Executives'],
    decisions: ['What the architecture must enable', 'Where to start', 'What design principles will govern the build'],
    enablesNext: 'A current-state audit, then organization design and job architecture grounded in real business intent.',
    mistakes: ['Skipping discovery and jumping to titles', 'Interviewing only HR, not the business', 'Collecting data without drawing conclusions'],
  },
  {
    id: 'operating-model',
    term: 'Operating Model',
    short: 'How the organization is arranged to deliver its strategy.',
    what: 'The combination of structure, processes, capabilities, governance, and delivery model through which an organization executes its strategy.',
    why: 'Strategy says where to go; the operating model says how work is organized to get there. People architecture must mirror the operating model or it will fight it.',
    when: 'Whenever strategy shifts, or when the current arrangement can no longer deliver the strategy.',
    inputs: ['Business strategy', 'Value chain', 'Capability requirements', 'Delivery model'],
    how: ['Map the value chain', 'Define functions and business units', 'Define decision rights and governance', 'Define the delivery model'],
    output: 'A described operating model: functions, units, geographies, product lines, and delivery approach.',
    who: ['Executives', 'Organization designers', 'Functional leaders'],
    decisions: ['How work is grouped', 'Who decides what', 'How value is delivered to customers'],
    enablesNext: 'Organization design and the job families that mirror it.',
    mistakes: ['Confusing org chart with operating model', 'Designing structure without a delivery model', 'Ignoring governance and decision rights'],
  },
];

export interface DiscoveryStep {
  number: number;
  title: string;
  description: string;
}

export const DISCOVERY_STEPS: DiscoveryStep[] = [
  { number: 1, title: 'Understand business strategy', description: 'Where the business is going, its priorities, and what it must win at.' },
  { number: 2, title: 'Understand the operating model', description: 'How the organization is arranged — functions, units, geographies, product lines, delivery model.' },
  { number: 3, title: 'Understand the org structure', description: 'Reporting lines, layers, spans of control, and decision rights.' },
  { number: 4, title: 'Understand current roles', description: 'What people actually do today, regardless of their titles.' },
  { number: 5, title: 'Understand current capabilities', description: 'What the organization can reliably do today — and where it is thin.' },
  { number: 6, title: 'Understand future business requirements', description: 'The capabilities and skills the strategy will demand next.' },
  { number: 7, title: 'Identify pain points', description: 'The frictions and inconsistencies in how work and people are managed today.' },
  { number: 8, title: 'Define design principles', description: 'The guardrails that will keep every later design decision consistent and aligned.' },
];

export interface DiscoveryQuestion {
  id: string;
  prompt: string;
  options: { label: string; correct: boolean; feedback: string }[];
}

export const DISCOVERY_QUESTIONS: DiscoveryQuestion[] = [
  {
    id: 'dq1',
    prompt: 'You open the discovery by asking RegulaTech’s CFO how the company makes money. Which answer best describes its business model?',
    options: [
      { label: 'Selling hardware to banks', correct: false, feedback: 'RegulaTech is a software and services business, not a hardware vendor.' },
      { label: 'Enterprise software subscriptions plus professional services', correct: true, feedback: 'Correct. Recurring SaaS subscriptions plus consulting, implementation, support, and training.' },
      { label: 'Marketplace transaction fees', correct: false, feedback: 'RegulaTech sells directly to financial institutions; it does not run a marketplace.' },
    ],
  },
  {
    id: 'dq2',
    prompt: 'You are listing RegulaTech’s revenue streams. Which of the following is a revenue stream rather than a customer segment?',
    options: [
      { label: 'Asset managers', correct: false, feedback: 'Asset managers are a customer segment — a group of buyers, not a way the business earns.' },
      { label: 'Implementation & onboarding fees', correct: true, feedback: 'Correct. Fees are a revenue stream; the buyer groups are customer segments.' },
      { label: 'Payment institutions', correct: false, feedback: 'Payment institutions are a customer segment.' },
    ],
  },
  {
    id: 'dq3',
    prompt: 'Which of RegulaTech’s strategic priorities most clearly drives a new people capability?',
    options: [
      { label: 'Deepen data & analytics capability', correct: true, feedback: 'Correct. This demands new skills and a new organizational capability — directly a people-architecture signal.' },
      { label: 'Choose a new office location', correct: false, feedback: 'Real estate is not a strategic capability priority.' },
      { label: 'Redesign the website', correct: false, feedback: 'Marketing execution, not a people-capability driver at the architecture level.' },
    ],
  },
  {
    id: 'dq4',
    prompt: '“Regulatory Analytics — turning regulatory data into client insight” is best classified as a…',
    options: [
      { label: 'Future capability', correct: true, feedback: 'Correct. It is an organizational ability the strategy requires but that does not yet exist — a future capability.' },
      { label: 'Current revenue stream', correct: false, feedback: 'It is a capability the business wants to build, not yet a way it earns revenue.' },
      { label: 'Customer segment', correct: false, feedback: 'A capability describes what the org can do, not who buys from it.' },
    ],
  },
  {
    id: 'dq5',
    prompt: 'A leader hands you an org chart and calls it “the operating model.” What is the correct response?',
    options: [
      { label: 'Accept it — the org chart is the operating model', correct: false, feedback: 'The org chart shows reporting lines only; the operating model also includes processes, governance, delivery model, and capabilities.' },
      { label: 'Clarify that the org chart is only one part of the operating model', correct: true, feedback: 'Correct. The operating model also covers how value is delivered, how decisions are made, and what capabilities exist.' },
      { label: 'Ignore structure entirely', correct: false, feedback: 'Structure matters, but it is not the whole story.' },
    ],
  },
];

export interface DesignPrinciple {
  id: string;
  label: string;
  description: string;
  recommended: boolean;
  feedback: string;
}

export const DESIGN_PRINCIPLES: DesignPrinciple[] = [
  {
    id: 'dp1',
    label: 'One job, one profile',
    description: 'Every standardized job gets a single profile that feeds evaluation, hiring, and development.',
    recommended: true,
    feedback: 'Recommended. A single source of truth per job removes duplication and inconsistency.',
  },
  {
    id: 'dp2',
    label: 'Level by scope and impact, not tenure',
    description: 'Job levels reflect the work — scope, complexity, accountability, impact — never years of experience.',
    recommended: true,
    feedback: 'Recommended. This is the foundation of fair pay and progression.',
  },
  {
    id: 'dp3',
    label: 'Dual career tracks',
    description: 'People can advance as individual contributors or experts without becoming managers.',
    recommended: true,
    feedback: 'Recommended. RegulaTech is losing engineers precisely because only management advances.',
  },
  {
    id: 'dp4',
    label: 'Keep every current title as-is',
    description: 'Avoid disruption by preserving all 38 existing titles.',
    recommended: false,
    feedback: 'Not recommended. The 38 titles are the source of the inconsistency — normalization is required.',
  },
  {
    id: 'dp5',
    label: 'Hire our way out of every gap',
    description: 'Close all skill and capability gaps exclusively through external hiring.',
    recommended: false,
    feedback: 'Not recommended. A sustainable architecture develops and borrows, not just buys.',
  },
  {
    id: 'dp6',
    label: 'Pay bands derived from levels',
    description: 'Compensation bands are anchored to job levels, not to individual negotiations.',
    recommended: true,
    feedback: 'Recommended. This ends case-by-case pay and ties pay to the architecture.',
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

// PRACTICE scenarios: controlled examples that teach the discovery vocabulary.
export const DISCOVERY_SCENARIOS: Scenario[] = [
  {
    id: 'ds1',
    prompt: 'A company charges clients a recurring annual subscription for its software. The subscription is best classified as a…',
    options: [
      { label: 'Customer segment', correct: false, feedback: 'A customer segment is a group of buyers, not the way the business earns.' },
      { label: 'Revenue stream', correct: true, feedback: 'Correct. A revenue stream is how the business earns money — here, recurring subscriptions.' },
      { label: 'Product line', correct: false, feedback: 'The product line is what is sold; the subscription is how revenue is generated from it.' },
    ],
  },
  {
    id: 'ds2',
    prompt: 'Banks, asset managers, and insurers are all…',
    options: [
      { label: 'Revenue streams', correct: false, feedback: 'They are groups of buyers, not ways of earning.' },
      { label: 'Customer segments', correct: true, feedback: 'Correct. They are distinct groups of buyers the business serves.' },
      { label: 'Operating models', correct: false, feedback: 'An operating model describes how the org is arranged, not who it sells to.' },
    ],
  },
  {
    id: 'ds3',
    prompt: 'A software company offers cloud SaaS, an on-premises option, and implementation through partners. This describes its…',
    options: [
      { label: 'Delivery model', correct: true, feedback: 'Correct. How the product and services are delivered to customers is the delivery model.' },
      { label: 'Business model', correct: false, feedback: 'The business model is how value and revenue are created overall; the delivery model is how it reaches customers.' },
      { label: 'Customer segment', correct: false, feedback: 'This describes delivery mechanics, not a group of buyers.' },
    ],
  },
  {
    id: 'ds4',
    prompt: 'The very first thing you do in a discovery process is…',
    options: [
      { label: 'Understand business strategy', correct: true, feedback: 'Correct. Every later decision traces back to strategy.' },
      { label: 'Define design principles', correct: false, feedback: 'Design principles come last, once you understand the business and its pain points.' },
      { label: 'Build job families', correct: false, feedback: 'Building frameworks before discovery would be designing blind.' },
    ],
  },
  {
    id: 'ds5',
    prompt: 'A leader shows you an org chart and calls it the operating model. The org chart is actually…',
    options: [
      { label: 'The whole operating model', correct: false, feedback: 'The operating model also covers processes, governance, delivery model, and capabilities.' },
      { label: 'Only one part of the operating model', correct: true, feedback: 'Correct. Reporting lines are one part; the operating model is broader.' },
      { label: 'Irrelevant to the operating model', correct: false, feedback: 'Structure does matter — but it is not the whole story.' },
    ],
  },
];

export const DISCOVERY_QUIZ: QuizQuestion[] = [
  {
    id: 'd-q1',
    question: 'What does an operating model describe?',
    options: [
      'Only the reporting lines on an org chart',
      'How the organization is arranged to deliver its strategy',
      'The company’s brand guidelines',
      'The annual budget',
    ],
    correctIndex: 1,
    explanation: 'The operating model covers structure, processes, capabilities, governance, and the delivery model — not just the org chart.',
  },
  {
    id: 'd-q2',
    question: 'What is the first step of the discovery process?',
    options: [
      'Define design principles',
      'Understand current roles',
      'Understand business strategy',
      'Build job families',
    ],
    correctIndex: 2,
    explanation: 'Discovery starts with business strategy — everything downstream traces back to it.',
  },
  {
    id: 'd-q3',
    question: 'Which of the following is a customer segment for RegulaTech?',
    options: ['Implementation fees', 'Asset managers', 'Consulting services', 'Support SLAs'],
    correctIndex: 1,
    explanation: 'Asset managers are a group of buyers (a segment); the others are revenue streams.',
  },
  {
    id: 'd-q4',
    question: 'Which is a revenue stream rather than a customer segment?',
    options: ['Payment institutions', 'Insurers', 'Training & certification', 'Tier-1 banks'],
    correctIndex: 2,
    explanation: 'Training & certification is a way the business earns revenue; the others are buyer segments.',
  },
  {
    id: 'd-q5',
    question: 'What is the final step of the discovery process?',
    options: [
      'Identify pain points',
      'Define design principles',
      'Understand future requirements',
      'Interview the CFO',
    ],
    correctIndex: 1,
    explanation: 'Discovery concludes by defining design principles that will govern every later design decision.',
  },
  {
    id: 'd-q6',
    question: 'Why do design principles matter?',
    options: [
      'They are a formality to impress executives',
      'They keep every later framework decision consistent and aligned',
      'They replace the need for interviews',
      'They are only about compensation',
    ],
    correctIndex: 1,
    explanation: 'Design principles are the guardrails that keep job architecture, levels, and pay consistent across functions.',
  },
];
