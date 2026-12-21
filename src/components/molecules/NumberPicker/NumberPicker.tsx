import { useId, useRef, useState, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { ChoiceChip } from '../../atoms/ChoiceChip';
import { IconButton } from '../../atoms/IconButton';

export interface NumberPickerProps {
  /** Figma `Value`. `undefined` : rien de choisi (segments) ou valeur minimale affichée (compteur, champ). */
  value?: number;
  onValueChange?: (value: number) => void;
  /** Figma `Display` : segments (plage courte et connue, un appui suffit), stepper (compteur plus et moins) ou field (saisie au clavier). Défaut : segments. */
  display?: 'segments' | 'stepper' | 'field';
  /** Nom de ce qu'on compte, pour les lecteurs d'écran (« Nombre de pièces »). */
  label: string;
  /** Figma `Unit` et `Show unit` : unité au singulier (« pièce »). Lue à côté de la valeur dans le compteur et le champ. */
  unit?: string;
  /** Unité au pluriel. Défaut : `unit` suivi d'un s. */
  unitPlural?: string;
  /** Figma `Caption` et `Show caption` : légende (« personnes au foyer »). */
  caption?: ReactNode;
  /** Figma `Caption position` : below ou right. Défaut : below. */
  captionPosition?: 'below' | 'right';
  /** Plus petite valeur. Défaut : 1 en segments, 0 sinon. */
  min?: number;
  /** Plus grande valeur acceptée (compteur, champ, et saisie après « 5 et + »). Défaut : 99. */
  max?: number;
  /** Segments : nombre de pastilles, la dernière se lit « 5 et + » (Figma `Show segment 5`, `Show segment 6`). Défaut : 5. */
  segments?: 4 | 5 | 6;
  /** Segments : quand la dernière pastille est choisie, un champ s'ouvre avec sa valeur pour en saisir une plus grande. Défaut : true. Absent de Figma. */
  allowMore?: boolean;
  /** Segments : nom courant de chaque valeur (« Studio », « T2 », « T3 »). Il s'affiche sous les pastilles au survol, au focus et une fois la valeur choisie, et il est lu avec la pastille. Absent de Figma. */
  hints?: Record<number, string>;
  /** Figma `Size`. Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
  /** Figma `State = Disabled`. */
  disabled?: boolean;
  className?: string;
}

const VALUE = { sm: 'type-h5', md: 'type-h4', lg: 'type-h4' } as const;
const UNIT = { sm: 'type-body-14-regular', md: 'type-body-16-regular', lg: 'type-body-16-regular' } as const;
const BTN = { sm: 'sm', md: 'md', lg: 'lg' } as const;

/**
 * Sélecteur de nombre : une seule donnée, trois façons de la poser. Figma : page « ✏️ Molécules / Number picker », set 16275:11320.
 * Segments : groupe de boutons radio (flèches du clavier natives par tabulation). Compteur et champ : boutons « moins » et « plus », valeur annoncée.
 */
export function NumberPicker({ value, onValueChange, display = 'segments', label, unit, unitPlural, caption, captionPosition = 'below', min, max = 99, segments = 5, allowMore = true, hints, size = 'md', disabled = false, className }: NumberPickerProps) {
  const id = useId();
  const champ = useRef<HTMLInputElement>(null);
  const [survol, setSurvol] = useState<number | null>(null);
  // Le champ après « 5 et + » ne prend le focus que si la personne vient de cliquer la pastille.
  const clique = useRef(false);
  const lo = min ?? (display === 'segments' ? 1 : 0);
  const borner = (n: number) => Math.min(max, Math.max(lo, n));
  const poser = (n: number) => onValueChange?.(borner(n));
  const unite = (n: number) => (unit ? (n > 1 ? unitPlural ?? `${unit}s` : unit) : null);
  const legende = caption != null && <span id={`${id}-l`} className="type-body-14-regular text-text-secondary">{caption}</span>;

  const boutons = (n: number, type: 'tertiary' | 'secondary' = 'tertiary') => ({
    moins: <IconButton type={type} size={BTN[size]} icon="minus" label={`Moins : ${label}`} disabled={disabled || n <= lo} onClick={() => poser(n - 1)} />,
    plus: <IconButton type={type} size={BTN[size]} icon="plus" label={`Plus : ${label}`} disabled={disabled || n >= max} onClick={() => poser(n + 1)} />
  });
  const lecture = (n: number) => (
    <span aria-live="polite" className="inline-flex items-baseline justify-center" style={{ gap: `var(--space-counter-gap-${size})`, minWidth: `var(--size-selecteur-valeur-${size})` }}>
      <span className={cx(VALUE[size], disabled ? 'text-text-disabled' : 'text-text-heading')}>{n}</span>
      {unite(n) && <span className={cx(UNIT[size], 'text-text-secondary')}>{unite(n)}</span>}
    </span>
  );
  const saisie = (n: number, focus = false) => (
    <div className="flex items-center" style={{ gap: `var(--space-control-${size}-gap)` }}>
      <label className={cx('box-border inline-flex cursor-text items-baseline border border-solid bg-surface-raised', disabled ? 'border-border-subtle' : 'border-border-strong', 'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[color:var(--border-focus)]')}
        style={{ alignItems: 'center', borderRadius: `var(--radius-field-${size})`, gap: `var(--space-counter-gap-${size})`, height: `var(--size-control-height-${size})`, paddingInline: `var(--space-control-${size}-pad-x)` }}>
        <input ref={champ} autoFocus={focus} inputMode="numeric" aria-label={label} aria-describedby={caption != null ? `${id}-l` : undefined} disabled={disabled} value={String(n)}
          onChange={(e) => { const d = e.target.value.replace(/\D/g, '').slice(0, 3); onValueChange?.(d === '' ? lo : Math.min(max, Number(d))); }}
          onBlur={() => poser(n)} onFocus={(e) => e.target.select()}
          className={cx(VALUE[size], 'm-0 border-0 bg-transparent p-0 text-center text-text-heading outline-none')} style={{ width: `calc(${Math.max(2, String(n).length)}ch + var(--space-4))` }} />
        {unite(n) && <span className={cx(UNIT[size], 'text-text-secondary')}>{unite(n)}</span>}
      </label>
      <span className="box-border inline-flex items-center border border-solid border-border-subtle bg-surface-raised" style={{ borderRadius: 'var(--radius-control)' }}>
        {boutons(n).moins}{boutons(n).plus}
      </span>
    </div>
  );

  let controle: ReactNode;
  if (display === 'stepper') {
    const n = borner(value ?? lo);
    controle = (
      <div role="group" aria-label={label} aria-describedby={caption != null ? `${id}-l` : undefined} className="box-border inline-flex items-center border border-solid border-border-subtle bg-surface-raised"
        style={{ borderRadius: 'var(--radius-pill)', gap: `var(--space-counter-gap-${size})`, padding: `var(--space-selecteur-${size}-pad)` }}>
        {boutons(n).moins}{lecture(n)}{boutons(n).plus}
      </div>
    );
  } else if (display === 'field') {
    controle = saisie(borner(value ?? lo));
  } else {
    const dernier = lo + segments - 1;
    const plus = value !== undefined && value >= dernier;
    controle = (
      <div className="flex flex-wrap items-center" style={{ gap: `var(--space-stack-md)` }}>
        <div role="radiogroup" aria-label={label} aria-describedby={caption != null ? `${id}-l` : undefined} className="flex flex-wrap items-center" style={{ gap: `var(--space-control-${size}-gap)` }}>
          {Array.from({ length: segments }, (_, i) => lo + i).map((n) => {
            const on = n === dernier ? plus : value === n;
            return <ChoiceChip key={n} role="radio" aria-pressed={undefined} aria-checked={on} aria-label={hints?.[n] ? `${n === dernier ? `${n} et plus` : n}, ${hints[n]}` : undefined} size={size} selected={on} disabled={disabled} onClick={() => { clique.current = n === dernier; poser(n); }} onMouseEnter={() => setSurvol(n)} onMouseLeave={() => setSurvol(null)} onFocus={() => setSurvol(n)} onBlur={() => setSurvol(null)}>{n === dernier ? `${n} et +` : n}</ChoiceChip>;
          })}
        </div>
        {plus && allowMore && saisie(value!, clique.current)}
      </div>
    );
    if (hints) {
      const vu = survol ?? (value === undefined ? null : Math.min(value, dernier));
      const nom = vu === null ? null : (survol === null && value !== undefined ? hints[value] : undefined) ?? hints[vu];
      controle = (
        <div className="flex flex-col items-start" style={{ gap: 'var(--space-stack-xs)' }}>
          {controle}
          <span aria-hidden className={cx('type-body-14-regular', survol === null ? 'text-text-heading' : 'text-text-secondary')} style={{ minHeight: 'var(--font-line-height-body-sm)' }}>{nom ? <><span className="type-body-14-semibold">{nom}</span>{unit ? ` · ${vu === dernier && (survol !== null || value === dernier) ? `${vu} ${unite(vu)} et plus` : `${survol ?? value} ${unite(survol ?? value ?? 1)}`}` : ''}</> : null}</span>
        </div>
      );
    }
  }
  return (
    <div className={cx('flex font-[family-name:var(--font-family-body)]', captionPosition === 'right' ? 'flex-wrap items-center' : 'flex-col items-start', className)} style={{ gap: 'var(--space-stack-md)' }}>
      {controle}
      {legende}
    </div>
  );
}
