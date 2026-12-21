import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Button } from '../../atoms/Button';
import { Illustration, type IllustrationType } from '../../atoms/Illustration';
import { InsurerIcon, type InsurerIconType } from '../../atoms/InsurerIcon';

export interface DepositCardProps {
  /** Figma `Title`. Défaut : « Gagnez du temps ». */
  title?: string;
  /** Figma `Text` : le bénéfice chiffré. */
  text: ReactNode;
  /** Assureur montré sur la miniature du contrat. */
  insurer?: InsurerIconType;
  /** Essai : une illustration de marque (« depot », « contrat ») à la place de la miniature du contrat. */
  illustration?: IllustrationType;
  /** Figma : bouton Primary. `secondary` quand la carte accompagne une autre action principale. */
  actionType?: 'primary' | 'secondary';
  /** Libellé du bouton. Défaut : « Déposer mon contrat ». */
  actionLabel?: string;
  onDeposit?: () => void;
  /** Figma `Layout` : stacked (colonne étroite) ou inline (sur une ligne). Défaut : stacked. */
  layout?: 'stacked' | 'inline';
  className?: string;
}

const TRAITS = ['var(--border-subtle)', 'var(--border-subtle)', 'var(--feedback-info-border)', 'var(--border-subtle)', 'var(--border-subtle)'];
const LARGEURS = ['100%', '85%', '100%', '60%', '90%'];

/**
 * Carte qui invite à déposer son contrat pour préremplir le questionnaire. Le contour en pointillé rappelle une zone de dépôt.
 * Figma : page « Molécules / Deposit card », set 16837:18544.
 */
export function DepositCard({ title = 'Gagnez du temps', text, insurer = 'document', illustration, actionType = 'primary', actionLabel = 'Déposer mon contrat', onDeposit, layout = 'stacked', className }: DepositCardProps) {
  const inline = layout === 'inline';
  const miniature = illustration ? <Illustration type={illustration} size="var(--space-64)" className="shrink-0" /> : (
    <span aria-hidden className="box-border flex shrink-0 -rotate-3 flex-col border border-solid border-border-subtle bg-surface-raised shadow-ds-sm" style={{ borderRadius: 'var(--radius-xs)', gap: 'var(--space-4)', padding: 'var(--space-8)', width: 'var(--space-48)' }}>
      <InsurerIcon type={insurer} border={false} size="var(--space-16)" />
      {TRAITS.map((c, i) => <span key={i} className="rounded-full" style={{ background: c, height: 'var(--space-2)', width: LARGEURS[i] }} />)}
    </span>
  );
  const textes = (
    <span className="flex min-w-0 flex-1 flex-col" style={{ gap: 'var(--space-stack-xs)' }}>
      <span className="type-body-14-semibold text-text-heading">{title}</span>
      <span className="type-body-12-regular text-text-secondary">{text}</span>
    </span>
  );
  const bouton = <Button type={actionType} size="sm" leadingIcon="upload" fullWidth={!inline} onClick={onDeposit}>{actionLabel}</Button>;
  return (
    <div className={cx('box-border flex w-full border border-dashed border-feedback-info-border bg-surface-soft-blue font-[family-name:var(--font-family-body)]', inline ? 'items-center' : 'flex-col', className)} style={{ borderRadius: 'var(--radius-card)', gap: 'var(--space-stack-md)', padding: 'var(--space-stack-md)' }}>
      {inline ? <>{miniature}{textes}<span className="shrink-0">{bouton}</span></> : <><span className="flex items-start" style={{ gap: 'var(--space-stack-sm)' }}>{miniature}{textes}</span>{bouton}</>}
    </div>
  );
}
