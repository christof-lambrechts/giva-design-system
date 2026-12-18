import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Avatar } from '../../atoms/Avatar';
import { Icon } from '../../atoms/Icon';
import { Illustration, type IllustrationType } from '../../atoms/Illustration';
import { InsurerIcon, type InsurerIconType } from '../../atoms/InsurerIcon';
import { UploadZone, type UploadZoneProps } from '../../molecules/UploadZone';

export interface ContractCardProps {
  /** Figma `Title`. */
  title: ReactNode;
  /** Figma `Subtitle` (`Show subtitle`). */
  subtitle?: ReactNode;
  /** Illustration du type de contrat. */
  illustration?: IllustrationType;
  /** Figma `Insurer` : pastille de l'assureur, à cheval sur l'illustration. */
  insurer?: InsurerIconType;
  /** Figma `State` : incomplete (dépôt et mandat) ou complete (document déposé). */
  state?: 'incomplete' | 'complete';
  /** Figma `Size` : desktop ou mobile. Défaut : desktop. */
  size?: 'desktop' | 'mobile';
  /** Figma `Link` (`Show link`) : « Où retrouver mon contrat ? ». */
  link?: ReactNode;
  onLink?: () => void;
  /** Réglages de la zone de dépôt (état, avancement, onFiles…). */
  upload?: Omit<UploadZoneProps, 'size'>;
  /** Figma `Mandate label` et `Mandate detail` (`Show mandate`). */
  mandateLabel?: ReactNode;
  mandateDetail?: ReactNode;
  onMandate?: () => void;
  /** Figma `File` : le document déposé (state complete). */
  file?: ReactNode;
  onRemoveFile?: () => void;
  className?: string;
}

/**
 * Carte d'un contrat à renseigner : déposer le document, ou donner mandat à Giva pour le récupérer.
 * Figma : page « 🧱 Organismes / Contract card », set 229:80.
 */
export function ContractCard({ title, subtitle, illustration = 'contrat', insurer, state = 'incomplete', size = 'desktop', link = 'Où retrouver mon contrat ?', onLink, upload, mandateLabel = 'Récupérez-le pour moi', mandateDetail = 'Sans engagement · en 5 min', onMandate, file, onRemoveFile, className }: ContractCardProps) {
  const d = size === 'desktop';
  const s = d ? 'md' : 'sm';
  const done = state === 'complete';
  return (
    <article
      className={cx(
        'relative box-border flex w-full flex-col rounded-[var(--radius-card)] border bg-surface-page font-[family-name:var(--font-family-body)]',
        'transition-[border-color,box-shadow,background-color] duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)] hover:bg-[color:var(--surface-contract-card-hover)] hover:shadow-ds-sm',
        done ? 'border-solid border-border-active' : 'border-dashed border-border-subtle hover:border-[color:var(--border-contract-card-hover)]',
        className
      )}
      style={{ padding: `var(--space-contract-${s}-pad)`, gap: `var(--space-contract-${s}-gap)` }}
    >
      <header className="flex items-center gap-[var(--space-16)]">
        <span className="flex shrink-0 items-end">
          <Avatar size={d ? 'xl' : 'md'} shape="rounded" tone="blue"><Illustration type={illustration} /></Avatar>
          {insurer && <InsurerIcon type={insurer} size={`var(--size-contract-brand-${s})`} style={{ marginLeft: 'var(--size-contract-overlap)' }} />}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-[var(--space-2)]">
          <h3 className={cx(d ? 'type-body-18-semibold' : 'type-body-16-semibold', 'm-0 text-text-heading')}>{title}</h3>
          {subtitle && <span className={cx(d ? 'type-body-14-regular' : 'type-body-12-regular', 'text-text-secondary')}>{subtitle}</span>}
        </span>
        {done && (
          <span role="img" aria-label="Contrat complété" className="inline-flex shrink-0 items-center justify-center self-start rounded-full bg-[color:var(--feedback-success-accent)] text-[color:var(--text-on-accent)]" style={{ width: 'var(--size-contract-check-md)', height: 'var(--size-contract-check-md)' }}>
            <Icon name="check" size={16} />
          </span>
        )}
      </header>
      {link && (
        <button type="button" onClick={onLink} className={cx(d ? 'type-body-14-regular' : 'type-body-12-regular', 'cursor-pointer self-start border-0 bg-transparent p-0 text-left text-[color:var(--text-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]')}>
          {link}
        </button>
      )}
      {done ? (
        <div className="flex items-center gap-[var(--space-12)] rounded-[var(--radius-control)] bg-surface-subtle px-[var(--space-16)] py-[var(--space-12)]">
          <Icon name="file" />
          <span className="type-body-14-regular min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-text-body">{file}</span>
          <button type="button" onClick={onRemoveFile} aria-label="Retirer le document" className="inline-flex cursor-pointer border-0 bg-transparent p-0 text-text-body hover:text-text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--border-focus)]">
            <Icon name="trash" />
          </button>
        </div>
      ) : (
        <>
          <UploadZone size={s} {...upload} />
          {mandateLabel && (!upload?.state || upload.state === 'idle' || upload.state === 'error') && (
            <>
              <div aria-hidden className="type-body-12-regular flex items-center gap-[var(--space-12)] text-text-secondary">
                <span className="h-px flex-1 bg-border-subtle" />ou<span className="h-px flex-1 bg-border-subtle" />
              </div>
              <div className="flex flex-col gap-[var(--space-6)]">
                <button type="button" onClick={onMandate} className={cx(d ? 'type-body-16-semibold' : 'type-body-14-semibold', 'w-full cursor-pointer rounded-[var(--radius-control)] border border-solid border-border-subtle bg-surface-page px-[var(--space-20)] py-[var(--space-12)] text-text-heading transition-colors duration-[var(--motion-duration-fast)] hover:border-[color:var(--border-subtle-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]')}>
                  {mandateLabel}
                </button>
                {mandateDetail && <span className={cx('type-body-12-regular text-text-secondary', !d && 'text-center')}>{mandateDetail}</span>}
              </div>
            </>
          )}
        </>
      )}
    </article>
  );
}
