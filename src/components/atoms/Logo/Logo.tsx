import type { CSSProperties, SVGProps } from 'react';

import { LOGO, LOGO_VIEWBOX } from './logo.generated';

export type LogoSize = 'sm' | 'md' | 'lg';

export interface LogoProps extends SVGProps<SVGSVGElement> {
  /** Hauteur sur les jetons size/logo/h : sm (20) · md (24) · lg (28). La largeur suit (rapport 2,55 : 1). Défaut : md. */
  size?: LogoSize;
  /** Nom lu par les lecteurs d'écran. Défaut : « Giva ». Passer une chaîne vide pour un logo décoratif. */
  label?: string;
}

/** Logo Giva complet (symbole et mot). Figma : page « 🎨 Atomes / Logos », composant 244:2511. Couleur : celle du texte (text/heading par défaut). */
export function Logo({ size = 'md', label = 'Giva', style, ...rest }: LogoProps) {
  const s: CSSProperties = { height: `var(--size-logo-h-${size})`, width: 'auto', flexShrink: 0, display: 'inline-block', color: 'var(--text-heading)', ...style };
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
      style={s}
      dangerouslySetInnerHTML={{ __html: LOGO }}
      {...rest}
    />
  );
}
