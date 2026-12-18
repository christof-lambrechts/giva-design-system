import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../Icon';

export type MarkerTone = 'blue' | 'neutral' | 'orange' | 'red';
export type MarkerSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';

const SIZE: Record<MarkerSize, string> = {
  xxs: 'h-[var(--size-marker-height-xxs)] gap-[var(--space-marker-xxs-gap)] text-[length:var(--font-size-body-3xs)] leading-[var(--font-line-height-body-3xs)]',
  xs: 'h-[var(--size-marker-height-xs)] gap-[var(--space-marker-xs-gap)] text-[length:var(--font-size-body-2xs)] leading-[var(--font-line-height-body-2xs)]',
  sm: 'h-[var(--size-marker-height-sm)] gap-[var(--space-marker-sm-gap)] text-[length:var(--font-size-body-xs)] leading-[var(--font-line-height-body-xs)]',
  md: 'h-[var(--size-marker-height-md)] gap-[var(--space-marker-md-gap)] text-[length:var(--font-size-body-sm)] leading-[var(--font-line-height-body-sm)]',
  lg: 'h-[var(--size-marker-height-lg)] gap-[var(--space-marker-lg-gap)] text-[length:var(--font-size-body-md)] leading-[var(--font-line-height-body-md)]'
};
const PAD_LABEL: Record<MarkerSize, string> = {
  xxs: 'px-[var(--space-marker-xxs-pad-x)]',
  xs: 'px-[var(--space-marker-xs-pad-x)]',
  sm: 'px-[var(--space-marker-sm-pad-x)]',
  md: 'px-[var(--space-marker-md-pad-x)]',
  lg: 'px-[var(--space-marker-lg-pad-x)]'
};
// Content = Icon : rond, largeur = hauteur, icône centrée.
const SQUARE: Record<MarkerSize, string> = {
  xxs: 'w-[var(--size-marker-height-xxs)] justify-center',
  xs: 'w-[var(--size-marker-height-xs)] justify-center',
  sm: 'w-[var(--size-marker-height-sm)] justify-center',
  md: 'w-[var(--size-marker-height-md)] justify-center',
  lg: 'w-[var(--size-marker-height-lg)] justify-center'
};
const DOT: Record<MarkerSize, string> = {
  xxs: 'h-[var(--size-marker-dot-xxs)] w-[var(--size-marker-dot-xxs)]',
  xs: 'h-[var(--size-marker-dot-xs)] w-[var(--size-marker-dot-xs)]',
  sm: 'h-[var(--size-marker-dot-sm)] w-[var(--size-marker-dot-sm)]',
  md: 'h-[var(--size-marker-dot-md)] w-[var(--size-marker-dot-md)]',
  lg: 'h-[var(--size-marker-dot-lg)] w-[var(--size-marker-dot-lg)]'
};
const TONE: Record<MarkerTone, { box: string; dot: string }> = {
  blue: { box: 'bg-feedback-info-bg text-feedback-info-text', dot: 'bg-feedback-info-text' },
  neutral: { box: 'bg-surface-subtle text-text-secondary', dot: 'bg-text-secondary' },
  orange: { box: 'bg-accent-nouveaute-bg text-accent-nouveaute-text', dot: 'bg-accent-nouveaute-text' },
  red: { box: 'bg-feedback-error-bg text-feedback-error-text', dot: 'bg-feedback-error-text' }
};

export interface MarkerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `Tone`. Défaut : blue. */
  tone?: MarkerTone;
  /** Figma `Size` : xxs · xs · sm · md · lg. Défaut : sm. */
  size?: MarkerSize;
  /** Figma `Content` : label (pilule) ou icon (rond, icône seule). Défaut : label. */
  content?: 'label' | 'icon';
  /** Figma `Show dot` (Content = Label). Défaut : true. */
  showDot?: boolean;
  /** Figma `Show icon` + `Icon` : icône à gauche du libellé, ou icône du rond (Content = Icon, défaut asterisk). */
  icon?: IconName;
  /** Content = Icon : nom accessible, obligatoire (ex. « Obligatoire »). */
  label?: string;
  /** Figma `Label`. */
  children?: ReactNode;
}

/**
 * Marker : repère de contexte non cliquable, toujours doux (« Question 3 sur 9 », « Obligatoire », « Pré-rempli, à vérifier »).
 * Figma : page « 💬 Atomes / Marker », set 17000:453. En Content = Icon, il remplace l'astérisque d'obligation (RequiredMark de @giva/ui).
 */
export function Marker({ tone = 'blue', size = 'sm', content = 'label', showDot = true, icon, label, className, children, ...rest }: MarkerProps) {
  const t = TONE[tone];
  const iconStyle = { width: `var(--size-marker-icon-${size})`, height: `var(--size-marker-icon-${size})` };
  if (content === 'icon') {
    return (
      <span role="img" aria-label={label} className={cx('inline-flex shrink-0 items-center rounded-[var(--radius-marker)]', SIZE[size], SQUARE[size], t.box, className)} {...rest}>
        <Icon name={icon ?? 'asterisk'} style={iconStyle} />
      </span>
    );
  }
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center whitespace-nowrap rounded-[var(--radius-marker)] font-[family-name:var(--font-family-body)] font-semibold',
        SIZE[size],
        PAD_LABEL[size],
        t.box,
        className
      )}
      {...rest}
    >
      {icon ? <Icon name={icon} style={iconStyle} /> : showDot && <span aria-hidden className={cx('shrink-0 rounded-full', DOT[size], t.dot)} />}
      {children}
    </span>
  );
}
