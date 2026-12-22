import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Button } from '../../atoms/Button';
import { Icon, type IconName } from '../../atoms/Icon';
import { IconButton } from '../../atoms/IconButton';
import { Spinner } from '../../atoms/Spinner';

const TON: Record<'info' | 'success' | 'error', { icon: IconName; bg: string; fg: string }> = {
  info: { icon: 'info', bg: 'var(--feedback-info-bg)', fg: 'var(--feedback-info-accent)' },
  success: { icon: 'check', bg: 'var(--feedback-success-bg)', fg: 'var(--feedback-success-accent)' },
  error: { icon: 'close', bg: 'var(--feedback-error-bg)', fg: 'var(--feedback-error-accent)' }
};
const LARGEUR = { sm: 343, md: 400, lg: 480 };

export interface ToastProps {
  /** Figma `Tone` : info, success, error, loading. Défaut : info. */
  tone?: 'info' | 'success' | 'error' | 'loading';
  /** Figma `Title`. */
  title: ReactNode;
  /** Figma `Message` et `Show message`. */
  message?: ReactNode;
  /** Figma `Show action` : bouton Tertiary Xs. */
  action?: { label: string; onClick: () => void };
  /** Figma `Show secondary action`. */
  secondaryAction?: { label: string; onClick: () => void };
  /** Figma `Show undo` : « Annuler » pour revenir sur ce qui vient d'être fait. */
  onUndo?: () => void;
  /** Figma `Show close`. */
  onClose?: () => void;
  /** Figma `Size` : sm (mobile, 343), md (400), lg (480). Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Message bref qui confirme une action ou signale un problème, posé en bas d'écran par la page. Une erreur est annoncée tout de suite (`role="alert"`), le reste poliment (`role="status"`).
 * Figma : page « 💬 Molécules / Toast », set 16816:204.
 */
export function Toast({ tone = 'info', title, message, action, secondaryAction, onUndo, onClose, size = 'md', className }: ToastProps) {
  const t = tone === 'loading' ? null : TON[tone];
  const actions = action || secondaryAction || onUndo;
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={cx('box-border flex w-full items-start border border-solid border-[color:var(--border-subtle)] bg-surface-raised font-[family-name:var(--font-family-body)]', className)}
      style={{ borderRadius: 'var(--radius-toast)', boxShadow: 'var(--shadow-md)', gap: 'var(--space-stack-sm)', maxWidth: LARGEUR[size], padding: size === 'sm' ? 'var(--space-stack-sm)' : 'var(--space-stack-md)' }}>
      <span className="inline-flex shrink-0 items-center justify-center" style={{ background: t ? t.bg : undefined, borderRadius: 'var(--radius-pill)', color: t?.fg, height: 32, width: 32 }}>
        {t ? <Icon name={t.icon} size={16} /> : <Spinner size="sm" />}
      </span>
      <div className="flex min-w-0 flex-1 flex-col" style={{ gap: 'var(--space-stack-xs)', paddingTop: `var(--space-toast-title-offset-${size})` }}>
        <span className="type-body-14-semibold text-text-heading">{title}</span>
        {message != null && <span className="type-body-14-regular text-text-secondary">{message}</span>}
        {actions && (
          <div className="flex flex-wrap items-center" style={{ gap: 'var(--space-stack-md)', marginLeft: 'calc(-1 * var(--space-button-xs-pad-x))' }}>
            {action && <Button type="tertiary" size="xs" onClick={action.onClick}>{action.label}</Button>}
            {secondaryAction && <Button type="tertiary" size="xs" onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>}
            {onUndo && <Button type="tertiary" size="xs" onClick={onUndo}>Annuler</Button>}
          </div>
        )}
      </div>
      {onClose && <IconButton type="tertiary" size="sm" icon="close" label="Fermer le message" onClick={onClose} />}
    </div>
  );
}
