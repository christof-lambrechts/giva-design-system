import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Badge, type BadgeStatus } from '../../atoms/Badge';
import { Button } from '../../atoms/Button';
import { Icon } from '../../atoms/Icon';
import { IconButton } from '../../atoms/IconButton';

export type MilestoneState = 'done' | 'current' | 'upcoming' | 'giva';

export interface MilestoneProps {
  /** Figma `State` : done, current, upcoming, ou giva (ce que le courtier prend en charge). */
  state: MilestoneState;
  /** Figma `Number` : numéro dans la pastille (états current et upcoming). */
  number?: ReactNode;
  /** Figma `Title`. */
  title: string;
  /** Figma `Show meta` : badge en bout de ligne de titre (« Terminé », « 2 min », « 5 jours ouvrés »). */
  meta?: ReactNode;
  /** Figma `Description` et `Show description`. */
  description?: ReactNode;
  /** Figma `Note` et `Show note` : phrase appuyée (« Rien à faire de votre côté, Giva s'en occupe. »). */
  note?: ReactNode;
  /** Figma `Link` et `Show link`. */
  linkLabel?: string;
  onLink?: () => void;
  /** Figma `Show action` : action de l'étape en cours, en lien souligné (bouton Tertiary Sm) depuis la v0.19.6 ; Figma montre un bouton plein. */
  actionLabel?: string;
  onAction?: () => void;
  /** Figma `Show edit` : bouton icône « Modifier » en bout de ligne. Il prend la place du badge : `meta` n'est alors pas affiché. */
  onEdit?: () => void;
  /** Figma `Last` : dernière étape, sans connecteur. */
  last?: boolean;
  /** Figma `Connector` : dashed quand la suite n'est pas encore engagée. */
  connector?: 'solid' | 'dashed';
  /** Figma `Size`. Défaut : desktop. */
  size?: 'desktop' | 'mobile';
  className?: string;
}

const META: Record<MilestoneState, BadgeStatus> = { done: 'success', current: 'info', upcoming: 'neutral', giva: 'premium' };
const DOT: Record<MilestoneState, string> = {
  done: 'bg-feedback-success-accent text-[color:var(--text-on-accent)]',
  current: 'bg-action-primary-bg text-action-primary-fg',
  upcoming: 'box-border border border-solid border-[color:var(--border-subtle-strong)] bg-surface-raised text-text-muted',
  giva: 'bg-[color:var(--surface-accent-peach)] text-text-body'
};
const LINE: Record<MilestoneState, string> = { done: 'var(--feedback-success-accent)', current: 'var(--control-task-line-active)', upcoming: 'var(--border-subtle-strong)', giva: 'var(--border-subtle-strong)' };

/**
 * Une étape du parcours sur un rail vertical : pastille d'état, connecteur, titre, badge, description, note, lien et action.
 * Figma : page « 📊 Molécules / Milestone », set 16466:1300. S'emploie dans une `MilestoneList` (élément de liste).
 */
export function Milestone({ state, number, title, meta, description, note, linkLabel, onLink, actionLabel, onAction, onEdit, last = false, connector = 'solid', size = 'desktop', className }: MilestoneProps) {
  const d = size === 'desktop';
  const dim = d ? 'var(--space-32)' : 'var(--space-28)';
  const dashed = connector === 'dashed' || state === 'upcoming';
  return (
    <li className={cx('m-0 flex list-none font-[family-name:var(--font-family-body)]', className)} aria-current={state === 'current' ? 'step' : undefined} style={{ gap: d ? 'var(--space-16)' : 'var(--space-12)', paddingBottom: last ? undefined : 'var(--space-20)' }}>
      <span className="flex shrink-0 flex-col items-center" style={{ gap: 'var(--space-6)' }}>
        <span className={cx('type-body-12-semibold inline-flex shrink-0 items-center justify-center rounded-full transition-colors duration-[var(--motion-duration-fast)]', DOT[state])} style={{ width: dim, height: dim }}>
          {state === 'done' ? <Icon name="check" size={16} /> : state === 'giva' ? <Icon name="giva-star" size={16} /> : number}
        </span>
        {!last && <span aria-hidden className="w-0 flex-1" style={{ borderLeft: `var(--space-2) ${dashed ? 'dashed' : 'solid'} ${LINE[state]}` }} />}
      </span>
      <div className="flex min-w-0 flex-1 flex-col items-start" style={{ gap: 'var(--space-6)', paddingTop: 'var(--space-4)' }}>
        <div className="flex w-full items-center justify-between" style={{ gap: 'var(--space-8)', minHeight: 'var(--size-tag-height-sm)' }}>
          <span className={cx(d ? 'type-body-16-semibold' : 'type-body-14-semibold', 'min-w-0 flex-1', state === 'upcoming' ? 'text-text-secondary' : 'text-text-heading')}>
            <span className="sr-only">{state === 'done' ? 'Terminé : ' : state === 'current' ? 'En cours : ' : state === 'giva' ? 'Pris en charge par Giva : ' : 'À venir : '}</span>
            {title}
          </span>
          {onEdit
            ? <span className="inline-flex items-center" style={{ height: 'var(--size-tag-height-sm)' }}><IconButton type="tertiary" size="xs" icon="edit" label={`Modifier : ${title}`} onClick={onEdit} /></span>
            : meta != null && <Badge size="sm" status={META[state]} appearance="soft" showDot={false}>{meta}</Badge>}
        </div>
        {description != null && <p className={cx('type-body-14-regular m-0', state === 'upcoming' ? 'text-text-muted' : 'text-text-secondary')}>{description}</p>}
        {note != null && <p className="type-body-14-semibold m-0 text-text-heading">{note}</p>}
        {linkLabel && <button type="button" onClick={onLink} className="type-body-14-semibold cursor-pointer border-0 bg-transparent p-0 text-[color:var(--text-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]">{linkLabel}</button>}
        {actionLabel && <span style={{ marginLeft: 'calc(-1 * var(--space-button-sm-pad-x))' }}><Button type="tertiary" size="sm" onClick={onAction}>{actionLabel}</Button></span>}
      </div>
    </li>
  );
}
