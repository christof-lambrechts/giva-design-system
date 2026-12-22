import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Badge } from '../../atoms/Badge';
import { Icon, type IconName } from '../../atoms/Icon';

type Taille = 'sm' | 'md' | 'lg';
const TEXTE = { sm: 'type-body-12', md: 'type-body-14', lg: 'type-body-16' };
const ICONE = { sm: 16, md: 20, lg: 24 } as const;

export interface TabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'style'> {
  /** Figma `Label`. */
  label: ReactNode;
  /** Figma `Icon` et `Show icon`. */
  icon?: IconName;
  /** Figma `Active icon` (duotone). Défaut : `icon`. */
  activeIcon?: IconName;
  /** Figma `Show counter`. */
  counter?: ReactNode;
  /** Figma `State = Active`. */
  active?: boolean;
  /** Figma `Style` : underline (barre d'onglets), filled (navigation sur fond, actif bleu doux), ghost (navigation discrète sur fond teinté). Défaut : underline. */
  variant?: 'underline' | 'filled' | 'ghost';
  /** Figma `Surface` : page ou tinted (fond teinté de l'espace client). Défaut : page. */
  surface?: 'page' | 'tinted';
  /** Figma `Size`. Défaut : md. */
  size?: Taille;
  style?: React.CSSProperties;
}

/**
 * Un onglet ou une entrée de navigation. Le parent donne le rôle (`role="tab"` dans une Tab bar, lien de menu ailleurs).
 * Figma : page « 🧭 Molécules / Tab », set 85:83.
 */
export function Tab({ label, icon, activeIcon, counter, active = false, variant = 'underline', surface = 'page', size = 'md', disabled, className, style, ...rest }: TabProps) {
  const souligne = variant === 'underline';
  const ghost = variant === 'ghost';
  const fondActif = ghost ? 'var(--surface-tab-ghost-active)' : surface === 'tinted' ? 'var(--surface-tab-tinted-active)' : 'var(--surface-soft-blue)';
  const fondSurvol = ghost ? 'var(--surface-tab-ghost-hover)' : surface === 'tinted' ? 'var(--surface-subtle-hover)' : 'var(--surface-subtle)';
  const couleur = disabled ? 'var(--text-disabled)' : souligne ? (active ? 'var(--text-heading)' : 'var(--text-secondary)') : active && !ghost ? 'var(--text-link)' : 'var(--text-body)';
  const graisse = ghost && !active ? 'regular' : 'semibold';
  return (
    <button type="button" disabled={disabled}
      className={cx('group relative box-border inline-flex shrink-0 cursor-pointer items-center border-0 bg-transparent font-[family-name:var(--font-family-body)] transition-colors duration-[var(--motion-duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--border-focus)] disabled:cursor-not-allowed',
        `${TEXTE[size]}-${graisse}`, !disabled && !active && (souligne ? 'hover:!text-[color:var(--text-heading)]' : 'hover:[background:var(--tab-hover)] hover:!text-[color:var(--text-heading)]'), className)}
      style={{ ['--tab-hover' as string]: fondSurvol, background: !souligne && active ? fondActif : undefined, borderRadius: souligne ? undefined : 'var(--radius-card)', color: couleur,
        gap: souligne ? `var(--space-control-${size}-gap)` : `var(--space-menu-${size}-item-gap)`,
        height: souligne ? `var(--size-tab-height-${size})` : `var(--size-menu-item-${size})`,
        padding: souligne ? `0 var(--space-stack-md)` : `0 var(--space-menu-${size}-item-gap)`, ...style }} {...rest}>
      {icon && <Icon name={active ? activeIcon ?? icon : icon} size={ICONE[size]} className="shrink-0" />}
      <span className="whitespace-nowrap">{label}</span>
      {counter != null && <Badge size={size === 'lg' ? 'sm' : 'xs'} status="neutral" appearance="soft" showDot={false}>{counter}</Badge>}
      {souligne && active && <span aria-hidden className="absolute inset-x-0 bottom-0 bg-[color:var(--action-primary-bg)]" style={{ height: 'var(--size-border-2)' }} />}
    </button>
  );
}
