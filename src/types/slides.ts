export interface SlideTheoryTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface SlideTheoryExample {
  title: string;
  content: string | string[];
}

export interface SlideDiagramRef {
  id: string;
  caption: string;
}

export interface SlideSubBlockItem {
  label?: string;
  text: string;
  subItems?: string[];
  tone?: 'default' | 'emerald' | 'sky' | 'rose' | 'amber';
}

export interface SlideSubBlock {
  title: string;
  badge?: string;
  intro?: string;
  ordered?: boolean;
  items?: SlideSubBlockItem[];
  twoLayerNotes?: SlideTwoLayerNote[];
  table?: SlideTheoryTable;
  tables?: SlideTheoryTable[];
  example?: SlideTheoryExample;
}

export interface SlideTwoLayerNote {
  title: string;
  slideSays: string;
  standardTruth: string;
}

export interface SlideTheorySection {
  id: string;
  title: string;
  slidePages: string;
  summary: string;
  bullets?: string[];
  blocks?: SlideSubBlock[];
  twoLayerNotes?: SlideTwoLayerNote[];
  diagram?: string;
  diagrams?: SlideDiagramRef[];
  table?: SlideTheoryTable;
  tables?: SlideTheoryTable[];
  example?: SlideTheoryExample;
  mentalModel?: string | string[];
}

export interface SlideExamTrap {
  trap: string;
  howToThink: string;
  slidePage: string;
}

export interface SlideModule {
  id: string;
  order: number;
  shortTitle: string;
  title: string;
  pdfFile: string;
  pageCount?: number;
  status: 'ready' | 'locked';
  topology: 'governance' | 'cryptography' | 'threats';
  summary: string;
  sections: SlideTheorySection[];
  examTraps: SlideExamTrap[];
}
