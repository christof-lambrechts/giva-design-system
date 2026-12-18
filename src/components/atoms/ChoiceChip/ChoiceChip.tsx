import { forwardRef, type ButtonHTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';

export type ChoiceChipSize = 'sm' | 'md' | 'lg';

const TEXT: Record<ChoiceChipSize, string> = { sm: 'type-body-14-semibold', md: 'type-body-16-semibold', lg: 'type-body-18-semibold' };

export interface ChoiceChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma `State = Selected`. */
  selected?: boolean;
  /** Figma `Size` : sm · md · lg, à la hauteur des contrôles. Défaut : md. */
  size?: ChoiceChipSize;
}

/**
 * Pastille de choix court (un nombre, « 5 + ») : ronde pour un caractère, en pilule au-delà.
 * Figma : page « ✏️ Atomes / Choice chip », set 16273:21. Remplace `ChoiceChip` de @giva/ui.
 */
export const ChoiceChip = forwardRef<HTMLButtonElement, ChoiceChipProps>(function ChoiceChip({ selected = false, size = 'md', disabled, className, style, children, ...rest }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      className={cx(
        'inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[var(--radius-pill)] border border-solid transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)]',
        'outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]',
        TEXT[size],
        disabled
          ? 'cursor-not-allowed border-border-subtle bg-surface-disabled text-text-disabled'
          : selected
            ? 'border-transparent bg-action-primary-bg text-action-primary-fg'
            : 'border-border-subtle bg-surface-subtle text-text-body',
        className
      )}
      style={{ height: `var(--size-control-height-${size})`, minWidth: `var(--size-pastille-min-${size})`, paddingInline: `var(--space-pastille-${size}-pad-x)`, ...style }}
      {...rest}
    >
      {children}
    </button>
  );
});
