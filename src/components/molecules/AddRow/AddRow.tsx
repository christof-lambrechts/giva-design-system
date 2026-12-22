import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../../atoms/Icon';

type Taille = 'sm' | 'md' | 'lg';
const LIB = { sm: 'type-body-14-semibold', md: 'type-body-16-semibold', lg: 'type-body-18-semibold' };
const DESC = { sm: 'type-body-12-regular', md: 'type-body-14-regular', lg: 'type-body-16-regular' };
const PAD = { sm: 'var(--space-stack-sm)', md: 'var(--space-stack-md)', lg: 'var(--space-stack-lg)' };
const ICONE = { sm: 16, md: 20, lg: 24 } as const;

export interface AddRowProps {
  /** Figma `Label`. */
  label: ReactNode;
  /** Figma `Description` et `Show description`. */
  description?: ReactNode;
  /** Figma `Style` : solid (sans cadre, gris au survol) ou dashed (cadre pointillé bleu). Défaut : solid. */
  variant?: 'solid' | 'dashed';
  /** Figma `Size`. Défaut : md. */
  size?: Taille;
  icon?: IconName;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

/** Ligne « + Ajouter… » en fin de liste : toute la ligne est cliquable. Figma : page « 🎯 Molécules / Add row », set 16551:899. */
export function AddRow({ label, description, variant = 'solid', size = 'md', icon = 'plus', disabled, onClick, className }: AddRowProps) {
  const tirets = variant === 'dashed';
  return (
    <button type="button" disabled={disabled} onClick={onClick}
      className={cx('group box-border flex w-full cursor-pointer items-center bg-transparent text-left font-[family-name:var(--font-family-body)] transition-colors duration-[var(--motion-duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)] disabled:cursor-not-allowed',
        tirets ? 'border border-dashed border-[color:var(--border-subtle-blue)] disabled:border-[color:var(--border-faint)]' : 'border-0', !disabled && 'hover:bg-[color:var(--surface-subtle)]', className)}
      style={{ borderRadius: 'var(--radius-card)', gap: `var(--space-control-${size}-gap)`, padding: PAD[size] }}>
      <span className={cx('inline-flex shrink-0 items-center justify-center transition-colors duration-[var(--motion-duration-fast)]', disabled ? 'text-text-disabled' : tirets ? 'text-[color:var(--text-link)]' : 'bg-[color:var(--action-veil-bg)] text-text-heading group-hover:bg-[color:var(--action-veil-bg-hover)]')}
        style={{ borderRadius: 'var(--radius-control)', height: `var(--size-control-height-${size})`, width: `var(--size-control-height-${size})` }}>
        <Icon name={icon} size={ICONE[size]} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col" style={{ gap: `var(--space-add-row-text-gap-${size})` }}>
        <span className={cx(LIB[size], disabled ? 'text-text-disabled' : 'text-text-heading')}>{label}</span>
        {description != null && <span className={cx(DESC[size], disabled ? 'text-text-disabled' : 'text-text-secondary')}>{description}</span>}
      </span>
    </button>
  );
}
