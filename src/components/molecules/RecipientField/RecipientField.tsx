import { useId, useRef, useState, type KeyboardEvent } from 'react';

import { cx } from '../../../lib/cx';
import { AddressChip } from '../AddressChip';

const VALIDE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface RecipientFieldProps {
  /** Figma `Label` : « À », « Cc », « Cci ». */
  label: string;
  /** Adresses déjà posées. */
  value: string[];
  onValueChange: (value: string[]) => void;
  /** Figma `Placeholder` et `Show placeholder`. */
  placeholder?: string;
  /** Figma `Size`. Défaut : md. */
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Champ de destinataires d'un mail : chaque adresse devient une pastille avec sa croix, le champ grandit à la ligne. Figma : page « ✏️ Molécules / Recipient field », set 17615:1326.
 * Entrée, virgule, point-virgule ou espace valident l'adresse en cours ; Retour arrière sur un champ vide retire la dernière. Une adresse mal formée reste, marquée en erreur.
 */
export function RecipientField({ label, value, onValueChange, placeholder = 'Ajouter une adresse', size = 'md', className }: RecipientFieldProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [saisie, setSaisie] = useState('');
  const poser = () => { const t = saisie.trim().replace(/[,;]$/, ''); if (t && !value.includes(t)) onValueChange([...value, t]); setSaisie(''); };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (['Enter', ',', ';', ' '].includes(e.key) && saisie.trim()) { e.preventDefault(); poser(); } else if (e.key === 'Backspace' && !saisie && value.length) onValueChange(value.slice(0, -1));
  };
  const texte = size === 'sm' ? 'type-body-14-regular' : 'type-body-16-regular';
  return (
    <div className={cx('box-border flex w-full cursor-text items-start border border-solid border-field-border bg-field-bg font-[family-name:var(--font-family-body)] transition-colors duration-[var(--motion-duration-fast)] focus-within:border-field-border-focus focus-within:shadow-[inset_0_0_0_var(--size-border-1)_var(--field-border-focus)]', className)}
      onClick={() => input.current?.focus()} style={{ borderRadius: `var(--radius-field-${size})`, gap: 'var(--space-recipient-field-gap)', minHeight: `var(--size-control-height-${size})`, padding: `var(--space-recipient-field-${size}-pad-y) var(--space-field-${size}-pad-x)` }}>
      <label htmlFor={id} className={cx(size === 'sm' ? 'type-body-14-semibold' : 'type-body-16-semibold', 'inline-flex shrink-0 items-center text-field-label')} style={{ height: 'var(--size-tag-height-sm)', width: 'var(--size-recipient-field-label)' }}>{label}</label>
      <div className="flex min-w-0 flex-1 flex-wrap items-center" style={{ gap: 'var(--space-recipient-field-gap)' }}>
        {value.map((a) => <AddressChip key={a} address={a} invalid={!VALIDE.test(a)} onRemove={() => onValueChange(value.filter((x) => x !== a))} />)}
        <input ref={input} id={id} type="email" autoComplete="off" value={saisie} placeholder={value.length ? undefined : placeholder} onChange={(e) => setSaisie(e.target.value)} onKeyDown={onKey} onBlur={poser}
          className={cx(texte, 'm-0 min-w-[8ch] flex-1 border-0 bg-transparent p-0 text-field-text outline-none placeholder:text-field-placeholder')} style={{ height: 'var(--size-tag-height-sm)' }} />
      </div>
    </div>
  );
}
