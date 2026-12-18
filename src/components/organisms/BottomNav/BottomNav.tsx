import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../../atoms/Icon';

export interface BottomNavItem {
  id: string;
  /** Figma `Label`. */
  label: string;
  /** Figma `Icon`. */
  icon: IconName;
  /** Figma `Active icon` (duotone). */
  activeIcon?: IconName;
  href?: string;
}

export interface BottomNavProps {
  /** 3 ou 4 entrées (Figma `Show item 4`). */
  items: BottomNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  /** Figma `Style` : filled (entrée active en bloc blanc, libellé bleu) ou ghost (bloc gris léger, libellé noir). Défaut : filled. */
  variant?: 'filled' | 'ghost';
  className?: string;
}

/** Barre de navigation du bas, en mobile : prend le fond de l'écran, coins hauts arrondis. Figma : set 17351:332 (entrée : 17323:58). */
export function BottomNav({ items, activeId, onSelect, variant = 'filled', className }: BottomNavProps) {
  return (
    <nav aria-label="Navigation principale" className={cx('box-border flex w-full bg-[color:var(--surface-bottom-nav-bar)] font-[family-name:var(--font-family-body)]', className)} style={{ borderRadius: 'var(--radius-bottom-nav-bar) var(--radius-bottom-nav-bar) 0 0', padding: 'var(--space-bottom-nav-pad-top) var(--space-bottom-nav-bar-pad-x) var(--space-bottom-nav-safe-area)', gap: 'var(--space-bottom-nav-bar-item-gap)' }}>
      {items.map((it) => {
        const active = it.id === activeId;
        const Tag = it.href ? 'a' : 'button';
        return (
          <Tag
            key={it.id}
            {...(it.href ? { href: it.href } : { type: 'button' as const })}
            aria-current={active ? 'page' : undefined}
            onClick={() => onSelect?.(it.id)}
            className={cx(
              'type-body-10-semibold flex min-w-0 flex-1 cursor-pointer flex-col items-center rounded-[var(--radius-bottom-nav-item)] border-0 no-underline outline-none transition-colors duration-[var(--motion-duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--border-focus)]',
              active ? (variant === 'filled' ? 'bg-[color:var(--surface-bottom-nav-filled-active)] text-[color:var(--text-link)]' : 'bg-[color:var(--surface-bottom-nav-ghost-active)] text-text-body') : 'bg-transparent text-text-body'
            )}
            style={{ padding: 'var(--space-bottom-nav-item-pad-y) 0', gap: 'var(--space-bottom-nav-item-gap)' }}
          >
            <span className="inline-flex items-center justify-center" style={{ height: 'var(--size-bottom-nav-pill-height)' }}>
              <Icon name={active ? it.activeIcon ?? it.icon : it.icon} style={{ width: 'var(--size-bottom-nav-icon)', height: 'var(--size-bottom-nav-icon)', color: active ? 'var(--icon-active)' : undefined }} />
            </span>
            <span className="max-w-full overflow-hidden text-ellipsis whitespace-nowrap">{it.label}</span>
          </Tag>
        );
      })}
    </nav>
  );
}
