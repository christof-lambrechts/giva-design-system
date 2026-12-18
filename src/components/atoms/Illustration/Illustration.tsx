import type { CSSProperties, SVGProps } from 'react';

import { ILLUSTRATIONS, type IllustrationType } from './illustrations.generated';

export interface IllustrationProps extends Omit<SVGProps<SVGSVGElement>, 'type'> {
  /** Figma `Type` : le sujet (`voiture`, `habitation`, `foyer-femme`, `depot`…). */
  type: IllustrationType;
  /** Côté en pixels, ou toute longueur CSS. Défaut : 64 (taille du dessin). Dans un Avatar, la taille vient de l'Avatar. */
  size?: number | string;
  /** Nom lu par les lecteurs d'écran. Sans `label`, l'illustration est décorative. */
  label?: string;
}

/**
 * Illustration de marque, générée depuis Figma (page « 🎨 Atomes / Illustrations », set 16705:5213).
 * Trait en illustration/ink, aplats en illustration/paper.
 */
export function Illustration({ type, size = 64, label, style, ...rest }: IllustrationProps) {
  const s: CSSProperties = { width: size, height: size, flexShrink: 0, display: 'inline-block', verticalAlign: 'middle', ...style };
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      style={s}
      dangerouslySetInnerHTML={{ __html: ILLUSTRATIONS[type] }}
      {...rest}
    />
  );
}
