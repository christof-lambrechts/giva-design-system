import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Avatar } from '../../atoms/Avatar';
import { Icon, type IconName } from '../../atoms/Icon';
import { CrmNavItem } from '../../molecules/CrmNavItem';

export interface CrmSideMenuItem { id: string; label: string; icon: IconName; activeIcon?: IconName; counter?: number }

export interface CrmSideMenuProps {
  items: CrmSideMenuItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  /** Initiales du profil, en bas du rail. */
  initials?: string;
  /** Nombre de notifications non lues. */
  notifications?: number;
  onNotifications?: () => void;
  onLogout?: () => void;
  /** Logo en tête du rail. Défaut : le symbole Giva. */
  logo?: ReactNode;
  /** Figma `Style` : gradient (rail de 48 sur le dégradé, filet à droite) ou ghost (sans fond, sur `surface/app`, rail de 88 : entrée de 56 et marge de 16 de chaque côté, comme le Side menu replié). Défaut : ghost. */
  variant?: 'gradient' | 'ghost';
  className?: string;
}

/** Rail de navigation de l'outil interne. Figma : page « 🧭 Organismes / CRM side menu », set 17583:1298. Il prend la hauteur de son parent. */
export function CrmSideMenu({ items, activeId, onSelect, initials = 'JR', notifications, onNotifications, onLogout, logo, variant = 'ghost', className }: CrmSideMenuProps) {
  const g = variant === 'ghost';
  const gap = g ? 'var(--space-menu-lg-gap)' : 'var(--space-crm-menu-gradient-gap)';
  const cote = `var(--size-crm-nav-item-${variant})`;
  return (
    <nav aria-label="Navigation principale" className={cx('box-border flex h-full shrink-0 flex-col items-center justify-between font-[family-name:var(--font-family-body)]', !g && 'border-0 border-r border-solid border-[color:var(--border-crm-menu-edge)]', className)}
      style={{ background: g ? undefined : 'var(--gradient-crm-menu)', padding: g ? 'var(--space-menu-pad-y) var(--space-menu-pad-left)' : 'var(--space-crm-menu-gradient-pad-y) var(--space-crm-menu-gradient-pad-x)', width: g ? 'calc(var(--size-crm-nav-item-ghost) + 2 * var(--space-menu-pad-left))' : 'var(--size-crm-menu-width-gradient)' }}>
      <div className="flex flex-col items-center" style={{ gap: g ? 'var(--space-menu-lg-section)' : 'var(--space-crm-menu-gradient-section)' }}>
        <span className="inline-flex items-center justify-center text-text-heading" style={{ height: cote, width: cote }}>{logo ?? <Icon name="giva" size={g ? 24 : 20} />}</span>
        <ul className="m-0 flex list-none flex-col items-center p-0" style={{ gap }}>
          {items.map((it) => <li key={it.id}><CrmNavItem variant={variant} icon={it.icon} activeIcon={it.activeIcon} label={it.label} counter={it.counter} active={it.id === activeId} onClick={() => onSelect?.(it.id)} /></li>)}
        </ul>
      </div>
      <div className="flex flex-col items-center" style={{ gap }}>
        <span className="inline-flex items-center justify-center" style={{ height: cote, width: cote }}><Avatar size={g ? 'sm' : 'xs'} type="initials" initials={initials} label="Mon profil" /></span>
        <CrmNavItem variant={variant} icon="notification" label="Notifications" counter={notifications} onClick={onNotifications} />
        <CrmNavItem variant={variant} icon="logout" label="Déconnexion" onClick={onLogout} />
      </div>
    </nav>
  );
}
