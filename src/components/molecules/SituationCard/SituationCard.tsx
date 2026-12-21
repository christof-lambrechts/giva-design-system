import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Avatar } from '../../atoms/Avatar';
import { Badge } from '../../atoms/Badge';
import { Button } from '../../atoms/Button';
import { Icon } from '../../atoms/Icon';
import { DetailList, type DetailListItem } from '../DetailList';

type Size = 'sm' | 'md' | 'lg';

export interface SituationCardProps {
  /** Figma `Type` : person (icône user) ou company (icône building). */
  type?: 'person' | 'company';
  /** Figma `Name`. */
  name: string;
  /** Rôle ou forme juridique, en Badge (« Vous », « Conjointe », « SASU »). */
  role?: ReactNode;
  /** Figma `Show details` : une ou deux lignes (« Date de naissance », « SIRET »). */
  details?: DetailListItem[];
  /** Figma `Contracts label` et `Show contracts link`. */
  contractsLabel?: string;
  /** Figma `Show status` : badge « À compléter » dans le coin. */
  status?: ReactNode;
  /** Figma `Show complete action` : bouton « Compléter la fiche ». */
  completeLabel?: string;
  onComplete?: () => void;
  /** Figma `State = Selected` : la carte dont le détail est ouvert. */
  selected?: boolean;
  onClick?: () => void;
  /** Figma `Size`. Défaut : md. */
  size?: Size;
  className?: string;
}

const FOCUS = 'outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]';
const NAME: Record<Size, string> = { sm: 'type-h6', md: 'type-h5', lg: 'type-h4' };
const AVATAR = { sm: 'sm', md: 'md', lg: 'lg' } as const;

/**
 * Carte de « Ma situation » : une personne du foyer ou une entreprise. Le clic ouvre son détail dans un Drawer.
 * Figma : page « 🧱 Molécules / Situation card », set 17345:441.
 */
export function SituationCard({ type = 'person', name, role, details, contractsLabel, status, completeLabel, onComplete, selected = false, onClick, size = 'md', className }: SituationCardProps) {
  const footer = contractsLabel || completeLabel;
  return (
    <article
      className={cx(
        'relative box-border flex w-full flex-col border border-solid bg-[color:var(--surface-situation-card)] font-[family-name:var(--font-family-body)] transition-[border-color,background-color,box-shadow] duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)]',
        selected
          ? 'border-[color:var(--border-situation-card-selected)] shadow-[inset_0_0_0_var(--size-border-1)_var(--border-situation-card-selected)]'
          : 'border-[color:var(--border-situation-card)] hover:border-[color:var(--border-subtle-strong)] hover:bg-surface-subtle',
        className
      )}
      style={{ borderRadius: 'var(--radius-situation-card)', gap: `var(--space-situation-card-${size}-gap)`, padding: `var(--space-situation-card-${size}-pad)` }}
    >
      <div className="flex items-center" style={{ gap: 'var(--space-situation-card-header-gap)' }}>
        <Avatar type="icon" size={AVATAR[size]} tone="blue" shape="rounded" icon={type === 'company' ? 'building' : 'user'} />
        <div className="flex min-w-0 flex-1 flex-col items-start" style={{ gap: 'var(--space-situation-card-identity-gap)' }}>
          <h3 className={cx(NAME[size], 'm-0 w-full overflow-hidden text-ellipsis whitespace-nowrap text-text-heading')}>
            {/* Le bouton couvre toute la carte : un seul arrêt de tabulation pour l'ouvrir. */}
            <button type="button" aria-pressed={selected} onClick={onClick} className={cx('cursor-pointer border-0 bg-transparent p-0 text-left text-inherit [font:inherit] [text-transform:inherit] after:absolute after:inset-0 after:rounded-[var(--radius-situation-card)] after:content-[""]', FOCUS, 'focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[color:var(--border-focus)]')}>{name}</button>
          </h3>
          {role != null && <Badge size="sm" status="neutral" appearance="soft" showDot={false}>{role}</Badge>}
        </div>
        {status != null && <span className="self-start"><Badge size="sm" status="todo" appearance="solid" showDot={false}>{status}</Badge></span>}
      </div>
      {details && details.length > 0 && <DetailList size="sm" items={details} />}
      {footer && (
        <div className="flex flex-wrap items-center justify-between border-0 border-t border-solid border-border-subtle" style={{ gap: 'var(--space-stack-sm)', paddingTop: 'var(--space-situation-card-footer-pad)' }}>
          {contractsLabel && (
            <span className="type-body-14-semibold inline-flex items-center text-[color:var(--text-link)]" style={{ gap: 'var(--space-situation-card-link-gap)' }}>
              {contractsLabel}
              <Icon name="chevron-right" size={16} />
            </span>
          )}
          {completeLabel && <span className="relative"><Button size="sm" onClick={onComplete}>{completeLabel}</Button></span>}
        </div>
      )}
    </article>
  );
}

export interface SituationCardAddProps {
  /** Figma `Add label` (toujours lu par les lecteurs d'écran ; affiché si `showLabel`). */
  label: string;
  /** Figma `Show add label`. */
  showLabel?: boolean;
  /** Figma `Add description` et `Show add description`. */
  description?: string;
  onClick?: () => void;
  size?: Size;
  className?: string;
}

/** Figma `Style = Add` : carte en pointillé pour ajouter une personne ou une entreprise. */
export function SituationCardAdd({ label, showLabel = false, description, onClick, size = 'md', className }: SituationCardAddProps) {
  return (
    <button
      type="button"
      aria-label={showLabel ? undefined : label}
      onClick={onClick}
      className={cx('box-border flex h-full w-full cursor-pointer flex-col items-center justify-center border border-dashed border-[color:var(--border-situation-card-add)] bg-[color:var(--surface-situation-card-add)] font-[family-name:var(--font-family-body)] transition-colors duration-[var(--motion-duration-fast)] hover:border-[color:var(--border-active)]', FOCUS, className)}
      style={{ borderRadius: 'var(--radius-situation-card)', gap: `var(--space-situation-card-${size}-gap)`, padding: `var(--space-situation-card-${size}-pad)` }}
    >
      <span aria-hidden className="inline-flex items-center justify-center rounded-[var(--radius-control)] bg-action-primary-bg text-action-primary-fg" style={{ width: 'var(--size-control-height-sm)', height: 'var(--size-control-height-sm)' }}><Icon name="plus" size={20} /></span>
      {showLabel && (
        <span className="flex flex-col text-center" style={{ gap: 'var(--space-situation-card-add-text-gap)' }}>
          <span className="type-body-16-semibold text-text-heading">{label}</span>
          {description && <span className="type-body-14-regular text-text-secondary">{description}</span>}
        </span>
      )}
    </button>
  );
}
