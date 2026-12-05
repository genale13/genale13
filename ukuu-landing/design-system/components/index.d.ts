import type * as React from 'react';

/** Official logo (brand book). `variant="color"` (default): «Color principal», only on white or light. `variant="petrol"`: «Positivo» petrol, only on ukuu-jade.
 *  `boxed`: the petrol logo inside a ukuu-jade box, to sign dark surfaces. Default width 148 px (112 px boxed); never below 82 px. */
export interface LogoProps { variant?: 'color' | 'petrol'; boxed?: boolean; width?: number; src?: string; alt?: string; className?: string }
export declare function Logo(props: LogoProps): React.ReactElement;

/** Adds `sun-live` to <html> 2 s after the load event (default) so every sun starts its soft radiation. No effect with reduced motion. Runs once automatically. */
export declare function startSun(delayMs?: number): void;

/** «Radiación UKUU» (v6): two rings and a glow from the press point on any button (click, tap, Enter or Space), and a pulsing aura after 650 ms of mouse hover.
 *  Colour follows the surface behind. `data-ray` adds an element; `data-no-ray` removes one. Runs once automatically; no effect with reduced motion. */
export declare function bindRadiation(): void;

/** Natural reveal (v6), opt-in by class: `.rv` blocks rise and appear; `.rv-kids` children enter one by one. Adds `.js-anim` to <html> and watches blocks rendered later.
 *  Everything shows after 3 s if the view is not painted. Runs once automatically; no effect with reduced motion. */
export declare function revealOnScroll(root?: HTMLElement): void;

export type IconName = 'icf' | 'meet' | 'calendly' | 'shield' | 'cal-spark' | 'compass' | 'clock' | 'path' | 'award' | 'globe' | 'bolt' | 'puzzle' | 'crossroads' | 'hourglass' | 'sunrise' | 'blueprint' | 'workbook' | 'pen' | 'diamond' | 'plan' | 'sprout' | 'exec' | 'linkedin' | 'instagram' | 'whatsapp';
export type ResultIconName = 'rays' | 'needle' | 'arrow-up' | 'spark' | 'rings';

/** Dual-tone line icon. Structure follows CSS `color`; the focal point is ukuu-sun or ukuu-gold. */
export interface IconProps { name: IconName; size?: number; title?: string; className?: string }
export declare function Icon(props: IconProps): React.ReactElement | null;

/** Solid turquoise icon box (v6) with an ink icon. sm 44 px (icon 24), md 52 px (icon 28), lg 64 px (icon 34).
 *  `tone`: jade (default), solar (sun gradient, soft ring after 2 s) or night (on jade-night). Inside `.u-jade` it turns white with a petrol icon. Decorative unless `title` is set. */
export interface IconChipProps { icon: IconName; size?: 'sm' | 'md' | 'lg'; tone?: 'jade' | 'solar' | 'night'; title?: string; className?: string }
export declare function IconChip(props: IconChipProps): React.ReactElement | null;

/** Rotating ALINEA PRO® seal. */
export interface AlineaSealProps { night?: boolean; size?: number; text?: string; className?: string }
export declare function AlineaSeal(props: AlineaSealProps): React.ReactElement;

/** Top strip on jade-night. `highlight` renders in ukuu-gold. */
export interface TickerProps { highlight?: React.ReactNode; children?: React.ReactNode; className?: string }
export declare function Ticker(props: TickerProps): React.ReactElement;

/** CTA button. Renders <a> when `href` is set. */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'jade' | 'ghost'; shine?: boolean; icon?: IconName; href?: string; children?: React.ReactNode }
export declare function Button(props: ButtonProps): React.ReactElement;

/** One-tap chip that prefills the form's "momento" field. */
export interface QuickChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icon?: IconName; prefilled?: boolean; children?: React.ReactNode }
export declare function QuickChip(props: QuickChipProps): React.ReactElement;

/** Turquoise eyebrow capsule (label style: 800, caps, 13 px, ink on ukuu-jade) with a pulsing dot. */
export interface PillProps { live?: boolean; children?: React.ReactNode; className?: string }
export declare function Pill(props: PillProps): React.ReactElement;

/** Gold label (800, caps, 13 px). `night` for jade-night surfaces. */
export interface TagProps { night?: boolean; children?: React.ReactNode; className?: string }
export declare function Tag(props: TagProps): React.ReactElement;

