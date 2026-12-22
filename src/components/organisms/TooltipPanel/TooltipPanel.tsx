import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { IconButton } from '../../atoms/IconButton';

type Taille = 'sm' | 'md' | 'lg';
const TITRE = { sm: 'type-body-14-semibold', md: 'type-body-16-semibold', lg: 'type-h6' };
const CORPS = { sm: 'type-body-12-regular', md: 'type-body-14-regular', lg: 'type-body-16-regular' };

export interface TooltipPanelProps {
  /** Figma `Title`. */
  title: ReactNode;
  /** Figma `Body`. */
  children: ReactNode;
  /** Figma `Show tags` : des Tag Sm Neutral. */
  tags?: ReactNode;
  /** Figma `Show footer` : un bouton Tertiary Sm (« En savoir plus »). */
  footer?: ReactNode;
  /** Bouton fermer de l'en-tête. */
  onClose?: () => void;
  /** Figma `Direction` : top (flèche en haut, le panneau s'ouvre sous son déclencheur) ou bottom. Défaut : top. */
  direction?: 'top' | 'bottom';
  /** Figma `Show arrow`. Défaut : true. */
  showArrow?: boolean;
  /** Décalage de la flèche depuis le bord gauche, pour la placer sous le déclencheur. Défaut : 28. */
  arrowOffset?: number;
  /** Figma `Size` : largeur 240 · 320 · 400 (`size/tooltip/width/*`). Défaut : md. */
  size?: Taille;
  id?: string;
  className?: string;
}

/**
 * Panneau d'explication riche ouvert par un clic sur un terme (« Couverture moyenne »). Le placement par rapport au déclencheur revient à la page ; Échap et le clic dehors le ferment côté page.
 * Figma : page « 💬 Organismes / Tooltip panel », set 131:178.
 */
export function TooltipPanel({ title, children, tags, footer, onClose, direction = 'top', showArrow = true, arrowOffset = 28, size = 'md', id, className }: TooltipPanelProps) {
  return (
    <div id={id} role="dialog" aria-label={typeof title === 'string' ? title : undefined} className={cx('relative box-border flex flex-col bg-surface-page font-[family-name:var(--font-family-body)]', className)}
      style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-md)', gap: `var(--space-tooltip-${size}-gap)`, padding: `var(--space-tooltip-${size}-pad)`, width: `var(--size-tooltip-width-${size})` }}>
      {showArrow && (
        <svg aria-hidden width="18" height="9" viewBox="0 0 18 9" className="absolute" style={{ left: arrowOffset, ...(direction === 'top' ? { top: -8 } : { bottom: -8, transform: 'rotate(180deg)' }) }}>
          <path d="M9 0L18 9H0L9 0Z" fill="var(--surface-page)" />
        </svg>
      )}
      <div className="flex items-center justify-between" style={{ gap: 'var(--space-stack-xs)' }}>
        <span className={cx(TITRE[size], 'text-text-heading')}>{title}</span>
        {onClose && <IconButton type="tertiary" size="sm" icon="close" label="Fermer" onClick={onClose} />}
      </div>
      {tags != null && <div className="flex flex-wrap" style={{ gap: 'var(--space-stack-xs)' }}>{tags}</div>}
      <div className={cx(CORPS[size], 'text-text-body')}>{children}</div>
      {footer != null && <div className="flex" style={{ marginLeft: 'calc(-1 * var(--space-button-sm-pad-x))' }}>{footer}</div>}
    </div>
  );
}
