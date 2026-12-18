import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Badge } from '../../atoms/Badge';
import { Icon } from '../../atoms/Icon';

export interface ContractCardCompactProps {
  /** Figma `Title`. */
  title: ReactNode;
  /** Figma `Subtitle` (`Show subtitle`). */
  subtitle?: ReactNode;
  /** Figma `State` : incomplete (pointillé, « À compléter ») ou complete (« Complété »). */
  state?: 'incomplete' | 'complete';
  /** Figma `Selected` : la carte ouverte dans la colonne de détail. */
  selected?: boolean;
  /** Figma `Saving` (`Show saving`), sur un contrat complété : « ≈ 120 €/an ». */
  saving?: ReactNode;
  /** Figma `Show footer`. Défaut : true. */
  showFooter?: boolean;
  /** Figma `Size` : desktop ou mobile (marge intérieure). Défaut : desktop. */
  size?: 'desktop' | 'mobile';
  /** Visuel à droite du titre : `InsurerIcon`, ou `Avatar` avec une illustration. */
  visual?: ReactNode;
  /** Libellé du lien d'un contrat à compléter. Défaut : « Compléter ». */
  actionLabel?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Carte compacte d'un contrat, pour les listes et la grille de l'accueil. Toute la carte est cliquable.
 * Survol : contour plus marqué, ombre, fond blanc, montée de 2 ; focus : anneau de 2 (le pointillé reste).
 * Figma : page « 🧱 Organismes / Contract card compact », set 394:598.
 */
export function ContractCardCompact({ title, subtitle, state = 'incomplete', selected = false, saving, showFooter = true, size = 'desktop', visual, actionLabel = 'Compléter', href, onClick, className }: ContractCardCompactProps) {
  const done = state === 'complete';
  const s = size === 'desktop' ? 'md' : 'sm';
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      {...(href ? { href } : { type: 'button' as const })}
      onClick={onClick}
      aria-current={selected ? 'true' : undefined}
      className={cx(
        'box-border flex w-full cursor-pointer flex-col rounded-[var(--radius-card)] border text-left no-underline outline-none font-[family-name:var(--font-family-body)]',
        'transition-[border-color,box-shadow,background-color,transform] duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)]',
        'hover:shadow-ds-sm motion-safe:hover:-translate-y-[var(--motion-lift-hover)]',
        'focus-visible:shadow-[0_0_0_var(--size-contract-card-focus-ring)_var(--border-contract-card-focus)]',
        done ? 'border-solid' : 'border-dashed',
        selected
          ? 'border-border-active bg-surface-soft-blue'
          : cx(done ? 'bg-surface-raised' : 'bg-surface-page', 'border-border-subtle hover:border-[color:var(--border-contract-card-hover)] hover:bg-[color:var(--surface-contract-card-hover)]'),
        className
      )}
      style={{ padding: `var(--space-contract-mini-${s}-pad)`, gap: 'var(--space-12)' }}
    >
      <span className="flex w-full items-center" style={{ gap: 'var(--space-contract-mini-md-gap)' }}>
        <span className="flex min-w-0 flex-1 flex-col gap-[var(--space-2)]">
          <span className="type-body-16-semibold text-text-heading">{title}</span>
          {subtitle && <span className="type-body-12-regular text-text-secondary">{subtitle}</span>}
        </span>
        {visual}
      </span>
      {showFooter && (
        <span className="flex w-full items-center justify-between gap-[var(--space-8)]">
          <Badge size="sm" status={done ? 'success' : 'neutral'} appearance="soft" showDot={false}>{done ? 'Complété' : 'À compléter'}</Badge>
          {done ? (
            saving && <span className="type-body-14-semibold text-[color:var(--feedback-success-text)]">{saving}</span>
          ) : (
            <span className="type-body-14-semibold inline-flex items-center text-[color:var(--text-link)]" style={{ gap: 'var(--space-contract-card-compact-link-gap)' }}>
              {actionLabel}
              <Icon name="chevron-right" size={16} />
            </span>
          )}
        </span>
      )}
    </Tag>
  );
}
