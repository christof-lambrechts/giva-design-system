import type { HTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';
import { InsurerIcon, type InsurerIconType } from '../InsurerIcon';

// Largeurs des lignes du dessin, en part de la largeur utile (36 dans Figma) ; la troisième est la ligne « trouvée ».
const LINES = [1, 31 / 36, 1, 22 / 36, 32 / 36];

export interface ContractThumbnailProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `Insurer` : la pastille en tête de la miniature. Défaut : document. */
  insurer?: InsurerIconType;
}

/** Miniature d'un contrat : pastille de l'assureur, lignes de texte, une ligne surlignée (une réponse trouvée). Figma : composant 16837:18486. */
export function ContractThumbnail({ insurer = 'document', className, ...rest }: ContractThumbnailProps) {
  return (
    <span
      aria-hidden
      className={cx('inline-flex h-[62px] w-[var(--space-48)] shrink-0 flex-col gap-[var(--space-4)] rounded-[var(--radius-xs)] border border-solid border-border-subtle bg-surface-raised p-[var(--space-6)]', className)}
      {...rest}
    >
      <InsurerIcon type={insurer} size="var(--space-16)" label="" />
      {LINES.map((w, i) => (
        <span key={i} className="h-[var(--space-2)] rounded-full" style={{ width: `${w * 100}%`, background: i === 2 ? 'var(--feedback-info-border)' : 'var(--border-subtle)' }} />
      ))}
    </span>
  );
}
