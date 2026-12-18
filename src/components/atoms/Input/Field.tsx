import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';

export type FieldSize = 'sm' | 'md' | 'lg';

// Partagé par Input et Textarea : libellé, aide, message d'erreur (Figma : Libellé, Aide, Erreur).
export const LABEL: Record<FieldSize, string> = {
  sm: 'text-[length:var(--font-size-body-xs)] leading-[var(--font-line-height-body-xs)]',
  md: 'text-[length:var(--font-size-body-sm)] leading-[var(--font-line-height-body-sm)]',
  lg: 'text-[length:var(--font-size-body-md)] leading-[var(--font-line-height-body-md)]'
};
export const GAP: Record<FieldSize, string> = { sm: 'gap-[var(--space-4)]', md: 'gap-[var(--space-8)]', lg: 'gap-[var(--space-12)]' };
export const TEXT: Record<FieldSize, string> = {
  sm: 'text-[length:var(--font-size-body-sm)] leading-[var(--font-line-height-body-sm)]',
  md: 'text-[length:var(--font-size-body-md)] leading-[var(--font-line-height-body-md)]',
  lg: 'text-[length:var(--font-size-body-lg)] leading-[var(--font-line-height-body-lg)]'
};
export const PAD_X: Record<FieldSize, string> = {
  sm: 'px-[var(--space-field-sm-pad-x)]',
  md: 'px-[var(--space-field-md-pad-x)]',
  lg: 'px-[var(--space-field-lg-pad-x)]'
};
export const RADIUS: Record<FieldSize, string> = {
  sm: 'rounded-[var(--radius-field-sm)]',
  md: 'rounded-[var(--radius-field-md)]',
  lg: 'rounded-[var(--radius-field-lg)]'
};

/** Boîte du champ : fond, contour, survol, focus (contour 2 en border/focus, sans décalage de mise en page), erreur, désactivé. */
export const boxClasses = (invalid: boolean, disabled: boolean) =>
  cx(
    'border border-solid transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)]',
    disabled
      ? 'bg-field-bg-disabled border-field-border cursor-not-allowed'
      : invalid
        ? 'bg-field-bg border-field-border-error shadow-[inset_0_0_0_1px_var(--field-border-error)]'
        : 'bg-field-bg border-field-border hover:bg-field-bg-hover hover:border-field-border-hover focus-within:!bg-field-bg focus-within:!border-field-border-focus focus-within:shadow-[inset_0_0_0_1px_var(--field-border-focus)]'
  );

export const controlClasses = 'min-w-0 flex-1 border-0 bg-transparent p-0 text-field-text outline-none placeholder:text-field-placeholder disabled:cursor-not-allowed disabled:text-field-placeholder font-[family-name:var(--font-family-body)]';

interface FieldFrameProps {
  id: string;
  size: FieldSize;
  label?: ReactNode;
  showLabel: boolean;
  help?: ReactNode;
  errorMessage?: ReactNode;
  invalid: boolean;
  disabled: boolean;
  footerEnd?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Libellé au-dessus, boîte, puis aide ou message d'erreur. Le message d'erreur remplace l'aide. */
export function FieldFrame({ id, size, label, showLabel, help, errorMessage, invalid, disabled, footerEnd, className, children }: FieldFrameProps) {
  const foot = invalid && errorMessage ? errorMessage : help;
  return (
    <div className={cx('flex flex-col font-[family-name:var(--font-family-body)]', GAP[size], className)}>
      {label && (
        <label htmlFor={id} className={cx('font-semibold', LABEL[size], disabled ? 'text-text-disabled' : 'text-field-label', !showLabel && 'sr-only')}>
          {label}
        </label>
      )}
      {children}
      {(foot || footerEnd) && (
        <div className="flex items-start justify-between gap-[var(--space-8)] text-[length:var(--font-size-body-xs)] leading-[var(--font-line-height-body-xs)]">
          {foot && (
            <span id={`${id}-aide`} role={invalid && errorMessage ? 'alert' : undefined} className={disabled ? 'text-text-disabled' : invalid && errorMessage ? 'text-field-helper-error' : 'text-field-helper'}>
              {foot}
            </span>
          )}
          {footerEnd && <span className={cx('ml-auto shrink-0', disabled ? 'text-text-disabled' : 'text-field-helper')}>{footerEnd}</span>}
        </div>
      )}
    </div>
  );
}
