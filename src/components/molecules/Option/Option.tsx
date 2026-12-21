import type { InputHTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon } from '../../atoms/Icon';

export interface OptionProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Figma `Label`. */
  label: ReactNode;
  /** Figma `Show description`. */
  description?: ReactNode;
  /** Figma `Type` : radio (choix unique) ou checkbox (choix multiple). Défaut : radio. */
  type?: 'radio' | 'checkbox';
  /** Figma `Size`. Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
  /** Figma `Frame` : outline (carte à contour), divider (filet dessous) ou none. Défaut : outline. */
  frame?: 'outline' | 'divider' | 'none';
}

const LABEL = { sm: 'type-body-12-semibold', md: 'type-body-14-semibold', lg: 'type-body-16-semibold' } as const;
const DESC = { sm: 'type-body-12-regular', md: 'type-body-12-regular', lg: 'type-body-14-regular' } as const;

/**
 * Ligne de choix : intitulé, description facultative, puis la case ou le radio au bout de la ligne.
 * Figma : page « ✏️ Molécules / Option », set 84:92. Regrouper les options d'une question dans un `fieldset` ou un `role="radiogroup"`.
 */
export function Option({ label, description, type = 'radio', size = 'md', frame = 'outline', className, checked, disabled, ...rest }: OptionProps) {
  const radio = type === 'radio';
  return (
    <label
      className={cx(
        'group relative box-border flex w-full cursor-pointer items-start font-[family-name:var(--font-family-body)] transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)]',
        'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[color:var(--border-focus)]',
        frame === 'outline' && 'border border-solid border-border-subtle bg-surface-raised hover:border-[color:var(--border-subtle-strong)] hover:bg-surface-subtle has-[:checked]:border-border-active has-[:checked]:bg-surface-soft-blue',
        frame === 'divider' && 'border-0 border-b border-solid border-border-subtle',
        disabled && 'cursor-not-allowed opacity-60',
        className
      )}
      style={{ borderRadius: frame === 'outline' ? `var(--radius-option-${size})` : undefined, gap: 'var(--space-control-md-gap)', padding: `var(--space-option-pad-${size}) ${frame === 'outline' ? 'var(--space-stack-md)' : '0'}` }}
    >
      <span className="flex min-w-0 flex-1 flex-col" style={{ gap: `var(--space-option-text-gap-${size})` }}>
        <span className={cx(LABEL[size], 'text-text-body')}>{label}</span>
        {description != null && <span className={cx(DESC[size], 'text-text-secondary')}>{description}</span>}
      </span>
      <input type={type} checked={checked} disabled={disabled} className="peer absolute m-0 h-px w-px opacity-0" {...rest} />
      <span
        aria-hidden
        className={cx(
          'box-border inline-flex shrink-0 items-center justify-center border border-solid border-[color:var(--field-border)] bg-[color:var(--field-bg)] text-transparent transition-colors duration-[var(--motion-duration-fast)]',
          'peer-checked:border-action-primary-bg peer-checked:bg-action-primary-bg peer-checked:text-action-primary-fg',
          radio ? 'rounded-[var(--radius-pill)]' : 'rounded-[var(--radius-xs)]'
        )}
        style={{ width: `var(--size-select-box-${size})`, height: `var(--size-select-box-${size})` }}
      >
        {radio ? <span className="rounded-full bg-current" style={{ width: 'var(--space-8)', height: 'var(--space-8)' }} /> : <Icon name="check" style={{ width: 'var(--space-12)', height: 'var(--space-12)' }} />}
      </span>
    </label>
  );
}
