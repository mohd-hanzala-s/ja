import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { FrameworkDetailModal } from '../components/content/framework/FrameworkDetailModal';
import { ToolDetailModal } from '../components/content/tool/ToolDetailModal';
import { getFramework } from '../data/frameworks';
import type { ToolItem } from '../data/tools';import { getConcept } from '../data/finder-concepts';
import {
  findRecommendation,
  detectConcepts,
  type Confidence,
  type FinderOutcome,
  type FinderResult,
  type Recommendation,
  type ToolRecommendation,
} from '../lib/finder';
import { ResearchPanel } from '../components/content/finder/ResearchPanel';
import type { ResearchRequest } from '../lib/research';

const EXAMPLES = [
  'We have inconsistent job titles for similar work across departments.',
  "We don't know what skills are required for our critical roles.",
  "Employees don't understand how they progress from one role to another.",
  'We need to identify what training employees need for their roles.',
  'Managers evaluate similar roles using completely different criteria.',
  "We have a people problem and don't know where to start.",
];

const CONFIDENCE_VARIANT: Record<Confidence, 'success' | 'accent' | 'warning' | 'neutral'> = {
  High: 'success',
  Strong: 'accent',
  Moderate: 'warning',
  Weak: 'neutral',
};

function ConfidenceBadge({ confidence }: { confidence: Confidence }) {
  return <Badge variant={CONFIDENCE_VARIANT[confidence]}>{confidence}</Badge>;
}

function Chips({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <span className="node-chips">
      {items.map((item) => (
        <span key={item} className="pill">
          {item}
        </span>
      ))}
    </span>
  );
}

interface RecommendationRowProps {
  rec: Recommendation;
  step: string;
  onOpen: (id: string) => void;
}

function RecommendationRow({ rec, step, onOpen }: RecommendationRowProps) {
  return (
    <li className="finder-rec">
      <div className="finder-rec__head">
        <span className="finder-rec__step">{step}</span>
        <div className="finder-rec__titles">
          <h3 className="finder-rec__name">{rec.framework.name}</h3>
          <ConfidenceBadge confidence={rec.confidence} />
        </div>
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() => onOpen(rec.framework.id)}
        >
          Open framework
        </button>
      </div>
      <p className="finder-rec__why">{rec.why}</p>
      {rec.evidence.framework.length > 0 ? (
        <div className="finder-rec__evidence">
          <span className="muted small">Addresses:</span> <Chips items={rec.evidence.framework} />
        </div>
      ) : null}
    </li>
  );
}

function ToolRow({ rec, onOpen }: { rec: ToolRecommendation; onOpen: (t: ToolItem) => void }) {
  return (
    <button type="button" className="finder-tool" onClick={() => onOpen(rec.tool)}>
      <div className="finder-tool__body">
        <span className="finder-tool__title">{rec.tool.title}</span>
        <span className="finder-tool__role">{rec.role}</span>
      </div>
      <span className="finder-tool__phase">{rec.phase}</span>
    </button>
  );
}

