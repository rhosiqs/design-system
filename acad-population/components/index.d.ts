// acad-population: window.AcadPopulation (React 18). Types are documentation only.
import type { ReactNode, CSSProperties } from 'react';

interface Common { number?: ReactNode; source?: ReactNode; lang?: string }
/** Text, or a list of lines to choose where it breaks. */
type Lines = ReactNode | ReactNode[];

export interface SlideProps extends Common { title?: Lines; children?: ReactNode; under?: string; className?: string; style?: CSSProperties }
export interface CoverSlideProps { title: Lines; subtitle?: ReactNode; presenter?: ReactNode; affiliation?: ReactNode; date?: ReactNode; note?: ReactNode; art?: boolean; lang?: string }
export interface OutlineSlideProps extends Common { title?: Lines; items: { title: ReactNode; note?: ReactNode }[]; current?: number }
export interface SectionSlideProps { number?: ReactNode; title: ReactNode; subtitle?: ReactNode; page?: ReactNode; source?: ReactNode; lang?: string }
export interface MapSlideProps extends Common { title: Lines; map: ReactNode; chart: ReactNode; clusters?: { name: ReactNode; text?: ReactNode }[]; caption?: ReactNode }
export interface ChartSlideProps extends Common { title: Lines; chart: ReactNode; caption?: ReactNode; heading?: ReactNode; subheading?: ReactNode; aside?: ReactNode; text?: Lines; side?: 'left' | 'right' }
export interface PanelsSlideProps extends Common { title: Lines; panels: { title: ReactNode; content: ReactNode }[]; caption?: ReactNode }
export interface WorkflowSlideProps extends Common { title: Lines; steps: { title: ReactNode; text?: ReactNode; icon?: string; size?: number }[]; note?: ReactNode }
export interface FigureSlideProps extends Common { title: Lines; src?: string; alt?: string; caption?: ReactNode; children?: ReactNode }
export interface TableSlideProps extends Common, DataTableProps { title: Lines; caption?: ReactNode; note?: ReactNode }
export interface TextSlideProps extends Common { title: Lines; items?: ReactNode[]; callout?: { title?: ReactNode; text?: ReactNode }; children?: ReactNode }
export interface CompareSlideProps extends Common { title: Lines; left: { title: ReactNode; items: ReactNode[] }; right: { title: ReactNode; items: ReactNode[] } }
export interface ScheduleSlideProps extends Common { title: Lines; columns: ReactNode[]; rows: { label: ReactNode; start: number; end: number; now?: boolean | string }[]; note?: ReactNode }
export interface MessageSlideProps extends Common { message: Lines; subtitle?: ReactNode }
export interface ReferencesSlideProps extends Common { title?: Lines; items: ReactNode[] }
export interface ClosingSlideProps extends Common { title?: Lines; acknowledgements?: ReactNode[]; contact?: ReactNode | ReactNode[]; questions?: ReactNode; leftTitle?: ReactNode; rightTitle?: ReactNode }

export interface DocPageProps { number?: ReactNode; note?: ReactNode; top?: number; lang?: string; children?: ReactNode; className?: string }
export interface DocTitleProps { title: Lines; authors?: ReactNode; affiliations?: ReactNode; contact?: ReactNode }
export interface AbstractProps { title?: ReactNode; keywords?: ReactNode; keywordsLabel?: string; children?: ReactNode }
export interface DocHeadingProps { number?: ReactNode; level?: 1 | 2; children?: ReactNode }
export interface DocFigureProps { caption?: ReactNode; above?: boolean; note?: ReactNode; children?: ReactNode }

export interface ScatterChartProps { groups: { name: string; points: [number, number][]; at?: [number, number] }[]; xTicks: number[]; yTicks: number[]; xMin?: number; xMax?: number; yMin?: number; yMax?: number; xLabel?: string; yLabel?: string; hulls?: boolean; doc?: boolean; width?: number; height?: number; label?: string }
export type TreeNode = { group: number } | { at: number; children: TreeNode[] };
export interface TreeChartProps { tree: TreeNode; groups: string[]; max: number; ticks?: number[]; xLabel?: ReactNode; right?: number; width?: number; height?: number; label?: string }
export interface SiteMapProps { sites: { lon: number; lat: number; shares?: number[]; group?: number; size?: number }[]; labels?: { name: string; lon: number; lat: number }[]; outline?: [number, number][] | [number, number][][]; room?: number; width?: number; height?: number; label?: string }
export interface AncestryChartProps { groups: { name: string; rows: number[][]; sort?: number }[]; yLabel?: string; width?: number; height?: number; label?: string }
export interface BarChartProps { items: { name: string; value: number; text?: string; series?: 1 | 2 | 3 }[]; max?: number; width?: number; label?: string }
export interface StripChartProps { rows: { name: string; values: number[] }[]; min: number; max: number; ticks?: number[]; width?: number; label?: string }
export interface DistanceTableProps { names: string[]; values: (number | null)[][]; high?: number; digits?: number; width?: number; label?: string }
export interface LeafChartProps { items: { name: string; length: number; width: number }[]; bar?: number; unit?: string; width?: number; label?: string }
export interface LeafRowsProps { items: { name: string; ratio: number; text?: string }[]; width?: number; label?: string }
export interface DataTableProps { columns: { key: string; label: ReactNode; align?: 'left' | 'right'; width?: string }[]; rows: Record<string, ReactNode>[]; highlight?: number; total?: boolean; rowHeight?: number }

export interface LeafProps { length: number; width: number; series?: 1 | 2 | 3; size?: number; label?: string }
export interface CalloutProps { title?: ReactNode; children?: ReactNode; className?: string; style?: CSSProperties }
export interface BulletListProps { items: ReactNode[]; className?: string }
export interface IconProps { name: string; size?: number; label?: string }
export interface DeckTemplateProps {}
export interface PaperTemplateProps {}
export interface SpecSlidesProps {}
