// simple gene — window.SimpleGene (React 18). Types are documentation only.
import type { ReactNode, CSSProperties } from 'react';

type DecorVariant = 'cover' | 'toc' | 'a' | 'b' | 'c' | 'quiet' | 'none';
type Ratio = '16:9' | '4:3';
interface FooterProps { running?: ReactNode; page?: ReactNode }
export interface EmblemProps { src?: string; label?: string; size?: number }
export interface FigureProps { src?: string; alt?: string; label?: ReactNode; caption?: ReactNode; ratio?: string; placeholder?: ReactNode; fill?: boolean }

export interface DocPageProps { decor?: DecorVariant; footer?: FooterProps; children?: ReactNode; className?: string; style?: CSSProperties }
export interface DocCoverProps { eyebrow?: ReactNode; title: ReactNode; author?: ReactNode; authorLatin?: ReactNode; affiliation?: ReactNode; emblems?: EmblemProps[] }
export interface TocProps { items: { label: ReactNode; page?: ReactNode }[]; title?: ReactNode; kicker?: ReactNode }
export interface SectionTitleProps { variant?: 'a' | 'b' | 'c'; title: ReactNode; kicker?: ReactNode; number?: ReactNode }
export interface PageFooterProps extends FooterProps {}
export interface SlideProps { ratio?: Ratio; decor?: DecorVariant; footer?: FooterProps; children?: ReactNode; className?: string; style?: CSSProperties }
export interface TitleSlideProps { ratio?: Ratio; title: ReactNode; subtitle?: ReactNode; author?: ReactNode; meta?: ReactNode; affiliation?: ReactNode }
export interface SectionSlideProps { ratio?: Ratio; number?: ReactNode; title: ReactNode; kicker?: ReactNode; decor?: DecorVariant; footer?: FooterProps }
export interface ContentSlideProps { ratio?: Ratio; title: ReactNode; kicker?: ReactNode; decor?: DecorVariant; footer?: FooterProps; children?: ReactNode; columns?: [ReactNode, ReactNode] }
export interface FigureSlideProps { ratio?: Ratio; title: ReactNode; kicker?: ReactNode; decor?: DecorVariant; footer?: FooterProps; figure: FigureProps; children?: ReactNode }
export interface DataTableProps { columns: { key: string; label: ReactNode; align?: 'left' | 'right' }[]; rows: Record<string, ReactNode>[]; label?: ReactNode; caption?: ReactNode; note?: ReactNode }
export interface CalloutProps { tone?: 'green' | 'beige'; title?: ReactNode; children?: ReactNode }
export interface ReferencesProps { items: ReactNode[] }
export interface PillProps { tone?: 'green' | 'beige' | 'neutral' | 'outline'; size?: 'lg' | 'sm'; children?: ReactNode; className?: string }
export interface GeneStripeProps { sequence?: string; vertical?: boolean; thickness?: number; length?: string; label?: string; style?: CSSProperties; className?: string }
export interface HelixProps { width?: number }
export interface DecorProps { variant?: DecorVariant }

export interface AgendaSlideProps { ratio?: Ratio; items: ReactNode[]; title?: ReactNode; kicker?: ReactNode; decor?: DecorVariant; footer?: FooterProps }
export interface CardsSlideProps { ratio?: Ratio; title: ReactNode; kicker?: ReactNode; items: { h: ReactNode; text?: ReactNode }[]; decor?: DecorVariant; footer?: FooterProps }
export interface QuadrantSlideProps { ratio?: Ratio; title: ReactNode; kicker?: ReactNode; items: { h: ReactNode; text?: ReactNode }[]; decor?: DecorVariant; footer?: FooterProps }
export interface ChartSeries { name: string; values: number[] }
export interface BarChartProps { categories: ReactNode[]; series: ChartSeries[]; max?: number; label?: ReactNode; caption?: ReactNode }
export interface LineChartProps extends BarChartProps {}
export interface ChartSlideProps { ratio?: Ratio; title: ReactNode; kicker?: ReactNode; chart?: 'bar' | 'line'; data: BarChartProps; children?: ReactNode; decor?: DecorVariant; footer?: FooterProps }
export interface TimelineProps { items: { time: ReactNode; label: ReactNode }[] }
export interface TimelineSlideProps { ratio?: Ratio; title: ReactNode; kicker?: ReactNode; items: TimelineProps['items']; decor?: DecorVariant; footer?: FooterProps }
export interface ImageSlideProps { ratio?: Ratio; src?: string; alt?: string; kicker?: ReactNode; title: ReactNode; caption?: ReactNode; placeholder?: ReactNode }
export interface QuoteSlideProps { ratio?: Ratio; quote: ReactNode; source?: ReactNode; decor?: DecorVariant; footer?: FooterProps }
export interface StatementSlideProps { ratio?: Ratio; kicker?: ReactNode; statement: ReactNode; children?: ReactNode; decor?: DecorVariant; footer?: FooterProps }
export interface DeckViewerProps { slides: (ratio: Ratio) => ReactNode[]; ratio?: Ratio }
export interface DeckTemplateProps { ratio?: Ratio }
