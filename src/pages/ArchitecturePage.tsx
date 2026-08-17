import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ArchitectureMap } from '../components/diagram/ArchitectureMap';
import { MethodologyMap } from '../components/diagram/MethodologyMap';
import { TOPICS } from '../data/topics';
import { getArchitectureNode } from '../data/architecture';
import { getBuildPhase, getBuildPhaseForTopic } from '../data/build-phases';
import { FRAMEWORKS } from '../data/frameworks';
import { STAGES } from '../data/stages';
import { TOOLS } from '../data/tools';

function topicTitle(id: string): string {
  return TOPICS.find((t) => t.id === id)?.title ?? id;
}

function toolTitle(id: string): string {
  return TOOLS.find((t) => t.id === id)?.title ?? id;
}

function frameworkName(id: string): string {
  return FRAMEWORKS.find((f) => f.id === id)?.name ?? id;
}

export function ArchitecturePage() {
  const [params, setParams] = useSearchParams();
  const [expandedPhaseId, setExpandedPhaseId] = useState<string | null>(params.get('phase'));
  const [selectedId, setSelectedId] = useState<string | null>(params.get('node'));
  const detailRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  // Keep state in sync with the URL so deep links and back/forward work.
  // When only a topic is given, expand the stage it belongs to.
  useEffect(() => {
    const nodeParam = params.get('node');
    const phaseParam = params.get('phase');
    setSelectedId(nodeParam);
    if (phaseParam) {
      setExpandedPhaseId(phaseParam);
    } else if (nodeParam) {
      setExpandedPhaseId(getBuildPhaseForTopic(nodeParam)?.id ?? null);
    } else {
      setExpandedPhaseId(null);
    }
  }, [params]);

  const node = selectedId ? getArchitectureNode(selectedId) : undefined;
  const topic = selectedId ? TOPICS.find((t) => t.id === selectedId) : undefined;
  const parentPhase = selectedId ? getBuildPhaseForTopic(selectedId) : undefined;
  const relatedStages = selectedId ? STAGES.filter((s) => s.topicIds.includes(selectedId)) : [];

  const spineIndex = selectedId ? TOPICS.findIndex((t) => t.id === selectedId) : -1;
  const prevTopic = spineIndex > 0 ? TOPICS[spineIndex - 1] : undefined;
  const nextTopic = spineIndex >= 0 && spineIndex < TOPICS.length - 1 ? TOPICS[spineIndex + 1] : undefined;

  function syncParams(phase: string | null, node: string | null) {
    const next: Record<string, string> = {};
    if (phase) next.phase = phase;
    if (node) next.node = node;
    setParams(next, { replace: true });
  }

  function togglePhase(id: string) {
    const next = expandedPhaseId === id ? null : id;
    setExpandedPhaseId(next);
    syncParams(next, selectedId);
  }

  function selectTopic(id: string) {
    setSelectedId(id);
    const parent = getBuildPhaseForTopic(id);
    const nextPhase = parent ? parent.id : null;
    setExpandedPhaseId(nextPhase);
    syncParams(nextPhase, id);
    // On narrow viewports the detail panel sits below the map; bring it up.
    if (window.innerWidth <= 1080 && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function selectAdjacent(id: string | undefined) {
    if (!id) return;
    selectTopic(id);
  }

  function focusPhase(id: string) {
    setExpandedPhaseId(id);
    syncParams(id, null);
    setSelectedId(null);
    if (mapRef.current) {
      mapRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const methodologyPhase = params.get('method');

  function toggleMethodPhase(key: string) {
    const next = methodologyPhase === key ? null : key;
    const nextParams: Record<string, string> = {};
    if (params.get('phase')) nextParams.phase = params.get('phase')!;
    if (params.get('node')) nextParams.node = params.get('node')!;
    if (next) nextParams.method = next;
    setParams(nextParams, { replace: true });
  }

  function expandMethodPhase(key: string) {
    if (methodologyPhase !== key) {
      const nextParams: Record<string, string> = {};
      if (params.get('phase')) nextParams.phase = params.get('phase')!;
      if (params.get('node')) nextParams.node = params.get('node')!;
      nextParams.method = key;
      setParams(nextParams, { replace: true });
    }
  }

  const selectedPhase = expandedPhaseId ? getBuildPhase(expandedPhaseId) : undefined;

  return (
    <>
      <div className="container page-hero">
        <span className="eyebrow">How to Build It</span>
        <h1>The one connected architecture — built step by step</h1>
        <p className="lede">
          People Architecture is built in a clear order: understand the need, assess what exists
          today, build the central spine, describe the people, close the capability gaps, validate,
          run the system, then measure and govern it. This map shows that build as a journey — where
          you start, what each stage produces, and what comes next.
        </p>
      </div>

      <div className="container section">
        <div className="am-guide">
          <div className="am-guide__step">
            <span className="am-guide__num">1</span>
            <span className="am-guide__text">
              Start at <strong>Start here</strong> and follow the journey top to bottom.
            </span>
          </div>
          <span className="am-guide__arrow" aria-hidden="true">
            ↓
          </span>
          <div className="am-guide__step">
            <span className="am-guide__num">2</span>
            <span className="am-guide__text">
              Open a stage to see <strong>what it does</strong>, <strong>why it matters</strong>, and{' '}
              <strong>what it produces</strong>.
            </span>
          </div>
          <span className="am-guide__arrow" aria-hidden="true">
            ↓
          </span>
          <div className="am-guide__step">
            <span className="am-guide__num">3</span>
            <span className="am-guide__text">
              Jump from any stage to its <strong>frameworks</strong>, <strong>tools</strong>, or{' '}
              <strong>learning modules</strong>.
            </span>
          </div>
        </div>

        <div className="am-layout">
          <div className="am-layout__map" ref={mapRef}>
            <Card padded flat>
              <ArchitectureMap
                expandedPhaseId={expandedPhaseId}
                onTogglePhase={togglePhase}
                selectedTopicId={selectedId}
                onSelectTopic={selectTopic}
              />
              <div className="abm-legend" aria-label="Legend">
                <span className="abm-legend__title">Reading the map</span>
                <span className="abm-legend__item abm-legend__item--start">
                  <span className="abm-legend__swatch" /> Start here
                </span>
                <span className="abm-legend__item">
                  <span className="abm-chip abm-chip--input abm-chip--demo">Input</span> What you need
                </span>
                <span className="abm-legend__item">
                  <span className="abm-chip abm-chip--decision abm-chip--demo">Decision</span> A choice to make
                </span>
                <span className="abm-legend__item">
                  <span className="abm-chip abm-chip--output abm-chip--demo">Output</span> What you produce
                </span>
                <span className="abm-legend__item abm-legend__item--done">
                  <span className="abm-legend__swatch" /> Done — the outcome
                </span>
              </div>
            </Card>
          </div>

          <div className="am-layout__detail" ref={detailRef}>
            {node && topic ? (
              <Card className="node-panel" padded>
                <div className="node-panel__header">
                  <div>
                    <div className="card__eyebrow">Architecture topic</div>
                    <h2 className="node-panel__title">{topic.title}</h2>
                  </div>
                  {topic.id === 'job-architecture' ? (
                    <Badge variant="primary">Central spine</Badge>
                  ) : (
                    <Badge variant="neutral">Layer</Badge>
                  )}
                </div>

                {parentPhase ? (
                  <button
                    type="button"
                    className="node-panel__crumb"
                    onClick={() => focusPhase(parentPhase.id)}
                  >
                    Part of — {parentPhase.name}
                  </button>
                ) : null}

                <div className="node-panel__nav">
                  <button
                    type="button"
                    className="node-panel__nav-btn"
                    disabled={!prevTopic}
                    onClick={() => selectAdjacent(prevTopic?.id)}
                  >
                    <span className="node-panel__nav-dir">Prev</span>
                    {prevTopic ? prevTopic.title : '—'}
                  </button>
                  <button
                    type="button"
                    className="node-panel__nav-btn node-panel__nav-btn--next"
                    disabled={!nextTopic}
                    onClick={() => selectAdjacent(nextTopic?.id)}
                  >
                    <span className="node-panel__nav-dir">Next</span>
                    {nextTopic ? nextTopic.title : '—'}
                  </button>
                </div>

                <div className="node-panel__grid">
                  <section className="node-section">
                    <h4 className="node-section__label">Definition</h4>
                    <p className="muted">{node.definition}</p>
                  </section>
                  <section className="node-section">
                    <h4 className="node-section__label">Purpose</h4>
                    <p className="muted">{node.purpose}</p>
                  </section>
                </div>

                <div className="node-panel__grid node-panel__grid--lists">
                  <section className="node-section">
                    <h4 className="node-section__label">Key decisions</h4>
                    <ul className="node-list">
                      {node.decisions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                  <section className="node-section">
                    <h4 className="node-section__label">Frameworks used here</h4>
                    {node.relatedFrameworks.length === 0 ? (
                      <p className="muted small">No dedicated framework — the method itself is covered in the stage.</p>
                    ) : (
                      <div className="node-chips">
                        {node.relatedFrameworks.map((fid) => (
                          <Link key={fid} to={`/frameworks?f=${fid}`} className="pill">
                            {frameworkName(fid)}
                          </Link>
                        ))}
                      </div>
                    )}
                  </section>
                </div>

                <div className="node-panel__grid node-panel__grid--lists">
                  <section className="node-section">
                    <h4 className="node-section__label">Inputs</h4>
                    <ul className="node-list">
                      {node.inputs.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                  <section className="node-section">
                    <h4 className="node-section__label">Outputs</h4>
                    <ul className="node-list">
                      {node.outputs.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                </div>

                <section className="node-section">
                  <h4 className="node-section__label">Process</h4>
                  <ol className="node-list node-list--numbered">
                    {node.process.map((item, i) => (
                      <li key={item}>
                        <span className="node-list__num">{i + 1}</span> {item}
                      </li>
                    ))}
                  </ol>
                </section>

                <section className="node-section">
                  <h4 className="node-section__label">Dependencies</h4>
                  {node.dependencies.length === 0 ? (
                    <p className="muted small">This is a root layer — nothing precedes it.</p>
                  ) : (
                    <div className="node-chips">
                      {node.dependencies.map((dep) => (
                        <button
                          key={dep}
                          type="button"
                          className="pill is-active"
                          onClick={() => selectAdjacent(dep)}
                        >
                          {topicTitle(dep)}
                        </button>
                      ))}
                    </div>
                  )}
                </section>

                <section className="node-section node-example">
                  <h4 className="node-section__label">Example — the RegTech/SaaS organization</h4>
                  <p>{node.example}</p>
                </section>

                <div className="node-panel__grid node-panel__grid--lists">
                  <section className="node-section">
                    <h4 className="node-section__label">Related templates</h4>
                    {node.relatedTemplates.length === 0 ? (
                      <p className="muted small">No templates yet.</p>
                    ) : (
                      <div className="node-chips">
                        {node.relatedTemplates.map((tid) => (
                          <Link key={tid} to="/tools" className="pill">
                            {toolTitle(tid)}
                          </Link>
                        ))}
                      </div>
                    )}
                  </section>
                  <section className="node-section">
                    <h4 className="node-section__label">Related modules</h4>
                    {relatedStages.length === 0 ? (
                      <p className="muted small">No dedicated stage yet.</p>
                    ) : (
                      <div className="node-chips">
                        {relatedStages.map((s) => (
                          <Link key={s.id} to={`/journey?stage=${s.id}`} className="pill">
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </section>
                </div>
              </Card>
            ) : (
              <Card className="node-panel node-panel--empty" padded>
                <div className="card__eyebrow">Architecture topic</div>
                <h2 className="node-panel__title">Open a stage, then pick a topic</h2>
                <p className="muted">
                  Select any stage on the map to expand it, then choose one of its topic chips to
                  open its plain-language definition, purpose, key decisions, process, example, and
                  the related frameworks, tools, and modules.
                </p>
                {selectedPhase ? (
                  <button type="button" className="btn btn--primary btn--sm" onClick={() => togglePhase(expandedPhaseId!)}>
                    Close “{selectedPhase.name}”
                  </button>
                ) : null}
              </Card>
            )}
          </div>
        </div>
      </div>

      <div className="container section">
        <div className="section-head">
          <span className="eyebrow">Consulting methodology</span>
          <h2 className="section-title">The method behind every stage</h2>
          <p className="section-sub">
            Each build stage is executed through the same disciplined consulting methodology —
            discover, diagnose, design, validate, implement, adopt, govern, and improve. Open a
            phase to see its objective, the room, the agenda, and what it produces.
          </p>
        </div>
        <Card padded>
          <MethodologyMap
            expandedPhaseKey={methodologyPhase}
            onTogglePhase={toggleMethodPhase}
            onExpandPhase={expandMethodPhase}
          />
        </Card>
      </div>
    </>
  );
}
