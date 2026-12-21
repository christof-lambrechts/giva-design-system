import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Divider } from '../../atoms/Divider';
import { Icon, type IconName } from '../../atoms/Icon';

type Size = 'sm' | 'md' | 'lg';
const TEXT = { sm: 'type-body-14-regular', md: 'type-body-16-regular', lg: 'type-body-16-regular' } as const;
const BOLD = { sm: 'type-body-14-semibold', md: 'type-body-16-semibold', lg: 'type-body-16-semibold' } as const;
const SUB = { sm: 'type-body-12-regular', md: 'type-body-14-regular', lg: 'type-body-14-regular' } as const;

export interface DropdownItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  /** Figma `Label`. Avec `match`, c'est la suite du texte, en maigre. */
  label: ReactNode;
  /** Figma `Match` et `Show match` : la partie déjà tapée, en gras, avant `label`. */
  match?: string;
  /** Figma `Subtitle` et `Show subtitle` : précision sur la même ligne, plus petite et plus claire (code postal et ville). */
  subtitle?: ReactNode;
  /** Figma `Icon` et `Show icon`. */
  icon?: IconName;
  /** Figma `State = Selected` : fond d'accent et coche. */
  selected?: boolean;
  /** Figma `State = Hover` : ligne survolée ou atteinte au clavier. */
  active?: boolean;
  /** Figma `State = Disabled`. */
  disabled?: boolean;
  size?: Size;
  onSelect?: () => void;
}

/** Une ligne de liste déroulante. Figma : page « ✏️ Molécules / Dropdown menu », set 17059:571. Rôle `option` : à placer dans un `DropdownMenu`. */
export function DropdownItem({ label, match, subtitle, icon, selected = false, active = false, disabled = false, size = 'md', onSelect, className, ...rest }: DropdownItemProps) {
  const dim = { width: `var(--size-dropdown-${size}-icon)`, height: `var(--size-dropdown-${size}-icon)` };
  return (
    <div role="option" aria-selected={selected} aria-disabled={disabled || undefined} onMouseDown={(e) => e.preventDefault()} onClick={disabled ? undefined : onSelect}
      className={cx('box-border flex w-full items-center font-[family-name:var(--font-family-body)] transition-colors duration-[var(--motion-duration-fast)]', disabled ? 'cursor-not-allowed text-text-disabled' : 'cursor-pointer', !disabled && (selected ? 'bg-accent-primaire-bg text-accent-primaire-text' : active ? 'bg-surface-subtle-hover text-text-body' : 'text-text-body hover:bg-surface-subtle-hover'), className)}
      style={{ borderRadius: 'var(--radius-dropdown-item)', gap: `var(--space-dropdown-${size}-item-gap)`, padding: `var(--space-dropdown-${size}-item-pad-y) var(--space-dropdown-${size}-item-pad-x)` }} {...rest}>
      {icon && <Icon name={icon} className={cx('shrink-0', !selected && !disabled && 'text-text-secondary')} style={dim} />}
      <span className="flex min-w-0 flex-1 items-baseline" style={{ gap: 'var(--space-8)' }}>
        <span className={cx(TEXT[size], 'min-w-0 overflow-hidden text-ellipsis whitespace-nowrap')}>{match && <span className={BOLD[size]}>{match}</span>}{label}</span>
        {subtitle != null && <span className={cx(SUB[size], 'shrink-0', selected || disabled ? undefined : 'text-text-muted')}>{subtitle}</span>}
      </span>
      {selected && <Icon name="check" className="shrink-0" style={dim} />}
    </div>
  );
}

export interface DropdownMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `Title` et `Show header` : en-tête de la liste (« Adresses suggérées »). */
  title?: ReactNode;
  /** Figma `Show footer` : issue sous un filet (« Je ne trouve pas mon adresse »). */
  footer?: ReactNode;
  /** Nom de la liste pour les lecteurs d'écran. */
  label: string;
  size?: Size;
  children: ReactNode;
}

/**
 * Panneau flottant d'une liste de choix ou de suggestions. Figma : page « ✏️ Molécules / Dropdown menu », set 17059:29660 (`Type` List ou Search : mêmes lignes, l'en-tête et le pied en plus).
 * Il n'ouvre ni ne place rien lui-même : le champ qui l'emploie le pose 4 sous lui, à sa largeur.
 */
export function DropdownMenu({ title, footer, label, size = 'md', children, className, style, ...rest }: DropdownMenuProps) {
  return (
    <div className={cx('box-border flex flex-col border border-solid border-border-subtle bg-surface-raised shadow-ds-md', className)} style={{ borderRadius: `var(--radius-dropdown-${size})`, gap: `var(--space-dropdown-${size}-gap)`, padding: `var(--space-dropdown-${size}-pad)`, ...style }} {...rest}>
      {title != null && <p aria-hidden className="type-body-14-medium m-0 text-text-muted" style={{ padding: `var(--space-dropdown-${size}-item-pad-y) var(--space-dropdown-${size}-item-pad-x)` }}>{title}</p>}
      <div role="listbox" aria-label={label} className="flex flex-col" style={{ gap: `var(--space-dropdown-${size}-gap)` }}>{children}</div>
      {footer != null && <div className="flex flex-col items-start" style={{ gap: `var(--space-dropdown-${size}-pad)` }}><Divider className="w-full" />{footer}</div>}
    </div>
  );
}
