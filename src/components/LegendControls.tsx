import { Minus, Plus, Scan } from 'lucide-react';
import { LEVEL_META } from '../data/lineageData';
import type { EdgeType } from '../types/lineage';

const LEGEND_ITEMS: Array<{ type: EdgeType; label: string }> = [
  { type: 'direct', label: 'Direct Lineage' },
  { type: 'collateral', label: 'Collateral / Sibling' },
  { type: 'kinship', label: 'Kinship / Marriage' },
  { type: 'succession', label: 'Spiritual / Caliphate' },
  { type: 'bridge', label: 'Historical Bridge' },
];

interface LegendControlsProps {
  edgeFilter: EdgeType | 'all';
  activeLevel: number | null;
  scale: number;
  maxVisibleLevel: number;
  onEdgeFilterChange: (next: EdgeType | 'all') => void;
  onJumpToLevel: (level: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitView: () => void;
}

export function LegendControls({
  edgeFilter,
  activeLevel,
  scale,
  maxVisibleLevel,
  onEdgeFilterChange,
  onJumpToLevel,
  onZoomIn,
  onZoomOut,
  onFitView,
}: LegendControlsProps) {
  return (
    <>
      {/* Edge Type Filter Legend */}
      <div className="legend-bar" aria-label="Filter lineage edge types">
        {LEGEND_ITEMS.map((item) => {
          const isActive = edgeFilter === 'all' || edgeFilter === item.type;
          return (
            <button
              key={item.type}
              type="button"
              className={`legend-item ${isActive ? '' : 'inactive'}`}
              onClick={() =>
                onEdgeFilterChange(edgeFilter === item.type ? 'all' : item.type)
              }
              title={`Filter: ${item.label}`}
            >
              <span className={`legend-line ${item.type}`} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Level-by-Level Navigator Rail */}
      <nav className="level-rail" aria-label="Navigate by historical level">
        {LEVEL_META.slice(0, Math.max(maxVisibleLevel + 1, 5)).map((meta) => (
          <button
            key={meta.level}
            type="button"
            className={`level-rail-btn ${activeLevel === meta.level ? 'active' : ''}`}
            onClick={() => onJumpToLevel(meta.level)}
            title={meta.description}
          >
            <span className="level-rail-num">{meta.level}</span>
            <span>{meta.name}</span>
          </button>
        ))}
      </nav>

      {/* Zoom Controls */}
      <div className="zoom-controls" aria-label="Zoom controls">
        <button
          type="button"
          id="zoom-out-btn"
          className="zoom-btn"
          aria-label="Zoom out"
          onClick={onZoomOut}
        >
          <Minus size={14} />
        </button>
        <span className="zoom-label">{Math.round(scale * 100)}%</span>
        <button
          type="button"
          id="zoom-in-btn"
          className="zoom-btn"
          aria-label="Zoom in"
          onClick={onZoomIn}
        >
          <Plus size={14} />
        </button>
        <button
          type="button"
          id="zoom-fit-btn"
          className="zoom-btn"
          aria-label="Fit entire tree in view"
          title="Fit tree in view"
          onClick={onFitView}
        >
          <Scan size={14} />
        </button>
      </div>
    </>
  );
}