/** Credential or platform capsule (ICF, Google Meet, Calendly, 100 % confidencial). */
export interface TrustPillProps { icon?: IconName; children?: React.ReactNode; className?: string }
export declare function TrustPill(props: TrustPillProps): React.ReactElement;

/** Risk-reversal line shown next to every primary CTA. */
export interface GuaranteesProps { items?: string[]; night?: boolean; className?: string }
export declare function Guarantees(props: GuaranteesProps): React.ReactElement;

/** Kinetic figure: rolls when it enters the viewport, then locks. */
export interface FactProps { value: number; prefix?: string; unit?: string; label?: string; icon?: IconName; duration?: number; delay?: number; className?: string }
export declare function Fact(props: FactProps): React.ReactElement;

/** Goal-gradient bar for the booking form. Starts at 14 %. */
export interface FormProgressProps { value?: number; status?: string; label?: string; className?: string }
export declare function FormProgress(props: FormProgressProps): React.ReactElement;

/** Labelled form control with hint and error. Extra props go to the control. */
export interface FieldProps { id: string; label: React.ReactNode; as?: 'input' | 'select' | 'textarea'; type?: string; options?: Array<string | { value: string; label: string }>; hint?: React.ReactNode; error?: React.ReactNode; required?: boolean; className?: string; [prop: string]: unknown }
export declare function Field(props: FieldProps): React.ReactElement;

/** One option of the "¿Te reconoces?" selector. Controlled by `pressed`. */
export interface SelectorOptionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icon: IconName; label: React.ReactNode; quote: React.ReactNode; pressed?: boolean }
export declare function SelectorOption(props: SelectorOptionProps): React.ReactElement;

/** Dark result card with an animated icon and a "Cómo lo trabajamos" panel. */
export interface ResultCardProps { num: string; icon: ResultIconName; title: React.ReactNode; text?: React.ReactNode; detail?: React.ReactNode; detailTitle?: string; defaultOpen?: boolean; className?: string }
export declare function ResultCard(props: ResultCardProps): React.ReactElement;

/** The ALINEA PRO® stages as an accordion on the sendero line. */
export interface ProcessStep { title: React.ReactNode; summary?: React.ReactNode; what?: React.ReactNode; take?: React.ReactNode }
export interface ProcessPathProps { steps: ProcessStep[]; defaultOpen?: number; className?: string }
export declare function ProcessPath(props: ProcessPathProps): React.ReactElement;

/** One FAQ entry (native <details>). */
export interface FaqItemProps { question: React.ReactNode; open?: boolean; children?: React.ReactNode; className?: string }
export declare function FaqItem(props: FaqItemProps): React.ReactElement;

/** Closing strip that links the diagnosis to the booking CTA. */
export interface InsightBridgeProps { ctaLabel?: string; href?: string; children?: React.ReactNode; className?: string }
export declare function InsightBridge(props: InsightBridgeProps): React.ReactElement;

/** Final dark call-to-action band with a solar glow, signed with the boxed petrol logo (`logo={false}` removes it). */
export interface CtaBandProps { logo?: boolean; title: React.ReactNode; text?: React.ReactNode; ctaLabel?: string; href?: string; guarantees?: string[]; className?: string }
export declare function CtaBand(props: CtaBandProps): React.ReactElement;

declare global { interface Window { UKUU: { Icon: typeof Icon; IconChip: typeof IconChip; AlineaSeal: typeof AlineaSeal; Ticker: typeof Ticker; Button: typeof Button; QuickChip: typeof QuickChip; Pill: typeof Pill; Tag: typeof Tag; TrustPill: typeof TrustPill; Guarantees: typeof Guarantees; Fact: typeof Fact; FormProgress: typeof FormProgress; Field: typeof Field; SelectorOption: typeof SelectorOption; ResultCard: typeof ResultCard; ProcessPath: typeof ProcessPath; FaqItem: typeof FaqItem; InsightBridge: typeof InsightBridge; CtaBand: typeof CtaBand; Logo: typeof Logo; startSun: typeof startSun; bindRadiation: typeof bindRadiation; revealOnScroll: typeof revealOnScroll; iconNames: IconName[] } } }
