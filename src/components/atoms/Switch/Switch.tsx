import { forwardRef, useState, type ButtonHTMLAttributes, type CSSProperties } from 'react';

import { cx } from '../../../lib/cx';

export type SwitchSize = 'sm' | 'md' | 'lg';
export type SwitchTone = 'primary' | 'success';

const TRACK: Record<SwitchSize, string> = {
  sm: 'w-[var(--size-toggle-track-w-sm)] h-[var(--size-toggle-track-h-sm)]',
  md: 'w-[var(--size-toggle-track-w-md)] h-[var(--size-toggle-track-h-md)]',
  lg: 'w-[var(--size-toggle-track-w-lg)] h-[var(--size-toggle-track-h-lg)]'
};
const ON: Record<SwitchTone, string> = {
  primary: 'bg-action-primary-bg group-enabled:group-hover:bg-action-primary-bg-hover',
  success: 'bg-feedback-success-accent group-enabled:group-hover:bg-feedback-success-accent-hover'
};

/** Pastille : petite et à gauche quand éteint (pad/off), grande et à droite quand allumé (pad). Glisse en 150 ms. */
const knob = (s: SwitchSize, on: boolean): CSSProperties => {
  const d = on ? `var(--size-toggle-knob-on-${s})` : `var(--size-toggle-knob-off-${s})`;
  const pad = on ? 'var(--space-toggle-pad)' : `var(--space-toggle-pad-off-${s})`;
  return {
    width: d,
    height: d,
    top: `calc((var(--size-toggle-track-h-${s}) - ${d}) / 2)`,
    left: on ? `calc(var(--size-toggle-track-w-${s}) - ${pad} - ${d})` : pad,
    transition: 'all var(--motion-duration-fast) var(--motion-easing-standard)'
  };
};

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  /** Figma `On`. Contrôlé si fourni. */
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Figma `Size` : sm · md · lg. Défaut : sm (comme @giva/ui). */
  size?: SwitchSize;
  /** Figma `Tone` : primary (suit la marque) ou success. */
  tone?: SwitchTone;
  /** Nom accessible quand le libellé n'est pas un élément lié (aria-labelledby). */
  label?: string;
}

/** Interrupteur du DS Giva. Figma : page « ✏️ Atomes / Switch », set 160:147. Pour un interrupteur avec libellé et description : Switch field. */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, defaultChecked = false, onCheckedChange, size = 'sm', tone = 'primary', label, disabled, className, onClick, ...rest },
  ref
) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (checked === undefined) setInner(!on);
        onCheckedChange?.(!on);
      }}
      className={cx(
        'group inline-flex shrink-0 cursor-pointer rounded-[var(--radius-toggle)] border-0 bg-transparent p-[var(--space-toggle-ring)] disabled:cursor-not-allowed',
        'outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--border-focus)]',
        className
      )}
      {...rest}
    >
      <span
        className={cx(
          'relative block rounded-[var(--radius-toggle)] border border-solid border-[color:var(--control-toggle-border)] transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)]',
          TRACK[size],
          disabled ? 'bg-control-toggle-track-disabled' : on ? ON[tone] : 'bg-control-toggle-track-off group-hover:bg-control-toggle-track-off-hover'
        )}
      >
        <span className="absolute rounded-[var(--radius-toggle)] bg-control-toggle-knob shadow-[var(--shadow-xs)]" style={knob(size, on)} />
      </span>
    </button>
  );
});
