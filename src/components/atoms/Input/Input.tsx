import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../Icon';
import { FieldFrame, PAD_X, RADIUS, TEXT, boxClasses, controlClasses, type FieldSize } from './Field';

const HEIGHT: Record<FieldSize, string> = {
  sm: 'h-[var(--size-control-height-sm)] gap-[var(--space-control-sm-gap)]',
  md: 'h-[var(--size-control-height-md)] gap-[var(--space-control-md-gap)]',
  lg: 'h-[var(--size-control-height-lg)] gap-[var(--space-control-lg-gap)]'
};
const iconStyle = (s: FieldSize) => ({ width: `var(--size-control-icon-${s})`, height: `var(--size-control-icon-${s})` });

type Common = {
  /** Figma `Label`. Toujours fourni (accessibilité) ; `showLabel={false}` le masque à l'écran. */
  label: ReactNode;
  /** Figma `Show label`. Défaut : true. */
  showLabel?: boolean;
  /** Figma `Help` (`Show help`). */
  help?: ReactNode;
  /** Figma `Error message`, affiché à la place de l'aide quand `invalid`. */
  errorMessage?: ReactNode;
  /** Figma `State = Error`. */
  invalid?: boolean;
  /** Figma `Size` : sm · md · lg. Défaut : md. Même hauteur que le Button de même taille. */
  size?: FieldSize;
  /** Figma `Show icon` + `Glyph` : icône à gauche (Type Text). */
  leadingIcon?: IconName;
  className?: string;
};

export type InputProps = Common &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> & {
    /** Figma `Type` : text (défaut) ou date (icône calendrier, saisie jj/mm/aaaa). Les types HTML (email, tel, password, number…) sont acceptés tels quels. */
    type?: 'text' | 'date' | 'email' | 'tel' | 'password' | 'number' | 'search' | 'url';
  };

/**
 * Champ de saisie du DS Giva. Figma : page « ✏️ Atomes / Input », set 56:402 (Type Text et Date ; Type Select : `Select`).
 * Remplace FieldShell + Input + FieldLabel + FieldMessage de @giva/ui (FieldShell reste dans @giva/ui pour les champs composés).
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, showLabel = true, help, errorMessage, invalid = false, size = 'md', leadingIcon, type = 'text', disabled = false, className, id, ...rest },
  ref
) {
  const auto = useId();
  const fid = id ?? auto;
  const isDate = type === 'date';
  return (
    <FieldFrame id={fid} size={size} label={label} showLabel={showLabel} help={help} errorMessage={errorMessage} invalid={invalid} disabled={disabled} className={className}>
      <div className={cx('flex items-center', HEIGHT[size], PAD_X[size], RADIUS[size], boxClasses(invalid, disabled), disabled ? 'text-text-disabled' : 'text-text-secondary')}>
        {(leadingIcon || isDate) && <Icon name={isDate ? 'calendar-03' : leadingIcon!} style={iconStyle(size)} />}
        <input
          ref={ref}
          id={fid}
          type={isDate ? 'text' : type}
          inputMode={isDate ? 'numeric' : undefined}
          placeholder={isDate ? 'jj/mm/aaaa' : undefined}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={help || (invalid && errorMessage) ? `${fid}-aide` : undefined}
          className={cx(controlClasses, TEXT[size], 'h-full')}
          {...rest}
        />
      </div>
    </FieldFrame>
  );
});

export type SelectProps = Common & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> & { placeholder?: string; children: ReactNode };

/** Liste de choix (Figma Input `Type = Select`) : champ fermé avec chevron, options natives. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, showLabel = true, help, errorMessage, invalid = false, size = 'md', disabled = false, placeholder, className, id, children, ...rest },
  ref
) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldFrame id={fid} size={size} label={label} showLabel={showLabel} help={help} errorMessage={errorMessage} invalid={invalid} disabled={disabled} className={className}>
      <div className={cx('relative flex items-center', HEIGHT[size], PAD_X[size], RADIUS[size], boxClasses(invalid, disabled), disabled ? 'text-text-disabled' : 'text-text-secondary')}>
        <select
          ref={ref}
          id={fid}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={help || (invalid && errorMessage) ? `${fid}-aide` : undefined}
          className={cx(controlClasses, TEXT[size], 'h-full cursor-pointer appearance-none pr-[var(--space-32)]')}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {children}
        </select>
        <Icon name="chevron-down" style={{ ...iconStyle(size), pointerEvents: 'none', position: 'absolute', right: `var(--space-field-${size}-pad-x)` }} />
      </div>
    </FieldFrame>
  );
});
