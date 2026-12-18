import { useId, useRef, useState, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { GAP, LABEL, RADIUS, TEXT, boxClasses, controlClasses, type FieldSize } from '../Input/Field';

export interface DateValue {
  day: string;
  month: string;
  year: string;
}
const EMPTY: DateValue = { day: '', month: '', year: '' };
const PARTS = [
  { key: 'day', label: 'Jour', placeholder: 'JJ', max: 2, width: 'var(--size-date-input-day)', auto: 'bday-day' },
  { key: 'month', label: 'Mois', placeholder: 'MM', max: 2, width: 'var(--size-date-input-day)', auto: 'bday-month' },
  { key: 'year', label: 'Année', placeholder: 'AAAA', max: 4, width: 'var(--size-date-input-year)', auto: 'bday-year' }
] as const;

/** Vrai si les trois cases forment une date qui existe (31 02 1987 : faux). */
export function isValidDate(v: DateValue): boolean {
  if (v.day.length < 1 || v.month.length < 1 || v.year.length !== 4) return false;
  const [d, m, y] = [Number(v.day), Number(v.month), Number(v.year)];
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export interface DateInputProps {
  /** Figma `Label`. Toujours fourni ; `showLabel={false}` le masque à l'écran. */
  label: ReactNode;
  showLabel?: boolean;
  /** Figma `Help` (`Show help`). */
  help?: ReactNode;
  /** Figma `Error message`, à la place de l'aide quand `invalid`. */
  errorMessage?: ReactNode;
  /** Figma `State = Error`. */
  invalid?: boolean;
  /** Figma `Size` : sm · md · lg. Défaut : md. */
  size?: FieldSize;
  disabled?: boolean;
  /** Figma `Day`, `Month`, `Year`. Contrôlé si fourni. */
  value?: DateValue;
  defaultValue?: DateValue;
  onChange?: (value: DateValue) => void;
  /** Active les suggestions de date de naissance du navigateur. */
  birthday?: boolean;
  className?: string;
}

/**
 * Date saisie au clavier en trois cases (jour, mois, année), sans calendrier. Le passage à la case suivante est automatique.
 * Figma : page « ✏️ Atomes / Date input », set 17308:1255.
 */
export function DateInput({ label, showLabel = true, help, errorMessage, invalid = false, size = 'md', disabled = false, value, defaultValue, onChange, birthday, className }: DateInputProps) {
  const id = useId();
  const [inner, setInner] = useState<DateValue>(defaultValue ?? EMPTY);
  const v = value ?? inner;
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const foot = invalid && errorMessage ? errorMessage : help;
  const set = (key: keyof DateValue, raw: string, i: number, max: number) => {
    const digits = raw.replace(/\D/g, '').slice(0, max);
    const next = { ...v, [key]: digits };
    if (value === undefined) setInner(next);
    onChange?.(next);
    if (digits.length === max && i < 2) refs.current[i + 1]?.focus();
  };
  return (
    <div role="group" aria-labelledby={`${id}-libelle`} aria-describedby={foot ? `${id}-aide` : undefined} className={cx('flex flex-col font-[family-name:var(--font-family-body)]', GAP[size], className)}>
      <span id={`${id}-libelle`} className={cx('font-semibold', LABEL[size], disabled ? 'text-text-disabled' : 'text-field-label', !showLabel && 'sr-only')}>
        {label}
      </span>
      <div className="flex" style={{ gap: 'var(--space-date-input-gap)' }}>
        {PARTS.map((p, i) => (
          <div key={p.key} className={cx('flex items-center', RADIUS[size], boxClasses(invalid, disabled))} style={{ width: p.width, height: `var(--size-control-height-${size})`, paddingInline: 'var(--space-date-input-pad-x)' }}>
            <input
              ref={(el) => { refs.current[i] = el; }}
              aria-label={p.label}
              aria-invalid={invalid || undefined}
              inputMode="numeric"
              autoComplete={birthday ? p.auto : 'off'}
              placeholder={p.placeholder}
              maxLength={p.max}
              disabled={disabled}
              value={v[p.key]}
              onChange={(e) => set(p.key, e.target.value, i, p.max)}
              onKeyDown={(e) => { if (e.key === 'Backspace' && v[p.key] === '' && i > 0) refs.current[i - 1]?.focus(); }}
              className={cx(controlClasses, TEXT[size], 'h-full w-full text-center')}
            />
          </div>
        ))}
      </div>
      {foot && (
        <span id={`${id}-aide`} role={invalid && errorMessage ? 'alert' : undefined} className={cx('text-[length:var(--font-size-body-xs)] leading-[var(--font-line-height-body-xs)]', disabled ? 'text-text-disabled' : invalid && errorMessage ? 'text-field-helper-error' : 'text-field-helper')}>
          {foot}
        </span>
      )}
    </div>
  );
}
