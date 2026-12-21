import type { CSSProperties } from 'react';

export type FlagCountry = 'fr' | 'be' | 'ch' | 'lu';
const NAMES: Record<FlagCountry, string> = { fr: 'France', be: 'Belgique', ch: 'Suisse', lu: 'Luxembourg' };
// Couleurs officielles des drapeaux : des valeurs fixes, comme les logos d'assureurs, hors jetons.
const DRAW: Record<FlagCountry, string> = {
  fr: '<rect width="8" height="16" fill="#000091"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#E1000F"/>',
  be: '<rect width="8" height="16" fill="#000"/><rect x="8" width="8" height="16" fill="#FDDA24"/><rect x="16" width="8" height="16" fill="#EF3340"/>',
  lu: '<rect width="24" height="5.34" fill="#EA141D"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.66" width="24" height="5.34" fill="#51ADDA"/>',
  ch: '<rect width="24" height="16" fill="#DA291C"/><rect x="10.5" y="3" width="3" height="10" fill="#fff"/><rect x="7" y="6.5" width="10" height="3" fill="#fff"/>'
};

export interface FlagProps {
  /** Pays (Figma : composants `flag/fr`, `flag/be`…). */
  country: FlagCountry;
  /** Largeur en pixels ou jeton CSS ; la hauteur suit (rapport 3 : 2). Défaut : 24. */
  size?: number | string;
  /** Décoratif par défaut (le pays est dit par le texte voisin). `true` : le nom du pays est lu. */
  labelled?: boolean;
  style?: CSSProperties;
}

/** Drapeau d'un pays, pour l'indicatif d'un téléphone. Famille d'assets à part des icônes : il ne se recolore pas. */
export function Flag({ country, size = 24, labelled = false, style }: FlagProps) {
  return (
    <svg viewBox="0 0 24 16" role={labelled ? 'img' : undefined} aria-label={labelled ? NAMES[country] : undefined} aria-hidden={labelled ? undefined : true} focusable="false"
      style={{ borderRadius: 'var(--space-2)', boxShadow: '0 0 0 var(--size-border-1) var(--border-subtle)', display: 'inline-block', flexShrink: 0, height: 'auto', width: size, ...style }}
      dangerouslySetInnerHTML={{ __html: DRAW[country] }} />
  );
}
export const FLAG_NAMES = NAMES;
