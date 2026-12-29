import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Button } from './button.vue'

export const buttonVariants = cva(
  'cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-3xl text-[15px] font-semibold transition-all disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*=\'size-\'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
        destructive:
          'bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40',
        outline:
          'border bg-card text-foreground shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
        ghost:
          'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
        link: 'text-primary underline-offset-4 hover:underline',
        soft: 'bg-lepsios-field text-accent-foreground hover:bg-lepsios-field/80',
        badge: 'bg-lepsios-surface/80 text-accent-foreground font-medium shadow-none hover:bg-lepsios-surface',
        accent: 'bg-brand text-brand-foreground shadow-xs hover:bg-brand/90',
        cosy: 'rounded-xl bg-[var(--waify-olive,#646E35)] text-[var(--waify-button-fill-fg,#fffaf7)] shadow-sm hover:bg-[var(--waify-olive-light,#858F56)]',
        'cosy-ghost': 'rounded-xl text-[var(--waify-charcoal,#2f2924)] hover:bg-[var(--waify-sage,#e4ecd9)]',
        wishimi: 'rounded-full bg-white font-medium text-[#1D1D1D] shadow-none hover:bg-white/90',
        term: 'appearance-none !rounded-none border border-solid !bg-transparent font-medium tracking-[0.18em] uppercase text-[11px] text-foreground [border-color:color-mix(in_srgb,var(--lepsios-term-accent,var(--home-accent,#2f6a14))_55%,transparent)] [box-shadow:0_0_18px_color-mix(in_srgb,var(--lepsios-term-accent,var(--home-accent,#2f6a14))_12%,transparent)] hover:!bg-[var(--lepsios-term-accent,var(--home-accent,#2f6a14))] hover:text-[var(--lepsios-term-window,var(--home-window,#f4f2ea))]',
        'term-chip': 'shrink-0 rounded-none border font-normal tracking-[0.12em] uppercase text-[11px] border-[color:color-mix(in_srgb,var(--lepsios-term-accent)_35%,transparent)] bg-transparent text-[color:color-mix(in_srgb,var(--lepsios-term-accent)_85%,white)] data-[active=true]:bg-[var(--lepsios-term-accent)] data-[active=true]:text-[var(--lepsios-term-window)]',
      },
      textAlign: {
        left: 'justify-start text-left',
        center: 'justify-center text-center',
        right: 'justify-end text-right',
      },
      size: {
        'default': 'h-10 px-5 py-2 has-[>svg]:px-3',
        'sm': 'h-9 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
        'lg': 'h-12 rounded-md px-6 has-[>svg]:px-4',
        'full': 'w-full h-full',
        'base': 'h-14 rounded-2xl px-4 py-2 w-full',
        'big': 'h-14 w-full rounded-full px-6',
        wishimi: 'h-12 w-full rounded-full px-[10px] py-[10px]',
        'icon': 'size-9 p-0 justify-center',
        'empty': 'h-auto px-0 py-0',
        'pill': 'h-auto rounded-full px-4 py-2 text-sm font-normal',
        'pill-icon': 'size-10 shrink-0 rounded-full p-0 justify-center',
        // min-w-0 + no shrink-0: shop chips can ellipsis inside narrow cards
        'badge': 'h-9 max-w-full min-h-9 min-w-0 w-fit rounded-full px-3 pt-2 pb-[9px] text-xs font-medium gap-0.5 overflow-hidden',
      },
    },
    compoundVariants: [
      {
        size: 'icon',
        class: 'justify-center text-center',
      },
      {
        size: 'pill-icon',
        class: 'justify-center text-center',
      },
      {
        size: 'big',
        class: 'justify-center text-center',
      },
      {
        size: 'base',
        class: 'justify-center text-center',
      },
      {
        size: 'wishimi',
        class: 'justify-center text-center',
      },
      {
        variant: 'term',
        size: 'pill',
        class: '!rounded-none h-auto px-5 py-3 text-[11px] font-medium',
      },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      textAlign: 'left',
    },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
