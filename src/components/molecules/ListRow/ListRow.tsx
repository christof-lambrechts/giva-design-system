import { useId, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Choice } from '../../atoms/Choice';
import { Icon } from '../../atoms/Icon';

type Taille = 'sm' | 'md' | 'lg';
const TITRE = { sm: 'type-body-14-semibold', md: 'type-body-16-semibold', lg: 'type-body-18-semibold' };
const SOUS = { sm: 'type-body-12-regular', md: 'type-body-12-regular', lg: 'type-body-14-regular' };
const PAD_G = { sm: 'var(--space-stack-sm)', md: 'var(--space-stack-md)', lg: 'var(--space-stack-lg)' };
const PAD_D = { sm: 'var(--space-stack-md)', md: 'var(--space-stack-lg)', lg: 'var(--space-stack-xl)' };
// Fond au repos et au survol, par fond de liste (Figma `Background`).
const FOND = {
  neutral: ['var(--surface-raised)', 'var(--action-secondary-bg-hover)'],
  grey: ['var(--surface-subtle)', 'var(--surface-subtle-hover)'],
  white: ['var(--surface-raised)', 'var(--surface-subtle)'],
  gradient: ['var(--surface-raised)', 'var(--surface-raised)']
} as const;

export interface ListRowProps {
  /** Figma `Label`. */
  title: ReactNode;
  /** Figma `Show subtitle`. */
  subtitle?: ReactNode;
  /** Visuel à gauche : un `Avatar` de la taille de la ligne (Xs, Md, Xl). */
  visual?: ReactNode;
  /** Figma `Show status` : un Badge (usage status) ou un compteur (usage navigation). */
  status?: ReactNode;
  /** Figma `Show secondary action` : un bouton icône avant le chevron. */
  secondaryAction?: ReactNode;
  /** Figma `Usage` : status (ligne cliquable avec chevron), selection (case à cocher), navigation (entrée de menu, fond arrondi). Défaut : status. */
  usage?: 'status' | 'selection' | 'navigation';
  /** Figma `Background` : le fond sur lequel la liste est posée. Gradient : ligne blanche avec ombre au survol. Défaut : neutral. */
  background?: keyof typeof FOND;
  /** Figma `Size`. Défaut : md. */
  size?: Taille;
  /** Usage selection : case cochée (`State = Selected`). */
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Usage navigation : entrée en cours (`State = Active`). */
  active?: boolean;
  /** Figma `Show action` : chevron à droite (status et navigation). Défaut : true. */
  showAction?: boolean;
  /** Figma `Show divider`. Défaut : true (sauf navigation). */
  showDivider?: boolean;
  onClick?: () => void;
  href?: string;
  className?: string;
}

/** Ligne de liste : visuel, titre, sous-titre, statut, chevron. Figma : page « 🧱 Molécules / List row », set 86:119. */
export function ListRow({ title, subtitle, visual, status, secondaryAction, usage = 'status', background = 'neutral', size = 'md', selected = false, onSelectedChange, active = false, showAction = true, showDivider, onClick, href, className }: ListRowProps) {
  const id = useId();
  const nav = usage === 'navigation';
  const choix = usage === 'selection';
  const filet = showDivider ?? !nav;
  const [repos, survol] = FOND[background];
  const fond = choix && selected ? 'var(--surface-soft-blue)' : nav ? (active ? 'var(--surface-list-row-nav-bg-active)' : 'var(--surface-list-row-nav-bg)') : repos;
  const contenu = (
    <>
      {visual}
      <span className="flex min-w-0 flex-1 flex-col text-left" style={{ gap: 'var(--space-2)' }}>
        <span className={cx(TITRE[size], 'text-text-heading')}>{title}</span>
        {subtitle != null && <span className={cx(SOUS[size], 'text-text-secondary')}>{subtitle}</span>}
      </span>
      {!choix && status}
      {secondaryAction}
      {choix ? <Choice type="checkbox" shape="round" size="md" id={id} checked={selected} onChange={(e) => onSelectedChange?.(e.target.checked)} />
        : showAction && <Icon name="chevron-right" size={20} className="shrink-0 text-text-secondary" />}
    </>
  );
  const Tag = choix ? 'label' : href ? 'a' : onClick ? 'button' : 'div';
  return (
    <div className={cx('relative font-[family-name:var(--font-family-body)]', className)}>
      <Tag {...(Tag === 'label' ? { htmlFor: id } : {})} {...(Tag === 'a' ? { href } : {})} {...(Tag === 'button' ? { type: 'button' as const, onClick } : {})} aria-current={nav && active ? 'page' : undefined}
        className={cx('group box-border flex w-full items-center border-0 text-inherit no-underline transition-[background-color,box-shadow] duration-[var(--motion-duration-fast)]', Tag !== 'div' && 'cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--border-focus)]', Tag !== 'div' && !(choix && selected) && !active && (background === 'gradient' ? 'hover:shadow-[var(--shadow-sm)]' : 'hover:[background:var(--list-row-hover)]'))}
        style={{ background: fond, borderRadius: nav ? 'var(--radius-list-row-nav)' : undefined, gap: `var(--space-control-${size}-gap)`, ['--list-row-hover' as string]: nav ? 'var(--surface-list-row-nav-bg-hover)' : survol, padding: `var(--space-control-${size}-pad-y) ${PAD_D[size]} var(--space-control-${size}-pad-y) ${PAD_G[size]}` }}>
        {contenu}
      </Tag>
      {filet && <span aria-hidden className="block bg-[color:var(--border-subtle)]" style={{ height: 'var(--size-border-1)' }} />}
    </div>
  );
}
