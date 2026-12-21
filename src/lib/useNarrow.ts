import { useEffect, useState, type RefObject } from 'react';

/**
 * Vrai quand l'élément est plus étroit que la valeur d'un jeton de largeur (variable CSS en px).
 * Sert aux composants qui se replient quand leur colonne est étroite, sans valeur en dur.
 */
export function useNarrow(ref: RefObject<HTMLElement | null>, token: string): boolean {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const check = () => {
      const limit = parseFloat(getComputedStyle(el).getPropertyValue(token));
      if (!Number.isNaN(limit)) setNarrow(el.offsetWidth < limit);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, token]);
  return narrow;
}
