import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../../atoms/Icon';

export interface ThreadNoticeProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `Text`. */
  children: ReactNode;
  /** Figma `Icon`. Défaut : info. */
  icon?: IconName;
}

/** Repère discret dans un fil de communication (début de copie des mails, fil vide, erreur de chargement). Figma : composant 17531:386. */
export function ThreadNotice({ children, icon = 'info', className, style, ...rest }: ThreadNoticeProps) {
  return (
    <div
      role="note"
      className={cx('type-body-12-regular flex w-full items-center rounded-[var(--radius-thread-notice)] bg-[color:var(--surface-thread-notice-bg)] text-text-secondary', className)}
      style={{ maxWidth: 'var(--size-thread-card-max-width)', padding: 'var(--space-thread-notice-pad-y) var(--space-thread-notice-pad-x)', gap: 'var(--space-thread-notice-gap)', ...style }}
      {...rest}
    >
      <Icon name={icon} style={{ width: 'var(--size-icon-sm)', height: 'var(--size-icon-sm)' }} />
      <span>{children}</span>
    </div>
  );
}
