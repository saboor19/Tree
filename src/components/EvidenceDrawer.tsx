import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Landmark,
  MapPin,
  ScrollText,
  X,
} from 'lucide-react';
import { EDGES, FIGURES_BY_ID, STRUCTURAL_CHILDREN } from '../data/lineageData';
import type { FigureNode } from '../types/lineage';

type EvidenceTab = 'quran' | 'hadith' | 'historical';

interface EvidenceDrawerProps {
  figure: FigureNode;
  isExpanded: boolean;
  onClose: () => void;
  onNavigateToNode: (id: string) => void;
  onToggleExpand: (id: string) => void;
  onCenterNode: (id: string) => void;
}

export function EvidenceDrawer({
  figure,
  isExpanded,
  onClose,
  onNavigateToNode,
  onToggleExpand,
  onCenterNode,
}: EvidenceDrawerProps) {
  // Default strictly in requested scholarly hierarchy: Qur'an -> Hadith -> Historical
  const defaultTab: EvidenceTab = useMemo(() => {
    if (figure.evidence.quran.length > 0) return 'quran';
    if (figure.evidence.hadith.length > 0) return 'hadith';
    return 'historical';
  }, [figure]);

  const [activeTab, setActiveTab] = useState<EvidenceTab>(defaultTab);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [figure.id, defaultTab]);

  const hasChildren = (STRUCTURAL_CHILDREN.get(figure.id) ?? []).length > 0;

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

  const activeEntries = figure.evidence[activeTab];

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
          <span>{figure.category.replace('-', ' ')}</span>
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

        <div className="drawer-meta-row">
          <span className="drawer-meta-item">
            <Calendar size={12} />
            {figure.era}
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

      {/* Ordered strictly: Qur'an -> Hadith -> Historical */}
      <div className="drawer-tabs" role="tablist" aria-label="Evidence sources">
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
          Historical
          <span className="tab-count">{figure.evidence.historical.length}</span>
        </button>
      </div>

      <div className="drawer-body">
        <p className="drawer-summary">{figure.summary}</p>

        {/* Evidence Cards for selected tab */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {activeEntries.length > 0 ? (
            activeEntries.map((item, idx) => (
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
                ? 'Not directly named in the Qur’an. Explore the Hadith or Historical tabs for authenticated and classical lineage sources.'
                : activeTab === 'hadith'
                  ? 'No direct standalone Hadith entry recorded in this summary. See Historical Evidence for classical lineage context.'
                  : 'No additional historical entries required beyond revelation and authentic Hadith.'}
            </div>
          )}
        </div>

        {/* Genealogy Certainty Note */}
        <div className="genealogy-callout">
          <div className="genealogy-callout-label">Lineage &amp; Evidentiary Note</div>
          <p>{figure.genealogyNote}</p>
        </div>

        {/* Key Highlights */}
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

        {/* Predecessors */}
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

        {/* Successors */}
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
      </div>
    </aside>
  );
}
