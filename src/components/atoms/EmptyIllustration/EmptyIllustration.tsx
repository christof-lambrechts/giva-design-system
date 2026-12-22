import type { SVGProps } from 'react';

import { EMPTY_ILLUSTRATIONS } from './empty.generated';

export type EmptyIllustrationType = keyof typeof EMPTY_ILLUSTRATIONS;
const COULEUR = { I: 'var(--illustration-ink)', P: 'var(--illustration-paper)', A: 'var(--illustration-empty-accent)' } as const;

export interface EmptyIllustrationProps extends Omit<SVGProps<SVGSVGElement>, 'type'> {
  /** Figma `Type` : fil, documents, taches, notifications, recherche, agenda. */
  type: EmptyIllustrationType;
  /** Côté en pixels. Défaut : 64 (taille du dessin). */
  size?: number;
  /** Nom lu par les lecteurs d'écran. Sans nom, l'illustration est décorative. */
  label?: string;
}

/**
 * Petite illustration d'un état vide (fil sans message, aucun document, aucune tâche…). Trait `illustration/ink`, papier `illustration/paper`, accent `illustration/empty/accent` : elle bascule seule en sombre.
 * Figma : page « 🎨 Atomes / Empty illustration », set 17618:126.
 */
export function EmptyIllustration({ type, size = 64, label, ...rest }: EmptyIllustrationProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} {...rest}>
      {EMPTY_ILLUSTRATIONS[type].map(([d, c], i) => <path key={i} d={d} fill={COULEUR[c as keyof typeof COULEUR]} />)}
    </svg>
  );
}
