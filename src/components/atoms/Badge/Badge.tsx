import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { legacyProp } from '../../../lib/legacy';

export type BadgeStatus = 'neutral' | 'info' | 'success' | 'warning' | 'error' | 'brand' | 'premium' | 'new' | 'primary' | 'todo';
export type BadgeAppearance = 'outline' | 'soft' | 'solid';
export type BadgeSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';

// Classes écrites en entier (Tailwind ne lit pas les noms calculés).
const SIZE: Record<BadgeSize, string> = {
  xxs: 'h-[var(--size-tag-height-xxs)] gap-[var(--space-tag-xxs-gap)] px-[var(--space-tag-xxs-pad-x)] rounded-[var(--radius-badge-xxs)] text-[length:var(--font-size-body-3xs)] leading-[var(--font-line-height-body-3xs)]',
  xs: 'h-[var(--size-tag-height-xs)] gap-[var(--space-tag-xs-gap)] px-[var(--space-tag-xs-pad-x)] rounded-[var(--radius-badge-xs)] text-[length:var(--font-size-body-2xs)] leading-[var(--font-line-height-body-2xs)]',
  sm: 'h-[var(--size-tag-height-sm)] gap-[var(--space-tag-sm-gap)] px-[var(--space-tag-sm-pad-x)] rounded-[var(--radius-badge-sm)] text-[length:var(--font-size-body-xs)] leading-[var(--font-line-height-body-xs)]',
  md: 'h-[var(--size-tag-height-md)] gap-[var(--space-tag-md-gap)] px-[var(--space-tag-md-pad-x)] rounded-[var(--radius-badge-md)] text-[length:var(--font-size-body-sm)] leading-[var(--font-line-height-body-sm)]',
  lg: 'h-[var(--size-tag-height-lg)] gap-[var(--space-tag-lg-gap)] px-[var(--space-tag-lg-pad-x)] rounded-[var(--radius-badge-lg)] text-[length:var(--font-size-body-md)] leading-[var(--font-line-height-body-md)]'
};
const DOT: Record<BadgeSize, string> = {
  xxs: 'h-[var(--size-tag-dot-xs)] w-[var(--size-tag-dot-xs)]',
  xs: 'h-[var(--size-tag-dot-xs)] w-[var(--size-tag-dot-xs)]',
  sm: 'h-[var(--size-tag-dot-sm)] w-[var(--size-tag-dot-sm)]',
  md: 'h-[var(--size-tag-dot-md)] w-[var(--size-tag-dot-md)]',
  lg: 'h-[var(--size-tag-dot-lg)] w-[var(--size-tag-dot-lg)]'
};