function LearnMoreLinks({ result }: { result: NonNullable<FinderResultFromOutcome> }) {
  const { frameworks, tools, topics, stages } = result.learnMore;
  return (
    <div className="finder-learn">
      {frameworks.length > 0 ? (
        <div className="finder-learn__group">
          <span className="finder-learn__label">Frameworks</span>
          <div className="node-chips">
            {frameworks.map((f) => (
              <Link key={f.id} to={`/frameworks?f=${f.id}`} className="pill">
                {f.name}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
      {tools.length > 0 ? (
        <div className="finder-learn__group">
          <span className="finder-learn__label">Tools &amp; templates</span>
          <div className="node-chips">
            {tools.map((t) => (
              <Link key={t.id} to={`/tools?tool=${t.id}`} className="pill">
                {t.title}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
      {topics.length > 0 ? (
        <div className="finder-learn__group">
          <span className="finder-learn__label">Architecture map</span>
          <div className="node-chips">
            {topics.map((t) => (
              <Link key={t.id} to={`/architecture?node=${t.id}`} className="pill">
                {t.title}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
      {stages.length > 0 ? (
        <div className="finder-learn__group">
          <span className="finder-learn__label">Learning journey</span>
          <div className="node-chips">
            {stages.map((s) => (
              <Link key={s.id} to={`/journey/${s.id}`} className="pill">
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function researchRequestFor(
  problem: string,
  outcome: FinderOutcome
): ResearchRequest {
  const conceptIds = detectConcepts(problem).map((d) => d.concept.id);
  if (outcome.kind === 'result') {
    const best = outcome.result.best.framework;
    return {
      problem,
      concepts: conceptIds,
      topFrameworkId: best.id,
      topFrameworkName: best.name,
    };
  }
  if (outcome.kind === 'no-match') {
    // No concepts detected, but the outcome offers "start from these areas"
    // concept ids — research those instead of the raw problem text.
    return { problem, concepts: outcome.related.slice(0, 2) };
  }
  if (outcome.kind === 'low-confidence') {
    const first = outcome.partial[0];
    return {
      problem,
      concepts: conceptIds,
      topFrameworkId: first?.framework.id,
      topFrameworkName: first?.framework.name,
    };
  }
  return { problem, concepts: [] };
}

type FinderResultFromOutcome = FinderResult;

function ResultView({
  result,
  researchRequest,
  onOpenFramework,
  onOpenTool,
}: {
  result: FinderResultFromOutcome;
  researchRequest: ResearchRequest;
  onOpenFramework: (id: string) => void;
  onOpenTool: (t: ToolItem) => void;
}) {
  return (
    <div className="finder-results">
      <Card className="finder-interpretation">
        <span className="eyebrow">What the library found</span>
        <p className="finder-interpretation__text">{result.interpretation}</p>
        {result.concepts.length > 0 ? (
          <div className="finder-interpretation__signals">
            <span className="muted small">Signals matched in your problem:</span>{' '}
            <Chips items={result.concepts} />
          </div>
        ) : null}
      </Card>

      <section className="finder-block">
        <div className="section-head">
          <span className="eyebrow">Recommended sequence</span>
          <h2 className="section-title">The framework to start with</h2>
          <p className="section-sub">
            Start with the primary framework. The supporting frameworks pair with it — they cover
            the same area or the next step you will need.
          </p>
        </div>
        <ol className="finder-seq">
          <RecommendationRow rec={result.best} step="Primary" onOpen={onOpenFramework} />
          {result.supporting.map((rec, i) => (
            <RecommendationRow key={rec.framework.id} rec={rec} step={`Supporting ${i + 1}`} onOpen={onOpenFramework} />
          ))}
        </ol>
      </section>

      {result.tools.length > 0 ? (
        <section className="finder-block">
          <div className="section-head">
            <span className="eyebrow">Tools &amp; templates</span>
            <h2 className="section-title">What to use to do it</h2>
            <p className="section-sub">
              Ready-to-use templates, worked examples, and cheat sheets from the library that
              support this framework.
            </p>
          </div>
          <div className="finder-tools">
            {result.tools.map((rec) => (
              <ToolRow key={rec.tool.id} rec={rec} onOpen={onOpenTool} />
            ))}
          </div>
        </section>
      ) : null}

      {result.implementation.length > 0 ? (
        <section className="finder-block">
          <div className="section-head">
            <span className="eyebrow">How to implement</span>
            <h2 className="section-title">How {result.best.framework.name} is used</h2>
          </div>
          <ol className="finder-list">
            {result.implementation.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>
      ) : null}

      {result.outputs.length > 0 ? (
        <section className="finder-block">
          <div className="section-head">
            <span className="eyebrow">Expected outputs</span>
            <h2 className="section-title">What you will have at the end</h2>
          </div>
          <ul className="finder-list">
            {result.outputs.map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="finder-block">
        <div className="section-head">
          <span className="eyebrow">Learn more</span>
          <h2 className="section-title">Dive deeper</h2>
        </div>
        <LearnMoreLinks result={result} />
      </section>

      <section className="finder-block">
        <ResearchPanel request={researchRequest} />
      </section>

      <p className="muted small center">
        Every recommendation comes from the academy's own framework and tool library. Nothing here
        is generated by a model — confidence is a label, not a percentage.
      </p>
    </div>
  );
}

export function FinderPage() {
  const [params] = useSearchParams();
  const [input, setInput] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState('');
  const [outcome, setOutcome] = useState<FinderOutcome | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedFrameworkId, setSelectedFrameworkId] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState<ToolItem | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const didInit = useRef(false);

  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    const q = params.get('q');
    if (q && q.trim()) submit(q);
    // run once on mount; submit() is stable enough for this purpose
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedFramework = useMemo(
    () => (selectedFrameworkId ? getFramework(selectedFrameworkId) : undefined),
    [selectedFrameworkId]
  );

  function scrollToResults() {
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function submit(text?: string) {
    const value = (text ?? input).trim();
    if (!value) {
      setError('Describe the problem in a sentence or two — for example, "We have inconsistent job titles across departments."');
      return;
    }
    setError(null);
    setLastSubmitted(value);
    setOutcome(findRecommendation(value));
    scrollToResults();
  }

  function chooseScope(scope: string) {
    setOutcome(findRecommendation(lastSubmitted, { scope }));
    scrollToResults();
  }

  function useExample(example: string) {
    setInput(example);
    submit(example);
  }

  function reset() {
    setOutcome(null);
    setError(null);
    setInput('');
    setLastSubmitted('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">Framework Finder</span>
        <h1>Describe the problem. Find the framework.</h1>
        <p className="lede">
          Tell us what you are trying to solve in plain language. The finder searches the
          academy's own framework and tool library, ranks the best matches, and shows you{' '}
          <strong>why</strong> — with the tools to implement it and the outputs you should
          expect.
        </p>
      </div>

      <div className="container section">
        <Card padded flat className="finder-input-card">
          <div className="finder-input-card__row">
            <label className="finder-textarea-wrap" htmlFor="finder-problem">
              <span className="sr-only">Describe your problem</span>
              <textarea
                id="finder-problem"
                className="finder-textarea"
                placeholder="e.g. We have inconsistent job titles for similar work across departments…"
                value={input}
                maxLength={2000}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (error) setError(null);
                }}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit();
                }}
              />
            </label>
            <div className="finder-input-card__side">
              <p className="muted small">How do you want to start?</p>
              <Button onClick={() => submit()} size="lg" block>
                Find frameworks
              </Button>
            </div>
          </div>

          {error ? (
            <p className="finder-error" role="alert">
              {error}
            </p>
          ) : null}

          {outcome === null ? (
            <div className="finder-examples">
              <span className="eyebrow">Stuck? Try one of these</span>
              <div className="finder-examples__list">
                {EXAMPLES.map((ex) => (
                  <button key={ex} type="button" className="finder-example" onClick={() => useExample(ex)}>
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </Card>
      </div>

      <div className="container section" ref={resultsRef}>
        {outcome === null || outcome.kind === 'empty' ? (
          <Card padded flat className="finder-empty">
            <span className="eyebrow">How it works</span>
            <h3 className="section-title">Three steps to a grounded answer</h3>
            <ol className="finder-list">
              <li>
                <strong>You describe the problem</strong> — any way you would say it to a
                consultant.
              </li>
              <li>
                <strong>We map it to the library</strong> — the finder matches everyday language
                to the frameworks and tools already in this academy.
              </li>
              <li>
                <strong>You get a reason, not just a name</strong> — the best framework, why it
                fits, what to use, how to implement it, and what you will have at the end.
              </li>
            </ol>
          </Card>
        ) : null}

        {outcome?.kind === 'low-confidence' ? (
          <Card padded flat className="finder-followup">
            <span className="eyebrow">One more thing</span>
            <h3 className="section-title">{outcome.followUp.question}</h3>
            <p className="section-sub">
              Your problem is clear enough to make a start on — these are the closest matches so
              far — but one detail would sharpen the recommendation.
            </p>
            {outcome.partial.length > 0 ? (
              <ol className="finder-seq">
                {outcome.partial.map((rec) => (
                  <RecommendationRow key={rec.framework.id} rec={rec} step="Possible match" onOpen={setSelectedFrameworkId} />
                ))}
              </ol>
            ) : null}
            <div className="finder-followup__options">
              {outcome.followUp.options.map((opt) => (
                <button key={opt.id} type="button" className="btn btn--secondary" onClick={() => chooseScope(opt.id)}>
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="finder-research-inline">
              <ResearchPanel request={researchRequestFor(lastSubmitted, outcome)} />
            </div>
            <p className="muted small" style={{ marginTop: 12 }}>
              Not sure? Pick the closest one — you can always ask again.
            </p>
          </Card>
        ) : null}

        {outcome?.kind === 'no-match' ? (
          <Card padded flat className="finder-nomatch">
            <span className="eyebrow">No strong match</span>
            <h3 className="section-title">The library did not lock on to anything</h3>
            <p className="section-sub">
              Nothing in the academy's framework library clearly addresses what you described.
              Try rephrasing with more of the words you would use on a discovery call, or pick
              one of the areas below to start from.
            </p>
            {outcome.related.length > 0 ? (
              <div className="finder-nomatch__areas">
                {outcome.related.map((conceptId) => {
                  const concept = getConcept(conceptId);
                  if (!concept) return null;
                  const first = concept.frameworks[0];
                  return (
                    <span key={conceptId} className="node-chips">
                      {first ? (
                        <Link to={`/frameworks?f=${first}`} className="pill">
                          {concept.label}
                        </Link>
                      ) : (
                        <span className="pill">{concept.label}</span>
                      )}
                    </span>
                  );
                })}
              </div>
            ) : null}
            <div className="finder-followup__options" style={{ marginTop: 16 }}>
              <Link to="/frameworks" className="btn btn--secondary">
                Browse the framework library
              </Link>
              <Button variant="ghost" onClick={reset}>
                Ask another way
              </Button>
            </div>
            <div className="finder-research-inline">
              <ResearchPanel request={researchRequestFor(lastSubmitted, outcome)} />
            </div>
          </Card>
        ) : null}

        {outcome?.kind === 'result' ? (
          <ResultView
            result={outcome.result}
            researchRequest={researchRequestFor(lastSubmitted, outcome)}
            onOpenFramework={setSelectedFrameworkId}
            onOpenTool={setSelectedTool}
          />
        ) : null}

        {outcome !== null && outcome.kind !== 'empty' ? (
          <div className="finder-reset">
            <Button variant="ghost" onClick={reset}>
              Ask another question
            </Button>
          </div>
        ) : null}
      </div>

      {selectedFramework ? (
        <FrameworkDetailModal
          framework={selectedFramework}
          onClose={() => setSelectedFrameworkId(null)}
          onNavigate={setSelectedFrameworkId}
        />
      ) : null}
      {selectedTool ? (
        <ToolDetailModal tool={selectedTool} onClose={() => setSelectedTool(null)} />
      ) : null}
    </>
  );
}
