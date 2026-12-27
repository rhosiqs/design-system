// acad-bioinfo: window.AcadBioinfo (React 18). Types are documentation only.
import type { ReactNode, CSSProperties } from 'react';

interface Common { number?: ReactNode; source?: ReactNode; lang?: string }
/** Text, or a list of lines to choose where it breaks. */
type Lines = ReactNode | ReactNode[];

export interface SlideProps extends Common { title?: Lines; children?: ReactNode; under?: string; className?: string; style?: CSSProperties }
export interface CoverSlideProps { title: Lines; subtitle?: ReactNode; presenter?: ReactNode; affiliation?: ReactNode; date?: ReactNode; note?: ReactNode; art?: boolean; lang?: string }
export interface OutlineSlideProps extends Common { title?: Lines; items: { title: ReactNode; note?: ReactNode }[]; current?: number }
export interface SectionSlideProps { number?: ReactNode; title: ReactNode; subtitle?: ReactNode; page?: ReactNode; source?: ReactNode; lang?: string }
export interface Scores { match?: number; mismatch?: number; gap?: number }
export interface MatrixSlideProps extends Common { title: Lines; a: string; b: string; scores?: Scores; label?: string; resultTitle?: ReactNode; result?: ReactNode; scoresTitle?: ReactNode; scoreLabels?: ReactNode[] }
export interface ChartSlideProps extends Common { title: Lines; chart: ReactNode; caption?: ReactNode; callout?: { title?: ReactNode; text?: Lines }; items?: ReactNode[]; aside?: ReactNode; side?: 'left' | 'right' }
export interface PanelsSlideProps extends Common { title: Lines; panels: { title: ReactNode; content: ReactNode; note?: ReactNode }[]; caption?: ReactNode }
export interface WorkflowSlideProps extends Common { title: Lines; steps: { title: ReactNode; text?: ReactNode }[]; current?: number }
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

export interface LineChartProps { x: number[]; series: { name?: string; values: number[]; style?: 1 | 2 | 3; dy?: number }[]; markAt?: number[]; xTicks?: number[]; yTicks: number[]; xLabel?: string; yLabel?: string; doc?: boolean; width?: number; height?: number; left?: number; right?: number; top?: number; label?: string }
export interface HistogramProps { bins: [number, number][]; xMin: number; xMax: number; xTicks?: number[]; yTicks: number[]; xLabel?: string; yLabel?: string; cut?: { at: number; title?: string; text?: string }; point?: { at: number; title?: string; text?: string }; width?: number; height?: number; label?: string }
export interface BarChartProps { items: { name: string; value: number; text?: string; highlight?: boolean }[]; max?: number; width?: number; label?: string }
export interface MatrixChartProps { a: string; b: string; scores?: Scores; width?: number; height?: number; label?: string }
export interface AlignmentRowsProps { rows?: [string, string]; a?: string; b?: string; scores?: Scores; cell?: number; size?: number; width?: number; label?: string }
export interface HeatMapProps { names: string[]; values: number[][]; breaks?: number[]; width?: number; label?: string }
/** Global alignment of two strings: the matrix, the best path, the two rows with en dashes for gaps, and the counts. */
export function align(a: string, b: string, scores?: Scores): { matrix: number[][]; path: [number, number][]; rows: [string, string]; score: number; matches: number; gaps: number };
export interface DataTableProps { columns: { key: string; label: ReactNode; align?: 'left' | 'right'; width?: string }[]; rows: Record<string, ReactNode>[]; highlight?: number; rowHeight?: number }

export interface CalloutProps { title?: ReactNode; children?: ReactNode; className?: string; style?: CSSProperties }
export interface BulletListProps { items: ReactNode[]; className?: string }
export interface IconProps { name: string; size?: number; label?: string }
export interface DeckTemplateProps {}
export interface PaperTemplateProps {}
export interface SpecSlidesProps {}
