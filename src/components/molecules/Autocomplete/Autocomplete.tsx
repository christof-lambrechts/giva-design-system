import { useId, useState, type KeyboardEvent, type ReactNode } from 'react';

import { type IconName } from '../../atoms/Icon';
import { Input, type FieldSize } from '../../atoms/Input';
import { DropdownItem, DropdownMenu } from '../DropdownMenu';

export interface AutocompleteSuggestion {
  id: string;
  /** Texte complet de la suggestion (« 12 rue des Lilas »). La partie déjà tapée y est mise en gras. */
  label: string;
  /** Précision (« 34000 Montpellier »). */
  subtitle?: string;
}

export interface AutocompleteProps {
  /** Nom du champ (lu par les lecteurs d'écran, affiché si `showLabel`). */
  label: string;
  showLabel?: boolean;
  value: string;
  onValueChange: (value: string) => void;
  /** Suggestions à afficher. Le composant ne cherche rien : l'application interroge son service et les lui passe (5 au plus). */
  suggestions: AutocompleteSuggestion[];
  onSelect: (suggestion: AutocompleteSuggestion) => void;
  /** En-tête de la liste (« Adresses suggérées »). */
  title?: string;
  /** Issue en pied de liste (« Je ne trouve pas mon adresse »). */
  footer?: ReactNode;
  /** Message quand rien ne correspond. */
  emptyText?: string;
  /** Nombre de caractères avant d'ouvrir la liste. Défaut : 3. */
  minChars?: number;
  placeholder?: string;
  icon?: IconName;
  size?: FieldSize;
  onEnter?: () => void;
}

/**
 * Champ de saisie avec suggestions (adresse, ville, assureur). Figma : Input et « Dropdown menu » `Type = Search`, posé 4 sous le champ, à sa largeur.
 * Clavier : flèches haut et bas, Entrée choisit, Échap referme. La recherche elle-même reste dans l'application.
 */
export function Autocomplete({ label, showLabel = false, value, onValueChange, suggestions, onSelect, title, footer, emptyText = 'Aucun résultat. Vérifiez la saisie.', minChars = 3, placeholder, icon = 'location', size = 'md', onEnter }: AutocompleteProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const shown = open && value.trim().length >= minChars;
  const list = suggestions.slice(0, 5);
  const choisir = (s: AutocompleteSuggestion) => { onSelect(s); setOpen(false); setActive(-1); };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key === 'Enter') { if (shown && active >= 0 && list[active]) { e.preventDefault(); choisir(list[active]); } else onEnter?.(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    setOpen(true);
    if (list.length) setActive((i) => (i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length);
  };
  const coupe = (s: string) => { const i = s.toLowerCase().indexOf(value.trim().toLowerCase()); return i === 0 ? [s.slice(0, value.trim().length), s.slice(value.trim().length)] : ['', s]; };
  return (
    <div className="relative w-full" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <Input label={label} showLabel={showLabel} size={size} leadingIcon={icon} placeholder={placeholder} autoComplete="off" role="combobox" aria-expanded={shown} aria-controls={`${id}-liste`} aria-autocomplete="list" aria-activedescendant={shown && active >= 0 ? `${id}-${active}` : undefined}
        value={value} onChange={(e) => { onValueChange(e.target.value); setOpen(true); setActive(-1); }} onFocus={() => setOpen(true)} onKeyDown={onKey} />
      {shown && (
        <DropdownMenu id={`${id}-liste`} label={title ?? label} title={list.length ? title : undefined} footer={footer} size={size} className="absolute left-0 right-0 z-20" style={{ marginTop: 'var(--space-4)', top: '100%' }}>
          {list.length
            ? list.map((s, i) => { const [m, rest] = coupe(s.label); return <DropdownItem key={s.id} id={`${id}-${i}`} size={size} icon={icon} match={m || undefined} label={rest} subtitle={s.subtitle} active={i === active} onMouseEnter={() => setActive(i)} onSelect={() => choisir(s)} />; })
            : <p role="status" className="type-body-14-regular m-0 text-text-secondary" style={{ padding: `var(--space-dropdown-${size}-item-pad-y) var(--space-dropdown-${size}-item-pad-x)` }}>{emptyText}</p>}
        </DropdownMenu>
      )}
    </div>
  );
}
