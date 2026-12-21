import { useRef, type KeyboardEvent, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Badge } from '../../atoms/Badge';
import { Icon, type IconName } from '../../atoms/Icon';

export interface TabBarItem {
  id: string;
  /** Figma Tab `Label`. */
  label: string;
  /** Figma Tab `Icon` et `Show icon`. */
  icon?: IconName;
  /** Figma Tab `Active icon`. Défaut : `icon`. */
  activeIcon?: IconName;
  /** Figma Tab `Show counter`. */
  counter?: ReactNode;
  disabled?: boolean;
}

export interface TabBarProps {
  items: TabBarItem[];
  activeId: string;
  onSelect?: (id: string) => void;
  /** Nom du groupe d'onglets, lu par les lecteurs d'écran. */
  label: string;
  /** Figma `Size` : hauteur 40 · 56 · 72. Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
  /** Figma `Show divider` : filet sous la barre. Défaut : true. */
  showDivider?: boolean;
  /** Figma `Show actions` : boutons icône à droite. */
  actions?: ReactNode;
  /** Figma `Surface` : page (fond blanc) ou tinted (sans fond, sur le fond teinté). Défaut : page. */
  surface?: 'page' | 'tinted';
  /** Préfixe des identifiants : l'onglet porte `${idPrefix}-tab-${id}`, son panneau doit porter `${idPrefix}-panel-${id}`. */
  idPrefix?: string;
  className?: string;
}

const TEXT = { sm: 'type-body-12-semibold', md: 'type-body-14-semibold', lg: 'type-body-16-semibold' } as const;

/**
 * Barre d'onglets soulignés (Tab `Style = Underline`). Flèches gauche et droite pour passer d'un onglet à l'autre.
 * Figma : pages « 🧭 Organismes / Tab bar » (set 104:164) et « 🧭 Molécules / Tab » (set 85:83).
 */
export function TabBar({ items, activeId, onSelect, label, size = 'md', showDivider = true, actions, surface = 'page', idPrefix = 'tabs', className }: TabBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
    const ok = items.filter((i) => !i.disabled);
    const at = ok.findIndex((i) => i.id === activeId);
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? ok.length - 1 : (at + (e.key === 'ArrowRight' ? 1 : -1) + ok.length) % ok.length;
    e.preventDefault();
    onSelect?.(ok[next].id);
    ref.current?.querySelector<HTMLElement>(`#${idPrefix}-tab-${ok[next].id}`)?.focus();
  };
  return (
    <div className={cx('relative flex w-full items-center justify-between font-[family-name:var(--font-family-body)]', surface === 'page' && 'bg-surface-page', className)} style={{ gap: `var(--space-bar-${size}-gap)` }}>
      {showDivider && <span aria-hidden className="absolute inset-x-0 bottom-0 bg-[color:var(--border-subtle)]" style={{ height: 'var(--size-bar-rule)' }} />}
      <div ref={ref} role="tablist" aria-label={label} onKeyDown={onKey} className="flex min-w-0 overflow-x-auto [scrollbar-width:none]" style={{ gap: `var(--space-bar-${size}-gap)` }}>
        {items.map((it) => {
          const active = it.id === activeId;
          return (
            <button
              key={it.id}
              id={`${idPrefix}-tab-${it.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${idPrefix}-panel-${it.id}`}
              tabIndex={active ? 0 : -1}
              disabled={it.disabled}
              onClick={() => onSelect?.(it.id)}
              className={cx(
                TEXT[size],
                'group relative box-border flex shrink-0 cursor-pointer flex-col border-0 bg-transparent p-0 outline-none transition-colors duration-[var(--motion-duration-fast)] disabled:cursor-not-allowed',
                'focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--border-focus)]',
                it.disabled ? 'text-text-disabled' : active ? 'text-text-heading' : 'text-text-secondary hover:text-text-heading'
              )}
            >
              <span className="flex items-center whitespace-nowrap" style={{ gap: 'var(--space-control-md-gap)', height: `var(--size-tab-height-${size})`, padding: '0 var(--space-stack-md)' }}>
                {it.icon && <Icon name={active ? it.activeIcon ?? it.icon : it.icon} style={{ width: `var(--size-tab-icon-${size})`, height: `var(--size-tab-icon-${size})` }} />}
                {it.label}
                {it.counter != null && <Badge size={size === 'lg' ? 'sm' : 'xs'} status="neutral" appearance="soft" showDot={false}>{it.counter}</Badge>}
              </span>
              <span aria-hidden className={cx('relative w-full transition-colors duration-[var(--motion-duration-fast)]', active ? 'bg-action-primary-bg' : it.disabled ? '' : 'group-hover:bg-[color:var(--border-subtle-strong)]')} style={{ height: 'var(--size-border-2)' }} />
            </button>
          );
        })}
      </div>
      {actions && <div className="flex shrink-0 items-center" style={{ gap: `var(--space-bar-${size}-gap)` }}>{actions}</div>}
    </div>
  );
}
