import type { CSSProperties, HTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';
import { INSURER_GLYPHS, INSURER_IMAGES, type InsurerIconType } from './insurers.generated';

const NAMES: Record<InsurerIconType, string> = {
  allianz: 'Allianz',
  axa: 'AXA',
  mma: 'MMA',
  'swiss-life': 'Swiss Life',
  document: 'Document',
  folder: 'Dossier',
  user: 'Personne',
  entreprise: 'Entreprise',
  giva: 'Giva',
  nothing: 'Inconnu'
};

export interface InsurerIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `Type` : un assureur (allianz, axa, mma, swiss-life), une nature (document, folder, user, entreprise), giva, ou nothing (inconnu). */
  type: InsurerIconType;
  /** Figma `Border` : filet border/subtle autour de la pastille. Défaut : true (on). */
  border?: boolean;
  /** Diamètre en pixels ou longueur CSS. Défaut : 40 (taille du dessin). */
  size?: number | string;
  /** Nom lu par les lecteurs d'écran. Défaut : le nom de l'assureur. Chaîne vide : décoratif. */
  label?: string;
}

/** Pastille d'identité ronde : logo d'assureur ou pictogramme de nature. Figma : page « 🎨 Atomes / Logos », set 195:1054. */
export function InsurerIcon({ type, border = true, size = 40, label, className, style, ...rest }: InsurerIconProps) {
  const name = label ?? NAMES[type];
  const s: CSSProperties = { width: size, height: size, ...style };
  const image = (INSURER_IMAGES as Record<string, string>)[type];
  return (
    <span
      role={name ? 'img' : undefined}
      aria-label={name || undefined}
      aria-hidden={name ? undefined : true}
      className={cx('relative inline-flex shrink-0 overflow-hidden rounded-[var(--radius-pill)] bg-surface-subtle', className)}
      style={s}
      {...rest}
    >
      {image ? (
        <img src={image} alt="" className="h-full w-full object-cover" />
      ) : (
        <svg viewBox="0 0 40 40" fill="none" className="h-full w-full" aria-hidden dangerouslySetInnerHTML={{ __html: (INSURER_GLYPHS as Record<string, string>)[type] }} />
      )}
      {border && <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[var(--radius-pill)] border border-solid border-border-subtle" />}
    </span>
  );
}
