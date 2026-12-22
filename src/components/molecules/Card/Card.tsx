import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../../atoms/Icon';
import { IconButton } from '../../atoms/IconButton';

type Taille = 'sm' | 'md' | 'lg';
const PAD = { sm: 'var(--space-stack-md)', md: 'var(--space-stack-lg)', lg: 'var(--space-stack-xl)' };
const GAP = { sm: 'var(--space-stack-xs)', md: 'var(--space-stack-sm)', lg: 'var(--space-stack-md)' };
const TITRE = { sm: 'type-h6', md: 'type-h5', lg: 'type-h4' };
const CORPS = { sm: 'type-body-12-regular', md: 'type-body-14-regular', lg: 'type-body-16-regular' };
const FOND = { accent: 'var(--surface-soft-blue)', neutral: 'var(--surface-raised)', outline: 'var(--surface-raised)', plain: 'var(--surface-card-plain)', add: 'var(--surface-subtle)' };

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `Style` : accent (bleu doux), neutral (blanc), outline (blanc et filet), plain (gris doux), add (pointillé, ajouter un élément). Défaut : neutral. */
  variant?: 'accent' | 'neutral' | 'outline' | 'plain' | 'add';
  /** Figma `Size`. Défaut : md. */
  size?: Taille;
  /** Figma `Title`. */
  title?: ReactNode;
  /** Figma `Body`, ou tout contenu de la carte. */
  children?: ReactNode;
  /** Figma `Show visual` et `Visual icon` : icône devant le titre. */
  icon?: IconName;
  /** Figma `Show tag` : un Tag à droite du titre. */
  tag?: ReactNode;
  /** Figma `Show footer` : les boutons du pied (Secondary puis Primary, même taille que la carte). */
  footer?: ReactNode;
  /** Style add : Figma `Add label` et `Show add label`. */
  addLabel?: ReactNode;
  /** Style add : Figma `Add description` et `Show add description`. */
  addDescription?: ReactNode;
  /** Style add : action du bouton « + ». */
  onAdd?: () => void;
}

/** Carte générique : un titre, un texte, des actions. Figma : page « 🧱 Molécules / Card », set 88:173. */
export function Card({ variant = 'neutral', size = 'md', title, children, icon, tag, footer, addLabel, addDescription, onAdd, className, style, ...rest }: CardProps) {
  const add = variant === 'add';
  const filet = variant === 'outline' || add;
  return (
    <div className={cx('box-border flex flex-col font-[family-name:var(--font-family-body)]', filet && 'border border-solid border-[color:var(--border-subtle)]', add && 'items-center justify-center border-dashed text-center', className)}
      style={{ background: FOND[variant], borderRadius: 'var(--radius-card)', gap: GAP[size], padding: PAD[size], ...style }} {...rest}>
      {add ? (
        <>
          <IconButton icon="plus" size={size} label={typeof addLabel === 'string' ? addLabel : 'Ajouter'} onClick={onAdd} />
          {addLabel != null && <span className={cx(size === 'sm' ? 'type-body-14-semibold' : 'type-body-16-semibold', 'text-text-heading')}>{addLabel}</span>}
          {addDescription != null && <span className={cx(CORPS[size], 'text-text-secondary')}>{addDescription}</span>}
          {children}
        </>
      ) : (
        <>
          {(title != null || icon || tag) && (
            <div className="flex items-center" style={{ gap: `var(--space-control-${size}-gap)` }}>
              {icon && <Icon name={icon} size={size === 'sm' ? 20 : 24} className="shrink-0 text-text-heading" />}
              {title != null && <h3 className={cx(TITRE[size], 'm-0 min-w-0 flex-1 text-text-heading')}>{title}</h3>}
              {tag}
            </div>
          )}
          {children != null && <div className={cx(CORPS[size], 'text-text-secondary')}>{children}</div>}
          {footer != null && <div className="flex flex-wrap items-center" style={{ gap: `var(--space-control-${size}-gap)`, paddingTop: GAP[size] }}>{footer}</div>}
        </>
      )}
    </div>
  );
}
