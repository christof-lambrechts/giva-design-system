import { Fragment, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../../atoms/Icon';

export interface ButtonGroupItem {
  id: string;
  /** Figma `Label`. Toujours fourni : sert de nom accessible quand seule l'icône est visible. */
  label: string;
  /** Figma `Icon`. */
  icon?: IconName;
  /** Figma `Content` de l'élément : label, icon, icon-and-label. Défaut : selon icône et `iconOnly`. */
  iconOnly?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export interface ButtonGroupProps {
  items: ButtonGroupItem[];
  /** Figma `Content = Label and more` : un dernier bouton « Plus d'options » (trois points). */
  onMore?: () => void;
  moreLabel?: string;
  /** Figma `Orientation`. Défaut : horizontal. */
  orientation?: 'horizontal' | 'vertical';
  /** Figma `Size`. Md : boutons de 40, Sm : de 32. Défaut : md. */
  size?: 'sm' | 'md';
  /** Nom du groupe, lu par les lecteurs d'écran. */
  label: string;
  className?: string;
}

/**
 * Barre d'actions groupées dans un même cadre, séparées par des filets (signaler, archiver, plus d'options).
 * Figma : page « 🎯 Molécules / Button group », sets 16872:250 (groupe) et 16872:57 (élément).
 */
export function ButtonGroup({ items, onMore, moreLabel = 'Plus d’options', orientation = 'horizontal', size = 'md', label, className }: ButtonGroupProps) {
  const h = orientation === 'horizontal';
  const haut = size === 'md' ? 'var(--size-control-height-sm)' : 'var(--size-control-height-xs)';
  const tous: (ButtonGroupItem & { plus?: boolean })[] = onMore ? [...items, { id: '__plus', label: moreLabel, icon: 'more' as IconName, iconOnly: true, onClick: onMore, plus: true }] : items;
  return (
    <div role="group" aria-label={label} className={cx('box-border inline-flex overflow-hidden border border-solid border-[color:var(--border-subtle)] bg-surface-raised font-[family-name:var(--font-family-body)]', h ? 'flex-row items-stretch' : 'flex-col', className)}
      style={{ borderRadius: h ? 'var(--radius-control)' : 'var(--radius-card)' }}>
      {tous.map((it, i) => {
        const seul = it.iconOnly && it.icon;
        return (
          <Fragment key={it.id}>
            {i > 0 && <span aria-hidden className="shrink-0 bg-[color:var(--border-subtle)]" style={h ? { width: 'var(--size-border-1)' } : { height: 'var(--size-border-1)', margin: '0 var(--space-divider-gap-sm)' }} />}
            <button type="button" disabled={it.disabled} onClick={it.onClick} aria-label={seul ? it.label : undefined} title={seul ? it.label : undefined}
              className={cx(size === 'md' ? 'type-body-14-medium' : 'type-body-12-medium', 'box-border inline-flex cursor-pointer items-center border-0 bg-transparent text-text-body transition-colors duration-[var(--motion-duration-fast)] hover:bg-[color:var(--surface-subtle-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--border-focus)] disabled:cursor-not-allowed disabled:text-text-disabled disabled:hover:bg-transparent', seul ? 'justify-center' : h ? 'justify-center' : 'justify-start')}
              style={{ gap: 'var(--space-stack-xs)', height: haut, minWidth: seul ? haut : undefined, padding: seul ? 0 : `0 var(--space-button-group-text-pad) 0 ${it.icon ? 'var(--space-stack-sm)' : 'var(--space-button-group-text-pad)'}` }}>
              {it.icon && <Icon name={it.icon} size={16} className="shrink-0" />}
              {!seul && <span className="whitespace-nowrap">{it.label}</span>}
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}
