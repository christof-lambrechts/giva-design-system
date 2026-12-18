import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';

export interface PartnerLogoProps extends HTMLAttributes<HTMLSpanElement> {
  /** Adresse du logo du partenaire (marque blanche). */
  src?: string;
  /** Nom du partenaire, lu par les lecteurs d'écran. */
  name?: string;
  /** Logo fourni en composant (SVG) plutôt qu'en image. */
  children?: ReactNode;
}

/**
 * Emplacement du logo d'un partenaire, à la hauteur du logo Giva (size/logo/h/lg). Sans logo : pastille « Logo partenaire ».
 * Figma : page « 🎨 Atomes / Logos », composant 17483:31015.
 */
export function PartnerLogo({ src, name, children, className, style, ...rest }: PartnerLogoProps) {
  const h = { height: 'var(--size-logo-h-lg)', ...style };
  if (src || children)
    return (
      <span role={name ? 'img' : undefined} aria-label={name} className={cx('inline-flex shrink-0 items-center [&>*]:h-full [&>*]:w-auto', className)} style={h} {...rest}>
        {src ? <img src={src} alt="" /> : children}
      </span>
    );
  return (
    <span className={cx('type-body-12-regular inline-flex shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-solid border-border-subtle bg-surface-subtle px-[var(--space-12)] text-text-muted', className)} style={h} {...rest}>
      Logo partenaire
    </span>
  );
}
