import { useRef, useState, type DragEvent, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon } from '../../atoms/Icon';

export type UploadZoneState = 'idle' | 'loading' | 'dropped' | 'error';
export type UploadZoneSize = 'sm' | 'md' | 'lg';

export interface UploadZoneProps {
  /** Figma `State` : idle, loading, dropped, error. Le survol (Hover) et le glisser-déposer sont gérés par le composant. Défaut : idle. */
  state?: UploadZoneState;
  /** Figma `Size`. Défaut : md. */
  size?: UploadZoneSize;
  /** Figma `Title`. */
  title?: ReactNode;
  /** Figma `Detail` (`Show detail`). */
  detail?: ReactNode;
  /** Figma `Visual = Illustration` : une illustration à la place de l'icône. */
  visual?: ReactNode;
  /** Figma `File` : nom du fichier (loading, dropped). */
  fileName?: ReactNode;
  /** Figma `Progress` : avancement de 0 à 100 (loading). */
  progress?: number;
  /** Figma `File size` (dropped) : « 240 Ko · ajouté à l'instant ». */
  fileInfo?: ReactNode;
  /** Figma `Error message` et `Error detail`. */
  errorMessage?: ReactNode;
  errorDetail?: ReactNode;
  /** Types de fichier acceptés. Défaut : PDF, JPG, PNG. */
  accept?: string;
  onFiles?: (files: File[]) => void;
  onRemove?: () => void;
  onRetry?: () => void;
  className?: string;
}

const link = 'type-body-12-regular cursor-pointer border-0 bg-transparent p-0 text-[color:var(--text-link)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]';

/** Zone de dépôt d'un document : glisser-déposer ou parcourir. Figma : page « ✏️ Molécules / Upload zone », set 216:3321. */
export function UploadZone({ state = 'idle', size = 'md', title = 'Déposez votre document ici', detail = 'PDF, JPG ou PNG · 10 Mo maximum', visual, fileName, progress = 0, fileInfo, errorMessage = "Le fichier n'a pas pu être ajouté", errorDetail, accept = '.pdf,.jpg,.jpeg,.png', onFiles, onRemove, onRetry, className }: UploadZoneProps) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const box = { padding: `var(--space-upload-${size}-pad)`, gap: `var(--space-upload-${size}-gap)` };
  const icon = { width: `var(--size-upload-icon-${size})`, height: `var(--size-upload-icon-${size})` };
  const base = 'box-border flex w-full flex-col items-center justify-center rounded-[var(--radius-card)] text-center font-[family-name:var(--font-family-body)] transition-colors duration-[var(--motion-duration-fast)]';
  const drop = (e: DragEvent) => { e.preventDefault(); setOver(false); const f = Array.from(e.dataTransfer.files); if (f.length) onFiles?.(f); };
  const file = <input ref={input} type="file" accept={accept} className="sr-only" tabIndex={-1} onChange={(e) => { const f = Array.from(e.target.files ?? []); if (f.length) onFiles?.(f); e.target.value = ''; }} />;

  if (state === 'dropped')
    return (
      <div className={cx(base, 'border border-solid border-border-subtle bg-surface-page', className)} style={box}>
        <div className="flex w-full items-center text-left" style={{ gap: `var(--space-upload-${size}-gap)` }}>
          {visual ?? <Icon name="contract-01" style={{ ...icon, color: 'var(--action-primary-bg)' }} />}
          <span className="flex min-w-0 flex-1 flex-col gap-[var(--space-2)]">
            <span className="type-body-16-semibold overflow-hidden text-ellipsis whitespace-nowrap text-text-heading">{fileName}</span>
            {fileInfo && <span className="type-body-12-regular text-text-secondary">{fileInfo}</span>}
          </span>
          <Icon name="check" label="Document ajouté" style={{ width: 'var(--size-control-icon-md)', height: 'var(--size-control-icon-md)', color: 'var(--feedback-success-accent)' }} />
          <button type="button" onClick={onRemove} aria-label="Retirer le document" className="inline-flex cursor-pointer border-0 bg-transparent p-0 text-text-secondary hover:text-text-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--border-focus)]">
            <Icon name="trash" style={{ width: 'var(--size-control-icon-md)', height: 'var(--size-control-icon-md)' }} />
          </button>
        </div>
      </div>
    );

  if (state === 'loading')
    return (
      <div role="status" className={cx(base, 'border border-solid border-[color:var(--border-focus)] bg-surface-soft-blue', className)} style={{ ...box, minHeight: `var(--size-upload-min-h-${size})` }}>
        <span className="type-body-16-semibold text-text-heading">Téléversement en cours…</span>
        <span role="progressbar" aria-label="Téléversement" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} className="block w-full overflow-hidden rounded-[var(--radius-pill)] bg-border-subtle" style={{ height: 'var(--size-upload-track)' }}>
          <span className="block h-full rounded-[var(--radius-pill)] bg-action-primary-bg transition-[width] duration-[var(--motion-duration-fast)]" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
        </span>
        <span className="type-body-14-regular flex w-full justify-between gap-[var(--space-8)] text-text-secondary">
          <span className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">{fileName}</span>
          <span>{Math.round(progress)} %</span>
        </span>
      </div>
    );

  if (state === 'error')
    return (
      <div role="alert" className={cx(base, 'border-2 border-dashed border-[color:var(--feedback-error-border)] bg-[color:var(--feedback-error-bg)]', className)} style={{ ...box, minHeight: `var(--size-upload-min-h-${size})` }}>
        <Icon name="close" style={{ ...icon, color: 'var(--feedback-error-accent)' }} />
        <span className="type-body-16-semibold text-[color:var(--feedback-error-text)]">{errorMessage}</span>
        {errorDetail && <span className="type-body-12-regular text-[color:var(--feedback-error-text)]">{errorDetail}</span>}
        <button type="button" className={link} onClick={() => (onRetry ? onRetry() : input.current?.click())}>Réessayer</button>
        {file}
      </div>
    );

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={drop}
      className={cx(base, 'border-2 border-dashed', over ? 'border-[color:var(--border-focus)] bg-surface-soft-blue' : 'border-border-subtle bg-surface-subtle hover:border-[color:var(--border-focus)] hover:bg-surface-soft-blue', className)}
      style={{ ...box, minHeight: `var(--size-upload-min-h-${size})` }}
    >
      {visual ?? <Icon name="upload" style={{ ...icon, color: 'var(--text-body)' }} />}
      <span className="type-body-16-semibold text-text-heading">{title}</span>
      {detail && <span className="type-body-12-regular text-text-secondary">{detail}</span>}
      <button type="button" className={link} onClick={() => input.current?.click()}>Parcourir mes fichiers</button>
      {file}
    </div>
  );
}
