import { useState, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';

export interface QuestionRailItem {
  id: string;
  /** La question, montrée dans l'aperçu. */
  question: string;
  /** La réponse donnée, montrée dans l'aperçu. */
  answer?: ReactNode;
  /** Figma Rail tick `Status`. */
  status: 'empty' | 'answered' | 'to-check';
}

export interface QuestionRailProps {
  items: QuestionRailItem[];
  /** La question affichée : trait bleu foncé, sans changer de longueur. */
  activeId?: string;
  onSelect?: (id: string) => void;
  /** Essai : le rail dans un bloc arrondi à fond très léger, pour mieux le repérer dans la page. */
  framed?: boolean;
  className?: string;
}

const COULEUR = { empty: 'var(--rail-tick-empty)', answered: 'var(--rail-tick-answered)', 'to-check': 'var(--rail-tick-to-check)' } as const;
const LONGUEUR = ['var(--size-rail-tick-active)', 'var(--size-rail-tick-near-1)', 'var(--size-rail-tick-near-2)'];

/**
 * Rail de navigation du parcours de saisie (ordinateur), posé dans la marge droite : un trait par question.
 * Gris clair = pas encore répondu, gris = répondu, orange = à vérifier, bleu foncé = question en cours.
 * Effet de loupe au survol ou au clavier seulement, avec l'aperçu de la question qui s'ouvre vers la gauche. Un clic amène à la question.
 * Figma : page « 🧭 Molécules / Question rail », sets 17098:32027 (rail), 17098:28 (trait), 17098:35 (aperçu).
 */
export function QuestionRail({ items, activeId, onSelect, framed = false, className }: QuestionRailProps) {
  const [vise, setVise] = useState<number | null>(null);
  // Encadré : le bloc a la largeur des traits au repos ; au survol, les traits s'allongent vers la gauche, hors du bloc.
  const repos = framed ? { empty: 'var(--border-subtle-strong)', answered: 'var(--text-muted)', 'to-check': 'var(--rail-tick-to-check)' } : COULEUR;
  return (
    <nav aria-label="Aller à une question" className={cx('relative box-border flex flex-col items-end font-[family-name:var(--font-family-body)]', className)} style={{ background: framed ? 'color-mix(in srgb, var(--text-heading) 3%, transparent)' : undefined, borderRadius: framed ? 'var(--radius-sm)' : undefined, gap: 'var(--space-rail-gap)', padding: 'var(--space-rail-pad)' }} onMouseLeave={() => setVise(null)}>
      {items.map((it, i) => {
        const courant = it.id === activeId;
        const ecart = vise == null ? null : Math.abs(vise - i);
        const longueur = ecart != null && ecart < LONGUEUR.length ? LONGUEUR[ecart] : 'var(--size-rail-tick)';
        return (
          <button
            key={it.id}
            type="button"
            aria-label={`Question ${i + 1} : ${it.question}${it.status === 'answered' ? ', répondu' : it.status === 'to-check' ? ', à vérifier' : ', pas encore répondu'}`}
            aria-current={courant ? 'step' : undefined}
            onMouseEnter={() => setVise(i)}
            onFocus={() => setVise(i)}
            onBlur={() => setVise(null)}
            onClick={() => onSelect?.(it.id)}
            className="group relative flex cursor-pointer items-center justify-end border-0 bg-transparent p-0 outline-none"
            style={{ height: 'var(--size-rail-hit-h)', width: framed ? 'var(--size-rail-tick)' : 'var(--size-rail-hit-w)' }}
          >
            <span className="absolute right-0 top-1/2 -translate-y-1/2 transition-[width,background-color] duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[color:var(--border-focus)] motion-reduce:transition-none" style={{ background: vise === i ? 'var(--border-focus)' : courant ? 'var(--rail-tick-current)' : repos[it.status], borderRadius: 'var(--radius-rail-tick)', height: 'var(--size-rail-thickness)', width: longueur }} />
            {vise === i && (
              <span role="tooltip" className="pointer-events-none absolute right-full top-1/2 z-10 box-border flex -translate-y-1/2 flex-col border border-solid border-border-subtle bg-surface-raised text-left shadow-ds-md" style={{ borderRadius: 'var(--radius-rail-preview)', gap: 'var(--space-rail-preview-gap)', marginRight: 'var(--space-rail-offset)', padding: 'var(--space-rail-preview-pad)', width: 'var(--size-rail-preview-width)' }}>
                {it.status === 'to-check' && <span className="type-body-12-semibold text-accent-nouveaute-text">À vérifier</span>}
                <span className="type-body-12-semibold text-text-heading">{it.question}</span>
                <span className={cx('type-body-12-regular', it.status === 'empty' ? 'text-text-muted' : 'text-text-secondary')}>{it.status === 'empty' ? 'Pas encore répondu' : it.answer}</span>
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
