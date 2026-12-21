import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../../atoms/Icon';

export interface HelpPanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `Title` (« Où trouver cette information ? »). */
  title: ReactNode;
  /** Figma `Text`. */
  children: ReactNode;
  /** Figma `Show close`. */
  onClose?: () => void;
  /** Figma `Show actions` : un bouton Secondary, et au besoin un Tertiary. */
  actions?: ReactNode;
  icon?: IconName;
  /** Figma `Size` : desktop (encart de 240 dans la colonne d'aide) ou mobile (feuille en bas d'écran, avec poignée). */
  size?: 'desktop' | 'mobile';
}

/** Aide d'une question. Figma : page « 💬 Molécules / Help panel », set 17043:349. Le composant ne se place pas lui-même : colonne d'aide sur ordinateur, feuille sur mobile. */
export function HelpPanel({ title, children, onClose, actions, icon = 'search', size = 'desktop', className, style, ...rest }: HelpPanelProps) {
  const d = size === 'desktop';
  const dim = d ? 16 : 20;
  return (
    <aside className={cx('box-border flex flex-col bg-accent-marque-bg font-[family-name:var(--font-family-body)]', !d && 'shadow-ds-lg', className)}
      style={{ borderRadius: d ? 'var(--radius-help-desktop)' : 'var(--radius-help-mobile) var(--radius-help-mobile) 0 0', gap: `var(--space-help-${size}-gap)`, padding: d ? 'var(--space-help-desktop-pad)' : 'var(--space-12) var(--space-help-mobile-pad) var(--space-help-mobile-pad)', width: d ? 'var(--size-help-width-desktop)' : '100%', ...style }} {...rest}>
      {!d && <span aria-hidden className="self-center bg-[color:var(--border-subtle-blue)]" style={{ borderRadius: 'var(--radius-pill)', height: 'var(--space-4)', width: 'var(--space-40)' }} />}
      <div className="flex items-start text-accent-marque-text" style={{ gap: 'var(--space-8)' }}>
        <Icon name={icon} className="shrink-0" style={{ width: dim, height: dim, marginTop: 'var(--space-2)' }} />
        <p className={cx(d ? 'type-body-14-semibold' : 'type-body-16-semibold', 'm-0 min-w-0 flex-1')}>{title}</p>
        {onClose && <button type="button" aria-label="Fermer l'aide" onClick={onClose} className="inline-flex shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-inherit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]" style={{ borderRadius: 'var(--radius-pill)', marginTop: 'var(--space-2)' }}><Icon name="close" style={{ width: dim, height: dim }} /></button>}
      </div>
      <div className="type-body-14-regular m-0 text-text-body">{children}</div>
      {actions != null && <div className="flex flex-col items-stretch" style={{ gap: 'var(--space-8)', paddingTop: 'var(--space-4)' }}>{actions}</div>}
    </aside>
  );
}