/** [fond et contour, couleur du texte, couleur du point] par statut et style, relevés dans Figma (set 49:260). */
const COLORS: Record<BadgeStatus, Record<BadgeAppearance, [string, string, string]>> = {
  neutral: {
    outline: ['bg-feedback-neutral-bg border border-solid border-border-subtle', 'text-feedback-neutral-text', 'bg-feedback-neutral-accent'],
    soft: ['bg-surface-subtle', 'text-feedback-neutral-text', 'bg-feedback-neutral-accent'],
    solid: ['bg-feedback-neutral-accent', 'text-text-on-accent', 'bg-text-on-accent']
  },
  info: {
    outline: ['bg-feedback-info-bg border border-solid border-feedback-info-border', 'text-feedback-info-text', 'bg-feedback-info-accent'],
    soft: ['bg-feedback-info-bg', 'text-feedback-info-text', 'bg-feedback-info-accent'],
    solid: ['bg-feedback-info-accent', 'text-text-on-accent', 'bg-text-on-accent']
  },
  success: {
    outline: ['bg-feedback-success-bg border border-solid border-feedback-success-border', 'text-feedback-success-text', 'bg-feedback-success-accent'],
    soft: ['bg-feedback-success-bg', 'text-feedback-success-text', 'bg-feedback-success-accent'],
    solid: ['bg-feedback-success-accent', 'text-feedback-success-text', 'bg-feedback-success-text']
  },
  warning: {
    outline: ['bg-feedback-warning-bg border border-solid border-feedback-warning-border', 'text-feedback-warning-text', 'bg-feedback-warning-accent'],
    soft: ['bg-feedback-warning-bg', 'text-feedback-warning-text', 'bg-feedback-warning-accent'],
    solid: ['bg-feedback-warning-accent', 'text-feedback-warning-text', 'bg-feedback-warning-text']
  },
  error: {
    outline: ['bg-feedback-error-bg border border-solid border-feedback-error-border', 'text-feedback-error-text', 'bg-feedback-error-accent'],
    soft: ['bg-feedback-error-bg', 'text-feedback-error-text', 'bg-feedback-error-accent'],
    solid: ['bg-feedback-error-accent', 'text-text-on-accent', 'bg-text-on-accent']
  },
  brand: {
    // Contour et fond plein en dégradé color/blue/200 → color/blue/400 (comme dans Figma).
    outline: ['border border-solid border-transparent', 'text-accent-marque-text', 'bg-accent-marque-border'],
    soft: ['bg-accent-marque-bg', 'text-accent-marque-text', 'bg-accent-marque-border'],
    solid: ['', 'text-accent-marque-on-solid', 'bg-accent-marque-on-solid']
  },
  premium: {
    outline: ['bg-accent-premium-bg border border-solid border-accent-premium-border', 'text-accent-premium-text', 'bg-accent-premium-border'],
    soft: ['bg-accent-premium-bg', 'text-accent-premium-text', 'bg-accent-premium-border'],
    solid: ['bg-accent-premium-solid', 'text-accent-premium-on-solid', 'bg-accent-premium-on-solid']
  },
  new: {
    outline: ['bg-accent-nouveaute-bg border border-solid border-accent-nouveaute-border', 'text-accent-nouveaute-text', 'bg-accent-nouveaute-border'],
    soft: ['bg-accent-nouveaute-bg', 'text-accent-nouveaute-text', 'bg-accent-nouveaute-border'],
    // Fond plein en dégradé color/orange/100 → color/orange/200.
    solid: ['', 'text-accent-nouveaute-on-solid', 'bg-accent-nouveaute-on-solid']
  },
  primary: {
    outline: ['bg-accent-primaire-bg border border-solid border-accent-primaire-border', 'text-accent-primaire-text', 'bg-accent-primaire-border'],
    soft: ['bg-accent-primaire-bg', 'text-accent-primaire-text', 'bg-accent-primaire-border'],
    solid: ['bg-accent-primaire-solid', 'text-accent-primaire-on-solid', 'bg-accent-primaire-on-solid']
  },
  todo: {
    outline: ['bg-feedback-todo-bg border border-solid border-feedback-todo-border', 'text-feedback-todo-text', 'bg-feedback-todo-accent'],
    soft: ['bg-feedback-todo-bg', 'text-feedback-todo-text', 'bg-feedback-todo-accent'],
    solid: ['bg-feedback-todo-accent', 'text-feedback-todo-text', 'bg-feedback-todo-text']
  }
};

const GRADIENT: Partial<Record<string, CSSProperties>> = {
  'brand-outline': {
    background: 'linear-gradient(var(--accent-marque-bg), var(--accent-marque-bg)) padding-box, linear-gradient(90deg, var(--color-blue-200), var(--color-blue-400)) border-box'
  },
  'brand-solid': { background: 'linear-gradient(90deg, var(--color-blue-200), var(--color-blue-400))' },
  'new-solid': { background: 'linear-gradient(90deg, var(--color-orange-100), var(--color-orange-200))' }
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `Status`. Défaut : neutral. `todo` = « À compléter » (employer le style solid). */
  status?: BadgeStatus;
  /** Figma `Style` (Outline · Soft · Solid) : `style` est réservé par React. Défaut : soft. */
  appearance?: BadgeAppearance;
  /** Figma `Size` : xxs · xs · sm · md · lg. Défaut : sm. */
  size?: BadgeSize;
  /** Figma `Show dot`. Défaut : true. */
  showDot?: boolean;
  /** @deprecated Ancien nom de @giva/ui : employer `showDot`. */
  dot?: boolean;
  /** Figma `Label`. */
  children?: ReactNode;
}

/**
 * Badge : statut figé d'un objet, non cliquable. Figma : page « 💬 Atomes / Badge », set 49:260.
 * Si ça se clique, c'est un Tag ; si c'est un repère de contexte, c'est un Marker.
 */
export function Badge({ status = 'neutral', appearance = 'soft', size = 'sm', showDot, dot, className, style, children, ...rest }: BadgeProps) {
  if (dot !== undefined) legacyProp('Badge', 'dot', 'showDot');
  const withDot = showDot ?? dot ?? true;
  const [box, text, dotColor] = COLORS[status][appearance];
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center whitespace-nowrap font-[family-name:var(--font-family-body)] font-semibold',
        SIZE[size],
        box,
        text,
        className
      )}
      style={{ ...GRADIENT[`${status}-${appearance}`], ...style }}
      {...rest}
    >
      {withDot && <span aria-hidden className={cx('shrink-0 rounded-full', DOT[size], dotColor)} />}
      {children}
    </span>
  );
}
