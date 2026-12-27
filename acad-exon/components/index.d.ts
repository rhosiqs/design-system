// acad-exon: window.AcadExon (React 18). Types are documentation only.
import type { ReactNode, CSSProperties } from 'react';

type Decor = 'none' | 'dna' | 'nucleosomes' | 'tree' | 'seedling' | 'arabidopsis' | 'leaf' | 'chromosome';
interface Common { number?: ReactNode; decor?: Decor; source?: ReactNode; lang?: string }
interface CalloutText { title?: ReactNode; text?: ReactNode }

export interface SlideProps extends Common { title?: ReactNode; strip?: boolean; children?: ReactNode; className?: string; style?: CSSProperties }
export interface CoverSlideProps { line1?: ReactNode; line2: ReactNode; subtitle?: ReactNode; presenter?: ReactNode; details?: ReactNode; note?: ReactNode; frame?: 'exons' | 'line' | 'none'; art?: 'edges' | 'ground'; lang?: string }
export interface OutlineSlideProps extends Common { title?: ReactNode; items: { title: ReactNode; note?: ReactNode }[]; current?: number }
export interface SectionSlideProps { number?: ReactNode; title: ReactNode; subtitle?: ReactNode; page?: ReactNode; lang?: string }
export interface ChartSlideProps extends Common { title: ReactNode; chart: ReactNode; caption?: ReactNode; callout?: CalloutText; note?: ReactNode; side?: 'left' | 'right' }
export interface FigureSlideProps extends Common { title: ReactNode; src?: string; alt?: string; caption?: ReactNode; children?: ReactNode }
export interface PanelsSlideProps extends Common { title: ReactNode; panels: { title: ReactNode; content: ReactNode }[]; caption?: ReactNode }
export interface TableSlideProps extends Common, DataTableProps { title: ReactNode; caption?: ReactNode; note?: ReactNode }
export interface TextSlideProps extends Common { title: ReactNode; items?: ReactNode[]; callout?: CalloutText; children?: ReactNode }
export interface CompareSlideProps extends Common { title: ReactNode; left: { title: ReactNode; items: ReactNode[] }; right: { title: ReactNode; items: ReactNode[] } }
export interface WorkflowSlideProps extends Common { title: ReactNode; steps: { title: ReactNode; text?: ReactNode }[] }
export interface ScheduleSlideProps extends Common { title: ReactNode; columns: ReactNode[]; rows: { label: ReactNode; start: number; end: number; now?: boolean | string }[]; note?: ReactNode }
export interface MessageSlideProps extends Common { message: ReactNode; subtitle?: ReactNode }
export interface ReferencesSlideProps extends Common { title?: ReactNode; items: ReactNode[] }
export interface ClosingSlideProps extends Common { title?: ReactNode; acknowledgements?: ReactNode[]; contact?: ReactNode | ReactNode[]; questions?: ReactNode; leftTitle?: ReactNode; rightTitle?: ReactNode }

export interface DocPageProps { number?: ReactNode; art?: boolean; lang?: string; children?: ReactNode; className?: string }
export interface DocTitleProps { title: ReactNode; authors?: ReactNode; affiliations?: ReactNode }
export interface AbstractProps { title?: ReactNode; keywords?: ReactNode; keywordsLabel?: string; children?: ReactNode }
export interface DocHeadingProps { number?: ReactNode; level?: 1 | 2; children?: ReactNode }
export interface DocFigureProps { caption?: ReactNode; above?: boolean; note?: ReactNode; children?: ReactNode }

export interface Series { name: string; values: number[]; errors?: number[]; gene?: boolean }
export interface LineChartProps { x: number[]; series: Series[]; max?: number; step?: number; xTicks?: number[]; unit?: string; xLabel?: string; yLabel?: string; width?: number; height?: number; right?: number; label?: string }
export interface BarChartProps { items: { name: string; value: number; text?: string; muted?: boolean; gene?: boolean }[]; max?: number; width?: number; label?: string }
export interface HeatMapProps { columns: (string | number)[]; rows: { name: string; values: number[]; gene?: boolean }[]; columnLabel?: string; width?: number; label?: string }
export interface ScatterChartProps { points: [number, number][]; labels?: { name: string; x: number; y: number; side?: 'left' | 'right'; gene?: boolean }[]; xMax?: number; yMax?: number; xTicks?: number[]; yTicks?: number[]; cutX?: number; cutY?: number; xLabel?: string; yLabel?: string; leftLabel?: string; rightLabel?: string; width?: number; height?: number; label?: string }
export interface GeneModelProps { parts: { name: string; length?: number; highlight?: boolean }[]; note?: string; width?: number; label?: string }
export interface DataTableProps { columns: { key: string; label: ReactNode; align?: 'left' | 'right'; width?: string }[]; rows: Record<string, ReactNode>[] }

export interface CalloutProps { title?: ReactNode; children?: ReactNode; className?: string; style?: CSSProperties }
export interface BulletListProps { items: ReactNode[]; className?: string }
export interface IconProps { name: string; size?: number; label?: string }
export interface DeckTemplateProps {}
export interface PaperTemplateProps {}
export interface SpecSlidesProps {}
