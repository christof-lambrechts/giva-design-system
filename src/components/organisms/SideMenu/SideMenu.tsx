import { useState, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Badge } from '../../atoms/Badge';
import { Icon, type IconName } from '../../atoms/Icon';
import { IconButton } from '../../atoms/IconButton';
import { Logo } from '../../atoms/Logo';

export interface SideMenuItem {
  id: string;
  /** Figma Tab `Label`. */
  label: string;
  /** Figma Tab `Icon` : icône au trait. */
  icon: IconName;
  /** Figma Tab `Active icon` : icône duotone de l'entrée active. Défaut : `icon`. */
  activeIcon?: IconName;
  /** Figma Tab `Show counter` : compteur discret. */
  counter?: ReactNode;
  href?: string;
  disabled?: boolean;
}

export interface SideMenuProps {
  items: SideMenuItem[];
  /** Identifiant de l'entrée active. */
  activeId?: string;
  onSelect?: (id: string) => void;
  /** Figma `Style` : filled (entrée active en bloc blanc, libellé bleu) ou ghost (bloc gris léger, libellé noir). Défaut : ghost. */
  variant?: 'ghost' | 'filled';
  /** Figma `Size = Collapsed` : rail d'icônes de 72. Contrôlé si fourni. */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Figma `Show collapse` : bouton « Réduire » / « Déplier ». Défaut : true. */
  showCollapse?: boolean;
  /** Figma `Show brand` : logo Giva dans le pied (menu déplié). Défaut : true. */
  showBrand?: boolean;
  /** Figma `Show logout`. Défaut : true. */
  showLogout?: boolean;
  onLogout?: () => void;
  /** En tête du menu : le `SpaceSwitcher` (passer `compact={collapsed}`). */
  header?: ReactNode | ((collapsed: boolean) => ReactNode);
  className?: string;
}

/**
 * Menu latéral de l'espace client, posé sur le fond de l'écran (sans fond ni filet). Se réduit en rail d'icônes.
 * Figma : page « 🧭 Organismes / Side menu », set 116:92 (Size Desktop et Collapsed, Style Filled et Ghost ; entrées : Tab Lg).
 * Le menu Mobile de Figma (plein écran) n'est pas repris ici : en mobile, la navigation passe par la Bottom nav.
 */
export function SideMenu({ items, activeId, onSelect, variant = 'ghost', collapsed, defaultCollapsed = false, onCollapsedChange, showCollapse = true, showBrand = true, showLogout = true, onLogout, header, className }: SideMenuProps) {
  const [inner, setInner] = useState(defaultCollapsed);
  const isCollapsed = collapsed ?? inner;
  const toggle = () => { if (collapsed === undefined) setInner(!isCollapsed); onCollapsedChange?.(!isCollapsed); };
  const filled = variant === 'filled';
  return (
    <nav
      aria-label="Menu principal"
      className={cx('box-border flex h-full shrink-0 flex-col font-[family-name:var(--font-family-body)] transition-[width] duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)] motion-reduce:transition-none', isCollapsed && 'items-stretch', className)}
      style={{ width: isCollapsed ? 'var(--size-menu-width-collapsed)' : 'var(--size-menu-width-lg)', padding: 'var(--space-menu-pad-y) var(--space-menu-pad-right) var(--space-menu-pad-y) var(--space-menu-pad-left)', gap: 'var(--space-menu-lg-section)' }}
    >
      {header && <div className="flex">{typeof header === 'function' ? header(isCollapsed) : header}</div>}
      <ul className="m-0 flex min-h-0 flex-1 list-none flex-col p-0" style={{ gap: 'var(--space-menu-lg-gap)' }}>
        {items.map((it) => {
          const active = it.id === activeId;
          const Tag = it.href ? 'a' : 'button';
          return (
            <li key={it.id}>
              <Tag
                {...(it.href ? { href: it.href } : { type: 'button' as const, disabled: it.disabled })}
                aria-current={active ? 'page' : undefined}
                aria-label={isCollapsed ? it.label : undefined}
                title={isCollapsed ? it.label : undefined}
                onClick={() => !it.disabled && onSelect?.(it.id)}
                className={cx(
                  'box-border flex w-full cursor-pointer items-center rounded-[var(--radius-card)] border-0 no-underline outline-none transition-colors duration-[var(--motion-duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]',
                  isCollapsed ? 'justify-center px-0' : 'px-[var(--space-menu-lg-item-gap)] text-left',
                  it.disabled
                    ? 'cursor-not-allowed bg-transparent text-text-disabled'
                    : active
                      ? filled
                        ? 'type-body-16-semibold bg-[color:var(--surface-tab-tinted-active)] text-[color:var(--text-link)]'
                        : 'type-body-16-semibold bg-[color:var(--surface-tab-ghost-active)] text-text-body'
                      : filled
                        ? 'bg-transparent text-text-body hover:bg-[color:var(--surface-subtle-hover)] hover:text-text-heading'
                        : 'bg-transparent text-text-body hover:bg-[color:var(--surface-tab-ghost-hover)] hover:text-text-heading',
                  !active && (filled ? 'type-body-16-semibold' : 'type-body-16-regular')
                )}
                style={{ height: 'var(--size-menu-item-lg)', gap: 'var(--space-menu-lg-item-gap)' }}
              >
                <Icon name={active ? it.activeIcon ?? it.icon : it.icon} style={{ width: 'var(--size-tab-icon-lg)', height: 'var(--size-tab-icon-lg)', color: it.disabled ? undefined : active ? 'var(--icon-active)' : undefined }} />
                {!isCollapsed && <span className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap">{it.label}</span>}
                {!isCollapsed && it.counter != null && <Badge size="xs" status="neutral" appearance="soft" showDot={false}>{it.counter}</Badge>}
              </Tag>
            </li>
          );
        })}
      </ul>
      <div className={cx('flex items-center', isCollapsed ? 'flex-col gap-[var(--space-4)]' : 'justify-between pl-[var(--space-menu-lg-item-gap)]')}>
        {!isCollapsed && (showBrand ? <Logo size="lg" /> : <span />)}
        <div className={cx('flex items-center gap-[var(--space-4)]', isCollapsed && 'flex-col')}>
          {showCollapse && <IconButton type="tertiary" icon={isCollapsed ? 'chevron-right' : 'chevron-left'} label={isCollapsed ? 'Déplier le menu' : 'Réduire le menu'} aria-expanded={!isCollapsed} onClick={toggle} />}
          {showLogout && <IconButton type="tertiary" icon="logout" label="Se déconnecter" onClick={onLogout} />}
        </div>
      </div>
    </nav>
  );
}
