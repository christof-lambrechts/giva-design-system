import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Button } from '../../atoms/Button';
import { Icon } from '../../atoms/Icon';
import { IconButton } from '../../atoms/IconButton';
import { Logo } from '../../atoms/Logo';

export interface HeaderBrandProps {
  /** Figma `Show back` : bouton de retour à gauche du logo. */
  onBack?: () => void;
  backLabel?: string;
  /** Libellé affiché à côté de la flèche (« Mes contrats ») : le retour devient un bouton avec texte. Sans lui, bouton icône seul. */
  backText?: string;
  /** Figma `Show logo`. Défaut : true. */
  showLogo?: boolean;
  /** Rappel du contexte à la place du logo : avatar de l'assureur et type de contrat (`HeaderContext`). Absent de Figma. */
  context?: ReactNode;
  /** Figma `Show partner logo` : logo du partenaire à côté de celui de Giva. */
  partnerLogo?: ReactNode;
  /** Figma `Show action` : action à droite (Button Sm Secondary, « Je veux être rappelé »). */
  action?: ReactNode;
  /** Figma `Show exit` : sortie du parcours, à droite de l'action. */
  exit?: ReactNode;
  /** Figma `Show border` : filet bas. */
  showBorder?: boolean;
  /** Bandeau moins haut (72 quelle que soit la taille), pour un écran de saisie où il ne doit pas peser. Essai du 21/12, absent de Figma. */
  compact?: boolean;
  /** Bandeau posé dans un bloc blanc arrondi, sans ombre, détaché des bords de l'écran (c'est l'écran qui porte la marge). Son contenu s'aligne sur celui d'un bloc placé dessous. Essai du 21/12, absent de Figma. */
  floating?: boolean;
  /** Figma `Size` : sm (mobile) · md · lg (desktop). Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
  /** Figma `Surface` : transparent (sur le fond de l'écran) ou raised (fond blanc). */
  surface?: 'transparent' | 'raised';
  className?: string;
}

const LOGO = { sm: 'sm', md: 'lg', lg: 'lg' } as const;

/** Bandeau de marque des parcours : logo, retour, action d'aide. Figma : page « 🧭 Organismes / Header / Brand », set 16556:418. */
export function HeaderBrand({ onBack, backLabel = 'Retour', backText, showLogo = true, context, partnerLogo, action, exit, showBorder = false, compact = false, floating = false, size = 'md', surface = 'transparent', className }: HeaderBrandProps) {
  return (
    <header className={cx('box-border flex w-full shrink-0 items-center justify-between font-[family-name:var(--font-family-body)]', (surface === 'raised' || floating) && 'bg-surface-raised', floating ? 'border border-solid border-border-subtle' : showBorder && 'border-0 border-b border-solid border-border-subtle', className)} style={{ borderRadius: floating ? 'var(--radius-surface)' : undefined, minHeight: compact ? 'var(--size-header-md)' : `var(--size-header-${size})`, padding: floating ? '0 calc(var(--space-stack-md) + var(--space-stack-sm))' : `0 var(--space-header-${size}-pad-x)` }}>
      <div className="flex min-w-0 items-center" style={{ gap: `var(--space-header-${size}-gap)` }}>
        {onBack && (backText
          ? <Button type="ghost" size="sm" leadingIcon="arrow-left" aria-label={backLabel} onClick={onBack}>{backText}</Button>
          : <IconButton type="secondary" size={size === 'sm' ? 'sm' : 'md'} icon="arrow-left" label={backLabel} onClick={onBack} />)}
        {showLogo && <Logo size={LOGO[size]} />}
        {context}
        {partnerLogo}
      </div>
      {(action || exit) && <div className="flex items-center" style={{ gap: 'var(--space-header-brand-actions-gap)' }}>{action}{exit}</div>}
    </header>
  );
}

export interface HeaderContextProps {
  /** Avatar : l'`InsurerIcon` de la carte du contrat. */
  visual: ReactNode;
  /** Type de contrat (« Contrat auto »). */
  title: string;
  /** Précision (« Peugeot 208 · AXA »). */
  subtitle?: ReactNode;
}

/** Rappel du contrat en cours dans le bandeau : avatar de l'assureur, type de contrat, précision. */
export function HeaderContext({ visual, title, subtitle }: HeaderContextProps) {
  return (
    <div className="flex min-w-0 items-center" style={{ gap: 'var(--space-stack-sm)' }}>
      {visual}
      <div className="flex min-w-0 flex-col">
        <p className="type-body-16-semibold m-0 overflow-hidden text-ellipsis whitespace-nowrap text-text-heading">{title}</p>
        {subtitle != null && <p className="type-body-12-regular m-0 overflow-hidden text-ellipsis whitespace-nowrap text-text-secondary">{subtitle}</p>}
      </div>
    </div>
  );
}

