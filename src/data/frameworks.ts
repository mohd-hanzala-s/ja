// The Framework Library — grounded in the Prompt 0.5 research library
// (research/sources.json). Each framework carries real detail content so the
// library is fully functional: every card opens into a meaningful experience.
//
// Proprietary scoring tables (Hay/IPE/GGS point values) are never reproduced;
// proprietary frameworks are described conceptually only and flagged clearly.

export type FrameworkFlag = 'PROPRIETARY' | 'OPEN' | 'SYNTHESIS';

export interface FrameworkContent {
  /** What it is / why it matters / what problem it solves. */
  overview: string[];
  /** The individual parts, explained simply. */
  components: string[];
  /** The process, shown logically step by step. */
  howItWorks: string[];
  /** A concrete example (grounded in the fictional RegTech/SaaS org where possible). */
  example: string;
  /** When/how to use it, who uses it, what decisions it supports. */
  application: string;
}

export interface Framework {
  id: string;
  name: string;
  category: string;
  flag: FrameworkFlag;
  license: string;
  note: string;
  purpose: string;
  usage: string;
  content: FrameworkContent;
  related: string[];
  relatedTools: string[];
  relatedTopics: string[];
}

export const FRAMEWORK_CATEGORIES = [
  'Job Evaluation',
  'Career',
  'Skills',
  'Competency',
  'Capability',
  'Analytics',
  'Talent',
  'Learning',
  'Change',
  'Workforce Planning',
] as const;

