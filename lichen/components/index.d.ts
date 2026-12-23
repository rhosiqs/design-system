// lichen: window.Lichen (React 18). Types are documentation only.
import type { ReactNode, CSSProperties, ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes } from 'react';

export type IconName = 'check' | 'close' | 'plus' | 'minus' | 'search' | 'chevron-left' | 'chevron-right' | 'chevron-down' | 'info' | 'alert' | 'adjust' | 'more' | 'download' | 'copy' | 'trash' | 'edit' | 'lock' | 'undo' | 'sun' | 'moon';
export type Tone = 'neutral' | 'yellow' | 'blue' | 'green' | 'red';
export type Option = string | { value: string; label: string; disabled?: boolean };
export interface Series { name: string; values: number[] }

export interface IconProps { name: IconName; size?: number; label?: string; className?: string }

/** 'clay' is the second action; 'green' is only for saved or confirmed. A Button has no blue: 'blue' is accepted for older code and draws the clay button. */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { tone?: Tone | 'clay' | 'quiet'; icon?: IconName | ReactNode }
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { icon: IconName | ReactNode; label: string; active?: boolean }

export interface ValueChipProps extends ButtonHTMLAttributes<HTMLButtonElement> { label: string; value: ReactNode; selected?: boolean }
export interface SegmentedControlProps { label: string; options: Option[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; className?: string }
export interface TabsProps { label: string; items: { value: string; label: string; disabled?: boolean; children?: ReactNode }[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; className?: string }
export interface ToggleProps { label: string; hideLabel?: boolean; checked?: boolean; defaultChecked?: boolean; disabled?: boolean; onChange?: (on: boolean) => void; className?: string }
export interface CheckboxProps { label: ReactNode; checked?: boolean; defaultChecked?: boolean; disabled?: boolean; onChange?: (on: boolean) => void; name?: string; value?: string; className?: string }
export interface RadioGroupProps { label: string; options: Option[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; name?: string; className?: string }

export interface SliderProps { label: string; min?: number; max?: number; step?: number; value?: number; defaultValue?: number; unit?: string; format?: (value: number) => string; disabled?: boolean; onChange?: (value: number) => void; className?: string }
export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> { label: string; hint?: ReactNode; error?: ReactNode; multiline?: boolean; onChange?: (value: string) => void }
export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> { label: string; options: Option[]; hint?: ReactNode; error?: ReactNode; onChange?: (value: string) => void }

export interface CardProps { title?: ReactNode; note?: ReactNode; aside?: ReactNode; actions?: ReactNode; children?: ReactNode; className?: string; style?: CSSProperties }
export interface ListRowProps { title: ReactNode; detail?: ReactNode; value?: ReactNode; icon?: IconName | ReactNode; trailing?: IconName | ReactNode; selected?: boolean; disabled?: boolean; onClick?: () => void; className?: string }
export interface TableProps { columns: { key: string; label: ReactNode; number?: boolean }[]; rows: Record<string, ReactNode>[]; caption?: ReactNode; selected?: number; className?: string }
export interface DialogProps { open?: boolean; title: ReactNode; children?: ReactNode; actions?: ReactNode; onClose?: () => void; dismissable?: boolean; inline?: boolean; className?: string }

export interface BannerProps { tone?: Tone; title?: ReactNode; icon?: IconName | ReactNode; action?: ReactNode; onClose?: () => void; children?: ReactNode; className?: string }
export interface StatusPillProps { tone?: Tone | 'overlay'; icon?: IconName | ReactNode; children?: ReactNode; className?: string }
export interface ProgressBarProps { label: ReactNode; value: number; max?: number; text?: string; className?: string }

export interface LineChartProps { title?: string; categories: string[]; series: Series[]; unit?: string; min?: number; max?: number; height?: number; width?: number; className?: string }
export interface BarChartProps { title?: string; categories: string[]; series: Series[]; unit?: string; max?: number; highlight?: number; className?: string }
