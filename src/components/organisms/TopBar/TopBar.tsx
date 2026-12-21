import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { IconButton } from '../../atoms/IconButton';

export interface TopBarProps {
  /** Figma `Title`. */
  title: string;
  /** Figma `Subtitle` et `Show subtitle` : chapô sous le titre. */
  subtitle?: ReactNode;
  /** Figma `Show back` : flèche de retour. Le titre nomme alors la page où mène le retour. */
  onBack?: () => void;
  backLabel?: string;
  /** Figma `Show help` : bouton icône d'aide juste après le titre. */
  onHelp?: () => void;
  /** Figma `Show search` : champ de recherche (un `Input`). */
  search?: ReactNode;
  /** Figma `Show action` : bouton principal de la page (Button Sm). */
  action?: ReactNode;
  /** Figma `Show divider`. Défaut : true. */
  showDivider?: boolean;
  /** Figma `Size` : hauteur 56 · 72 · 80. Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
  /** Figma `Inset` : default (marges de page), surface (dans un bloc blanc, marges du bloc) ou none (sans marge). */
  inset?: 'default' | 'surface' | 'none';
  /** Niveau du titre. Défaut : h1. */
  as?: 'h1' | 'h2';
  className?: string;
}

/** En-tête de page. Figma : page « 🧭 Organismes / Top bar », set 110:68. */
export function TopBar({ title, subtitle, onBack, backLabel = 'Retour', onHelp, search, action, showDivider = true, size = 'md', inset = 'default', as: H = 'h1', className }: TopBarProps) {
  const pad = inset === 'surface' ? 'var(--space-nav-surface-pad-x)' : inset === 'none' ? 'var(--space-nav-none-pad-x)' : `var(--space-nav-${size}-pad-x)`;
  return (
    <header className={cx('relative box-border flex w-full items-center justify-between font-[family-name:var(--font-family-body)]', inset !== 'none' && 'bg-surface-page', className)} style={{ gap: `var(--space-nav-${size}-gap)`, minHeight: `var(--size-nav-height-${size})`, padding: `0 ${pad}` }}>
      {showDivider && <span aria-hidden className="absolute inset-x-0 bottom-0 bg-[color:var(--border-subtle)]" style={{ height: 'var(--size-bar-rule)' }} />}
      <div className="flex min-w-0 items-center" style={{ gap: `var(--space-nav-${size}-gap)` }}>
        {onBack && <IconButton type="tertiary" icon="arrow-left" label={backLabel} onClick={onBack} />}
        <div className="flex min-w-0 flex-col" style={{ gap: 'var(--space-nav-title-gap)' }}>
          <div className="flex items-center" style={{ gap: 'var(--space-4)' }}>
            <H className="type-h5 m-0 overflow-hidden text-ellipsis whitespace-nowrap text-text-heading">{title}</H>
            {onHelp && <IconButton type="tertiary" size="xs" icon="help-circle" label={`Aide : ${title}`} onClick={onHelp} />}
          </div>
          {subtitle != null && <p className="type-body-14-regular m-0 text-text-secondary">{subtitle}</p>}
        </div>
      </div>
      {(search || action) && <div className="flex shrink-0 items-center" style={{ gap: `var(--space-nav-${size}-gap)` }}>{search}{action}</div>}
    </header>
  );
}
