import { EDGES, FIGURES_BY_ID, STRUCTURAL_CHILDREN } from '../data/lineageData';
import type { EdgeType, FigureNode, LineageEdge } from '../types/lineage';

export const NODE_WIDTH = 244;
export const NODE_HEIGHT = 116;
export const LEVEL_GAP_Y = 186;
export const SIBLING_GAP_X = 38;

export interface LayoutNode {
  node: FigureNode;
  x: number; // center X
  y: number; // top Y
  depth: number;
  hasChildren: boolean;
  isExpanded: boolean;
  hiddenDescendantCount: number;
}

export interface LayoutResult {
  nodes: LayoutNode[];
  nodesById: Map<string, LayoutNode>;
  edges: LineageEdge[];
  width: number;
  height: number;
  maxVisibleLevel: number;
}

function countHiddenDescendants(
  id: string,
  expandedIds: Set<string>,
  visited = new Set<string>(),
): number {
  if (visited.has(id)) return 0;
  visited.add(id);
  const children = STRUCTURAL_CHILDREN.get(id) ?? [];
  if (children.length === 0) return 0;
  let total = 0;
  for (const childId of children) {
    total += 1 + countHiddenDescendants(childId, expandedIds, visited);
  }
  return total;
}

/**
 * Computes a tidy hierarchical layout respecting expanded/collapsed nodes
 * and aligning nodes to crisp vertical level bands so the tree reads level-by-level.
 */
export function computeTreeLayout(
  expandedIds: Set<string>,
  edgeFilter: EdgeType | 'all' = 'all',
  showCrossLinks = true,
): LayoutResult {
  const rootId = 'adam';
  const subtreeWidths = new Map<string, number>();

  function measure(id: string): number {
    const children = expandedIds.has(id) ? (STRUCTURAL_CHILDREN.get(id) ?? []) : [];
    if (children.length === 0) {
      subtreeWidths.set(id, NODE_WIDTH);
      return NODE_WIDTH;
    }
    let total = 0;
    children.forEach((childId, idx) => {
      total += measure(childId);
      if (idx > 0) total += SIBLING_GAP_X;
    });
    const width = Math.max(NODE_WIDTH, total);
    subtreeWidths.set(id, width);
    return width;
  }

  measure(rootId);

  const layoutNodes: LayoutNode[] = [];
  const nodesById = new Map<string, LayoutNode>();
  let maxDepth = 0;
  let maxVisibleLevel = 0;

  function place(id: string, leftX: number, depth: number) {
    const fig = FIGURES_BY_ID.get(id);
    if (!fig) return;
    const width = subtreeWidths.get(id) ?? NODE_WIDTH;
    const centerX = leftX + width / 2;
    const allChildren = STRUCTURAL_CHILDREN.get(id) ?? [];
    const isExpanded = expandedIds.has(id);
    const visibleChildren = isExpanded ? allChildren : [];

    // Use figure.level for true historical era alignment on the Y axis
    const y = fig.level * LEVEL_GAP_Y + 48;
    maxDepth = Math.max(maxDepth, depth);
    maxVisibleLevel = Math.max(maxVisibleLevel, fig.level);

    const layoutNode: LayoutNode = {
      node: fig,
      x: centerX,
      y,
      depth,
      hasChildren: allChildren.length > 0,
      isExpanded,
      hiddenDescendantCount: isExpanded ? 0 : countHiddenDescendants(id, expandedIds),
    };

    layoutNodes.push(layoutNode);
    nodesById.set(id, layoutNode);

    if (visibleChildren.length > 0) {
      let childrenTotalWidth = 0;
      visibleChildren.forEach((cid, i) => {
        childrenTotalWidth += subtreeWidths.get(cid) ?? NODE_WIDTH;
        if (i > 0) childrenTotalWidth += SIBLING_GAP_X;
      });
      let cursorX = centerX - childrenTotalWidth / 2;
      for (const cid of visibleChildren) {
        const cw = subtreeWidths.get(cid) ?? NODE_WIDTH;
        place(cid, cursorX, depth + 1);
        cursorX += cw + SIBLING_GAP_X;
      }
    }
  }

  place(rootId, 80, 0);

  // Subtle horizontal separation pass for nodes sharing the same visual level band
  // (e.g., if Maryam's children sit near Musa/Dawud at level 7).
  const byLevel = new Map<number, LayoutNode[]>();
  for (const ln of layoutNodes) {
    const list = byLevel.get(ln.node.level) ?? [];
    list.push(ln);
    byLevel.set(ln.node.level, list);
  }
  for (const list of byLevel.values()) {
    list.sort((a, b) => a.x - b.x);
    for (let i = 1; i < list.length; i++) {
      const prev = list[i - 1];
      const curr = list[i];
      const minDist = NODE_WIDTH + SIBLING_GAP_X;
      if (curr.x - prev.x < minDist) {
        const shift = minDist - (curr.x - prev.x);
        // Push curr and subsequent nodes on this level slightly right
        for (let j = i; j < list.length; j++) {
          list[j].x += shift;
        }
      }
    }
  }

  // Normalize min X so canvas always starts cleanly around padding=90
  let minX = Infinity;
  let maxX = -Infinity;
  let maxY = 0;
  for (const ln of layoutNodes) {
    minX = Math.min(minX, ln.x - NODE_WIDTH / 2);
    maxX = Math.max(maxX, ln.x + NODE_WIDTH / 2);
    maxY = Math.max(maxY, ln.y + NODE_HEIGHT);
  }
  const offsetX = 220 - minX;
  for (const ln of layoutNodes) {
    ln.x += offsetX;
  }

  const visibleEdges = EDGES.filter((edge) => {
    if (!nodesById.has(edge.from) || !nodesById.has(edge.to)) return false;
    if (!edge.structural && !showCrossLinks) return false;
    if (edgeFilter !== 'all' && edge.type !== edgeFilter) return false;
    return true;
  });

  return {
    nodes: layoutNodes,
    nodesById,
    edges: visibleEdges,
    width: Math.max(1280, maxX - minX + 340),
    height: Math.max(760, maxY + 120),
    maxVisibleLevel,
  };
}
