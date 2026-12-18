import { forwardRef, type HTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `Orientation` : sens du défilement. Défaut : vertical. */
  orientation?: 'vertical' | 'horizontal';
}

// Barre native du navigateur, habillée aux jetons du DS : curseur fin sans piste, plus large et plus contrasté au survol de la barre.
// Les classes sont écrites en toutes lettres : Tailwind ne lit pas les chaînes assemblées.
const BAR = [
  '[&::-webkit-scrollbar]:h-[var(--size-scrollbar-track)] [&::-webkit-scrollbar]:w-[var(--size-scrollbar-track)]',
  '[&::-webkit-scrollbar-track]:rounded-[var(--radius-scrollbar)] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-track:hover]:bg-[color:var(--scrollbar-track)]',
  '[&::-webkit-scrollbar-thumb]:rounded-[var(--radius-scrollbar)] [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-[color:var(--scrollbar-thumb)] [&::-webkit-scrollbar-thumb]:bg-clip-content [&::-webkit-scrollbar-thumb]:[border-width:calc((var(--size-scrollbar-track)_-_var(--size-scrollbar-thumb))_/_2)]',
  '[&::-webkit-scrollbar-thumb:hover]:bg-[color:var(--scrollbar-thumb-hover)] [&::-webkit-scrollbar-thumb:hover]:[border-width:calc((var(--size-scrollbar-track)_-_var(--size-scrollbar-thumb-hover))_/_2)]',
  // Firefox ne connaît pas ces sélecteurs : barre fine aux mêmes couleurs.
  'supports-[-moz-appearance:none]:[scrollbar-color:var(--scrollbar-thumb)_transparent] supports-[-moz-appearance:none]:[scrollbar-width:thin]'
].join(' ');

/**
 * Zone qui défile, avec la barre de défilement discrète du DS. Figma : page « 🧱 Atomes / Scrollbar », set 17083:1335.
 * Donner une hauteur (ou une largeur) à la zone : elle rogne son contenu et le fait défiler.
 */
export const ScrollArea = forwardRef<HTMLDivElement, ScrollAreaProps>(function ScrollArea({ orientation = 'vertical', className, tabIndex = 0, ...rest }, ref) {
  return <div ref={ref} tabIndex={tabIndex} className={cx(orientation === 'vertical' ? 'overflow-y-auto overflow-x-hidden' : 'overflow-x-auto overflow-y-hidden', 'outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--border-focus)]', BAR, className)} {...rest} />;
});
