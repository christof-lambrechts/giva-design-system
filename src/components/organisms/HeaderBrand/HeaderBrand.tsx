import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Button } from '../../atoms/Button';
import { IconButton } from '../../atoms/IconButton';
import { Logo } from '../../atoms/Logo';

export interface HeaderBrandProps {
  /** Figma `Show back` : bouton de retour à gauche du logo. */
  onBack?: () => void;
  backLabel?: string;
  /** Libellé affiché à côté de la flèche (« Mes contrats ») : le retour devient un bouton avec texte. Sans lui, bouton icône seul. */
  backText?: string;
  /** Figma `Show logo`. Défaut : true. */
  showLogo?: boolean;
  /** Rappel du contexte à la place du logo : avatar de l'assureur et type de contrat (`HeaderContext`). Absent de Figma. */
  context?: ReactNode;
  /** Figma `Show partner logo` : logo du partenaire à côté de celui de Giva. */
  partnerLogo?: ReactNode;
  /** Figma `Show action` : action à droite (Button Sm Secondary, « Je veux être rappelé »). */
  action?: ReactNode;
  /** Figma `Show exit` : sortie du parcours, à droite de l'action. */
  exit?: ReactNode;
  /** Figma `Show border` : filet bas. */
  showBorder?: boolean;
  /** Bandeau moins haut (72 quelle que soit la taille), pour un écran de saisie où il ne doit pas peser. Essai du 21/12, absent de Figma. */
  compact?: boolean;
  /** Figma `Size` : sm (mobile) · md · lg (desktop). Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
  /** Figma `Surface` : transparent (sur le fond de l'écran) ou raised (fond blanc). */
  surface?: 'transparent' | 'raised';
  className?: string;
}

const LOGO = { sm: 'sm', md: 'lg', lg: 'lg' } as const;

/** Bandeau de marque des parcours : logo, retour, action d'aide. Figma : page « 🧭 Organismes / Header / Brand », set 16556:418. */
export function HeaderBrand({ onBack, backLabel = 'Retour', backText, showLogo = true, context, partnerLogo, action, exit, showBorder = false, compact = false, size = 'md', surface = 'transparent', className }: HeaderBrandProps) {
  return (
    <header className={cx('box-border flex w-full shrink-0 items-center justify-between font-[family-name:var(--font-family-body)]', surface === 'raised' && 'bg-surface-raised', showBorder && 'border-0 border-b border-solid border-border-subtle', className)} style={{ minHeight: compact ? 'var(--size-header-md)' : `var(--size-header-${size})`, padding: `0 var(--space-header-${size}-pad-x)` }}>
      <div className="flex items-center" style={{ gap: `var(--space-header-${size}-gap)` }}>
        {onBack && (backText
          ? <Button type="secondary" size="sm" leadingIcon="arrow-left" aria-label={backLabel} onClick={onBack}>{backText}</Button>
          : <IconButton type="secondary" size={size === 'sm' ? 'sm' : 'md'} icon="arrow-left" label={backLabel} onClick={onBack} />)}
        {showLogo && <Logo size={LOGO[size]} />}
        {context}
        {partnerLogo}
      </div>
      {(action || exit) && <div className="flex items-center" style={{ gap: 'var(--space-header-brand-actions-gap)' }}>{action}{exit}</div>}
    </header>
  );
}

export interface HeaderContextProps {
  /** Avatar : l'`InsurerIcon` de la carte du contrat. */
  visual: ReactNode;
  /** Type de contrat (« Contrat auto »). */
  title: string;
  /** Précision (« Peugeot 208 · AXA »). */
  subtitle?: ReactNode;
}

/** Rappel du contrat en cours dans le bandeau : avatar de l'assureur, type de contrat, précision. */
export function HeaderContext({ visual, title, subtitle }: HeaderContextProps) {
  return (
    <div className="flex min-w-0 items-center" style={{ gap: 'var(--space-stack-sm)' }}>
      {visual}
      <div className="flex min-w-0 flex-col">
        <p className="type-body-16-semibold m-0 overflow-hidden text-ellipsis whitespace-nowrap text-text-heading">{title}</p>
        {subtitle != null && <p className="type-body-12-regular m-0 overflow-hidden text-ellipsis whitespace-nowrap text-text-secondary">{subtitle}</p>}
      </div>
    </div>
  );
}
