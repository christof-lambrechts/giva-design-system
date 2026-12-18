import { forwardRef, type ButtonHTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';
import { Icon } from '../../atoms/Icon';
import { Marker } from '../../atoms/Marker';

export interface SpaceSwitcherProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma `Name` : prénom de la personne. */
  name: string;
  /** Figma `Space` : personal (« Perso ») ou business (« Pro »). */
  space?: 'personal' | 'business';
  /** Réduit à l'avatar seul (menu réduit). */
  compact?: boolean;
  /** Figma `Size` : md (menu) ou sm (en-tête mobile). Défaut : md. */
  size?: 'sm' | 'md';
}

/**
 * Sélecteur d'espace (personnel ou professionnel), style Floating Md : bloc blanc flottant.
 * En md, la marge est la même sur les quatre côtés (12 autour de l'avatar, hauteur 56 comme une entrée du menu) : écart avec Figma (52 de haut).
 * Figma : page « 🧭 Molécules / Space switcher », set 16469:599.
 */
export const SpaceSwitcher = forwardRef<HTMLButtonElement, SpaceSwitcherProps>(function SpaceSwitcher({ name, space = 'personal', compact = false, size = 'md', className, ...rest }, ref) {
  const pro = space === 'business';
  const label = `Espace ${pro ? 'professionnel' : 'personnel'} de ${name}. Changer d'espace`;
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      title={compact ? label : undefined}
      className={cx(
        'inline-flex cursor-pointer items-center gap-[var(--space-12)] rounded-[var(--radius-card)] border-0 bg-surface-raised shadow-ds-sm outline-none transition-shadow duration-[var(--motion-duration-fast)] hover:shadow-ds-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]',
        compact ? 'justify-center' : size === 'md' ? 'w-full' : '',
        className
      )}
      style={{ padding: size === 'md' ? 'var(--space-space-switcher-md-pad-x)' : 'var(--space-space-switcher-sm-pad-y) var(--space-space-switcher-sm-pad-x)' }}
      {...rest}
    >
      <span className={cx('inline-flex shrink-0 items-center justify-center', pro ? 'bg-surface-inverse text-[color:var(--surface-accent-peach)]' : 'bg-action-primary-bg text-[color:var(--text-on-accent)]')} style={{ width: 'var(--size-avatar-dim-xs)', height: 'var(--size-avatar-dim-xs)', borderRadius: 'var(--radius-avatar-rounded-md)' }}>
        <Icon name="giva" style={{ width: 'var(--size-avatar-glyphe-xs)', height: 'var(--size-avatar-glyphe-xs)' }} />
      </span>
      {!compact && (
        <>
          <span className="flex min-w-0 flex-1 items-center" style={{ gap: 'var(--space-space-switcher-md-text-gap)' }}>
            <span className="type-h5 min-w-0 flex-1 overflow-hidden text-left text-ellipsis whitespace-nowrap text-text-heading">{name}</span>
            <Marker size="xxs" tone={pro ? 'neutral' : 'blue'} showDot={false}>{pro ? 'Pro' : 'Perso'}</Marker>
          </span>
          <Icon name="chevron-down" size={16} className="shrink-0 text-text-heading" />
        </>
      )}
    </button>
  );
});