export interface HeaderContextOption {
  id: string;
  /** Avatar : l'`InsurerIcon` du contrat. */
  visual: ReactNode;
  /** Type de contrat (« Contrat auto »). */
  title: string;
  /** Précision (« Peugeot 208 · AXA »). */
  subtitle?: ReactNode;
  /** Repère à droite de la ligne (« 2 / 8 », « Complet »). */
  meta?: ReactNode;
}

export interface HeaderContextSwitcherProps {
  /** Les contrats entre lesquels on peut passer. */
  options: HeaderContextOption[];
  /** Le contrat affiché. */
  activeId: string;
  onSelect?: (id: string) => void;
  /** Nom de la liste pour les lecteurs d'écran. Défaut : « Changer de contrat ». */
  label?: string;
  /** Avatar seul avec le titre, sans précision (mobile). */
  size?: 'sm' | 'md';
}

/**
 * Rappel du contrat en cours, cliquable : ouvre la liste des contrats pour passer de l'un à l'autre sans revenir à « Mes contrats ».
 * Essai du 21/12, absent de Figma. Clavier : Entrée ou Espace ouvre, flèches haut et bas, Échap referme.
 */
export function HeaderContextSwitcher({ options, activeId, onSelect, label = 'Changer de contrat', size = 'md' }: HeaderContextSwitcherProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();
  const active = options.find((o) => o.id === activeId) ?? options[0];
  useEffect(() => {
    if (!open) return;
    const items = list.current?.querySelectorAll<HTMLButtonElement>('button');
    (Array.from(items ?? []).find((b) => b.getAttribute('aria-checked') === 'true') ?? items?.[0])?.focus();
    const out = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', out);
    return () => document.removeEventListener('mousedown', out);
  }, [open]);
  const close = () => { setOpen(false); trigger.current?.focus(); };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = Array.from(list.current?.querySelectorAll<HTMLButtonElement>('button') ?? []);
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
  };
  if (!active) return null;
  return (
    <div ref={root} className="relative min-w-0 font-[family-name:var(--font-family-body)]">
      <button ref={trigger} type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined} aria-label={`${active.title}${typeof active.subtitle === 'string' ? `, ${active.subtitle}` : ''}. ${label}`} onClick={() => setOpen((o) => !o)}
        className={cx('flex max-w-full cursor-pointer items-center border-0 bg-transparent text-left transition-colors duration-[var(--motion-duration-fast)] hover:bg-action-veil-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]', open && 'bg-action-veil-bg')}
        style={{ borderRadius: 'var(--radius-card)', gap: 'var(--space-stack-sm)', padding: 'var(--space-4) var(--space-stack-sm) var(--space-4) var(--space-4)' }}>
        {active.visual}
        <span className="flex min-w-0 flex-col">
          <span className="type-body-16-semibold overflow-hidden text-ellipsis whitespace-nowrap text-text-heading">{active.title}</span>
          {size === 'md' && active.subtitle != null && <span className="type-body-12-regular overflow-hidden text-ellipsis whitespace-nowrap text-text-secondary">{active.subtitle}</span>}
        </span>
        <Icon name="chevron-down" size={16} className={cx('shrink-0 text-text-heading transition-transform duration-[var(--motion-duration-fast)]', open && '[transform:rotate(180deg)]')} />
      </button>
      {open && (
        <div ref={list} id={id} role="menu" aria-label={label} onKeyDown={onKey} className="absolute left-0 z-20 box-border flex flex-col border border-solid border-border-subtle bg-surface-raised shadow-ds-md"
          style={{ borderRadius: 'var(--radius-card)', gap: 'var(--space-dropdown-md-gap)', marginTop: 'var(--space-4)', minWidth: 'var(--size-tooltip-width-md)', padding: 'var(--space-dropdown-md-pad)', top: '100%' }}>
          {options.map((o) => {
            const on = o.id === active.id;
            return (
              <button key={o.id} type="button" role="menuitemradio" aria-checked={on} onClick={() => { close(); if (!on) onSelect?.(o.id); }}
                className={cx('flex w-full cursor-pointer items-center border-0 text-left transition-colors duration-[var(--motion-duration-fast)] hover:bg-surface-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--border-focus)]', on ? 'bg-surface-soft-blue' : 'bg-transparent')}
                style={{ borderRadius: 'var(--radius-dropdown-item)', gap: 'var(--space-stack-sm)', padding: 'var(--space-dropdown-md-item-pad-y) var(--space-dropdown-md-item-pad-x)' }}>
                {o.visual}
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="type-body-14-semibold overflow-hidden text-ellipsis whitespace-nowrap text-text-heading">{o.title}</span>
                  {o.subtitle != null && <span className="type-body-12-regular overflow-hidden text-ellipsis whitespace-nowrap text-text-secondary">{o.subtitle}</span>}
                </span>
                {o.meta != null && <span className="type-body-12-medium shrink-0 text-text-secondary">{o.meta}</span>}
                {on && <Icon name="check" size={16} className="shrink-0 text-text-heading" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
