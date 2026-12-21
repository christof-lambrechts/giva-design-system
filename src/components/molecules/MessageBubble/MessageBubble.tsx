import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Avatar } from '../../atoms/Avatar';
import { Icon } from '../../atoms/Icon';

export interface MessageBubbleProps {
  /** Figma `Side` : client (à gauche, bulle claire) ou giva (à droite, bulle de marque). */
  side?: 'client' | 'giva';
  /** Figma `Message`. */
  children: ReactNode;
  /** Figma `Author` et `Show author` : ligne au-dessus de la bulle (« SMS · Claire Martin »). À masquer pour les messages qui se suivent. */
  author?: ReactNode;
  /** Figma `Time`. */
  time?: ReactNode;
  /** Figma `Show avatar`. Masqué, la place reste réservée pour garder l'alignement. Défaut : true. */
  showAvatar?: boolean;
  /** Initiales de la personne côté Giva. */
  initials?: string;
  /** Figma `Show status` : coche « envoyé », côté Giva. */
  sent?: boolean;
  className?: string;
}

/**
 * Bulle d'un message court (SMS) dans un fil de communication. Figma : page « 💬 Molécules / Message bubble », set 17531:446.
 * La bulle ne se place pas elle-même : c'est le fil qui aligne à gauche (client) ou à droite (Giva).
 */
export function MessageBubble({ side = 'client', children, author, time, showAvatar = true, initials, sent = false, className }: MessageBubbleProps) {
  const giva = side === 'giva';
  const avatar = showAvatar
    ? (giva ? <Avatar size="sm" type="initials" initials={initials ?? 'G'} /> : <Avatar size="sm" type="icon" tone="neutral" icon="user" />)
    : <span aria-hidden className="shrink-0" style={{ width: 'var(--size-avatar-dim-sm)' }} />;
  const coin = 'var(--radius-message-bubble)'; const queue = 'var(--radius-message-bubble-tail)';
  return (
    <div className={cx('flex items-end font-[family-name:var(--font-family-body)]', giva && 'flex-row-reverse', className)} style={{ gap: 'var(--space-message-bubble-gap)' }}>
      {avatar}
      <div className={cx('flex min-w-0 flex-col', giva ? 'items-end' : 'items-start')} style={{ gap: 'var(--space-message-bubble-inner-gap)' }}>
        {author != null && <span className="type-body-12-medium text-[color:var(--text-message-bubble-meta)]">{author}</span>}
        <div className={cx('box-border flex flex-col items-end', giva ? 'bg-[color:var(--surface-message-bubble-giva)] text-[color:var(--text-message-bubble-giva)]' : 'bg-[color:var(--surface-message-bubble-client)] text-[color:var(--text-message-bubble-client)]')}
          style={{ borderRadius: giva ? `${coin} ${coin} ${queue} ${coin}` : `${coin} ${coin} ${coin} ${queue}`, gap: 'var(--space-message-bubble-inner-gap)', maxWidth: 'var(--size-message-bubble-max-width)', padding: 'var(--space-message-bubble-pad-y) var(--space-message-bubble-pad-x)' }}>
          <div className="type-body-14-regular self-stretch whitespace-pre-wrap">{children}</div>
          {(time != null || sent) && (
            <span className={cx('type-body-12-regular inline-flex items-center', !giva && 'text-[color:var(--text-message-bubble-meta)]')} style={{ gap: 'var(--space-message-bubble-inner-gap)' }}>
              {time}{giva && sent && <><Icon name="check" size={16} /><span className="sr-only">Envoyé</span></>}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
