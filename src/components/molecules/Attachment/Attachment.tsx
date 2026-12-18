import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon } from '../../atoms/Icon';

const icon = { width: 'var(--size-icon-sm)', height: 'var(--size-icon-sm)' };
const pill =
  'inline-flex max-w-full items-center whitespace-nowrap rounded-[var(--radius-attachment)] border border-solid border-[color:var(--border-attachment)] bg-[color:var(--surface-attachment-bg)] no-underline transition-colors duration-[var(--motion-duration-fast)]';

export interface AttachmentProps {
  /** Figma `File name`. */
  fileName: ReactNode;
  /** Figma `File size` (`Show size`). */
  fileSize?: ReactNode;
  /** Figma `Action` : download (toute la pastille télécharge) ou remove (seule la croix agit, pour un brouillon). Défaut : download. */
  action?: 'download' | 'remove';
  /** Adresse du fichier (action download). */
  href?: string;
  /** Appelé au clic sur la croix (action remove). */
  onRemove?: () => void;
  className?: string;
}

/** Pièce jointe en pastille. Figma : page « 💬 Molécules / Attachment », set 17531:384. */
export function Attachment({ fileName, fileSize, action = 'download', href, onRemove, className }: AttachmentProps) {
  const style = { height: 'var(--size-control-height-xs)', paddingInline: 'var(--space-attachment-pad-x)', gap: 'var(--space-attachment-gap)' };
  const inner = (
    <>
      <Icon name="attachment" style={{ ...icon, color: 'var(--text-secondary)' }} />
      <span className="type-body-12-medium min-w-0 overflow-hidden text-ellipsis text-text-body">{fileName}</span>
      {fileSize && <span className="type-body-12-regular text-text-muted">{fileSize}</span>}
    </>
  );
  if (action === 'remove')
    return (
      <span className={cx(pill, className)} style={style}>
        {inner}
        <button type="button" onClick={onRemove} aria-label={`Retirer ${typeof fileName === 'string' ? fileName : 'la pièce jointe'}`} className="inline-flex cursor-pointer border-0 bg-transparent p-0 text-[color:var(--icon-attachment-remove)] hover:text-[color:var(--icon-attachment-remove-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--border-focus)]">
          <Icon name="close" style={icon} />
        </button>
      </span>
    );
  return (
    <a href={href} download className={cx(pill, 'cursor-pointer hover:bg-[color:var(--surface-attachment-bg-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]', className)} style={style}>
      {inner}
      <Icon name="download" label="Télécharger" style={{ ...icon, color: 'var(--text-link)' }} />
    </a>
  );
}
