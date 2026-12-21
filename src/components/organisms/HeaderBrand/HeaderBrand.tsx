import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { IconButton } from '../../atoms/IconButton';
import { Logo } from '../../atoms/Logo';

export interface HeaderBrandProps {
  /** Figma `Show back` : bouton de retour à gauche du logo. */
  onBack?: () => void;
  backLabel?: string;
  /** Figma `Show logo`. Défaut : true. */
  showLogo?: boolean;
  /** Figma `Show partner logo` : logo du partenaire à côté de celui de Giva. */
  partnerLogo?: ReactNode;
  /** Figma `Show action` : action à droite (Button Sm Secondary, « Je veux être rappelé »). */
  action?: ReactNode;
  /** Figma `Show exit` : sortie du parcours, à droite de l'action. */
  exit?: ReactNode;
  /** Figma `Show border` : filet bas. */
  showBorder?: boolean;
  /** Figma `Size` : sm (mobile) · md · lg (desktop). Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
  /** Figma `Surface` : transparent (sur le fond de l'écran) ou raised (fond blanc). */
  surface?: 'transparent' | 'raised';
  className?: string;
}

const LOGO = { sm: 'sm', md: 'lg', lg: 'lg' } as const;

/** Bandeau de marque des parcours : logo, retour, action d'aide. Figma : page « 🧭 Organismes / Header / Brand », set 16556:418. */
export function HeaderBrand({ onBack, backLabel = 'Retour', showLogo = true, partnerLogo, action, exit, showBorder = false, size = 'md', surface = 'transparent', className }: HeaderBrandProps) {
  return (
    <header className={cx('box-border flex w-full shrink-0 items-center justify-between font-[family-name:var(--font-family-body)]', surface === 'raised' && 'bg-surface-raised', showBorder && 'border-0 border-b border-solid border-border-subtle', className)} style={{ minHeight: `var(--size-header-${size})`, padding: `0 var(--space-header-${size}-pad-x)` }}>
      <div className="flex items-center" style={{ gap: `var(--space-header-${size}-gap)` }}>
        {onBack && <IconButton type="secondary" size={size === 'sm' ? 'sm' : 'md'} icon="arrow-left" label={backLabel} onClick={onBack} />}
        {showLogo && <Logo size={LOGO[size]} />}
        {partnerLogo}
      </div>
      {(action || exit) && <div className="flex items-center" style={{ gap: 'var(--space-header-brand-actions-gap)' }}>{action}{exit}</div>}
    </header>
  );
}
