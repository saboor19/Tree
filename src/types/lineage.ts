export type EdgeType = 'direct' | 'collateral' | 'kinship' | 'succession' | 'bridge';

export type NodeCategory =
  | 'prophet'
  | 'messenger'
  | 'patriarch'
  | 'righteous'
  | 'ahl-al-bayt'
  | 'caliph'
  | 'bridge';

export interface EvidenceEntry {
  source: string;
  reference: string;
  arabic?: string;
  summary: string;
  authenticity?: string;
}

export interface FigureNode {
  id: string;
  name: string;
  arabicName: string;
  honorific: string;
  title: string;
  level: number;
  category: NodeCategory;
  era: string;
  region: string;
  monogram: string;
  summary: string;
  genealogyNote: string;
  keyPoints: string[];
  evidence: {
    quran: EvidenceEntry[];
    hadith: EvidenceEntry[];
    historical: EvidenceEntry[];
  };
  /** Optional primary structural parent in the rendered hierarchy */
  primaryParentId: string | null;
}

export interface LineageEdge {
  id: string;
  from: string;
  to: string;
  type: EdgeType;
  label: string;
  note?: string;
  /** Whether this edge drives the main top-down tree layout */
  structural: boolean;
}

export interface LevelMeta {
  level: number;
  name: string;
  arabic: string;
  description: string;
}
