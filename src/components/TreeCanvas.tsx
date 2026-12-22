import React, { useMemo, useRef, useState } from 'react';
import { LEVEL_META, getAncestorsPath, STRUCTURAL_CHILDREN } from '../data/lineageData';
import type { LineageEdge } from '../types/lineage';
import {
  LEVEL_GAP_Y,
  NODE_HEIGHT,
  NODE_WIDTH,
  type LayoutResult,
} from '../utils/treeLayout';
import { FigureNodeCard } from './FigureNodeCard';

interface Camera {
  x: number;
  y: number;
  scale: number;
}

interface TreeCanvasProps {
  layout: LayoutResult;
  camera: Camera;
  smoothPan: boolean;
  selectedId: string | null;
  onCameraChange: (cam: Camera, smooth?: boolean) => void;
  onSelectNode: (id: string | null) => void;
  onToggleExpand: (id: string) => void;
}

function buildEdgePath(edge: LineageEdge, x1: number, y1: number, x2: number, y2: number): { d: string; labelX: number; labelY: number } {
  // Same-level lateral edge (e.g., brothers Musa & Harun, marriage Fatimah & Ali)
  if (!edge.structural && Math.abs(y1 - y2) < 40) {
    const startX = x1 < x2 ? x1 + NODE_WIDTH / 2 : x1 - NODE_WIDTH / 2;
    const endX = x1 < x2 ? x2 - NODE_WIDTH / 2 : x2 + NODE_WIDTH / 2;
    const midY = y1 + NODE_HEIGHT / 2;
    const archY = midY - 42;
    return {
      d: `M ${startX} ${midY} Q ${(startX + endX) / 2} ${archY} ${endX} ${midY}`,
      labelX: (startX + endX) / 2,
      labelY: archY + 14,
    };
  }

  const startX = x1;
  const startY = y1 + NODE_HEIGHT;
  const endX = x2;
  const endY = y2;
  const dy = Math.max(46, Math.abs(endY - startY) * 0.52);

  // Subtle side sweep for cross-links spanning multiple levels
  if (!edge.structural) {
    const ctrlOffset = x1 <= x2 ? 42 : -42;
    const d = `M ${startX} ${startY - 6} C ${startX + ctrlOffset} ${startY + dy * 0.8}, ${endX - ctrlOffset} ${endY - dy * 0.8}, ${endX} ${endY + 2}`;
    return {
      d,
      labelX: (startX + endX) / 2 + ctrlOffset * 0.35,
      labelY: (startY + endY) / 2,
    };
  }

  const d = `M ${startX} ${startY} C ${startX} ${startY + dy}, ${endX} ${endY - dy}, ${endX} ${endY}`;
  return {
    d,
    labelX: (startX + endX) / 2,
    labelY: startY + (endY - startY) * 0.62,
  };
}

