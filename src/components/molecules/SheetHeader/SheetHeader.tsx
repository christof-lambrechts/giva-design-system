import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { IconButton } from '../../atoms/IconButton';

export interface SheetHeaderProps {
  /** Figma `Title`. */
  title: ReactNode;
  /** Figma `Description` et `Show description`. */
  description?: ReactNode;
  /** Figma `Show back`. */
  onBack?: () => void;
  /** Figma `Show close`. */
  onClose?: () => void;
  /** Figma `Show illustration` : visuel au-dessus du titre (Avatar ou Illustration). */
  illustration?: ReactNode;
  /** Figma `Size`. Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
  /** Figma `Align`. Défaut : left. */
  align?: 'left' | 'center';
  /** Niveau du titre. Défaut : h2. */
  as?: 'h1' | 'h2' | 'h3';
  /** Identifiant du titre, pour `aria-labelledby` de la feuille. */
  titleId?: string;
  className?: string;
}

const TITLE = { sm: 'type-h5', md: 'type-h4', lg: 'type-h3' } as const;
const DESC = { sm: 'type-body-14-regular', md: 'type-body-14-regular', lg: 'type-body-16-regular' } as const;

/** En-tête d'une feuille ou d'un panneau : retour, titre, description, croix. Figma : page « 🧭 Molécules / Sheet header », set 16444:292. */
export function SheetHeader({ title, description, onBack, onClose, illustration, size = 'md', align = 'left', as: H = 'h2', titleId, className }: SheetHeaderProps) {
  const b = size === 'sm' ? 'sm' : 'md';
  const center = align === 'center';
  return (
    <div className={cx('flex w-full items-start font-[family-name:var(--font-family-body)]', className)} style={{ gap: 'var(--space-12)' }}>
      {onBack ? <IconButton type="ghost" size={b} icon="arrow-left" label="Revenir" onClick={onBack} /> : center && onClose ? <span aria-hidden style={{ width: `var(--size-control-height-${b})` }} /> : null}
      <div className={cx('flex min-w-0 flex-1 flex-col', center && 'items-center text-center')} style={{ gap: 'var(--space-4)' }}>
        {illustration != null && <div style={{ paddingBottom: 'var(--space-8)' }}>{illustration}</div>}
        <H id={titleId} className={cx(TITLE[size], 'm-0 text-text-heading')}>{title}</H>
        {description != null && <p className={cx(DESC[size], 'm-0 text-text-secondary')}>{description}</p>}
      </div>
      {onClose ? <IconButton type="ghost" size={b} icon="close" label="Fermer" onClick={onClose} /> : center && onBack ? <span aria-hidden style={{ width: `var(--size-control-height-${b})` }} /> : null}
    </div>
  );
}
