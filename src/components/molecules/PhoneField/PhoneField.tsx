import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Flag, FLAG_NAMES, type FlagCountry } from '../../atoms/Flag';
import { Icon } from '../../atoms/Icon';
import { TEXT } from '../../atoms/Input/Field';
import { DropdownMenu, DropdownItem } from '../DropdownMenu';
import { InputGroup } from '../InputGroup';

export interface PhoneCountry { code: FlagCountry; dial: string; mask: string; placeholder: string }
/** Pays proposés par défaut. Le masque suit l'usage du pays : 9 = un chiffre. */
export const PHONE_COUNTRIES: PhoneCountry[] = [
  { code: 'fr', dial: '+33', mask: '99 99 99 99 99', placeholder: '06 12 34 56 78' },
  { code: 'be', dial: '+32', mask: '9999 99 99 99', placeholder: '0470 12 34 56' },
  { code: 'ch', dial: '+41', mask: '999 999 99 99', placeholder: '078 123 45 67' },
  { code: 'lu', dial: '+352', mask: '999 999 999', placeholder: '621 123 456' }
];
const masquer = (mask: string, raw: string) => { const d = raw.replace(/\D/g, ''); let out = ''; let i = 0; for (const c of mask) { if (i >= d.length) break; out += c === '9' ? d[i++] : c; } return out; };

export interface PhoneFieldProps {
  label: ReactNode;
  showLabel?: boolean;
  help?: ReactNode;
  errorMessage?: ReactNode;
  invalid?: boolean;
  /** Numéro tel qu'il est affiché (« 06 12 34 56 78 »). */
  value: string;
  /** Pays de l'indicatif. Défaut : fr. */
  country?: FlagCountry;
  /** `complete` : tous les chiffres attendus sont saisis. */
  onValueChange: (value: string, country: FlagCountry, complete: boolean) => void;
  countries?: PhoneCountry[];
  /** Présentation de l'indicatif. divider (défaut) : drapeau, pays et code derrière un filet. badge : une mini pastille avec le drapeau et « +33 » dans le champ, sans filet ; le pays se lit dans la liste. Essai du 21/12. */
  variant?: 'divider' | 'badge';
  size?: 'sm' | 'md';
  disabled?: boolean;
}

/**
 * Téléphone avec indicatif : drapeau et code du pays (« FR +33 ») accolés au champ, liste des pays au clic, espaces posés tout seuls.
 * Figma : page « ✏️ Molécules / Input group », composant « Phone field » (ajouté le 21/12).
 */
export function PhoneField({ label, showLabel = true, help, errorMessage, invalid = false, value, country = 'fr', onValueChange, countries = PHONE_COUNTRIES, variant = 'divider', size = 'md', disabled = false }: PhoneFieldProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const racine = useRef<HTMLDivElement>(null);
  const champ = useRef<HTMLInputElement>(null);
  const pays = countries.find((c) => c.code === country) ?? countries[0];
  const complet = (v: string, p: PhoneCountry) => v.length === p.mask.length;
  const choisir = (p: PhoneCountry) => { setOpen(false); const v = masquer(p.mask, value); onValueChange(v, p.code, complet(v, p)); champ.current?.focus(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) { e.stopPropagation(); setOpen(false); } };
  return (
    <div ref={racine} className="relative w-full" onKeyDown={onKey} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <InputGroup ref={champ} label={label} showLabel={showLabel} help={help} errorMessage={errorMessage} invalid={invalid} size={size} disabled={disabled} type="tel" inputMode="tel" autoComplete="tel-national" placeholder={pays.placeholder}
        value={value} onChange={(e) => { const v = masquer(pays.mask, e.target.value); onValueChange(v, pays.code, complet(v, pays)); }}
        leadingDivider={variant === 'divider'}
        leading={variant === 'badge' ? (
          <button type="button" disabled={disabled} aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${id}-pays` : undefined} aria-label={`Indicatif : ${FLAG_NAMES[pays.code]}, ${pays.dial}. Changer de pays`} onClick={() => setOpen((o) => !o)}
            className="type-body-12-semibold inline-flex cursor-pointer items-center border-0 bg-surface-subtle text-text-body transition-colors duration-[var(--motion-duration-fast)] hover:bg-surface-subtle-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)] disabled:cursor-not-allowed disabled:text-text-disabled"
            style={{ borderRadius: 'var(--radius-badge-sm)', gap: 'var(--space-4)', height: 'var(--size-tag-height-sm)', paddingInline: 'var(--space-4) var(--space-4)' }}>
            <Flag country={pays.code} size="var(--space-16)" />
            {pays.dial}
            <Icon name="chevron-down" className="text-text-secondary" style={{ width: 'var(--space-12)', height: 'var(--space-12)' }} />
          </button>
        ) : (
          <button type="button" disabled={disabled} aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${id}-pays` : undefined} aria-label={`Indicatif : ${FLAG_NAMES[pays.code]}, ${pays.dial}. Changer de pays`} onClick={() => setOpen((o) => !o)}
            className={cx(TEXT[size], 'inline-flex cursor-pointer items-center border-0 bg-transparent text-field-text transition-colors duration-[var(--motion-duration-fast)] hover:bg-field-bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--border-focus)] disabled:cursor-not-allowed disabled:text-text-disabled')}
            style={{ gap: 'var(--space-stack-xs)', paddingInline: `var(--space-field-${size}-pad-x) var(--space-stack-sm)` }}>
            <Flag country={pays.code} size="var(--space-20)" />
            <span className="uppercase">{pays.code}</span>
            <span className="text-text-secondary">{pays.dial}</span>
            <Icon name="chevron-down" className="text-text-secondary" style={{ width: 'var(--size-control-icon-sm)', height: 'var(--size-control-icon-sm)' }} />
          </button>
        )
        }
        popover={open ? (
        <DropdownMenu id={`${id}-pays`} label="Pays de l'indicatif" size={size} style={{ minWidth: 'var(--size-menu-width-md)' }}>
          {countries.map((p) => (
            <div key={p.code} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choisir(p); } }} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--border-focus)]" style={{ borderRadius: 'var(--radius-dropdown-item)' }}>
              <DropdownItem size={size} selected={p.code === pays.code} onSelect={() => choisir(p)} label={<span className="inline-flex items-center" style={{ gap: 'var(--space-stack-xs)' }}><Flag country={p.code} size="var(--space-20)" />{FLAG_NAMES[p.code]}</span>} subtitle={variant === 'badge' ? `${p.code.toUpperCase()} ${p.dial}` : p.dial} />
            </div>
          ))}
        </DropdownMenu>
        ) : undefined}
      />
    </div>
  );
}
