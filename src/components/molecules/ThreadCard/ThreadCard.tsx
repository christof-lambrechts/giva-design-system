import { useId, useState, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Badge } from '../../atoms/Badge';
import { Icon, type IconName } from '../../atoms/Icon';

export type ThreadCardType = 'mail-received' | 'mail-sent' | 'call-incoming' | 'call-outgoing';
const KIND: Record<ThreadCardType, { label: string; icon: IconName; solid: IconName; call: boolean; status: 'info' | 'primary' | 'neutral' }> = {
  'mail-received': { label: 'Mail reçu', icon: 'mail', solid: 'solid/mail', call: false, status: 'info' },
  'mail-sent': { label: 'Mail envoyé', icon: 'send', solid: 'solid/mail', call: false, status: 'primary' },
  'call-incoming': { label: 'Appel entrant', icon: 'call-incoming', solid: 'solid/call-incoming', call: true, status: 'neutral' },
  'call-outgoing': { label: 'Appel sortant', icon: 'call-outgoing', solid: 'solid/call-outgoing', call: true, status: 'neutral' }
};

export interface ThreadCardProps {
  /** Figma `Type`. */
  type: ThreadCardType;
  /** Figma `Header` : plain (icône et badge) ou tinted (bandeau teinté par type, retenu le 08/12). Défaut : tinted. */
  header?: 'plain' | 'tinted';
  /** Figma `Time` (« Hier · 16:05 »). */
  time?: ReactNode;
  /** Ligne méta sous le type (« de Claire Martin <claire.m@…> », « Claire Martin → ligne de Karim »). */
  meta?: ReactNode;
  /** Mail : Figma `Subject` et `Show subject`. Sans objet, ne rien écrire à la place. */
  subject?: ReactNode;
  /** Mail : Figma `Body`. Replié, deux lignes. */
  body?: ReactNode;
  /** Mail : Figma `Show attachments`, des `Attachment`. */
  attachments?: ReactNode;
  /** Appel : Figma `Summary`, les points du compte rendu. */
  summary?: string[];
  /** Appel : Figma `Show AI note`. Un texte produit par l'IA porte toujours sa mention. Défaut : true. */
  aiNote?: ReactNode | false;
  /** Mail : Figma `State = Expanded` au départ. */
  defaultExpanded?: boolean;
  className?: string;
}

/**
 * Carte d'un mail ou d'un appel dans un fil de communication. Figma : page « 💬 Molécules / Thread card », set 17531:731.
 * Un mail s'ouvre replié sur deux lignes (« Lire le mail ») ; un appel est toujours déplié. Aucun bouton Répondre.
 */
export function ThreadCard({ type, header = 'tinted', time, meta, subject, body, attachments, summary, aiNote = 'Compte rendu de l’IA · appel Allo', defaultExpanded = false, className }: ThreadCardProps) {
  const k = KIND[type];
  const id = useId();
  const [open, setOpen] = useState(defaultExpanded);
  const tinted = header === 'tinted';
  const ton = k.call ? 'call' : 'mail';
  const pad = 'var(--space-thread-card-pad)';
  const tete = (
    <div className={cx('flex flex-col', tinted && `bg-[color:var(--surface-thread-card-${ton}-tint)]`)} style={{ background: tinted ? `var(--surface-thread-card-${ton}-tint)` : undefined, gap: 'var(--space-thread-card-inner-gap)', padding: tinted ? `var(--space-thread-card-header-pad-y) ${pad}` : undefined }}>
      <div className="flex items-center" style={{ gap: 'var(--space-stack-xs)' }}>
        {tinted
          ? <span className="type-body-12-semibold inline-flex items-center" style={{ color: `var(--text-thread-card-${ton}-on-tint)`, gap: 'var(--space-thread-card-type-gap)' }}><Icon name={k.solid} size={16} />{k.label}</span>
          : <><Icon name={k.icon} size={16} className="text-text-secondary" /><Badge size="sm" status={k.status} appearance="soft" showDot={false}>{k.label}</Badge></>}
        <span className="flex-1" />
        {time != null && <span className="type-body-12-regular" style={{ color: tinted ? `var(--text-thread-card-${ton}-on-tint)` : 'var(--text-muted)' }}>{time}</span>}
      </div>
      {meta != null && <span className="type-body-12-regular text-text-secondary">{meta}</span>}
    </div>
  );
  const corps = (
    <>
      <div id={id} className="flex flex-col" style={{ gap: 'var(--space-thread-card-inner-gap)' }}>
        {k.call ? (
          <>
            {summary && <ul className="type-body-14-regular m-0 list-none p-0 text-text-body">{summary.map((s, i) => <li key={i} className="flex" style={{ gap: 'var(--space-8)' }}><span aria-hidden>•</span><span>{s}</span></li>)}</ul>}
            {aiNote !== false && <span className="type-body-12-regular text-[color:var(--text-thread-card-ai-note)]">{aiNote}</span>}
          </>
        ) : (
          <>
            {subject != null && <span className="type-body-14-semibold text-text-heading">{subject}</span>}
            {body != null && <div className="type-body-14-regular whitespace-pre-wrap text-text-body" style={open ? undefined : { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden' }}>{body}</div>}
          </>
        )}
      </div>
      {!k.call && attachments != null && <div className="flex flex-wrap" style={{ gap: 'var(--space-stack-xs)' }}>{attachments}</div>}
      {!k.call && body != null && (
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="type-body-14-semibold inline-flex cursor-pointer items-center self-start border-0 bg-transparent p-0 text-[color:var(--text-link)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]" style={{ gap: 'var(--space-4)' }}>
          {open ? 'Réduire' : 'Lire le mail'}<Icon name="chevron-down" size={16} className={cx('transition-transform duration-[var(--motion-duration-fast)]', open && '[transform:rotate(180deg)]')} />
        </button>
      )}
    </>
  );
  return (
    <article className={cx('box-border flex w-full flex-col overflow-hidden border border-solid border-[color:var(--border-thread-card)] bg-[color:var(--surface-thread-card-bg)] font-[family-name:var(--font-family-body)]', className)}
      style={{ borderRadius: 'var(--radius-thread-card)', gap: tinted ? undefined : 'var(--space-thread-card-gap)', maxWidth: 'var(--size-thread-card-max-width)', padding: tinted ? undefined : pad }}>
      {tete}
      {tinted ? <div className="flex flex-col" style={{ gap: 'var(--space-thread-card-gap)', padding: pad }}>{corps}</div> : corps}
    </article>
  );
}
