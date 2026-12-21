import { forwardRef, useLayoutEffect, useRef, useState, type ChangeEvent } from 'react';

import { INPUT_FORMATS, applyFormat, isFormatFilled, isFormatValid, type InputFormat, type InputFormatName } from '../../../lib/formats';
import { Input, type InputProps } from './Input';

export interface FormattedInputProps extends Omit<InputProps, 'value' | 'defaultValue' | 'onChange' | 'type'> {
  /** Format de la réponse : plate (AB-123-CD), date et birthdate (JJ / MM / AAAA), month (MM / AAAA), phone, postal, siret, integer (12 000). */
  format: InputFormatName;
  /** Valeur mise en forme (« AB-123-CD »). */
  value: string;
  /** Appelé à chaque frappe, avec la valeur mise en forme et un indicateur « complète et plausible ». */
  onValueChange: (value: string, valid: boolean) => void;
}

const utiles = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '').length;
const ALERTE = { digits: 'Saisissez des chiffres ici', letters: 'Saisissez des lettres ici' } as const;

/**
 * Champ à format fixe : les séparateurs se posent tout seuls, les caractères inattendus sont ignorés, le curseur reste à sa place.
 * Même apparence que `Input` (Figma : page « ✏️ Atomes / Input », set 56:402) ; seul le comportement change.
 * Quand la saisie a toute sa longueur mais n'est pas plausible (31 / 02), le champ passe en erreur avec le message du format.
 * Une lettre tapée là où il faut un chiffre (ou l'inverse) est ignorée et signalée sous le champ, le temps de la frappe suivante.
 */
export const FormattedInput = forwardRef<HTMLInputElement, FormattedInputProps>(function FormattedInput({ format, value, onValueChange, help, errorMessage, invalid, placeholder, ...rest }, outer) {
  const f: InputFormat = INPUT_FORMATS[format];
  const inner = useRef<HTMLInputElement | null>(null);
  const caret = useRef<number | null>(null);
  // Alerte au moment de la frappe : une lettre là où il faut un chiffre, ou l'inverse.
  const [alerte, setAlerte] = useState<keyof typeof ALERTE | null>(null);
  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const el = e.target;
    // Nombre de caractères utiles avant le curseur : on le retrouve après la mise en forme.
    const avant = utiles(el.value.slice(0, el.selectionStart ?? el.value.length));
    const next = applyFormat(format, el.value);
    const tape = (e.nativeEvent as InputEvent).data;
    if (tape && tape.length === 1 && /[a-zA-Z0-9]/.test(tape)) {
      // Ce qu'attend le format à l'endroit de la frappe.
      const cases = f.mask ? [...f.mask].filter((m) => m === 'A' || m === '9') : null;
      const attendu = cases ? cases[avant - 1] : '9';
      const lettre = /[a-zA-Z]/.test(tape);
      setAlerte(attendu === '9' && lettre ? 'digits' : attendu === 'A' && !lettre ? 'letters' : null);
    } else setAlerte(null);
    let pos = 0;
    let vus = 0;
    while (pos < next.length && vus < avant) { if (/[a-zA-Z0-9]/.test(next[pos])) vus++; pos++; }
    // Juste après un caractère utile, on passe le séparateur qui suit.
    while (pos < next.length && !/[a-zA-Z0-9]/.test(next[pos]) && vus === utiles(next)) pos++;
    caret.current = vus >= utiles(next) ? next.length : pos;
    onValueChange(next, isFormatValid(format, next));
  };
  useLayoutEffect(() => {
    if (caret.current != null && inner.current && document.activeElement === inner.current) inner.current.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  });
  const faux = isFormatFilled(format, value) && !isFormatValid(format, value) && !!f.mask;
  return (
    <Input
      ref={(el) => { inner.current = el; if (typeof outer === 'function') outer(el); else if (outer) outer.current = el; }}
      {...rest}
      type="text"
      inputMode={f.inputMode}
      autoComplete={rest.autoComplete ?? f.autoComplete ?? 'off'}
      autoCapitalize={format === 'plate' ? 'characters' : undefined}
      spellCheck={false}
      maxLength={f.mask ? f.mask.length : 11}
      placeholder={placeholder ?? f.placeholder}
      help={alerte && !faux ? <span role="alert" className="text-feedback-warning-text">{ALERTE[alerte]} (exemple : {f.placeholder}).</span> : help ?? f.help}
      onBlur={(e) => { setAlerte(null); rest.onBlur?.(e); }}
      invalid={invalid ?? faux}
      errorMessage={errorMessage ?? f.error}
      value={value}
      onChange={onChange}
    />
  );
});
