import { forwardRef, useId, useState, type ReactNode, type TextareaHTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';
import { FieldFrame, PAD_X, RADIUS, TEXT, boxClasses, controlClasses, type FieldSize } from '../Input/Field';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  /** Figma `Label`. `showLabel={false}` le masque à l'écran. */
  label: ReactNode;
  showLabel?: boolean;
  /** Figma `Help` (`Show help`). */
  help?: ReactNode;
  /** Figma `Show counter` : affiche « n / maxLength » (maxLength requis). */
  showCounter?: boolean;
  /** Figma `Error message`, à la place de l'aide quand `invalid`. */
  errorMessage?: ReactNode;
  /** Figma `State = Error`. */
  invalid?: boolean;
  /** Figma `Size` : sm · md · lg. Défaut : md. */
  size?: FieldSize;
}

/**
 * Zone de texte du DS Giva. Figma : page « ✏️ Atomes / Textarea », set 16971:979.
 * Hauteur minimale size/field/textarea/min-height (128) ; la ligne « Aide et compteur » disparaît quand ni aide ni compteur.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, showLabel = true, help, showCounter, errorMessage, invalid = false, size = 'md', disabled = false, maxLength, className, id, value, defaultValue, onChange, ...rest },
  ref
) {
  const auto = useId();
  const fid = id ?? auto;
  const [count, setCount] = useState(String(value ?? defaultValue ?? '').length);
  const counter = showCounter && maxLength ? `${typeof value === 'string' ? value.length : count} / ${maxLength}` : undefined;
  return (
    <FieldFrame
      id={fid}
      size={size}
      label={label}
      showLabel={showLabel}
      help={help}
      errorMessage={errorMessage}
      invalid={invalid}
      disabled={disabled}
      footerEnd={counter}
      className={className}
    >
      <div className={cx('flex min-h-[var(--size-field-textarea-min-height)] py-[var(--space-stack-sm)]', PAD_X[size], RADIUS[size], boxClasses(invalid, disabled))}>
        <textarea
          ref={ref}
          id={fid}
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => {
            setCount(e.target.value.length);
            onChange?.(e);
          }}
          aria-invalid={invalid || undefined}
          aria-describedby={help || (invalid && errorMessage) ? `${fid}-aide` : undefined}
          className={cx(controlClasses, TEXT[size], 'resize-y')}
          {...rest}
        />
      </div>
    </FieldFrame>
  );
});
