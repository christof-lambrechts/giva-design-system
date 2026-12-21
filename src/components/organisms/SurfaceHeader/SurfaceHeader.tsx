import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { TopBar, type TopBarProps } from '../TopBar';

export interface SurfaceHeaderProps extends Omit<TopBarProps, 'inset' | 'showDivider'> {
  /** Figma `Show tabs` : une `TabBar` (sans son propre filet). */
  tabs?: ReactNode;
  /** Figma `Show divider` : filet pleine largeur sous l'ensemble. Défaut : true. */
  showDivider?: boolean;
}

/**
 * En-tête d'un bloc blanc : titre de page (Top bar Inset = Surface) puis onglets facultatifs, filet d'un bord à l'autre du bloc.
 * Figma : page « 🧭 Organismes / Surface header », set 17333:26096. À poser dans un `AppSurface` sans marge intérieure.
 */
export function SurfaceHeader({ tabs, showDivider = true, className, ...top }: SurfaceHeaderProps) {
  return (
    <div className={cx('relative flex w-full flex-col overflow-hidden bg-surface-raised', className)} style={{ borderTopLeftRadius: 'var(--radius-surface)', borderTopRightRadius: 'var(--radius-surface)' }}>
      <TopBar {...top} inset="surface" showDivider={false} />
      {tabs && <div style={{ padding: '0 var(--space-surface-pad)' }}>{tabs}</div>}
      {showDivider && <span aria-hidden className="absolute inset-x-0 bottom-0 bg-[color:var(--border-subtle)]" style={{ height: 'var(--size-border-1)' }} />}
    </div>
  );
}
