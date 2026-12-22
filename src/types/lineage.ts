export type EdgeType = 'direct' | 'collateral' | 'kinship' | 'succession' | 'bridge';

export type NodeCategory =
  | 'prophet'
  | 'messenger'
  | 'patriarch'
  | 'righteous'
  | 'ahl-al-bayt'
  | 'caliph'
  | 'bridge';

export type PropheticRank =
  | 'rasul-ulu-al-azm'
  | 'rasul'
  | 'nabi'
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

export interface ComparativeSource {
  tradition: 'Jewish' | 'Christian';
  source: string;
  reference: string;
  nameInTradition?: string;
  summary: string;
  alignmentNote?: string;
}

export interface TimeRegionMeta {
  approximateWindow: string;
  eraLabel: string;
  calendarNote?: string;
  primaryRegions: string[];
  keyPlaces: string[];
  longevityNote?: string;
}

export interface RelationEntry {
  targetId?: string;
  name: string;
  arabicName?: string;
  role: string;
  kind: 'parent' | 'spouse' | 'child' | 'sibling' | 'kin' | 'contemporary' | 'predecessor' | 'successor';
  note?: string;
}

export interface FigureNode {
  id: string;
  name: string;
  arabicName: string;
  honorific: string;
  title: string;
  level: number;
  category: NodeCategory;
  /** Scholarly classification: Rasul (Messenger), Nabi (Prophet), Ulu al-'Azm, etc. */
  rank: PropheticRank;
  /** Optional concise note explaining Nabi vs. Rasul status */
  rankNote?: string;
  era: string;
  region: string;
  monogram: string;
  summary: string;
  genealogyNote: string;
  keyPoints: string[];
  timeRegion?: TimeRegionMeta;
  relations?: RelationEntry[];
  evidence: {
    quran: EvidenceEntry[];
    hadith: EvidenceEntry[];
    historical: EvidenceEntry[];
    comparative?: ComparativeSource[];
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

export const RANK_META: Record<PropheticRank, { label: string; short: string; arabic: string; tone: 'gold' | 'emerald' | 'sand' | 'slate' }> = {
  'rasul-ulu-al-azm': {
    label: 'Rasul & Nabi · Ulu al-‘Azm',
    short: 'Rasul · Ulu al-‘Azm',
    arabic: 'رسول · أولو العزم',
    tone: 'gold',
  },
  rasul: {
    label: 'Rasul & Nabi (Messenger)',
    short: 'Rasul · Nabi',
    arabic: 'رسول ونبي',
    tone: 'gold',
  },
  nabi: {
    label: 'Nabi (Prophet)',
    short: 'Nabi',
    arabic: 'نبي',
    tone: 'emerald',
  },
  righteous: {
    label: 'Honored & Righteous (Siddiqah)',
    short: 'Righteous',
    arabic: 'صدّيقة',
    tone: 'emerald',
  },
  'ahl-al-bayt': {
    label: 'Ahl al-Bayt (Prophetic Household)',
    short: 'Ahl al-Bayt',
    arabic: 'آل البيت',
    tone: 'gold',
  },
  caliph: {
    label: 'Companion & Caliph (Sahabi)',
    short: 'Caliph',
    arabic: 'خليفة راشد',
    tone: 'slate',
  },
  bridge: {
    label: 'Lineage Bridge (Historical)',
    short: 'Bridge',
    arabic: 'سلسلة النسب',
    tone: 'sand',
  },
};
