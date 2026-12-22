import { useCallback, useEffect, useMemo, useState } from 'react';
import { EvidenceDrawer } from './components/EvidenceDrawer';
import { Header } from './components/Header';
import { LegendControls } from './components/LegendControls';
import { TreeCanvas } from './components/TreeCanvas';
import {
  FIGURES,
  FIGURES_BY_ID,
  STRUCTURAL_CHILDREN,
  getAncestorsPath,
} from './data/lineageData';
import type { EdgeType } from './types/lineage';
import { computeTreeLayout, NODE_HEIGHT } from './utils/treeLayout';

interface Camera {
  x: number;
  y: number;
  scale: number;
}

// Initial graceful expansion: Adam -> Nuh -> Ibrahim -> Ismail / Ishaq / Lut
// so the user immediately sees a rich, readable branching tree and can expand deeper level-by-level!
const INITIAL_EXPANDED = new Set<string>(['adam', 'shith', 'nuh', 'ibrahim']);
const ALL_PARENT_IDS = new Set<string>(
  FIGURES.filter((f) => (STRUCTURAL_CHILDREN.get(f.id) ?? []).length > 0).map((f) => f.id),
);

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set(INITIAL_EXPANDED));
  const [selectedId, setSelectedId] = useState<string | null>('ibrahim');
  const [edgeFilter, setEdgeFilter] = useState<EdgeType | 'all'>('all');
  const [showCrossLinks, setShowCrossLinks] = useState(true);
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const [smoothPan, setSmoothPan] = useState(true);
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 24, scale: 0.9 });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const layout = useMemo(
    () => computeTreeLayout(expandedIds, edgeFilter, showCrossLinks),
    [expandedIds, edgeFilter, showCrossLinks],
  );

  const isFullyExpanded = useMemo(() => {
    for (const pid of ALL_PARENT_IDS) {
      if (!expandedIds.has(pid)) return false;
    }
    return true;
  }, [expandedIds]);

  const handleCameraChange = useCallback((next: Camera, smooth = false) => {
    setSmoothPan(smooth);
    setCamera(next);
  }, []);

  const fitView = useCallback(
    (targetLayout = layout, drawerOpen = Boolean(selectedId)) => {
      const vw = window.innerWidth - (drawerOpen && window.innerWidth > 960 ? 440 : 0);
      const vh = window.innerHeight - 64;
      const paddingX = 80;
      const paddingY = 64;

      const scaleX = (vw - paddingX) / targetLayout.width;
      const scaleY = (vh - paddingY) / targetLayout.height;
      const scale = Math.min(1.05, Math.max(0.36, Math.min(scaleX, scaleY)));

      const x = (vw - targetLayout.width * scale) / 2;
      const y = Math.max(20, (vh - targetLayout.height * scale) / 2 - 12);

      handleCameraChange({ x, y, scale }, true);
    },
    [layout, selectedId, handleCameraChange],
  );

  // Center the initial tree on mount
  useEffect(() => {
    fitView(layout, true);
    // Run only once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const centerOnNode = useCallback(
    (nodeId: string, targetLayout = layout, targetScale?: number) => {
      const ln = targetLayout.nodesById.get(nodeId);
      if (!ln) return;
      const drawerOffset = window.innerWidth > 960 ? 220 : 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight - 64;
      const scale = targetScale ?? Math.max(camera.scale, 0.88);

      const x = vw / 2 - drawerOffset - ln.x * scale;
      const y = vh / 2 - (ln.y + NODE_HEIGHT / 2) * scale;
      handleCameraChange({ x, y, scale }, true);
      setActiveLevel(ln.node.level);
    },
    [layout, camera.scale, handleCameraChange],
  );

  const handleToggleExpand = useCallback(
    (id: string) => {
      setExpandedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });
    },
    [],
  );

  const handleNavigateToNode = useCallback(
    (id: string) => {
      const fig = FIGURES_BY_ID.get(id);
      if (!fig) return;
      // Ensure every ancestor along the path is expanded so the target node becomes visible
      const ancestors = getAncestorsPath(id);
      const nextExpanded = new Set(expandedIds);
      let changed = false;
      for (const ancId of ancestors) {
        if (ancId !== id && !nextExpanded.has(ancId)) {
          nextExpanded.add(ancId);
          changed = true;
        }
      }
      if (changed) {
        setExpandedIds(nextExpanded);
        const nextLayout = computeTreeLayout(nextExpanded, edgeFilter, showCrossLinks);
        setSelectedId(id);
        setActiveLevel(fig.level);
        requestAnimationFrame(() => centerOnNode(id, nextLayout, 0.92));
      } else {
        setSelectedId(id);
        setActiveLevel(fig.level);
        centerOnNode(id, layout, 0.92);
      }
    },
    [expandedIds, edgeFilter, showCrossLinks, layout, centerOnNode],
  );

  const handleJumpToLevel = useCallback(
    (level: number) => {
      setActiveLevel(level);
      // Expand nodes above this level so the level is populated
      const nextExpanded = new Set(expandedIds);
      let changed = false;
      for (const fig of FIGURES) {
        if (fig.level < level && ALL_PARENT_IDS.has(fig.id) && !nextExpanded.has(fig.id)) {
          nextExpanded.add(fig.id);
          changed = true;
        }
      }
      const nextLayout = changed
        ? computeTreeLayout(nextExpanded, edgeFilter, showCrossLinks)
        : layout;
      if (changed) setExpandedIds(nextExpanded);

      const levelNodes = nextLayout.nodes.filter((ln) => ln.node.level === level);
      if (levelNodes.length === 0) return;

      const avgX = levelNodes.reduce((acc, n) => acc + n.x, 0) / levelNodes.length;
      const targetY = levelNodes[0].y + NODE_HEIGHT / 2;
      const drawerOffset = selectedId && window.innerWidth > 960 ? 220 : 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight - 64;
      const scale = Math.min(0.95, Math.max(0.68, camera.scale));

      handleCameraChange(
        {
          x: vw / 2 - drawerOffset - avgX * scale,
          y: vh / 2 - targetY * scale,
          scale,
        },
        true,
      );
    },
    [expandedIds, edgeFilter, showCrossLinks, layout, selectedId, camera.scale, handleCameraChange],
  );

  const handleExpandAll = useCallback(() => {
    const next = new Set(ALL_PARENT_IDS);
    setExpandedIds(next);
    const nextLayout = computeTreeLayout(next, edgeFilter, showCrossLinks);
    requestAnimationFrame(() => fitView(nextLayout, Boolean(selectedId)));
  }, [edgeFilter, showCrossLinks, fitView, selectedId]);

  const handleCollapseReset = useCallback(() => {
    const next = new Set(INITIAL_EXPANDED);
    setExpandedIds(next);
    setSelectedId('ibrahim');
    setActiveLevel(null);
    const nextLayout = computeTreeLayout(next, edgeFilter, showCrossLinks);
    requestAnimationFrame(() => fitView(nextLayout, true));
  }, [edgeFilter, showCrossLinks, fitView]);

  const handleZoomIn = useCallback(() => {
    const nextScale = Math.min(1.85, camera.scale * 1.18);
    const vw = window.innerWidth;
    const vh = window.innerHeight - 64;
    const cx = vw / 2;
    const cy = vh / 2;
    const wx = (cx - camera.x) / camera.scale;
    const wy = (cy - camera.y) / camera.scale;
    handleCameraChange({ x: cx - wx * nextScale, y: cy - wy * nextScale, scale: nextScale }, true);
  }, [camera, handleCameraChange]);

  const handleZoomOut = useCallback(() => {
    const nextScale = Math.max(0.32, camera.scale / 1.18);
    const vw = window.innerWidth;
    const vh = window.innerHeight - 64;
    const cx = vw / 2;
    const cy = vh / 2;
    const wx = (cx - camera.x) / camera.scale;
    const wy = (cy - camera.y) / camera.scale;
    handleCameraChange({ x: cx - wx * nextScale, y: cy - wy * nextScale, scale: nextScale }, true);
  }, [camera, handleCameraChange]);

  const selectedFigure = selectedId ? (FIGURES_BY_ID.get(selectedId) ?? null) : null;

  return (
    <div className={`app-shell ${selectedFigure ? 'drawer-open' : ''}`}>
      <Header
        theme={theme}
        showCrossLinks={showCrossLinks}
        isFullyExpanded={isFullyExpanded}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onToggleCrossLinks={() => setShowCrossLinks((v) => !v)}
        onExpandAll={handleExpandAll}
        onCollapseReset={handleCollapseReset}
        onSelectSearchResult={handleNavigateToNode}
      />

      <TreeCanvas
        layout={layout}
        camera={camera}
        smoothPan={smoothPan}
        selectedId={selectedId}
        onCameraChange={handleCameraChange}
        onSelectNode={(id) => {
          setSelectedId(id);
          if (id) {
            const fig = FIGURES_BY_ID.get(id);
            if (fig) setActiveLevel(fig.level);
          }
        }}
        onToggleExpand={handleToggleExpand}
      />

      <LegendControls
        edgeFilter={edgeFilter}
        activeLevel={activeLevel}
        scale={camera.scale}
        maxVisibleLevel={layout.maxVisibleLevel}
        onEdgeFilterChange={setEdgeFilter}
        onJumpToLevel={handleJumpToLevel}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFitView={() => fitView(layout, Boolean(selectedId))}
      />

      {selectedFigure && (
        <EvidenceDrawer
          figure={selectedFigure}
          isExpanded={expandedIds.has(selectedFigure.id)}
          onClose={() => setSelectedId(null)}
          onNavigateToNode={handleNavigateToNode}
          onToggleExpand={handleToggleExpand}
          onCenterNode={(id) => centerOnNode(id, layout)}
        />
      )}
    </div>
  );
}

export default App;
