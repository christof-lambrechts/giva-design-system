import { useRef, type HTMLAttributes, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { useNarrow } from '../../../lib/useNarrow';
import { Button } from '../../atoms/Button';
import { Illustration, type IllustrationType } from '../../atoms/Illustration';

export interface ActionBannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `Title` : premier temps de la phrase. */
  title: string;
  /** Figma `Keyword` : mot clé sur une pastille de la couleur de marque. */
  keyword?: string;
  /** Figma `Show keyword`. Défaut : true si `keyword` est fourni. */
  showKeyword?: boolean;
  /** Figma `Show mascot`. Défaut : true. */
  showMascot?: boolean;
  /** Mascotte exposée. Défaut : mascotte-point-haut. */
  mascot?: IllustrationType;
  /** Figma `Show halo` : halo flou de la couleur de marque sous la carte. Défaut : true. */
  showHalo?: boolean;
  /** Libellé du bouton exposé (Button Sm Black à pastille). */
  actionLabel: string;
  onAction?: () => void;
  /** Remplace le bouton par défaut (une seule action par bandeau). */
  action?: ReactNode;
  /** Figma `Size` : desktop (une ligne, bouton à droite) ou mobile (bouton en largeur pleine dessous). Passe d'office en mobile quand la colonne est étroite. */
  size?: 'desktop' | 'mobile';
}

/**
 * Bandeau d'action de l'accueil : mascotte, phrase en deux temps, un seul bouton.
 * Figma : page « 🎯 Organismes / Action banner », set 17488:153.
 */
export function ActionBanner({ title, keyword, showKeyword, showMascot = true, mascot = 'mascotte-point-haut', showHalo = true, actionLabel, onAction, action, size = 'desktop', className, ...rest }: ActionBannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Colonne étroite (sous size/savings-hero/max/md) : le bandeau passe d'office en disposition mobile.
  const narrow = useNarrow(ref, '--size-savings-hero-max-md');
  const mobile = size === 'mobile' || narrow;
  const withKeyword = (showKeyword ?? true) && !!keyword;
  const button = action ?? <Button type="black" size="sm" iconChip fullWidth={mobile} onClick={onAction}>{actionLabel}</Button>;
  const phrase = (
    <p className="type-h4 m-0 flex min-w-0 flex-1 flex-col items-start text-text-heading" style={{ gap: 'var(--space-action-banner-phrase-gap)' }}>
      <span>{title}</span>
      {withKeyword && (
        <span className="bg-[color:var(--surface-action-banner-keyword)] font-semibold text-[color:var(--text-action-banner-keyword)]" style={{ borderRadius: 'var(--radius-action-banner-keyword)', padding: 'var(--space-action-banner-keyword-pad-y) var(--space-action-banner-keyword-pad-x)' }}>{keyword}</span>
      )}
    </p>
  );
  const mascotte = showMascot && <Illustration type={mascot} size="var(--space-80)" className="shrink-0" />;
  return (
    <div ref={ref} className={cx('relative w-full font-[family-name:var(--font-family-body)]', className)} {...rest}>
      {showHalo && <span aria-hidden className="pointer-events-none absolute bottom-0 left-[20%] h-[var(--space-40)] w-[60%] translate-y-1/2 rounded-full bg-[color:var(--surface-action-banner-halo)] opacity-60 blur-[var(--space-24)]" />}
      <div
        className={cx('relative box-border flex bg-[color:var(--surface-action-banner-bg)] shadow-ds-md', mobile ? 'flex-col' : 'items-center')}
        style={{ borderRadius: 'var(--radius-action-banner)', gap: 'var(--space-action-banner-gap)', padding: 'var(--space-action-banner-pad-y) var(--space-action-banner-pad-x)' }}
      >
        {mobile ? <div className="flex items-center" style={{ gap: 'var(--space-action-banner-gap)' }}>{mascotte}{phrase}</div> : <>{mascotte}{phrase}</>}
        <div className={cx('flex', mobile ? '' : 'shrink-0 self-end')}>{button}</div>
      </div>
    </div>
  );
}
