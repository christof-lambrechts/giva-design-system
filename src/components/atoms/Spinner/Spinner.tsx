import type { HTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';

export type SpinnerSize = 'sm' | 'md' | 'lg';
export type SpinnerTone = 'primary' | 'neutral' | 'inverse';

// Épaisseur de l'anneau : rayon intérieur relevé dans Figma (0,81 · 0,84 · 0,87 du rayon), que Figma ne sait pas lier à une variable.
const INNER: Record<SpinnerSize, number> = { sm: 0.81, md: 0.84, lg: 0.87 };
// Ton inverse : Figma donne la même couleur à la piste et à l'arc ; la piste est ici à 16 % pour que l'arc se voie (à trancher dans Figma).
const ARC: Record<SpinnerTone, string> = { primary: 'var(--action-primary-bg)', neutral: 'var(--text-muted)', inverse: 'var(--text-on-inverse)' };

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `Size` : sm (32, dans un bloc) · md (64) · lg (120, page entière). Défaut : md. */
  size?: SpinnerSize;
  /** Figma `Tone` : primary (suit la marque), neutral, inverse (sur fond sombre ou coloré). */
  tone?: SpinnerTone;
  /** Texte lu par les lecteurs d'écran. Défaut : « Chargement ». */
  label?: string;
}

/** Indicateur de chargement sans durée connue. Figma : page « 💬 Atomes / Spinner », set 299:30. */
export function Spinner({ size = 'md', tone = 'primary', label = 'Chargement', className, style, ...rest }: SpinnerProps) {
  const i = INNER[size];
  const r = 25 * (1 + i);
  const w = 50 * (1 - i);
  const c = 2 * Math.PI * r;
  return (
    <span role="status" aria-label={label} className={cx('inline-flex shrink-0', className)} style={{ width: `var(--size-spinner-dim-${size})`, height: `var(--size-spinner-dim-${size})`, ...style }} {...rest}>
      <svg viewBox="0 0 100 100" className="h-full w-full animate-spin motion-reduce:[animation-duration:4s]" aria-hidden>
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth={w} strokeOpacity={tone === 'inverse' ? 0.16 : undefined} style={{ stroke: tone === 'inverse' ? ARC.inverse : 'var(--border-subtle)' }} />
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth={w} strokeDasharray={`${c * 0.75} ${c}`} transform="rotate(-90 50 50)" style={{ stroke: ARC[tone] }} />
      </svg>
    </span>
  );
}
