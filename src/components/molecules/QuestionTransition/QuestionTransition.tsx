import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

export interface QuestionTransitionProps {
  /** Identifiant de la question affichée : quand il change, l'ancienne sort et la nouvelle entre. */
  id: string;
  /** forward : l'ancienne part vers le haut, la nouvelle arrive du bas. back : l'inverse. Défaut : forward. */
  direction?: 'forward' | 'back';
  children: ReactNode;
  className?: string;
}

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'cubic-bezier(0.2, 0, 0, 1)';

/**
 * Passage d'une question à l'autre : la question validée part vers le haut en s'effaçant, la suivante arrive du bas.
 * Purement décoratif : coupé si l'utilisateur a demandé moins d'animations, et l'ancienne question est retirée de la lecture d'écran dès le changement.
 * Pas de composant Figma : comportement ajouté dans le code.
 */
export function QuestionTransition({ id, direction = 'forward', children, className }: QuestionTransitionProps) {
  const [shown, setShown] = useState(id);
  const [leaving, setLeaving] = useState<{ key: string; node: ReactNode; dir: 'forward' | 'back' } | null>(null);
  const last = useRef<ReactNode>(children);
  const entering = useRef<HTMLDivElement>(null);
  const out = useRef<HTMLDivElement>(null);
  if (id !== shown) {
    setLeaving(reduced() ? null : { key: shown, node: last.current, dir: direction });
    setShown(id);
  }
  last.current = children;
  useLayoutEffect(() => {
    if (!leaving) return;
    const sens = leaving.dir === 'forward' ? 1 : -1;
    const sortie = out.current?.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(calc(${-sens} * var(--space-96)))` }], { duration: 300, easing: EASE, fill: 'forwards' });
    entering.current?.animate([{ opacity: 0, transform: `translateY(calc(${sens} * var(--space-96)))` }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 140, easing: EASE, fill: 'backwards' });
    let fini = false;
    const retirer = () => { if (!fini) { fini = true; setLeaving(null); } };
    sortie?.finished.then(retirer, retirer);
    const garde = setTimeout(retirer, 800);
    return () => clearTimeout(garde);
  }, [leaving]);
  return (
    <div className={className} style={{ position: 'relative' }}>
      {leaving && <div key={`sortie-${leaving.key}`} ref={out} aria-hidden {...({ inert: '' } as object)} style={{ inset: 0, pointerEvents: 'none', position: 'absolute' }}>{leaving.node}</div>}
      <div key={shown} ref={entering}>{children}</div>
    </div>
  );
}
