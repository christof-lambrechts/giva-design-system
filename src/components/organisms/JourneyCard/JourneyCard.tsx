import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';

export interface JourneyCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Contenu de l'étape : Journey header, champs, choix, bouton. */
  children: ReactNode;
  /** Figma `Size` : desktop (848 de large au plus, marges 32 et 48) ou mobile (marges 24 et 16). Défaut : desktop. */
  size?: 'desktop' | 'mobile';
}

/** Bloc de parcours : la carte blanche qui porte le contenu d'une étape, posée sur le fond de l'écran. Figma : page « 🧱 Organismes / Journey card », set 17509:743. */
export function JourneyCard({ children, size = 'desktop', className, style, ...rest }: JourneyCardProps) {
  return (
    <div className={cx('box-border flex w-full flex-col bg-[color:var(--surface-journey-card-bg)] font-[family-name:var(--font-family-body)] shadow-ds-sm', className)}
      style={{ borderRadius: 'var(--radius-journey-card)', gap: `var(--space-journey-card-${size}-gap)`, maxWidth: size === 'desktop' ? 'calc(var(--size-template-col-desktop) + 2 * var(--space-journey-card-desktop-pad-x))' : undefined, padding: `var(--space-journey-card-${size}-pad-y) var(--space-journey-card-${size}-pad-x)`, ...style }} {...rest}>
      {children}
    </div>
  );
}
