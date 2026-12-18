import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { legacy, legacyProp } from '../../../lib/legacy';
import { Icon } from '../Icon';

export type TagTone = 'neutral' | 'blue' | 'green' | 'orange' | 'red';
export type TagSize = 'xs' | 'sm' | 'md' | 'lg';

// Anciennes valeurs de tone dans @giva/ui (peach, dark, outline) : rapprochées des tons Figma.
const LEGACY_TONE: Record<string, TagTone> = { peach: 'orange', dark: 'neutral', outline: 'neutral' };

const SIZE: Record<TagSize, string> = {
  xs: 'h-[var(--size-tag-height-xs)] gap-[var(--space-tag-xs-gap)] px-[var(--space-tag-xs-pad-x)] text-[length:var(--font-size-body-2xs)] leading-[var(--font-line-height-body-2xs)]',
  sm: 'h-[var(--size-tag-height-sm)] gap-[var(--space-tag-sm-gap)] px-[var(--space-tag-sm-pad-x)] text-[length:var(--font-size-body-xs)] leading-[var(--font-line-height-body-xs)]',
  md: 'h-[var(--size-tag-height-md)] gap-[var(--space-tag-md-gap)] px-[var(--space-tag-md-pad-x)] text-[length:var(--font-size-body-sm)] leading-[var(--font-line-height-body-sm)]',
  lg: 'h-[var(--size-tag-height-lg)] gap-[var(--space-tag-lg-gap)] px-[var(--space-tag-lg-pad-x)] text-[length:var(--font-size-body-md)] leading-[var(--font-line-height-body-md)]'
};
const DOT: Record<TagSize, string> = {
  xs: 'h-[var(--size-tag-dot-xs)] w-[var(--size-tag-dot-xs)]',
  sm: 'h-[var(--size-tag-dot-sm)] w-[var(--size-tag-dot-sm)]',
  md: 'h-[var(--size-tag-dot-md)] w-[var(--size-tag-dot-md)]',
  lg: 'h-[var(--size-tag-dot-lg)] w-[var(--size-tag-dot-lg)]'
};
const ICON = (s: TagSize) => ({ width: `var(--size-tag-icon-${s})`, height: `var(--size-tag-icon-${s})` });

/** Par ton : [repos (contour, texte, point), sélectionné (fond, texte)]. Relevé dans Figma (set 48:236). */
const TONE: Record<TagTone, { rest: string; dot: string; selected: string }> = {
  neutral: { rest: 'border-tag-neutral-border text-tag-neutral-text', dot: 'bg-tag-neutral-border', selected: 'bg-feedback-neutral-accent text-text-on-accent' },
  blue: { rest: 'border-tag-blue-border text-tag-blue-text', dot: 'bg-tag-blue-border', selected: 'bg-accent-primaire-solid text-accent-primaire-on-solid' },
  green: { rest: 'border-tag-green-border text-tag-green-text', dot: 'bg-tag-green-border', selected: 'bg-feedback-success-solid text-text-on-accent' },
  orange: { rest: 'border-tag-orange-border text-tag-orange-text', dot: 'bg-tag-orange-border', selected: 'bg-accent-nouveaute-solid text-accent-nouveaute-text' },
  red: { rest: 'border-tag-red-border text-tag-red-text', dot: 'bg-tag-red-border', selected: 'bg-feedback-error-accent text-text-on-accent' }
};

export interface TagProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  /** Figma `Tone`. Défaut : neutral. */
  tone?: TagTone | 'peach' | 'dark' | 'outline';
  /** Figma `Size` : xs · sm · md · lg. Défaut : sm. */
  size?: TagSize;
  /** Figma `State = Selected` : aplat du ton, coche à la place du point. */
  selected?: boolean;
  /** Figma `State = Disabled`. */
  disabled?: boolean;
  /** Figma `Show dot` (au repos). Défaut : true. */
  showDot?: boolean;
  /** @deprecated Ancien nom de @giva/ui : employer `showDot`. */
  dot?: boolean;
  /** Clic sur le tag (filtre, sélection) : le tag devient un bouton avec aria-pressed. */
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  /** Figma `Show close` : la croix n'apparaît que sur un tag sélectionné. */
  onRemove?: () => void;
  /** Figma `Label`. */
  children?: ReactNode;
}

/** Tag : élément interactif (filtre, sélection, suppression), en pilule. Figma : page « 💬 Atomes / Tag », set 48:236. */
export function Tag({ tone, size = 'sm', selected = false, disabled = false, showDot, dot, onClick, onRemove, className, children, ...rest }: TagProps) {
  if (dot !== undefined) legacyProp('Tag', 'dot', 'showDot');
  const t: TagTone = legacy('Tag', 'tone', tone, LEGACY_TONE) ?? ((tone as TagTone) || 'neutral');
  const withDot = showDot ?? dot ?? true;
  const c = TONE[t];
  const look = disabled
    ? 'bg-surface-disabled text-text-disabled border-transparent'
    : selected
      ? cx(c.selected, 'border-transparent')
      : cx('bg-transparent', c.rest);
  const classes = cx(
    'inline-flex shrink-0 items-center whitespace-nowrap rounded-[var(--radius-tag)] border border-solid font-[family-name:var(--font-family-body)] font-semibold',
    'transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)]',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]',
    SIZE[size],
    look,
    onClick && !disabled && 'cursor-pointer',
    disabled && 'cursor-not-allowed',
    className
  );
  const content = (
    <>
      {selected && !disabled ? (
        <Icon name="check" style={ICON(size)} />
      ) : (
        withDot && <span aria-hidden className={cx('shrink-0 rounded-full', DOT[size], disabled ? 'bg-text-disabled' : c.dot)} />
      )}
      {children}
    </>
  );

  // Avec onRemove, la croix est le seul bouton (pas de bouton dans un bouton).
  if (onRemove) {
    return (
      <span className={classes} {...rest}>
        {content}
        {selected && !disabled && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Retirer ${typeof children === 'string' ? children : ''}`.trim()}
            className="-mr-[var(--space-2)] inline-flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--border-focus)]"
          >
            <Icon name="close" style={ICON(size)} />
          </button>
        )}
      </span>
    );
  }
  if (onClick) {
    return (
      <button type="button" aria-pressed={selected} disabled={disabled} onClick={onClick} className={classes} {...rest}>
        {content}
      </button>
    );
  }
  return (
    <span className={classes} aria-disabled={disabled || undefined} {...rest}>
      {content}
    </span>
  );
}