export function TreeCanvas({
  layout,
  camera,
  smoothPan,
  selectedId,
  onCameraChange,
  onSelectNode,
  onToggleExpand,
}: TreeCanvasProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; camX: number; camY: number } | null>(null);

  const focusId = hoveredId ?? selectedId;

  const { highlightedNodes, highlightedEdges } = useMemo(() => {
    const nodes = new Set<string>();
    const edges = new Set<string>();
    if (!focusId) return { highlightedNodes: nodes, highlightedEdges: edges };

    // Ancestor chain from Adam down to focusId
    const ancestors = getAncestorsPath(focusId);
    for (const id of ancestors) nodes.add(id);

    // Direct structural children of focusId
    const children = STRUCTURAL_CHILDREN.get(focusId) ?? [];
    for (const cid of children) nodes.add(cid);

    for (const edge of layout.edges) {
      const bothInPath = nodes.has(edge.from) && nodes.has(edge.to);
      const touchesFocus = edge.from === focusId || edge.to === focusId;
      if (bothInPath || touchesFocus) {
        edges.add(edge.id);
        nodes.add(edge.from);
        nodes.add(edge.to);
      }
    }

    return { highlightedNodes: nodes, highlightedEdges: edges };
  }, [focusId, layout.edges]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    // Ignore drag start on interactive node buttons
    const target = e.target as HTMLElement;
    if (target.closest('.figure-node')) return;

    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      camX: camera.x,
      camY: camera.y,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    onCameraChange(
      {
        ...camera,
        x: dragRef.current.camX + dx,
        y: dragRef.current.camY + dy,
      },
      false,
    );
  };

  const handlePointerUp = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return;

    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;

    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.91;
    const nextScale = Math.min(1.85, Math.max(0.32, camera.scale * zoomFactor));

    // Zoom cleanly toward cursor position
    const worldX = (pointerX - camera.x) / camera.scale;
    const worldY = (pointerY - camera.y) / camera.scale;
    const nextX = pointerX - worldX * nextScale;
    const nextY = pointerY - worldY * nextScale;

    onCameraChange({ x: nextX, y: nextY, scale: nextScale }, false);
  };

  const visibleLevels = useMemo(() => {
    const levels = new Set<number>();
    for (const ln of layout.nodes) levels.add(ln.node.level);
    return Array.from(levels).sort((a, b) => a - b);
  }, [layout.nodes]);

  return (
    <div
      ref={viewportRef}
      id="tree-viewport"
      className={`tree-viewport ${isDragging ? 'dragging' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      onClick={() => onSelectNode(null)}
    >
      <div
        className={`tree-stage ${smoothPan ? 'smooth-pan' : ''}`}
        style={{
          width: layout.width,
          height: layout.height,
          transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.scale})`,
        }}
      >
        {/* Subtle horizontal era guide bands */}
        {visibleLevels.map((lvl) => {
          const meta = LEVEL_META[lvl];
          const yCenter = lvl * LEVEL_GAP_Y + 48 + NODE_HEIGHT / 2;
          return (
            <React.Fragment key={lvl}>
              <div className="level-band-line" style={{ top: yCenter }} />
              {meta && (
                <div className="level-band-label" style={{ top: yCenter - 40 }}>
                  <span className="level-band-num">LVL {lvl}</span>
                  <span className="level-band-name">{meta.name}</span>
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* Curved SVG edges */}
        <svg
          className="tree-edges-svg"
          width={layout.width}
          height={layout.height}
          aria-hidden="true"
        >
          {layout.edges.map((edge) => {
            const fromNode = layout.nodesById.get(edge.from);
            const toNode = layout.nodesById.get(edge.to);
            if (!fromNode || !toNode) return null;
            const { d, labelX, labelY } = buildEdgePath(
              edge,
              fromNode.x,
              fromNode.y,
              toNode.x,
              toNode.y,
            );
            const isHighlighted = highlightedEdges.has(edge.id);
            const isDimmed = Boolean(focusId) && !isHighlighted;
            return (
              <g key={edge.id}>
                <path
                  d={d}
                  className={[
                    'edge-path',
                    `type-${edge.type}`,
                    isHighlighted ? 'highlighted' : '',
                    isDimmed ? 'dimmed' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                />
                {(isHighlighted || (!edge.structural && !focusId)) && (() => {
                  const pillW = Math.max(46, edge.label.length * 5.8 + 14);
                  return (
                    <g style={{ opacity: isHighlighted ? 1 : 0.78 }}>
                      <rect
                        x={labelX - pillW / 2}
                        y={labelY - 10}
                        width={pillW}
                        height={16}
                        rx={8}
                        className="edge-label-bg"
                      />
                      <text
                        x={labelX}
                        y={labelY + 1.5}
                        textAnchor="middle"
                        className="edge-label-pill"
                      >
                        {edge.label}
                      </text>
                    </g>
                  );
                })()}
              </g>
            );
          })}
        </svg>

        {/* Figure Node Cards */}
        {layout.nodes.map((ln) => {
          const isSelected = selectedId === ln.node.id;
          const isInPath = Boolean(focusId) && highlightedNodes.has(ln.node.id) && !isSelected;
          const isDimmed = Boolean(focusId) && !highlightedNodes.has(ln.node.id);
          return (
            <FigureNodeCard
              key={ln.node.id}
              layoutNode={ln}
              isSelected={isSelected}
              isInPath={isInPath}
              isDimmed={isDimmed}
              onSelect={(id) => onSelectNode(id)}
              onToggleExpand={onToggleExpand}
              onHover={setHoveredId}
            />
          );
        })}
      </div>
    </div>
  );
}
