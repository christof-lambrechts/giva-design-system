import type { HTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';
import { Icon } from '../../atoms/Icon';
import photo from './help-card.jpg';

export interface HelpCardChip {
  id: string;
  /** Figma `Chip 1` à `Chip 3`. */
  label: string;
}

export interface HelpCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onSelect'> {
  /** Figma `Title`. */
  title?: string;
  /** Figma `Description` et `Show description`. */
  description?: string;
  /** Figma `Chip 1` à `Chip 3` : raccourcis d'aide, trois au plus. */
  chips?: HelpCardChip[];
  onSelect?: (id: string) => void;
  /** Action de la pastille « support ». Sans elle, la pastille est décorative. */
  onContact?: () => void;
  /** Photo du haut de carte. Défaut : la photo du composant Figma. `null` pour la retirer. */
  image?: string | null;
  /** Figma `Size` : sm (320) · md (353) · lg (400). La carte prend la largeur de son parent. */
  size?: 'sm' | 'md' | 'lg';
}

export const HELP_CARD_CHIPS: HelpCardChip[] = [
  { id: 'document', label: 'Un document introuvable' },
  { id: 'contrat', label: 'Une question sur un contrat' },
  { id: 'parler', label: 'Parler à quelqu\u2019un' }
];

/**
 * Carte d'aide : photo, titre, et trois raccourcis vers l'équipe Giva.
 * Figma : page « 💬 Molécules / Help card », set 16452:176.
 */
export function HelpCard({ title = 'Besoin d\u2019un coup de main ?', description = 'L\u2019équipe Giva vous accompagne.', chips = HELP_CARD_CHIPS, onSelect, onContact, image = photo, size = 'lg', className, style, ...rest }: HelpCardProps) {
  const lg = size === 'lg';
  const pad = lg ? 'var(--space-20)' : 'var(--space-16)';
  const dot = lg ? 'var(--size-control-height-sm)' : 'var(--space-32)';
  const badge = <Icon name="customer-support" size={lg ? 20 : 16} />;
  const dotClass = 'inline-flex shrink-0 items-center justify-center rounded-[var(--radius-pill)] border-0 bg-action-black-bg p-0 text-[color:var(--text-on-accent)]';
  return (
    <section aria-label={title} className={cx('box-border flex w-full flex-col bg-[color:var(--color-orange-100)] font-[family-name:var(--font-family-body)]', className)} style={{ borderRadius: 'var(--radius-help-card)', gap: 'var(--space-12)', padding: pad, ...style }} {...rest}>
      {image && <img src={image} alt="" className="block w-full object-cover" style={{ aspectRatio: lg ? '9 / 4' : '12 / 5', borderRadius: 'var(--radius-help-card)' }} />}
      <div className="flex items-start justify-between" style={{ gap: 'var(--space-12)' }}>
        <div className="flex min-w-0 flex-col" style={{ gap: 'var(--space-2)' }}>
          <h2 className={cx(lg ? 'type-body-18-semibold' : 'type-body-14-semibold', 'm-0 text-text-heading')}>{title}</h2>
          {description && <p className={cx(lg ? 'type-body-14-regular' : 'type-body-12-regular', 'm-0 text-text-secondary')}>{description}</p>}
        </div>
        {onContact
          ? <button type="button" aria-label="Contacter l'équipe Giva" onClick={onContact} className={cx(dotClass, 'cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]')} style={{ width: dot, height: dot }}>{badge}</button>
          : <span aria-hidden className={dotClass} style={{ width: dot, height: dot }}>{badge}</span>}
      </div>
      {chips.length > 0 && (
        <ul className="m-0 flex list-none flex-wrap p-0" style={{ gap: 'var(--space-8)' }}>
          {chips.slice(0, 3).map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => onSelect?.(c.id)} className={cx(lg ? 'type-body-14-semibold' : 'type-body-12-semibold', 'cursor-pointer rounded-[var(--radius-pill)] border-0 bg-surface-raised px-[var(--space-12)] py-[var(--space-8)] text-text-heading transition-colors duration-[var(--motion-duration-fast)] hover:bg-surface-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]')}>{c.label}</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
