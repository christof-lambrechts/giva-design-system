import type { CSSProperties, ReactNode } from 'react';

import { cx } from '../../../lib/cx';

export interface AppLayoutProps {
  /** Le `SideMenu`, posé sur le fond de l'écran. */
  menu: ReactNode;
  /** Contenu de la page : un ou plusieurs blocs `AppSurface`. */
  children: ReactNode;
  /** Troisième colonne : carte d'aide (360) ou détail (480, avec le menu réduit). */
  aside?: ReactNode;
  /** Largeur de la troisième colonne. Défaut : 360 ; 480 quand elle montre un détail. */
  asideWidth?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Gabarit de l'espace client en style Light : fond teinté uni (surface/app), menu posé dessus, contenu dans des blocs blancs,
 * une gouttière de space/app/gutter (16) autour des blocs et entre eux. Le menu se réduit en rail quand une colonne de détail pousse le contenu.
 * Pas de gabarit desktop dans Figma (seul « Mobile screen » existe) : structure reprise des écrans Light des parcours.
 */
export function AppLayout({ menu, children, aside, asideWidth = 360, className, style }: AppLayoutProps) {
  return (
    <div className={cx('box-border flex h-full min-h-0 w-full bg-surface-app font-[family-name:var(--font-family-body)]', className)} style={style}>
      {menu}
      <div className="flex min-w-0 flex-1" style={{ padding: 'var(--space-app-gutter) var(--space-app-gutter) var(--space-app-gutter) 0', gap: 'var(--space-app-gutter)' }}>
        <main className="flex min-w-0 flex-1 flex-col" style={{ gap: 'var(--space-app-gutter)' }}>{children}</main>
        {aside && <aside className="flex shrink-0 flex-col transition-[width] duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)] motion-reduce:transition-none" style={{ width: asideWidth, gap: 'var(--space-app-gutter)' }}>{aside}</aside>}
      </div>
    </div>
  );
}

export interface AppSurfaceProps {
  children: ReactNode;
  /** Le bloc prend la hauteur restante et fait défiler son contenu. */
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Bloc blanc d'une zone de contenu : surface/raised, radius/surface, sans contour, marge intérieure space/surface/pad (24). */
export function AppSurface({ children, fill = false, className, style }: AppSurfaceProps) {
  return (
    <section className={cx('box-border rounded-[var(--radius-surface)] bg-surface-raised', fill && 'min-h-0 flex-1 overflow-auto', className)} style={{ padding: 'var(--space-surface-pad)', ...style }}>
      {children}
    </section>
  );
}
