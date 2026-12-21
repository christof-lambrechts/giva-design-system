import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Divider } from '../../atoms/Divider';
import { Spinner } from '../../atoms/Spinner';

export interface SaveStatusProps {
  /** Figma `State` : saving, saved ou error. */
  state: 'saving' | 'saved' | 'error';
  /** Figma `Saved label` (« Enregistré il y a 30 s »). Des libellés par défaut existent pour les trois états. */
  label?: string;
  /** Figma `Show action` : bouton Tertiary Xs (« Reprendre plus tard », « Réessayer »). */
  action?: ReactNode;
  className?: string;
}

const DEFAULT = { saving: 'Enregistrement…', saved: 'Enregistré', error: 'Non enregistré' } as const;

/** Pastille d'enregistrement automatique du parcours de saisie. Figma : set 16837:18600. Annoncée aux lecteurs d'écran sans interrompre. */
export function SaveStatus({ state, label, action, className }: SaveStatusProps) {
  return (
    <div className={cx('inline-flex items-center font-[family-name:var(--font-family-body)]', className)} style={{ borderRadius: 'var(--radius-control)', gap: 'var(--space-stack-sm)', padding: 'var(--space-4) var(--space-stack-md)' }}>
      <span role="status" aria-live="polite" className="type-body-caption-medium inline-flex items-center" style={{ gap: 'var(--space-stack-xs)' }}>
        {state === 'saving' ? <Spinner size="sm" label="" /> : <span aria-hidden className={cx('rounded-full', state === 'saved' ? 'bg-feedback-success-accent' : 'bg-feedback-error-accent')} style={{ width: 'var(--space-8)', height: 'var(--space-8)' }} />}
        <span className={state === 'error' ? 'text-feedback-error-text' : 'text-text-secondary'}>{label ?? DEFAULT[state]}</span>
      </span>
      {action && (<><span className="self-stretch py-[var(--space-8)]"><Divider type="vertical" size="sm" /></span>{action}</>)}
    </div>
  );
}
