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

export interface SlideTheorySection {
  id: string;
  title: string;
  slidePages: string;
  summary: string;
  bullets?: string[];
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