export const FRAMEWORKS: Framework[] = [
  {
    id: 'hay',
    name: 'Korn Ferry Hay Guide Chart',
    category: 'Job Evaluation',
    flag: 'PROPRIETARY',
    license: 'Proprietary',
    note: 'Point-factor method evaluating Know-How, Problem Solving, and Accountability.',
    purpose: 'A defensible way to size jobs — never the person in them — so unrelated roles can be compared on one scale.',
    usage: 'Use when you need a credible, court-tested measure of internal equity across very different job families.',
    content: {
      overview: [
        'The Hay Guide Chart-Profile method is the best-known point-factor job evaluation system, owned by Korn Ferry and used by thousands of large employers.',
        'It sizes a job on three factors — Know-How, Problem Solving, and Accountability — so jobs as different as a software engineer and a finance director can be compared on one scale, then leveled, banded, and priced consistently.',
        'It solves a very human problem: deciding "how big is this job?" with evidence instead of letting titles, seniority, or who-is-loudest decide.',
      ],
      components: [
        'Know-How — the knowledge and capability the job requires, combining technical depth, managerial breadth, and human-relations skills.',
        'Problem Solving — the thinking demanded, split into "thinking environment" (how much structure exists) and "thinking challenge" (how novel the problems are).',
        'Accountability — answerability for results: freedom to act, the magnitude of impact, and the nature of that impact.',
        'Guide charts — each factor is scored on a chart to produce a point "size" for the job.',
        'Profile shape — the relative emphasis across factors: engineers typically weigh Know-How/Problem Solving higher than Accountability, while a P&L leader is the reverse.',
      ],
      howItWorks: [
        'Score Know-How first, because it feeds Problem Solving.',
        'Score Problem Solving from the thinking the work actually demands.',
        'Score Accountability for end-result answerability.',
        'Combine the three into a total point size and band it into the organization\u2019s levels and grades.',
      ],
      example:
        'At the RegTech company, a Senior Regulatory Reporting Engineer sizes high on Know-How and Problem Solving but low on Accountability, while the Head of Engineering shows the reverse profile — even though their titles sound similar.',
      application:
        'Run by a trained evaluator or committee on role descriptions (not incumbents), then banded into grades. Supports leveling, pay structure, equal-pay defense, and pay-transparency readiness.',
    },
    related: ['ipe', 'ggs', 'point-factor', 'market-pricing', 'gradar'],
    relatedTools: ['evaluation-sheet', 'cs-job-evaluation', 'sd-evaluation-sheet'],
    relatedTopics: ['job-evaluation', 'job-architecture'],
  },
  {
    id: 'ipe',
    name: 'Mercer IPE',
    category: 'Job Evaluation',
    flag: 'PROPRIETARY',
    license: 'Proprietary',
    note: 'International Position Evaluation built on Impact, Communication, Innovation, and Knowledge.',
    purpose: 'A global point-factor method for measuring the relative size of jobs consistently across countries and businesses.',
    usage: 'Use when a company operating in many geographies needs one consistent grading language.',
    content: {
      overview: [
        'Mercer\u2019s International Position Evaluation (IPE) is a point-factor method that sizes jobs on business-related factors, not personal attributes.',
        'It is one half of Mercer\u2019s reward architecture — IPE for evaluation, plus a Career Framework for structure — and is a common baseline for reward and development programs at global companies.',
        'It solves consistent internal equity for organizations that operate across many geographies and businesses.',
      ],
      components: [
        'Impact — the job\u2019s contribution relative to organizational size and context; consistently the dominant factor.',
        'Communication — the nature and breadth of interaction the job requires.',
        'Innovation — the creative, problem-solving, or improvement demand of the work.',
        'Knowledge — the depth and breadth of expertise required.',
        'Risk (optional) — mental or physical exposure.',
        'Output — roles map to position classes on a common grade scale.',
      ],
      howItWorks: [
        'Review the role description — not the person in it.',
        'Rate the job on each factor against defined degree levels.',
        'Sum the points and map the total to a position class or grade.',
        'Validate the grade internally and against market data.',
      ],
      example:
        'A Customer Success Manager and a Data Engineer at the same RegTech firm can land in different position classes despite similar seniority, because their Impact, Communication, and Knowledge demands genuinely differ.',
      application:
        'Owned by compensation specialists (optionally with Mercer-trained facilitators) and run on role descriptions. Supports equal-pay analysis, pay-transparency readiness, career framework design, and pay banding.',
    },
    related: ['hay', 'ggs', 'point-factor', 'market-pricing', 'gradar'],
    relatedTools: ['evaluation-sheet', 'cs-job-evaluation'],
    relatedTopics: ['job-evaluation', 'job-architecture'],
  },
  {
    id: 'ggs',
    name: 'WTW Global Grading System',
    category: 'Job Evaluation',
    flag: 'PROPRIETARY',
    license: 'Proprietary',
    note: 'Factor-based system mapping jobs into global career bands and grades.',
    purpose: 'One global grade scale so the same job is evaluated the same way in every country.',
    usage: 'Use when a multinational needs a single grading language across regions and legal entities.',
    content: {
      overview: [
        'The WTW Global Grading System (GGS) is a factor-based job evaluation method that slots jobs into global career bands and up to 25 grades.',
        'It gives multinationals one common grade scale so the same job is evaluated the same way in every country.',
        'It solves internal equity and global consistency in reward structures.',
      ],
      components: [
        'A factor set covering functional knowledge, business expertise, leadership/management, problem solving, nature and area of impact, and interpersonal skills.',
        'Career bands — grades grouped into bands that support leveling and reward architecture.',
        'Up to 25 global grades on a single worldwide scale.',
        'Automated Job Leveling — WTW\u2019s AI-assisted baseline evaluation offering.',
      ],
      howItWorks: [
        'Document the role\u2019s requirements from the job profile.',
        'Rate the role against the factor set.',
        'Assign it to a global grade within a career band.',
        'Apply grades consistently across business units and countries.',
      ],
      example:
        'A Compliance Analyst in London and one in Singapore at the same RegTech company are assessed on the same factors and land in the same global grade — removing country-by-country inconsistency.',
      application:
        'Owned by reward and compensation teams for multinational rollouts. Supports global pay structure design, internal mobility, and pay-equity comparison.',
    },
    related: ['hay', 'ipe', 'point-factor', 'market-pricing', 'gradar'],
    relatedTools: ['evaluation-sheet', 'cs-job-evaluation'],
    relatedTopics: ['job-evaluation', 'job-architecture'],
  },
  {
    id: 'gradar',
    name: 'gradar',
    category: 'Job Evaluation',
    flag: 'PROPRIETARY',
    license: 'Proprietary',
    note: 'SaaS job-evaluation platform using an input-throughput-output model.',
    purpose: 'Software-driven, self-service job evaluation with pay-equity and pay-transparency analytics built in.',
    usage: 'Use when you want evaluation tooling that feeds directly into compliance analytics, rather than a consultant-run study.',
    content: {
      overview: [
        'gradar is a SaaS job-evaluation platform rather than a licensed consulting methodology.',
        'It uses an input-throughput-output model with organizational-knowledge and communication factors to size jobs consistently.',
        'Its differentiator is built-in pay-equity regression and EU Pay Transparency tooling — evaluation feeds directly into compliance analytics.',
      ],
      components: [
        'Input-Throughput-Output model — what a role requires (input), what it processes (throughput), and what it delivers (output).',
        'Organizational-knowledge and communication factors — how much the role must know about the organization and how widely it interacts.',
        'Pay-equity regression — built-in analytics for equal-pay gap analysis.',
        'EU Pay Transparency tooling — support for EU pay-transparency obligations.',
        'Skills/competency integration — native links to skills and competency frameworks.',
      ],
      howItWorks: [
        'Set up the role profile in the platform.',
        'Complete the evaluation questionnaire against the model\u2019s factors.',
        'The system scores and grades the job.',
        'Run pay-equity and transparency reports on the resulting grades.',
      ],
      example:
        'A RegTech firm rolling out EU pay-transparency reporting uses gradar to grade every role once, then generates the required pay-gap analysis from the same data.',
      application:
        'Used by HR and compensation, with line managers providing role input. Supports grade design, pay equity, and pay-transparency compliance.',
    },
    related: ['hay', 'ipe', 'ggs', 'point-factor', 'market-pricing'],
    relatedTools: ['evaluation-sheet', 'cs-job-evaluation'],
    relatedTopics: ['job-evaluation', 'job-architecture'],
  },
  {
    id: 'point-factor',
    name: 'Point-Factor Method',
    category: 'Job Evaluation',
    flag: 'OPEN',
    license: 'Open',
    note: 'Generic factor scoring from equal-pay tradition: skill, effort, responsibility, conditions.',
    purpose: 'The open backbone of job evaluation — makes "job size" measurable and comparable across unrelated roles.',
    usage: 'Use when you need an internally consistent, defensible grading system without buying a vendor license.',
    content: {
      overview: [
        'The point-factor method is the generic, open backbone of job evaluation that Hay, IPE, and GGS all build on.',
        'Each job is broken into a fixed set of factors, each factor is rated on a degree scale and assigned points, and the points are summed to a total that maps to a grade.',
        'It solves defensible internal equity by making "job size" measurable and comparable across unrelated roles.',
      ],
      components: [
        'Factors — the evaluative criteria, classically the four equal-pay "compensable factors": skill, effort, responsibility, and working conditions.',
        'Degree scales — plain-language levels for each factor (e.g., scope from a single task to the whole enterprise).',
        'Point values per degree — scores rise as the factor demand increases.',
        'Total score to grade — summed points map to a level or grade.',
        'Anchor/benchmark jobs — representative roles scored first to calibrate the rest.',
      ],
      howItWorks: [
        'Define the factors and write plain-language anchors for each degree level.',
        'Evaluate a set of anchor jobs first and calibrate.',
        'Score each role on the factors — the role, not the person.',
        'Sum the points and map totals to levels and grades.',
      ],
      example:
        'The RegTech company defines factors like technical knowledge and business impact, scores a QA Analyst and a Solutions Architect on each, and shows with points instead of opinions why they land in different grades.',
      application:
        'The approach taught by SHRM and WorldatWork, grounded in equal-pay law. Supports leveling, pay structure, and pay-transparency defense without a vendor license.',
    },
    related: ['hay', 'ipe', 'ggs', 'gradar', 'market-pricing'],
    relatedTools: ['evaluation-sheet', 'cs-job-evaluation', 'sd-evaluation-sheet'],
    relatedTopics: ['job-evaluation', 'job-architecture'],
  },
  {
    id: 'market-pricing',
    name: 'Market Pricing',
    category: 'Job Evaluation',
    flag: 'OPEN',
    license: 'Open',
    note: 'Leveling jobs against external survey benchmarks for external competitiveness.',
    purpose: 'Answers "are we paying enough to attract and retain talent?" by comparing jobs to external salary-survey data.',
    usage: 'Use to set or validate pay ranges against the market — usually alongside factor-based evaluation.',
    content: {
      overview: [
        'Market pricing sets a job\u2019s level and pay by comparing it to external salary-survey data rather than scoring internal factors.',
        'The job is matched to a benchmark job in a survey and priced at the market rate.',
        'It solves external competitiveness — "are we paying enough to attract and retain talent?" — and complements factor evaluation.',
      ],
      components: [
        'Benchmark jobs — well-understood roles with reliable survey matches.',
        'Salary surveys — external pay data by role, level, geography, and industry.',
        'Job matching — aligning internal roles to survey benchmark positions.',
        'Market rate — the resulting competitive pay position.',
        'Reconciliation — combining market data with internal factor scores so internal equity and external competitiveness both hold.',
      ],
      howItWorks: [
        'Match each internal job to a benchmark in a salary survey.',
        'Read the market pay for that benchmark at your size, geography, and industry.',
        'Set or validate the role\u2019s pay range.',
        'Reconcile with internal factor scores so pay also makes sense internally.',
      ],
      example:
        'To set the band for a new Cloud Security Engineer, the RegTech firm matches it to the survey benchmark for "Security Engineer" at its size and location, then checks that the grade from its factor study agrees.',
      application:
        'Used by compensation teams for external competitiveness. Practitioners typically use factor evaluation for internal equity and market pricing for external equity, then reconcile the two.',
    },
    related: ['point-factor', 'hay', 'ipe', 'ggs', 'gradar'],
    relatedTools: ['evaluation-sheet', 'cs-job-evaluation'],
    relatedTopics: ['job-evaluation', 'job-architecture'],
  },
  {
    id: 'dual-ladder',
    name: 'Dual Career Ladder',
    category: 'Career',
    flag: 'OPEN',
    license: 'Open',
    note: 'Parallel IC and management tracks so experts are not forced into management.',
    purpose: 'Lets senior experts advance in level and pay without being forced into management.',
    usage: 'Use when senior technical or specialist talent stalls because the only route up is management.',
    content: {
      overview: [
        'The dual career ladder offers parallel progression paths — typically an individual contributor (IC) track and a manager track.',
        'Mature designs add a third expert/fellow track so the IC ladder does not dead-end.',
        'It solves the problem of organizations losing great engineers and specialists to promotions they never wanted.',
      ],
      components: [
        'IC track — progression for individual contributors (e.g., Associate → Intermediate → Senior → Staff → Principal).',
        'Manager track — parallel management progression (e.g., Manager → Senior Manager → Director → VP).',
        'Expert/fellow track — a rung above senior IC in mature designs (Principal, Distinguished, Fellow).',
        'Level expectations — defined by scope, collaborative reach, and levers for impact, not tenure or title.',
        'Alignment to grades — ladder levels tie to company-wide bands and job-evaluation grades.',
      ],
      howItWorks: [
        'Define parallel tracks using the same leveling criteria (scope, impact, autonomy).',
        'Anchor progression to cumulative behavioral expectations, not promotion checklists.',
        'Map ladder levels to organization-wide bands and grades.',
        'Let people choose and switch tracks without penalty.',
      ],
      example:
        'A Distinguished Engineer at the RegTech company reaches principal-level pay and influence through the IC/expert track, while an Engineering Manager climbs the parallel management track — neither is forced into the other\u2019s path.',
      application:
        'Owned by HR and people teams working with technical functions. Supports retention of experts, promotion decisions, and connecting career paths to job-evaluation grades.',
    },
    related: ['point-factor', 'market-pricing'],
    relatedTools: ['learning-pathway', 'cs-competency'],
    relatedTopics: ['career-architecture', 'job-architecture'],
  },
  {
    id: 'onet',
    name: 'O*NET',
    category: 'Skills',
    flag: 'OPEN',
    license: 'Open',
    note: 'US occupation database; worker behaviors, skills, abilities, and knowledge.',
    purpose: 'A free, evidence-based picture of what workers actually do — the default reference for grounding job profiles.',
    usage: 'Use when building job profiles or role-to-skill mappings for US-based roles.',
    content: {
      overview: [
        'O*NET is the US government\u2019s free, occupation-first database maintained by the US Department of Labor, describing what workers actually do, know, and need across about 1,000 occupations.',
        'It is the most detailed, worker-behavior-focused standard for grounding job profiles in real job content.',
        'It solves the problem of job descriptions written from guesswork instead of evidence.',
      ],
      components: [
        'Six descriptor domains split across worker characteristics, requirements, and experience, plus job and market descriptors.',
        'A skills taxonomy grouping skills into software, essential, and transferable.',
        'Separate companion taxonomies for abilities, knowledge, and work styles.',
        'Importance and Level ratings per descriptor, giving proficiency-like semantics rather than simple presence/absence.',
      ],
      howItWorks: [
        'Identify the O*NET occupation that best matches the role being described.',
        'Pull the relevant descriptors — tasks, skills, knowledge, abilities.',
        'Subset and extend them to fit the company\u2019s specific role, then attach importance/level ratings.',
        'Map the final profile back to O*NET codes to stay comparable with external data.',
      ],
      example:
        'A RegTech SaaS company drafting a "Regulatory Reporting Analyst" profile anchors it to the nearest O*NET occupation, keeps the core skills O*NET lists, and adds RegTech-specific detail such as the rulebooks the analyst interprets.',
      application:
        'Used by HR, job architects, and talent analytics teams to make profiles consistent and defensible. Supports decisions on job design, hiring criteria, and skills-gap analysis. It is occupation-first, so pair it with a responsibility-level spine like SFIA.',
    },
    related: ['esco', 'sfia', 'lightcast', 'wef'],
    relatedTools: ['skills-matrix', 'cs-skills'],
    relatedTopics: ['skills', 'role-mapping', 'job-architecture'],
  },
  {
    id: 'esco',
    name: 'ESCO',
    category: 'Skills',
    flag: 'OPEN',
    license: 'Open',
    note: 'EU taxonomy linking occupations, skills, and qualifications.',
    purpose: 'A multilingual, machine-readable bridge between the worlds of work and education across Europe.',
    usage: 'Use when the organization must interoperate with European labor-market, education, or government data.',
    content: {
      overview: [
        'ESCO is the European Commission\u2019s free, multilingual "dictionary" linking occupations, skills, and qualifications across 24+ EU languages.',
        'It is a best-in-class example of an explicitly relational model, designed to bridge work and education/training.',
        'It solves the problem of fragmented skill language across countries and sectors by giving every occupation and skill a stable, machine-readable ID and explicit relationships.',
      ],
      components: [
        'Three linked pillars — Occupations, Skills & Competences, and Qualifications.',
        'Explicit mappings between each occupation and the skills it requires.',
        'Occupations built on the ISCO-08 international classification.',
        'Stable IDs and parent/child relationships enabling role mapping and skills-adjacency analytics.',
      ],
      howItWorks: [
        'Find or create the ESCO occupation entry that matches the role.',
        'Link the occupation to its ESCO skill and competence descriptors.',
        'Add relevant qualification entries — degrees, certificates — as credential requirements.',
        'Map internal skill terms to ESCO IDs so data interoperates with EU labor-market and training data.',
      ],
      example:
        'A RegTech company operating across the EU maps its "Compliance Engineer" job to an ESCO occupation and links the ESCO skills, so hiring managers, recruiters, and qualification frameworks describe the same role the same way.',
      application:
        'Used by HR systems architects and workforce planners to enable skills-adjacency analytics and mobility. Supports decisions on role design, learning pathways, and cross-border hiring.',
    },
    related: ['onet', 'sfia', 'lightcast', 'wef'],
    relatedTools: ['skills-matrix', 'cs-skills'],
    relatedTopics: ['skills', 'role-mapping'],
  },
  {
    id: 'sfia',
    name: 'SFIA',
    category: 'Skills',
    flag: 'OPEN',
    license: 'Open',
    note: 'Digital skills framework with seven levels of responsibility.',
    purpose: 'The clearest open model of proficiency expressed as a level of responsibility — exactly what career architecture needs.',
    usage: 'Use as the level-of-responsibility backbone for digital roles in career architecture and proficiency scales.',
    content: {
      overview: [
        'SFIA (Skills Framework for the Information Age) is a free-to-use global skills and competency framework for digital and technology roles, run by the SFIA Foundation and independent of any vendor.',
        'It is the clearest open model of proficiency expressed as a level of responsibility.',
        'It solves the problem of flat, vague skill lists by giving every skill a defined level of accountability.',
      ],
      components: [
        'Professional skills on one axis and seven levels of responsibility on the other.',
        'Levels defined by generic attributes — Autonomy, Influence, Complexity, Business Skills, Knowledge.',
        'Cumulative, behavioral level descriptions, not a promotion checklist.',
        'Free for most non-commercial use; structured for subsetting and extension.',
      ],
      howItWorks: [
        'Select the SFIA professional skills that apply to a role.',
        'For each skill, choose the level of responsibility the role must exercise, using the five generic attributes as anchors.',
        'Assemble the role\u2019s skill-and-level profile from the grid.',
        'Use the same spine across jobs so levels mean the same thing in engineering, data, and product.',
      ],
      example:
        'The RegTech company uses SFIA to define a "Senior Data Engineer" as "Software Engineering" at responsibility level 4 — autonomous delivery, influencing team outcomes — while an "Engineering Fellow" sits at level 7, setting organizational direction. Both stay technical without being forced into management.',
      application:
        'Used by HR, people teams, and engineering leaders to define leveling, career progression, and development paths. Supports decisions on role sizing, promotion criteria, and training investment.',
    },
    related: ['onet', 'esco', 'lightcast', 'wef', 'dual-ladder'],
    relatedTools: ['skills-matrix', 'cs-skills'],
    relatedTopics: ['skills', 'career-architecture', 'role-mapping'],
  },
  {
    id: 'lightcast',
    name: 'Lightcast Skills Taxonomy',
    category: 'Skills',
    flag: 'OPEN',
    license: 'Open (browse) / commercial API',
    note: 'Market-derived skill library of ~34,000 skills in a category hierarchy.',
    purpose: 'A granular, current, market-derived skill vocabulary built from real job postings.',
    usage: 'Use when you need a machine-readable skills list for role mapping, gap analysis, or mobility features.',
    content: {
      overview: [
        'Lightcast (formerly Emsi Burning Glass) is a commercial but openly browsable skills library of roughly 34,000 skills, built by parsing millions of real job postings and profiles.',
        'It is the most granular, market-derived, and current picture of what employers actually ask for.',
        'It solves the problem of invented or stale skill vocabularies by grounding the skill list in live labor-market data.',
      ],
      components: [
        'Three-level hierarchy — Category → Sub-category → Skill, each with a unique ID.',
        'Related-skills and occupation linkages for adjacency analysis.',
        'Built from parsed job postings and profiles, so it tracks new skills quickly.',
        'Machine-readable IDs and parent/child structure enabling role mapping and skills analytics.',
      ],
      howItWorks: [
        'Browse or search the taxonomy to find the skills that match a role\u2019s real work.',
        'Select skills and their categories, using the unique IDs as canonical skill references.',
        'Link skills to roles, learning content, or candidate data via the IDs.',
        'Track emerging skills over time by watching the taxonomy as the market shifts.',
      ],
      example:
        'A RegTech SaaS firm builds a canonical skills list for its engineering family, mapping "regulatory reporting" adjacent skills like XBRL and financial data modeling from real postings rather than an internal brainstorm.',
      application:
        'Used by talent analytics, learning, and HR technology teams. Supports decisions on hiring criteria, learning recommendations, and workforce planning. It is a list, so pair it with SFIA-style levels for proficiency.',
    },
    related: ['onet', 'esco', 'sfia', 'wef'],
    relatedTools: ['skills-matrix', 'cs-skills'],
    relatedTopics: ['skills', 'role-mapping', 'internal-mobility'],
  },
  {
    id: 'wef',
    name: 'WEF Global Skills Taxonomy',
    category: 'Skills',
    flag: 'OPEN',
    license: 'Open',
    note: 'A synthesis/meta-taxonomy proposing one common skills language.',
    purpose: 'The strategic case for "adopt, don\u2019t invent" a common skills vocabulary.',
    usage: 'Use as the governance position and decision filter when selecting a skills taxonomy.',
    content: {
      overview: [
        'The WEF Global Skills Taxonomy is the World Economic Forum\u2019s open report "Building a Common Language for Skills at Work", which synthesizes and builds on existing taxonomies into one universal skills language.',
        'It makes the strategic case to "adopt, don\u2019t invent" a common vocabulary rather than building a bespoke one.',
        'It solves the problem of fragmented skill language across companies, sectors, and countries by offering a single synthesis point.',
      ],
      components: [
        'A synthesized, universal skills language that integrates prior taxonomies.',
        'Interactive taxonomy of definitions plus adoption guidance.',
        'Published under an open CC BY-NC-ND license.',
        'Positioned as a meta-taxonomy — adopt and subset an existing standard, then map internal terms to it.',
      ],
      howItWorks: [
        'Assess which existing taxonomy (O*NET, ESCO, SFIA, or a market list) best fits the purpose.',
        'Adopt it as a subset rather than inventing a bespoke vocabulary.',
        'Map internal job titles and skills to the standard\u2019s terms to preserve comparability.',
        'Govern the mapping over time as skills evolve.',
      ],
      example:
        'The RegTech company adopts Lightcast for granular skills and SFIA for levels, then maps all internal job titles to those standards — exactly the WEF "adopt, don\u2019t invent" stance — so its data stays comparable with market and partner data.',
      application:
        'A strategy and decision filter for taxonomy selection, not a replacement database. Used by executives, HR leaders, and job architects to decide whether to standardize, which standard to subset, and how to stay interoperable.',
    },
    related: ['onet', 'esco', 'sfia', 'lightcast'],
    relatedTools: ['cs-skills', 'skills-matrix'],
    relatedTopics: ['skills', 'governance'],
  },
  {
    id: 'shrm-bask',
    name: 'SHRM BASK',
    category: 'Competency',
    flag: 'OPEN',
    license: 'Open',
    note: 'Nine behavioral competencies plus technical HR expertise.',
    purpose: 'Defines what an HR professional must know and be able to do — the US benchmark for HR competency.',
    usage: 'Use when designing HR-function competencies, assessing HR talent, or preparing for SHRM certification.',
    content: {
      overview: [
        'SHRM BASK (Body of Applied Skills and Knowledge) is the leading US HR certification body\u2019s competency standard, defining what an HR professional must know and be able to do.',
        'It is the blueprint for the SHRM-CP and SHRM-SCP exams and the most widely used HR competency model in the US.',
        'It solves the problem of vague "good at HR" expectations by splitting competencies into observable behaviors and a technical body of knowledge.',
      ],
      components: [
        'Nine behavioral competencies, including Leadership & Navigation, Ethical Practice, Relationship Management, Communication, Global & Cultural Effectiveness, Business Acumen, Consultation, Critical Evaluation, and Diversity, Equity & Inclusion.',
        'One technical competency — HR Expertise — subdivided into functional knowledge areas under three domains: People, Organization, Workplace.',
        'Behavioral competencies describe how an HR professional acts; the technical competency describes what they must know.',
      ],
      howItWorks: [
        'Use the behavioral competencies to define the "how you act" expectations for HR roles.',
        'Use the HR Expertise knowledge areas to define the "what you must know" requirements.',
        'Map each HR job to the competencies and knowledge areas that apply at its level.',
        'Reference the model for assessment, development, and certification readiness.',
      ],
      example:
        'The RegTech company\u2019s People team uses BASK to write the job profile for its HR Business Partner, requiring Business Acumen and Consultation behaviors plus HR Expertise in the People and Organization domains.',
      application:
        'Used by HR leaders and L&D to build role profiles and development curricula for the HR function itself. Supports decisions on HR hiring, assessment, and career development. It is HR-specific, so combine it with a general competency dictionary for other functions.',
    },
    related: ['cipd', 'lominger'],
    relatedTools: ['competency-entry', 'cs-competency'],
    relatedTopics: ['competencies', 'talent'],
  },
  {
    id: 'cipd',
    name: 'CIPD Profession Map',
    category: 'Competency',
    flag: 'OPEN',
    license: 'Open',
    note: 'Core knowledge, core behaviours, and specialist knowledge across four levels.',
    purpose: 'The cleanest public articulation of the knowledge / behaviour / specialism split behind a modern competency framework.',
    usage: 'Use when building HR/L&D/OD competency models or professional career paths, especially in UK/global contexts.',
    content: {
      overview: [
        'CIPD\u2019s Profession Map is the UK and global standard for the people profession, organized around a central Purpose ringed by professional values and bands of standards.',
        'It is the cleanest public articulation of the knowledge / behaviour / specialism split that underpins a modern competency framework.',
        'It solves the problem of defining people-professional competence by separating what a practitioner must know from how they must behave and what they specialize in.',
      ],
      components: [
        'A central Purpose, ringed by three professional values — Principles-led, Evidence-based, Outcomes-driven.',
        'Core Knowledge — six areas every people professional needs, including people practice, culture and behaviour, business acumen, evidence-based practice, technology and people, and change.',
        'Core Behaviours — eight behaviors including ethical practice, professional courage and influence, valuing people, working inclusively, commercial drive, and situational decision-making.',
        'Specialist Knowledge — eleven areas including workforce planning, L&D, organisation development and design, people analytics, resourcing, reward, talent management, and wellbeing.',
        'Four career/impact levels — Foundation, Associate, Chartered Member, Chartered Fellow.',
      ],
      howItWorks: [
        'Start from the Purpose and the three values as the grounding for all people work.',
        'Define the Core Knowledge and Core Behaviours expected of everyone in the profession.',
        'Add Specialist Knowledge areas based on the practitioner\u2019s specialty.',
        'Express each area at one of the four levels by increasing scope, strategic contribution, and influence.',
      ],
      example:
        'The RegTech company uses the Profession Map to build its People Analytics specialist role: core knowledge in evidence-based practice, a specialist area in people analytics, expressed at Associate level — while the Chief People Officer sits at Chartered Fellow level.',
      application:
        'Used by HR, L&D, and OD practitioners and their leaders. Supports decisions on competency definition, leveling, and professional progression. The knowledge/behaviour/specialism split is a template any company can reuse for non-HR functions too.',
    },
    related: ['shrm-bask', 'lominger', 'sfia'],
    relatedTools: ['competency-entry', 'cs-competency'],
    relatedTopics: ['competencies', 'career-architecture'],
  },
  {
    id: 'lominger',
    name: 'Korn Ferry / Lominger Leadership Architect',
    category: 'Competency',
    flag: 'PROPRIETARY',
    license: 'Proprietary',
    note: 'The canonical competency dictionary with behavioral indicators.',
    purpose: 'Established the "competency + behavioral indicator + proficiency level" pattern nearly every modern model copies.',
    usage: 'Use for leadership assessment, 360 feedback, promotion decisions, and development planning.',
    content: {
      overview: [
        'The Korn Ferry / Lominger Leadership Architect is the canonical commercial competency dictionary — a licensed library of named leadership competencies, each defined with behavioral indicators.',
        'It established the "competency + behavioral indicator + proficiency level" pattern that almost every modern competency model copies.',
        'It solves the problem of turning vague qualities like "strategic thinking" into observable, assessable behaviors.',
      ],
      components: [
        'A library of named leadership competencies.',
        'Skilled behavioral definitions describing what competent performance looks like.',
        'Unskilled behavioral definitions describing weak or missing performance.',
        'Overused behavioral definitions showing when a strength is taken too far.',
        'A companion set of career stallers and stoppers — derailment risks that can end a career despite strong performance.',
      ],
      howItWorks: [
        'The organization selects the competencies relevant to a role or level from the library rather than inventing definitions.',
        'Assessors match observable behavior against the skilled/unskilled/overused anchors to place someone on a proficiency scale.',
        'Results feed assessment, gap analysis, and development planning.',
        'Note: the full list and definitions are only available in licensed Korn Ferry materials — do not reproduce them.',
      ],
      example:
        'The RegTech/SaaS firm uses a subset of Leadership Architect competencies — "Business Acumen," "Dealing with Ambiguity" — to evaluate whether a compliance engineer being considered for a team-lead role can handle regulatory uncertainty.',
      application:
        'Used during hiring, promotion decisions, 360-degree feedback, talent review, and development planning. Owned by HR/talent teams, typically with Korn Ferry certification. Supports decisions about who gets promoted and what development each person needs.',
    },
    related: ['shrm-bask', 'cipd'],
    relatedTools: ['competency-entry', 'cs-competency'],
    relatedTopics: ['competencies', 'talent', 'succession'],
  },
  {
    id: 'cmmi',
    name: 'CMMI Maturity Levels',
    category: 'Capability',
    flag: 'OPEN',
    license: 'Open',
    note: 'Capability (0-3) and maturity (0-5) scales for organizational practice.',
    purpose: 'The reference scale for judging how mature a capability or organization is — from ad hoc to continuously optimizing.',
    usage: 'Use in capability assessments, maturity benchmarking, and improvement roadmaps.',
    content: {
      overview: [
        'CMMI (Capability Maturity Model Integration) provides the reference scale for judging how mature a capability or an organization is, from ad-hoc chaos to data-driven continuous improvement.',
        'Its level vocabulary — Initial, Managed, Defined, Quantitatively Managed, Optimizing — is the industry-standard language most HR capability-maturity models reuse.',
        'It solves the problem of describing how good an organization really is at doing something consistently, not just whether it happens once.',
      ],
      components: [
        'Capability Levels (0 Incomplete to 3 Defined) that apply to how well a single practice area is performed.',
        'Maturity Levels (0 Incomplete to 5 Optimizing) describing the staged evolution of the organization as a whole.',
        'Two distinct, complementary scales — capability is per-practice, maturity is whole-organization.',
        'Standard level language: Level 1 "unpredictable and reactive," Level 4 "measured and controlled," Level 5 "stable and flexible."',
      ],
      howItWorks: [
        'Assess the current state of a practice area or organization against the level definitions.',
        'Identify which level the work actually sits at — not where it claims to be.',
        'Plan improvements that move the organization up one level at a time, tying each level to business outcomes.',
      ],
      example:
        'The RegTech startup\u2019s regulatory-reporting practice sits at Level 1 (Initial) — reporting is reactive and occasionally late — and it builds a defined, organization-wide process to reach Level 3 (Defined) before a compliance audit season.',
      application:
        'Used in capability assessments, maturity benchmarking, and improvement roadmaps — including HR\u2019s own practices like people analytics. Supports decisions about where to invest improvement effort. Treat it as an improvement path, not a compliance badge.',
    },
    related: ['heatmap'],
    relatedTools: ['capability-heatmap', 'cs-competency'],
    relatedTopics: ['capabilities', 'capability-gaps'],
  },
  {
    id: 'heatmap',
    name: 'Capability Heatmap',
    category: 'Capability',
    flag: 'SYNTHESIS',
    license: 'Original synthesis',
    note: 'Capabilities scored against maturity and strategic importance to expose gaps.',
    purpose: 'Turns the abstract idea of capability gaps into a visual, prioritized backlog of where to invest.',
    usage: 'Use in capability architecture and strategy planning to decide which capabilities to build, protect, or rationalize.',
    content: {
      overview: [
        'A capability heatmap is a color-coded grid that scores an organization\u2019s capabilities against their maturity and their strategic importance, exposing where to invest.',
        'It turns the abstract idea of "capability gaps" into a visual backlog of priorities.',
        'It solves the problem of deciding which organizational capabilities to build, protect, or rationalize.',
      ],
      components: [
        'Capabilities listed as rows.',
        'A maturity or performance axis, commonly rated against People, Process, Technology, and Information dimensions.',
        'A strategic-importance axis showing how critical each capability is to the business.',
        'Green/amber/red color coding that instantly flags priority gaps.',
      ],
      howItWorks: [
        'List the capabilities the organization needs to deliver its strategy.',
        'Score each capability\u2019s current maturity and its strategic importance.',
        'Plot them on the grid and read the quadrants: high importance + low maturity = invest/build; high importance + high maturity = protect; low importance + high maturity = rationalize.',
      ],
      example:
        'The SaaS firm\u2019s heatmap shows "regulatory reporting" as high importance with low maturity (red) while "customer support" is high maturity and lower importance (green), so leadership funds a reporting-capability build and de-prioritizes support expansion.',
      application:
        'Used by HR, strategy, and business leaders during planning. Supports investment decisions, gap analysis, and build-vs-buy choices. Since there is no single open standard, define your own 1–5 maturity scale and document it.',
    },
    related: ['cmmi', 'bbbb'],
    relatedTools: ['capability-heatmap', 'sd-capability-heatmap'],
    relatedTopics: ['capability-gaps', 'capabilities'],
  },
  {
    id: 'iso30414',
    name: 'ISO 30414',
    category: 'Analytics',
    flag: 'OPEN',
    license: 'Open',
    note: 'Human capital reporting standard across 11 areas.',
    purpose: 'A common, comparable set of metrics for reporting on the workforce\u2019s contribution.',
    usage: 'Use for workforce reporting and disclosure — voluntary today, converging with mandatory regimes like CSRD and SEC rules.',
    content: {
      overview: [
        'ISO 30414 is the international standard for human capital reporting and disclosure — a structured way to measure and report on the workforce\u2019s contribution.',
        'It gives HR and business leaders a common, comparable set of metrics in a world moving toward mandatory workforce disclosure.',
        'It solves the problem of workforce data being reported inconsistently or not at all.',
      ],
      components: [
        'Eleven Human Capital Areas — workforce composition, diversity, costs, productivity, health/safety/well-being, leadership/culture/engagement, compliance/ethics/relations, recruitment, mobility and succession, turnover, and skills/capabilities/development.',
        'A two-tier metric model — a baseline of required metrics plus a wider recommended set.',
        'A clear split between internal (management-facing) and external (disclosure-facing) reporting.',
        'A structured disclosure format covering governance, strategy, metrics, and variance.',
        'Newer editions add metrics on human rights, labor relations, productivity, ethics, well-being, plus guidance on AI, data governance, and digital tagging.',
      ],
      howItWorks: [
        'Select which Human Capital Areas and metrics are relevant and material to the organization.',
        'Collect the data using defined, comparable definitions for each metric.',
        'Report against the standard, pairing quantitative figures with qualitative explanation and variance commentary.',
        'Be explicit about which metrics serve internal versus external audiences.',
      ],
      example:
        'A RegTech/SaaS firm preparing for the EU CSRD reports its turnover rate, succession-readiness depth, and diversity composition under ISO 30414\u2019s Mobility & Succession and Diversity areas to satisfy regulator and investor expectations.',
      application:
        'Used by HR, finance, and sustainability teams for internal workforce planning and external disclosure. Supports decisions on talent strategy and data-driven workforce management.',
    },
    related: ['9box', 'cmmi', 'heatmap'],
    relatedTools: ['cs-talent', 'cs-ai'],
    relatedTopics: ['analytics', 'governance'],
  },
  {
    id: '9box',
    name: '9-Box Grid',
    category: 'Talent',
    flag: 'OPEN',
    license: 'Open',
    note: 'Performance × potential matrix for talent review and succession.',
    purpose: 'A consistent picture for comparing many people across managers in a talent review.',
    usage: 'Use in talent review, high-potential identification, and succession planning.',
    content: {
      overview: [
        'The 9-Box Grid is a 3×3 matrix that plots people on two axes — current performance and future potential — producing nine categories from high-performing/high-potential "stars" down to low/low.',
        'It is the standard visual for talent review and succession discussions.',
        'It solves the problem of comparing many people across different managers using one consistent picture.',
      ],
      components: [
        'A performance axis (results against goals) and a potential axis (learning agility, aspiration, capability breadth — not just past performance).',
        'Nine placement categories formed by the 3×3 grid.',
        'A calibration process where managers meet to debate placements against evidence, not seniority or relationships.',
        'A companion readiness rating for each critical role: ready now / 1–2 years / 3–5 years.',
      ],
      howItWorks: [
        'Define "performance" and "potential" in plain language before rating anyone.',
        'Gather multiple inputs — results, 360 feedback, behavioral and agility evidence — never one manager\u2019s view.',
        'Calibrate placements across managers, then assign successor readiness per critical role.',
        'Use each box as the start of a development conversation — stars get retained and accelerated; high-performance/limited-potential people get a rewarding expert track.',
      ],
      example:
        'The RegTech firm\u2019s talent review places its head of banking integrations in the high/high box (a star) and names her "ready in 1–2 years" for the CTO role, while a senior engineer with limited leadership potential is routed onto an expert track rather than forced into management.',
      application:
        'Used by managers and HR during annual talent reviews. Supports prioritization and development targeting, but is a rough calibration aid, not precise measurement — beware oversimplification, labeling, bias, and staleness if not refreshed regularly.',
    },
    related: ['iso30414', 'lominger', '702010'],
    relatedTools: ['cs-talent', 'succession-plan'],
    relatedTopics: ['talent', 'succession', 'performance'],
  },
  {
    id: '702010',
    name: '70-20-10 Model',
    category: 'Learning',
    flag: 'OPEN',
    license: 'Open',
    note: 'Experience, relationships, and coursework as a learning reference model.',
    purpose: 'Corrects the assumption that training is the main way people learn.',
    usage: 'Use when designing learning pathways, development plans, and academy curricula.',
    content: {
      overview: [
        'The 70-20-10 model says roughly 70% of learning happens through challenging assignments, 20% through developmental relationships, and 10% through formal coursework.',
        'It corrects the assumption that training is the main way people learn.',
        'It solves the problem of L&D budgets being spent almost entirely on courses that produce little on-the-job behavior change.',
      ],
      components: [
        '~70% from challenging, on-the-job assignments and stretch experiences.',
        '~20% from developmental relationships such as bosses, mentors, and coaching.',
        '~10% from formal coursework and training.',
        'The "amplifier effect" — well-designed formal learning (the 10%) clarifies and boosts the value of the other 90%.',
      ],
      howItWorks: [
        'Design development plans around experiences and relationships first, not courses.',
        'Use formal learning to amplify — teach the concept, then apply it at work.',
        'Treat the ratio as a reference model that flexes with context, not a fixed budgeting formula.',
      ],
      example:
        'The SaaS firm developing a future implementation consultant pairs her with a senior consultant on a difficult client rollout (70%), gives her an internal mentor (20%), and sends her to a short discovery-skills course she immediately applies on the job (10%).',
      application:
        'Used by L&D and managers when building learning pathways, development plans, and academy curricula. Common failure: treating it as a budget split or using it to justify starving formal learning — the 10% should amplify, not shrink.',
    },
    related: [],
    relatedTools: ['learning-pathway', 'sd-learning-pathway'],
    relatedTopics: ['learning', 'capability-gaps'],
  },
  {
    id: 'adkar',
    name: 'ADKAR',
    category: 'Change',
    flag: 'PROPRIETARY',
    license: 'Proprietary',
    note: 'Individual change: Awareness, Desire, Knowledge, Ability, Reinforcement.',
    purpose: 'A diagnostic for why individual change stalls — pinpoint the exact outcome a person is stuck on.',
    usage: 'Use to diagnose individual readiness one person at a time before and during a change.',
    content: {
      overview: [
        'ADKAR is a change-management model focused on the individual person, built on the premise that organizational change only happens when individuals change.',
        'It names the five outcomes each person must achieve to adopt a change.',
        'It solves the problem of "why did the change fail?" by pinpointing exactly which outcome a person is stuck on, so interventions can be targeted instead of guessed.',
      ],
      components: [
        'Awareness — understanding why the change is needed.',
        'Desire — wanting to participate in and support the change (a motivation gap, not a training gap).',
        'Knowledge — knowing how to change.',
        'Ability — actually being able to perform the new behavior (needs practice, coaching, and removed obstacles).',
        'Reinforcement — sustaining the change over time (measurement, recognition, consequences).',
      ],
      howItWorks: [
        'Walk each person through the five outcomes in order, checking that each is genuinely achieved.',
        'Diagnose "barrier points" — a person with Knowledge but no Desire needs motivation work, not more training.',
        'Target the intervention at the missing outcome, then confirm the change sticks via reinforcement.',
      ],
      example:
        'When the RegTech firm rolls out a new job-leveling model, change leaders check each manager for Awareness (why leveling exists), Desire (buy-in), Knowledge (how to apply level criteria), Ability (can they actually grade a job), and Reinforcement (does the process keep the model current).',
      application:
        'Used by change leaders, HR, and managers to diagnose individual readiness before and during a change. Supports decisions on where to invest communication, training, coaching, and recognition. It is the individual lens; pair it with Kotter\u2019s organizational lens.',
    },
    related: ['kotter'],
    relatedTools: ['cs-change', 'governance-charter'],
    relatedTopics: ['governance', 'organization-design'],
  },
  {
    id: 'kotter',
    name: 'Kotter 8-Step',
    category: 'Change',
    flag: 'PROPRIETARY',
    license: 'Proprietary',
    note: 'Organizational change from urgency through embedding.',
    purpose: 'A sequence for mobilizing an entire organization through large-scale change.',
    usage: 'Use for organization-wide transformations where individual readiness is not enough.',
    content: {
      overview: [
        'Kotter\u2019s 8-Step Process is an organizational change framework for mobilizing an entire system.',
        'It sequences change from creating urgency through embedding it in culture, systems, and measurement.',
        'It solves the problem of leading large, complex transformations where individual readiness is not enough.',
      ],
      components: [
        'Create urgency — a credible "why now," without false crisis.',
        'Build a guiding coalition — cross-level, credible sponsors.',
        'Form a strategic vision — a clear, communicable future state.',
        'Enlist a volunteer army — broad buy-in, not just compliance.',
        'Enable action by removing barriers — kill structural and process blockers.',
        'Generate short-term wins — visible, credible, early results.',
        'Sustain acceleration — don\u2019t rest after the first wins.',
        'Institute change — embed in systems, culture, and measurement.',
      ],
      howItWorks: [
        'Line the organization up in sequence: urgency → coalition → vision → volunteer army.',
        'Clear the path by removing barriers, prove progress with short-term wins, then keep pressing rather than declaring victory early.',
        'Institutionalize the change only once results are real and reinforced.',
      ],
      example:
        'When the RegTech company decides to become skills-based, leadership creates urgency around the regulatory talent crunch, forms a coalition spanning engineering, HR, and compliance, and proves the case with short-term wins like a pilot internal talent marketplace before scaling.',
      application:
        'Used by executives and change leaders for organization-wide transformations. Supports decisions on sponsorship, sequencing, communication, and when victory can be declared. Modern evolution: the steps run continuously as accelerators rather than a one-time linear sequence.',
    },
    related: ['adkar'],
    relatedTools: ['cs-change', 'governance-charter'],
    relatedTopics: ['governance', 'organization-design'],
  },
  {
    id: 'bbbb',
    name: 'Build / Buy / Borrow / Bridge',
    category: 'Workforce Planning',
    flag: 'SYNTHESIS',
    license: 'Original synthesis',
    note: 'Resourcing levers for closing workforce gaps.',
    purpose: 'Turns a workforce gap into an action plan — the payoff step in Demand → Supply → Gap → action.',
    usage: 'Use to convert gap analysis into resourcing, budget, and talent-investment decisions.',
    content: {
      overview: [
        'Build / Buy / Borrow / Bridge is a workforce-planning toolkit of four resourcing levers for closing gaps between future talent demand and current supply.',
        'It answers "we need capability we don\u2019t have — how do we get it?" with four distinct options.',
        'The older, well-documented framing was Build/Buy/Borrow; "Bridge" is a newer fourth lever, treated as synthesis in the research.',
      ],
      components: [
        'Build — develop the capability internally (e.g., upskilling and development).',
        'Buy — hire external talent.',
        'Borrow — contract, consult, or outsource to get capability without hiring.',
        'Bridge — redeploy or transition existing talent into new roles, or use contingent arrangements to cover gaps until a permanent solution exists.',
      ],
      howItWorks: [
        'Establish demand and supply — understand the environment, analyze the workforce, determine future needs.',
        'Identify the gap between demand and supply.',
        'Choose the right lever or mix per skill/role based on urgency, cost, and how long building takes.',
        'Monitor and evaluate the resourcing plan over time.',
      ],
      example:
        'A RegTech firm facing a shortage of AI-regulatory specialists Borrows contract consultants while Building an internal upskilling track for junior analysts, and Bridges internal data scientists into the new specialty.',
      application:
        'Used by workforce planners, HR business partners, and executives to turn gap analysis into an action plan. Supports resourcing, budget, and talent-investment decisions as the payoff step in the Demand → Supply → Gap → action flow.',
    },
    related: ['heatmap'],
    relatedTools: ['business-case', 'capability-heatmap'],
    relatedTopics: ['workforce-planning', 'capability-gaps'],
  },
];

export function getFramework(id: string): Framework | undefined {
  return FRAMEWORKS.find((f) => f.id === id);
}
