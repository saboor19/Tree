import { ChevronDown, ChevronUp } from 'lucide-react';
import { RANK_META } from '../types/lineage';
import type { LayoutNode } from '../utils/treeLayout';

interface FigureNodeCardProps {
  layoutNode: LayoutNode;
  isSelected: boolean;
  isInPath: boolean;
  isDimmed: boolean;
  onSelect: (id: string) => void;
  onToggleExpand: (id: string) => void;
  onHover: (id: string | null) => void;
}

export function FigureNodeCard({
  layoutNode,
  isSelected,
  isInPath,
  isDimmed,
  onSelect,
  onToggleExpand,
  onHover,
}: FigureNodeCardProps) {
  const { node, x, y, hasChildren, isExpanded, hiddenDescendantCount } = layoutNode;

  const hasQuran = node.evidence.quran.length > 0;
  const hasHadith = node.evidence.hadith.length > 0;
  const hasHistorical = node.evidence.historical.length > 0;
  const hasComparative = (node.evidence.comparative?.length ?? 0) > 0;
  const rankMeta = RANK_META[node.rank];

  return (
    <div
      id={`node-${node.id}`}
      role="button"
      tabIndex={0}
      aria-label={`${node.name} (${node.honorific}), ${rankMeta.label}, Level ${node.level}`}
      aria-selected={isSelected}
      className={[
        'figure-node',
        isSelected ? 'selected' : '',
        isInPath ? 'in-path' : '',
        isDimmed ? 'dimmed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        left: x,
        top: y,
        transform: 'translate(-50%, 0)',
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(node.id);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(node.id);
        }
      }}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="node-top-row">
        <span className={`node-seal cat-${node.category}`} aria-hidden="true">
          {node.monogram}
        </span>
        <span className="node-arabic" dir="rtl">
          {node.arabicName}
        </span>
      </div>

      <div className="node-body">
        <div className="node-name-row">
          <span className="node-name">{node.name}</span>
          {node.honorific !== 'Bridge' && node.honorific !== 'History' && (
            <span className="node-honorific">{node.honorific}</span>
          )}
        </div>
        <div className="node-title">{node.title}</div>
      </div>

      <div className="node-footer">
        <div
          className="evidence-dots"
          title={[
            hasQuran ? 'Qur’an' : '',
            hasHadith ? 'Hadith' : '',
            hasHistorical ? 'Historical' : '',
            hasComparative ? 'Jewish / Christian refs' : '',
          ]
            .filter(Boolean)
            .join(' · ')}
        >
          <span className={`ev-dot quran ${hasQuran ? 'present' : ''}`} />
          <span className={`ev-dot hadith ${hasHadith ? 'present' : ''}`} />
          <span className={`ev-dot historical ${hasHistorical ? 'present' : ''}`} />
          {hasComparative && <span className="ev-dot comparative present" />}
        </div>
        <span className={`node-rank-pill tone-${rankMeta.tone}`}>
          {rankMeta.short}
        </span>
      </div>

      {hasChildren && (
        <button
          type="button"
          id={`expand-${node.id}`}
          className={`node-expand-btn ${isExpanded ? 'expanded' : 'collapsed'}`}
          title={isExpanded ? 'Collapse descendants' : `Expand (${hiddenDescendantCount} descendants)`}
          aria-label={isExpanded ? `Collapse ${node.name}` : `Expand ${node.name}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleExpand(node.id);
          }}
        >
          {isExpanded ? (
            <ChevronUp size={13} />
          ) : (
            <>
              <span>+{hiddenDescendantCount}</span>
              <ChevronDown size={11} />
            </>
          )}
        </button>
      )}
    </div>
  );
}
