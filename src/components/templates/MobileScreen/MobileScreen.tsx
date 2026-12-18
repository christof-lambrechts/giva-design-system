import type { CSSProperties, ReactNode } from 'react';

import { cx } from '../../../lib/cx';

export interface MobileScreenProps {
  /** En-tête, à gauche : le `SpaceSwitcher` (Figma `Show space switcher`). */
  header?: ReactNode;
  /** En-tête, à droite : le bouton d'aide (Figma `Show help`). */
  action?: ReactNode;
  /** Contenu de la page, dans le bloc blanc. */
  children: ReactNode;
  /** La `BottomNav`, posée par-dessus en bas (Figma `Show bottom nav`). */
  bottomNav?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Gabarit d'écran mobile : en-tête sur le fond teinté, bloc blanc à coins hauts arrondis jusqu'en bas, barre de navigation par-dessus.
 * Figma : page « 🧱 Templates / Mobile screen », composant 17373:1120.
 */
export function MobileScreen({ header, action, children, bottomNav, className, style }: MobileScreenProps) {
  return (
    <div className={cx('relative box-border flex h-full min-h-0 w-full flex-col bg-[color:var(--surface-mobile-screen-page)] font-[family-name:var(--font-family-body)]', className)} style={style}>
      {(header || action) && (
        <header className="flex shrink-0 items-center justify-between gap-[var(--space-12)]" style={{ padding: 'var(--space-mobile-screen-head-top) var(--space-mobile-screen-pad-x) var(--space-mobile-screen-head-bottom)' }}>
          {header ?? <span />}
          {action}
        </header>
      )}
      <main className="min-h-0 flex-1 overflow-y-auto bg-[color:var(--surface-mobile-screen-content)]" style={{ borderRadius: 'var(--radius-mobile-screen-content) var(--radius-mobile-screen-content) 0 0', padding: `var(--space-mobile-screen-content-top) var(--space-mobile-screen-pad-x) ${bottomNav ? 'calc(var(--space-mobile-screen-content-bottom) + var(--space-96))' : 'var(--space-mobile-screen-content-bottom)'}` }}>
        {children}
      </main>
      {bottomNav && <div className="absolute inset-x-0 bottom-0">{bottomNav}</div>}
    </div>
  );
}
