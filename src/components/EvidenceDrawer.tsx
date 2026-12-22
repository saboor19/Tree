import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  Crosshair,
  Globe,
  Landmark,
  MapPin,
  Scale,
  ScrollText,
  Users,
  X,
} from 'lucide-react';
import { EDGES, FIGURES_BY_ID, LEVEL_META, STRUCTURAL_CHILDREN } from '../data/lineageData';
import { RANK_META, type FigureNode } from '../types/lineage';

type DrawerTab = 'quran' | 'hadith' | 'historical' | 'comparative' | 'relations' | 'time';

interface EvidenceDrawerProps {
  figure: FigureNode;
  isExpanded: boolean;
  onClose: () => void;
  onNavigateToNode: (id: string) => void;
  onToggleExpand: (id: string) => void;
  onCenterNode: (id: string) => void;
}

const RELATION_KIND_LABELS: Record<string, string> = {
  parent: 'Parents',
  spouse: 'Spouses',
  child: 'Children',
  sibling: 'Siblings',
  kin: 'Kinship & Contemporaries',
  contemporary: 'Contemporaries',
  predecessor: 'Predecessors',
  successor: 'Successors & Legacy',
};

export function EvidenceDrawer({
  figure,
  isExpanded,
  onClose,
  onNavigateToNode,
  onToggleExpand,
  onCenterNode,
}: EvidenceDrawerProps) {
  // Default strictly in requested scholarly hierarchy: Qur'an -> Hadith -> Historical
  const defaultTab: DrawerTab = useMemo(() => {
    if (figure.evidence.quran.length > 0) return 'quran';
    if (figure.evidence.hadith.length > 0) return 'hadith';
    return 'historical';
  }, [figure]);

  const [activeTab, setActiveTab] = useState<DrawerTab>(defaultTab);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [figure.id, defaultTab]);

  const hasChildren = (STRUCTURAL_CHILDREN.get(figure.id) ?? []).length > 0;
  const rankMeta = RANK_META[figure.rank];
  const comparativeEntries = figure.evidence.comparative ?? [];
  const levelMeta = LEVEL_META[figure.level];

  const predecessors = useMemo(() => {
    return EDGES.filter((e) => e.to === figure.id)
      .map((e) => ({ edge: e, node: FIGURES_BY_ID.get(e.from) }))
      .filter((x): x is { edge: typeof x.edge; node: FigureNode } => Boolean(x.node));
  }, [figure.id]);

  const successors = useMemo(() => {
    return EDGES.filter((e) => e.from === figure.id)
      .map((e) => ({ edge: e, node: FIGURES_BY_ID.get(e.to) }))
      .filter((x): x is { edge: typeof x.edge; node: FigureNode } => Boolean(x.node));
  }, [figure.id]);

  const relationCount =
    figure.relations && figure.relations.length > 0
      ? figure.relations.length
      : predecessors.length + successors.length;

  const groupedRelations = useMemo(() => {
    const groups = new Map<string, NonNullable<FigureNode['relations']>>();
    for (const rel of figure.relations ?? []) {
      const list = groups.get(rel.kind) ?? [];
      list.push(rel);
      groups.set(rel.kind, list);
    }
    return Array.from(groups.entries());
  }, [figure.relations]);

  return (
    <aside
      id="evidence-drawer"
      className="evidence-drawer"
      aria-label={`Details and evidence for ${figure.name}`}
    >
      <div className="drawer-header">
        <button
          type="button"
          id="close-drawer-btn"
          className="drawer-close-btn"
          aria-label="Close panel"
          onClick={onClose}
        >
          <X size={15} />
        </button>

        <div className="drawer-kicker">
          <span>Level {figure.level}</span>
          <span>·</span>
          <span>{levelMeta?.name ?? figure.category}</span>
        </div>

        <div className="drawer-arabic" dir="rtl">
          {figure.arabicName}
        </div>

        <h2 className="drawer-name">
          {figure.name}{' '}
          {figure.honorific !== 'Bridge' && figure.honorific !== 'History' && (
            <span style={{ color: 'var(--accent-gold)', fontSize: '0.68em', fontWeight: 600 }}>
              {figure.honorific}
            </span>
          )}
        </h2>
        <p className="drawer-title">{figure.title}</p>

        {/* Explicit Prophetic Classification Badge (Nabi / Rasul / Ulu al-'Azm / etc.) */}
        <div className={`rank-banner tone-${rankMeta.tone}`}>
          <div className="rank-banner-top">
            <span className="rank-label">{rankMeta.label}</span>
            <span className="rank-arabic" dir="rtl">
              {rankMeta.arabic}
            </span>
          </div>
          {figure.rankNote && <p className="rank-note">{figure.rankNote}</p>}
        </div>

        <div className="drawer-meta-row">
          <span className="drawer-meta-item">
            <Calendar size={12} />
            {figure.timeRegion?.approximateWindow ?? figure.era}
          </span>
          <span className="drawer-meta-item">
            <MapPin size={12} />
            {figure.region}
          </span>
        </div>

        <div className="drawer-action-row">
          {hasChildren && (
            <button
              type="button"
              id="drawer-toggle-expand"
              className="btn-ghost active"
              onClick={() => onToggleExpand(figure.id)}
            >
              {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              {isExpanded ? 'Collapse branch' : 'Expand branch'}
            </button>
          )}
          <button
            type="button"
            id="drawer-center-node"
            className="btn-ghost"
            onClick={() => onCenterNode(figure.id)}
          >
            <Crosshair size={13} />
            Focus in tree
          </button>
        </div>
      </div>

      {/* Scrollable multi-tab bar ordered cleanly */}
      <div className="drawer-tabs" role="tablist" aria-label="Figure details and sources">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quran'}
          className={`drawer-tab ${activeTab === 'quran' ? 'active' : ''}`}
          onClick={() => setActiveTab('quran')}
        >
          <BookOpen size={13} />
          Qur’an
          <span className="tab-count">{figure.evidence.quran.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'hadith'}
          className={`drawer-tab ${activeTab === 'hadith' ? 'active' : ''}`}
          onClick={() => setActiveTab('hadith')}
        >
          <ScrollText size={13} />
          Hadith
          <span className="tab-count">{figure.evidence.hadith.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'historical'}
          className={`drawer-tab ${activeTab === 'historical' ? 'active' : ''}`}
          onClick={() => setActiveTab('historical')}
        >
          <Landmark size={13} />
          History
          <span className="tab-count">{figure.evidence.historical.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          id="tab-comparative"
          aria-selected={activeTab === 'comparative'}
          title="Jewish & Christian comparative sources"
          className={`drawer-tab ${activeTab === 'comparative' ? 'active' : ''}`}
          onClick={() => setActiveTab('comparative')}
        >
          <Scale size={12} />
          Interfaith
          <span className="tab-count">{comparativeEntries.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          id="tab-relations"
          aria-selected={activeTab === 'relations'}
          className={`drawer-tab ${activeTab === 'relations' ? 'active' : ''}`}
          onClick={() => setActiveTab('relations')}
        >
          <Users size={13} />
          Relations
          <span className="tab-count">{relationCount}</span>
        </button>
        <button
          type="button"
          role="tab"
          id="tab-time"
          aria-selected={activeTab === 'time'}
          className={`drawer-tab ${activeTab === 'time' ? 'active' : ''}`}
          onClick={() => setActiveTab('time')}
        >
          <Clock size={13} />
          Time &amp; Region
        </button>
      </div>

      <div className="drawer-body">
        {/* QUR'AN / HADITH / HISTORICAL TABS */}
        {(activeTab === 'quran' || activeTab === 'hadith' || activeTab === 'historical') && (
          <>
            <p className="drawer-summary">{figure.summary}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {figure.evidence[activeTab].length > 0 ? (
                figure.evidence[activeTab].map((item, idx) => (
                  <article key={`${activeTab}-${idx}`} className="evidence-card">
                    <div className="evidence-card-head">
                      <span className={`evidence-source ${activeTab}`}>{item.source}</span>
                      <span className="evidence-ref">{item.reference}</span>
                    </div>
                    {item.arabic && (
                      <div className="evidence-arabic" dir="rtl">
                        {item.arabic}
                      </div>
                    )}
                    <p className="evidence-summary">{item.summary}</p>
                  </article>
                ))
              ) : (
                <div className="evidence-empty">
                  {activeTab === 'quran'
                    ? 'Not directly named in the Qur’an. Explore the Hadith or History tabs for authenticated and classical lineage sources.'
                    : activeTab === 'hadith'
                      ? 'No direct standalone Hadith entry recorded in this summary. See History for classical lineage context.'
                      : 'No additional historical entries required beyond revelation and authentic Hadith.'}
                </div>
              )}
            </div>

            <div className="genealogy-callout">
              <div className="genealogy-callout-label">Lineage &amp; Evidentiary Note</div>
              <p>{figure.genealogyNote}</p>
            </div>

            {figure.keyPoints.length > 0 && (
              <div className="connections-block">
                <span className="connections-heading">Key Highlights</span>
                <ul className="key-points-list">
                  {figure.keyPoints.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}

        {/* COMPARATIVE JEWISH / CHRISTIAN TAB */}
        {activeTab === 'comparative' && (
          <>
            <div className="comparative-disclaimer">
              <span className="connections-heading">Comparative Reference Scope</span>
              <p>
                Entries below note how this figure is mentioned in Jewish and Christian scriptures
                for cross-tradition context. In Islamic methodology, the <strong>Qur’an</strong>{' '}
                and authentic <strong>Hadith</strong> remain the primary criteria (al-furqan).
              </p>
            </div>

            {comparativeEntries.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {comparativeEntries.map((item, idx) => (
                  <article key={`comp-${idx}`} className="evidence-card">
                    <div className="evidence-card-head">
                      <span
                        className={`tradition-badge ${
                          item.tradition === 'Jewish' ? 'jewish' : 'christian'
                        }`}
                      >
                        {item.tradition} Tradition
                      </span>
                      <span className="evidence-ref">{item.reference}</span>
                    </div>
                    <div className="comparative-source-title">{item.source}</div>
                    {item.nameInTradition && (
                      <div className="comparative-name-row">
                        <span className="comparative-name-label">Named as:</span>{' '}
                        <span>{item.nameInTradition}</span>
                      </div>
                    )}
                    <p className="evidence-summary">{item.summary}</p>
                    {item.alignmentNote && (
                      <div className="alignment-note">
                        <strong>Note:</strong> {item.alignmentNote}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="evidence-empty">
                No comparative Jewish or Christian entries have been added for this figure yet.
                Prophet <strong>Ibrahim (AS)</strong> currently has full comparative sources loaded
                as our reference template.
              </div>
            )}
          </>
        )}

        {/* RELATIONS TAB */}
        {activeTab === 'relations' && (
          <>
            {groupedRelations.length > 0 ? (
              groupedRelations.map(([kind, items]) => (
                <div key={kind} className="connections-block">
                  <span className="connections-heading">
                    {RELATION_KIND_LABELS[kind] ?? kind}
                  </span>
                  <div className="relation-card-list">
                    {items.map((rel, idx) => {
                      const canJump = Boolean(rel.targetId && FIGURES_BY_ID.has(rel.targetId));
                      return (
                        <div
                          key={`${kind}-${idx}`}
                          className={`relation-card ${canJump ? 'clickable' : ''}`}
                          onClick={
                            canJump && rel.targetId
                              ? () => onNavigateToNode(rel.targetId!)
                              : undefined
                          }
                          role={canJump ? 'button' : undefined}
                          tabIndex={canJump ? 0 : undefined}
                          onKeyDown={
                            canJump && rel.targetId
                              ? (e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    onNavigateToNode(rel.targetId!);
                                  }
                                }
                              : undefined
                          }
                        >
                          <div className="relation-card-top">
                            <span className="relation-name">{rel.name}</span>
                            {rel.arabicName && (
                              <span className="relation-arabic" dir="rtl">
                                {rel.arabicName}
                              </span>
                            )}
                          </div>
                          <div className="relation-role-row">
                            <span className="relation-role">{rel.role}</span>
                            {canJump && (
                              <span className="relation-jump-hint">
                                Jump <ArrowUpRight size={11} />
                              </span>
                            )}
                          </div>
                          {rel.note && <p className="relation-note">{rel.note}</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            ) : (
              <>
                {predecessors.length > 0 && (
                  <div className="connections-block">
                    <span className="connections-heading">Predecessor(s)</span>
                    <div className="connection-chips">
                      {predecessors.map(({ edge, node }) => (
                        <button
                          key={edge.id}
                          type="button"
                          className="connection-chip"
                          onClick={() => onNavigateToNode(node.id)}
                        >
                          <ArrowUpRight size={12} style={{ color: 'var(--accent-gold)' }} />
                          <span>{node.name}</span>
                          <span className="connection-chip-rel">· {edge.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {successors.length > 0 && (
                  <div className="connections-block">
                    <span className="connections-heading">Successor(s) &amp; Connected</span>
                    <div className="connection-chips">
                      {successors.map(({ edge, node }) => (
                        <button
                          key={edge.id}
                          type="button"
                          className="connection-chip"
                          onClick={() => onNavigateToNode(node.id)}
                        >
                          <ArrowDownLeft size={12} style={{ color: 'var(--accent-emerald)' }} />
                          <span>{node.name}</span>
                          <span className="connection-chip-rel">· {edge.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* TIME & REGION TAB */}
        {activeTab === 'time' && (
          <>
            <div className="time-hero-card">
              <div className="time-hero-kicker">
                <Clock size={12} />
                <span>Approximate Era Window</span>
              </div>
              <div className="time-hero-value">
                {figure.timeRegion?.approximateWindow ?? figure.era}
              </div>
              <div className="time-hero-sub">
                {figure.timeRegion?.eraLabel ?? `Tree Level ${figure.level} · ${levelMeta?.name ?? ''}`}
              </div>
              {/* Visual level position strip */}
              <div className="timeline-strip" aria-label={`Level ${figure.level} of 10`}>
                {LEVEL_META.map((m) => (
                  <span
                    key={m.level}
                    className={`timeline-pip ${m.level === figure.level ? 'active' : m.level < figure.level ? 'past' : ''}`}
                    title={`Level ${m.level}: ${m.name}`}
                  />
                ))}
              </div>
              <div className="timeline-strip-labels">
                <span>Adam (AS)</span>
                <span>Level {figure.level}</span>
                <span>Ahl al-Bayt</span>
              </div>
            </div>

            {figure.timeRegion?.calendarNote && (
              <div className="genealogy-callout">
                <div className="genealogy-callout-label">Dating &amp; Chronology Note</div>
                <p>{figure.timeRegion.calendarNote}</p>
              </div>
            )}

            <div className="connections-block">
              <span className="connections-heading">
                <Globe size={11} style={{ marginRight: 5, verticalAlign: '-1px' }} />
                Geographic Region(s)
              </span>
              <div className="region-chip-list">
                {(figure.timeRegion?.primaryRegions ?? [figure.region]).map((reg, idx) => (
                  <span key={idx} className="region-chip">
                    <MapPin size={11} />
                    {reg}
                  </span>
                ))}
              </div>
            </div>

            {figure.timeRegion?.keyPlaces && figure.timeRegion.keyPlaces.length > 0 && (
              <div className="connections-block">
                <span className="connections-heading">Key Places &amp; Landmarks</span>
                <ul className="key-points-list">
                  {figure.timeRegion.keyPlaces.map((place, idx) => (
                    <li key={idx}>{place}</li>
                  ))}
                </ul>
              </div>
            )}

            {figure.timeRegion?.longevityNote && (
              <div className="evidence-card">
                <div className="evidence-card-head">
                  <span className="evidence-source historical">Lifespan Note</span>
                </div>
                <p className="evidence-summary">{figure.timeRegion.longevityNote}</p>
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
}
