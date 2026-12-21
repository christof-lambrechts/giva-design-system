import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';

export interface SegmentedControlItem { id: string; label: ReactNode; disabled?: boolean }

export interface SegmentedControlProps {
  /** Deux à quatre segments (Figma `Show segment 3`, `Show segment 4`). */
  items: SegmentedControlItem[];
  value: string;
  onValueChange: (id: string) => void;
  /** Nom du réglage pour les lecteurs d'écran (« Période »). */
  label: string;
  /** Figma `Size`. Défaut : sm. */
  size?: 'sm' | 'md';
  /** Figma `Width` : hug (au contenu) ou fill (toute la largeur, segments égaux). */
  width?: 'hug' | 'fill';
  className?: string;
}

/**
 * Bascule entre deux à quatre vues ou unités d'une même donnée (« par an / par mois »). Figma : page « ✏️ Molécules / Segmented control », set 17307:66.
 * Groupe de boutons radio : flèches gauche et droite pour changer.
 */
export function SegmentedControl({ items, value, onValueChange, label, size = 'sm', width = 'hug', className }: SegmentedControlProps) {
  const libres = items.filter((i) => !i.disabled);
  return (
    <div role="radiogroup" aria-label={label} className={cx('box-border items-center bg-[color:var(--surface-segmented-track)] font-[family-name:var(--font-family-body)]', width === 'fill' ? 'flex w-full' : 'inline-flex', className)} style={{ borderRadius: 'var(--radius-segmented)', gap: 'var(--space-segmented-gap)', padding: 'var(--space-segmented-pad)' }}
      onKeyDown={(e) => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); const i = libres.findIndex((x) => x.id === value); const n = libres[(i + (e.key === 'ArrowRight' ? 1 : -1) + libres.length) % libres.length]; if (n) { onValueChange(n.id); (e.currentTarget.querySelector(`[data-seg="${n.id}"]`) as HTMLElement | null)?.focus(); } }}>
      {items.map((it) => { const on = it.id === value; return (
        <button key={it.id} type="button" role="radio" data-seg={it.id} aria-checked={on} tabIndex={on ? 0 : -1} disabled={it.disabled} onClick={() => onValueChange(it.id)}
          className={cx('box-border inline-flex cursor-pointer items-center justify-center whitespace-nowrap border-0 transition-colors duration-[var(--motion-duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]', width === 'fill' && 'flex-1', it.disabled ? 'cursor-not-allowed bg-transparent text-text-disabled' : on ? 'type-body-14-semibold bg-[color:var(--surface-segmented-selected)] text-text-heading shadow-ds-xs' : 'type-body-14-medium bg-transparent text-text-secondary hover:text-text-heading', it.disabled && 'type-body-14-medium')}
          style={{ borderRadius: 'var(--radius-segmented)', height: `var(--size-segmented-${size}-item)`, paddingInline: `var(--space-segmented-${size}-pad-x)` }}>{it.label}</button>
      ); })}
    </div>
  );
}
