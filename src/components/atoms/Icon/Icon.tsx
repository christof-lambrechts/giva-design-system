import type { CSSProperties, SVGProps } from 'react';

import { ICONS, type IconName } from './icons.generated';

/** Tailles d'icône du DS : 16 (boutons Sm, badges, tableaux), 20 (boutons Md et Lg, champs, menu), 24 (listes, en-têtes). */
export type IconSize = 16 | 20 | 24;

const SIZE_VAR: Record<IconSize, string> = {
  16: 'var(--size-icon-sm)',
  20: 'var(--size-select-md)',
  24: 'var(--size-icon-md)'
};

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  /** Nom Figma sans le préfixe « icons/ » : `search`, `duotone/home-02`, `solid/mail`. */
  name: IconName;
  /** 16, 20 ou 24. Défaut : 24. */
  size?: IconSize;
  /** Nom lu par les lecteurs d'écran. Sans `label`, l'icône est décorative (aria-hidden). */
  label?: string;
}

/**
 * Icône du DS, générée depuis Figma (page « 🎨 Atomes / Icons »).
 * Sa couleur suit le texte voisin (currentColor) : la régler avec `color` ou une classe text-*.
 */
export function Icon({ name, size = 24, label, style, ...rest }: IconProps) {
  const dim = SIZE_VAR[size];
  const s: CSSProperties = { width: dim, height: dim, flexShrink: 0, display: 'inline-block', verticalAlign: 'middle', ...style };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      style={s}
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
      {...rest}
    />
  );
}
