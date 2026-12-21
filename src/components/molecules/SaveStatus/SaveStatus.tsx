import { useEffect, useRef, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Divider } from '../../atoms/Divider';

export interface SaveStatusProps {
  /** Figma `State` : saving, saved ou error. */
  state: 'saving' | 'saved' | 'error';
  /** Figma `Saved label` (« Enregistré il y a 30 s »). Des libellés par défaut existent pour les trois états. */
  label?: string;
  /** Figma `Show action` : bouton Tertiary Xs (« Reprendre plus tard », « Réessayer »). */
  action?: ReactNode;
  /** Place de l'action. end (défaut) : après l'état, derrière un filet. start : avant l'état, sans filet ni retrait à gauche, pour s'aligner sur le contenu. */
  actionPosition?: 'start' | 'end';
  className?: string;
}

const DEFAULT = { saving: 'Enregistrement…', saved: 'Enregistré', error: 'Non enregistré' } as const;
const DOT = { saving: 'bg-action-primary-bg', saved: 'bg-feedback-success-accent', error: 'bg-feedback-error-accent' } as const;

/** Pastille d'enregistrement automatique du parcours de saisie. Figma : set 16837:18600. Un point : couleur primaire qui bat pendant l'enregistrement, puis vert. Annoncée aux lecteurs d'écran sans interrompre. */
export function SaveStatus({ state, label, action, actionPosition = 'end', className }: SaveStatusProps) {
  const dot = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = dot.current;
    if (!el || state !== 'saving' || typeof el.animate !== 'function') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const anim = el.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.6)', opacity: 0.6 }, { transform: 'scale(1)', opacity: 1 }], { duration: 900, easing: 'ease-in-out', iterations: Infinity });
    return () => anim.cancel();
  }, [state]);
  const start = actionPosition === 'start';
  return (
    <div className={cx('inline-flex items-center font-[family-name:var(--font-family-body)]', className)} style={{ borderRadius: 'var(--radius-control)', gap: 'var(--space-stack-sm)', padding: start ? 'var(--space-4) 0' : 'var(--space-4) var(--space-stack-md)' }}>
      {action && start && action}
      <span role="status" aria-live="polite" className="type-body-12-regular inline-flex items-center" style={{ gap: 'var(--space-stack-xs)' }}>
        <span ref={dot} aria-hidden className={cx('rounded-full', DOT[state])} style={{ width: 'var(--space-6)', height: 'var(--space-6)', transition: 'background-color calc(var(--motion-duration-fast) * 2) var(--motion-easing-standard)' }} />
        <span className={state === 'error' ? 'text-feedback-error-text' : 'text-text-muted'}>{label ?? DEFAULT[state]}</span>
      </span>
      {action && !start && (<><span className="self-stretch py-[var(--space-8)]"><Divider type="vertical" size="sm" /></span>{action}</>)}
    </div>
  );
}
