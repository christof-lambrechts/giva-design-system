import type { ButtonHTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';
import { Badge } from '../../atoms/Badge';
import { Icon, type IconName } from '../../atoms/Icon';

export interface CrmNavItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma `Icon` : icône au trait. */
  icon: IconName;
  /** Figma `Active icon` : icône duotone de l'entrée active, en style Ghost. Défaut : `icon`. */
  activeIcon?: IconName;
  /** Figma `Label` : nom de l'entrée, affiché en infobulle au survol et lu par les lecteurs d'écran. */
  label: string;
  /** Figma `State = Active`. */
  active?: boolean;
  /** Figma `Show counter` : nombre en coin. */
  counter?: number;
  /** Figma `Style` : gradient (rail étroit sur dégradé) ou ghost (sur le fond de l'écran). Défaut : ghost. */
  variant?: 'gradient' | 'ghost';
}

/** Entrée du rail de navigation de l'outil interne : une icône, son nom en infobulle. Figma : page « 🧭 Molécules / CRM nav item », set 17582:550. */
export function CrmNavItem({ icon, activeIcon, label, active = false, counter, variant = 'ghost', className, ...rest }: CrmNavItemProps) {
  const g = variant === 'ghost';
  const dim = `var(--size-crm-nav-item-icon-${variant})`;
  return (
    <button type="button" aria-label={counter ? `${label}, ${counter}` : label} aria-current={active ? 'page' : undefined}
      className={cx('group relative box-border inline-flex shrink-0 cursor-pointer items-center justify-center border-0 transition-colors duration-[var(--motion-duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]',
        active ? (g ? 'bg-[color:var(--surface-crm-nav-item-ghost-active)]' : 'bg-[color:var(--surface-crm-nav-item-gradient-active)] shadow-ds-xs') : cx('bg-transparent', g ? 'hover:bg-[color:var(--surface-crm-nav-item-ghost-hover)]' : 'hover:bg-[color:var(--surface-crm-nav-item-gradient-hover)]'), className)}
      style={{ borderRadius: `var(--radius-crm-nav-item-${variant})`, color: active ? (g ? 'var(--icon-crm-nav-item-active-duotone)' : 'var(--icon-crm-nav-item-active)') : 'var(--icon-crm-nav-item-default)', height: `var(--size-crm-nav-item-${variant})`, width: `var(--size-crm-nav-item-${variant})` }} {...rest}>
      <Icon name={active && g ? activeIcon ?? icon : icon} style={{ width: dim, height: dim }} />
      {counter ? <span aria-hidden className="absolute" style={{ right: 0, top: 0 }}><Badge size="xs" status="primary" appearance="solid" showDot={false}>{counter}</Badge></span> : null}
      <span aria-hidden className="type-body-12-medium pointer-events-none absolute left-full z-30 whitespace-nowrap bg-[color:var(--surface-crm-tooltip-bg)] text-[color:var(--text-crm-tooltip)] opacity-0 transition-opacity duration-[var(--motion-duration-fast)] group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{ borderRadius: 'var(--radius-crm-tooltip)', marginLeft: 'var(--space-crm-tooltip-offset)', padding: 'var(--space-crm-tooltip-pad-y) var(--space-crm-tooltip-pad-x)' }}>{label}</span>
    </button>
  );
}
