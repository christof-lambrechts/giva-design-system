import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';

export interface DetailListItem {
  label: string;
  value: ReactNode;
}

export interface DetailListProps extends HTMLAttributes<HTMLDListElement> {
  /** Lignes libellé et valeur (Figma `Show row 2` à `Show row 5`). */
  items: DetailListItem[];
  /** Figma `Size` : sm (valeur en 14) ou md (valeur en 16). Défaut : md. */
  size?: 'sm' | 'md';
  /** Figma `Layout` : stacked (libellé au-dessus) ou inline (libellé à gauche, valeur à droite). Défaut : stacked. */
  layout?: 'stacked' | 'inline';
}

/** Liste de détails en lecture seule. Figma : page « Molécules / Detail list », set 17313:942. */
export function DetailList({ items, size = 'md', layout = 'stacked', className, ...rest }: DetailListProps) {
  const inline = layout === 'inline';
  return (
    <dl className={cx('m-0 flex w-full flex-col font-[family-name:var(--font-family-body)]', className)} {...rest}>
      {items.map((it) => (
        <div key={it.label} className={cx('flex', inline ? 'items-baseline justify-between' : 'flex-col')} style={{ gap: inline ? 'var(--space-detail-gap)' : 'var(--space-detail-stacked-gap)', padding: `var(--space-detail-${size}-row-y) 0` }}>
          <dt className="type-body-12-regular text-text-secondary">{it.label}</dt>
          <dd className={cx(size === 'md' ? 'type-body-16-medium' : 'type-body-14-medium', 'm-0 text-text-body', inline && 'text-right')}>{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
