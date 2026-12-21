import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';

export interface JourneyScreenProps {
  /** Bandeau de marque (`HeaderBrand`). */
  header?: ReactNode;
  /** Contenu de la colonne : en général une `JourneyCard`, ou un `JourneyHeader` suivi du contenu. */
  children: ReactNode;
  /** Sous la colonne, à sa largeur (aide, navigation hors barre). */
  below?: ReactNode;
  /** Figma `Bar = Visible` : barre d'actions ancrée en bas (`JourneyActionBar`). Absente : écrans sans navigation (chargement, résultat). */
  bar?: ReactNode;
  /** Figma `Format` : desktop (colonne de 752) ou mobile. Défaut : desktop. */
  format?: 'desktop' | 'mobile';
  /** Figma `Background`. brand-gradient : dégradé blanc vers la couleur de la marque (`Gradient/Journey`). plain : fond uni `surface/app`. Les fonds Full et Bottom de Figma (grain et halos) ne sont pas repris. Défaut : brand-gradient. */
  background?: 'brand-gradient' | 'plain';
  /** Largeur de la colonne sur ordinateur. card : 848, pour une `JourneyCard`. column : 752. Défaut : card. */
  column?: 'card' | 'column';
  /** Contenu centré dans la hauteur (choix courts) ou aligné en haut (formulaires). Défaut : top. */
  valign?: 'top' | 'center';
  className?: string;
}

/**
 * Gabarit d'écran de parcours : bandeau de marque, colonne de contenu centrée, barre d'actions en bas. Figma : page « 🧱 Templates / Journey screen template », set 322:4791.
 * Il prend toute la hauteur de son parent ; seule la zone de contenu défile.
 */
export function JourneyScreen({ header, children, below, bar, format = 'desktop', background = 'brand-gradient', column = 'card', valign = 'top', className }: JourneyScreenProps) {
  const d = format === 'desktop';
  const max = !d ? undefined : column === 'card' ? 'calc(var(--size-template-col-desktop) + 2 * var(--space-journey-card-desktop-pad-x))' : 'var(--size-template-col-desktop)';
  return (
    <div className={cx('flex h-full min-h-0 w-full flex-col font-[family-name:var(--font-family-body)]', className)} style={{ background: background === 'brand-gradient' ? 'var(--gradient-journey)' : 'var(--surface-app)' }}>
      {header}
      <main className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto" style={{ justifyContent: valign === 'center' ? 'center' : 'flex-start', padding: d ? 'var(--space-template-pad-y-desktop) var(--space-template-pad-x-desktop)' : 'var(--space-template-pad-y-mobile) var(--space-template-pad-x-mobile)' }}>
        <div className="flex w-full flex-col" style={{ gap: `var(--space-template-gap-${format})`, maxWidth: max }}>
          {children}
          {below}
        </div>
      </main>
      {bar}
    </div>
  );
}
