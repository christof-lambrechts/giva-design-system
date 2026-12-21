import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Avatar } from '../../atoms/Avatar';
import { Icon, type IconName } from '../../atoms/Icon';
import { Illustration, type IllustrationType } from '../../atoms/Illustration';

type Size = 'sm' | 'md' | 'lg';
const AVATAR = { sm: 'md', md: 'xl', lg: 'xxl' } as const;
const TITLE = { sm: 'type-body-14-semibold', md: 'type-body-16-semibold', lg: 'type-body-18-semibold' } as const;
const DESC = { sm: 'type-body-12-regular', md: 'type-body-14-regular', lg: 'type-body-16-regular' } as const;

export interface OptionCardProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'type'> {
  /** Figma `Title`. */
  title: ReactNode;
  /** Figma `Description` et `Show description`. */
  description?: ReactNode;
  /** Visuel : une illustration de marque… */
  illustration?: IllustrationType;
  /** …ou une icône, quand le sujet n'a pas de dessin (équipements, garanties). */
  icon?: IconName;
  /** Figma `State = Selected` : fond bleu clair, contour actif, coche à la place du « + ». */
  selected?: boolean;
  /** Rôle du choix : checkbox (plusieurs, défaut) ou radio (un seul). */
  role?: 'checkbox' | 'radio';
  /** Figma `Size` : sm (visuel 48) · md (64) · lg (80). Défaut : md. */
  size?: Size;
}

/**
 * Option sélectionnable illustrée : un visuel, un titre, une précision, et un indicateur « + » qui devient une coche. Figma : page « ✏️ Molécules / Option card », set 304:3992.
 * Toute la carte est le bouton. Pour un choix sans visuel, employer `Option`.
 */
export function OptionCard({ title, description, illustration, icon, selected = false, role = 'checkbox', size = 'md', disabled = false, className, style, ...rest }: OptionCardProps) {
  const ind = `var(--size-control-icon-${size})`;
  return (
    <button type="button" role={role} aria-checked={selected} disabled={disabled}
      className={cx('box-border flex w-full items-center border border-solid text-left font-[family-name:var(--font-family-body)] transition-colors duration-[var(--motion-duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]',
        disabled ? 'cursor-not-allowed border-border-subtle bg-surface-disabled' : selected ? 'cursor-pointer border-border-active bg-surface-soft-blue shadow-[inset_0_0_0_var(--size-border-1)_var(--border-active)]' : 'cursor-pointer border-border-subtle bg-surface-raised hover:border-border-strong hover:bg-surface-soft-blue', className)}
      style={{ borderRadius: 'var(--radius-surface)', gap: `var(--space-option-gap-${size})`, padding: `var(--space-option-pad-${size}) var(--space-option-pad-x-${size})`, ...style }} {...rest}>
      {(illustration || icon) && (
        <Avatar size={AVATAR[size]} shape="rounded" tone={selected || disabled ? 'white' : 'blue'} type={illustration ? 'illustration' : 'icon'} icon={icon}>
          {illustration ? <Illustration type={illustration} /> : undefined}
        </Avatar>
      )}
      <span className="flex min-w-0 flex-1 flex-col" style={{ gap: `var(--space-option-text-gap-${size})` }}>
        <span className={cx(TITLE[size], disabled ? 'text-text-disabled' : 'text-text-heading')}>{title}</span>
        {description != null && <span className={cx(DESC[size], disabled ? 'text-text-disabled' : 'text-text-secondary')}>{description}</span>}
      </span>
      <Icon name={selected ? 'check' : 'plus'} className={cx('shrink-0', disabled ? 'text-text-disabled' : selected ? 'text-[color:var(--text-link)]' : 'text-text-secondary')} style={{ width: ind, height: ind }} />
    </button>
  );
}
