// acad-gene-simple: window.AcadGeneSimple (React 18). Types are documentation only.
import type { ReactNode, CSSProperties } from 'react';

type Words = ReactNode | ReactNode[]; // an array sets its own line breaks
type Tone = 'green' | 'beige';
interface Common { number?: ReactNode; source?: ReactNode; lang?: string }
interface CalloutText { title?: ReactNode; text?: ReactNode; tone?: Tone }
interface Logo { logo?: string | ReactNode; logoLabel?: string }

export interface SlideProps extends Common { title?: Words; titleWidth?: number; stripe?: boolean; under?: ReactNode; children?: ReactNode; className?: string; style?: CSSProperties }
export interface CoverSlideProps extends Logo { title: Words; subtitle?: ReactNode; presenter?: ReactNode; affiliation?: ReactNode; date?: ReactNode; note?: ReactNode; helix?: boolean; lang?: string }
export interface OutlineSlideProps extends Common { title?: Words; items: { title: ReactNode; note?: ReactNode }[]; current?: number }
export interface SectionSlideProps { number?: ReactNode; title: Words; subtitle?: ReactNode; page?: ReactNode; source?: ReactNode; helix?: boolean; lang?: string }
export interface ChartSlideProps extends Common { title: Words; chart: ReactNode; caption?: ReactNode; figures?: { value: ReactNode; text: ReactNode; tone?: 'green' | 'brown' }[]; callout?: CalloutText; note?: ReactNode; side?: 'left' | 'right' }
export interface FigureSlideProps extends Common { title: Words; src?: string; alt?: string; caption?: ReactNode; children?: ReactNode }
export interface PanelsSlideProps extends Common { title: Words; panels: { title: ReactNode; content: ReactNode }[]; caption?: ReactNode }
export interface TableSlideProps extends Common, DataTableProps { title: Words; caption?: ReactNode; note?: ReactNode }
export interface TextSlideProps extends Common { title: Words; items?: ReactNode[]; callout?: CalloutText; children?: ReactNode }
export interface CompareSlideProps extends Common { title: Words; left: { title: ReactNode; items: ReactNode[] }; right: { title: ReactNode; items: ReactNode[] } }
export interface WorkflowSlideProps extends Common { title: Words; steps: { title: ReactNode; text?: ReactNode }[] }
export interface ScheduleSlideProps extends Common { title: Words; columns: ReactNode[]; rows: { label: ReactNode; start: number; end: number; now?: boolean | string }[]; note?: ReactNode }
export interface QuadrantSlideProps extends Common { title: Words; items: { title: ReactNode; text?: ReactNode }[]; columns?: ReactNode[]; rows?: ReactNode[] }
export interface PhotoSlideProps { src?: string; alt?: string; title?: Words; text?: ReactNode; credit?: ReactNode; number?: ReactNode; lang?: string; children?: ReactNode }
export interface PhotoTextSlideProps extends Common { src?: string; alt?: string; title: Words; items: ReactNode[]; children?: ReactNode }
export interface MessageSlideProps extends Common { message: Words; subtitle?: ReactNode; helix?: boolean }
export interface ReferencesSlideProps extends Common { title?: Words; items: ReactNode[] }
export interface ClosingSlideProps extends Common, Logo { title?: Words; contact?: ReactNode; helix?: boolean }

export interface DocCoverProps extends Logo { kind?: ReactNode; title: Words; subtitle?: ReactNode; authors?: ReactNode; affiliation?: ReactNode; date?: ReactNode; note?: ReactNode; lang?: string }
export interface DocContentsProps { title?: ReactNode; items: { number?: ReactNode; title: ReactNode; page: ReactNode; level?: 1 | 2 }[] }
export interface DocPageProps { number?: ReactNode; stripe?: boolean; lang?: string; children?: ReactNode; className?: string }
export interface DocTitleProps { title: Words; authors?: ReactNode; affiliations?: ReactNode }
export interface AbstractProps { title?: ReactNode; keywords?: ReactNode; keywordsLabel?: string; children?: ReactNode }
export interface DocHeadingProps { number?: ReactNode; level?: 1 | 2; children?: ReactNode }
export interface DocFigureProps { caption?: ReactNode; above?: boolean; note?: ReactNode; children?: ReactNode }

interface Chart { doc?: boolean; width?: number; label?: string; className?: string }
export interface Series { name: string; values: number[]; errors?: number[]; gene?: boolean }
export interface LineChartProps extends Chart { x: number[]; series: Series[]; max?: number; step?: number; xTicks?: number[]; xLabel?: ReactNode; yLabel?: ReactNode; height?: number; names?: boolean }
export interface BarChartProps extends Chart { items: { name: string; value: number; text?: string; muted?: boolean; gene?: boolean }[]; min?: number; max?: number; rowHeight?: number }
export interface HeatMapProps extends Chart { columns: (string | number)[]; rows: { name: string; values: number[]; gene?: boolean }[]; columnLabel?: string; min?: number; max?: number; rowHeight?: number }
export interface ScatterChartProps extends Chart { points: [number, number][]; labels?: { name: string; x: number; y: number; side?: 'left' | 'right'; gene?: boolean }[]; xMax?: number; yMax?: number; xTicks?: number[]; yTicks?: number[]; cutX?: number; cutY?: number; xLabel?: ReactNode; yLabel?: ReactNode; leftLabel?: string; rightLabel?: string; height?: number }
export interface GeneModelProps { parts: { name: string; length?: number; highlight?: boolean; gene?: boolean }[]; note?: string; width?: number; label?: string }
export interface DataTableProps { columns: { key: string; label: ReactNode; align?: 'left' | 'right'; width?: string }[]; rows: Record<string, ReactNode>[]; highlight?: number; rowHeight?: number }

export interface KeyFigureProps { value: ReactNode; tone?: 'green' | 'brown'; children?: ReactNode }
export interface CalloutProps { title?: ReactNode; tone?: Tone; children?: ReactNode; className?: string; style?: CSSProperties }
export interface BulletListProps { items: ReactNode[]; className?: string }
export interface IconProps { name: string; size?: number; label?: string }
export interface HelixProps { length?: number; height?: number; pitch?: number; rungs?: number; sequence?: string; stroke?: number; rung?: number; label?: string; className?: string; style?: CSSProperties }
export interface BaseStripeProps { sequence?: string; className?: string; style?: CSSProperties }
export interface SamplePictureProps { name?: 'field' | 'plants'; label?: string }
export interface DeckTemplateProps {}
export interface PaperTemplateProps {}
export interface SpecSlidesProps {}
