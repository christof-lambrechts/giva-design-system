import { useEffect, useRef, useState, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Badge } from '../../atoms/Badge';
import { Icon } from '../../atoms/Icon';
import { ProgressBar } from '../../atoms/Progress';

export type QuestionStatus = 'answered' | 'empty' | 'unknown' | 'to-check';

export interface QuestionSummaryItem {
  id: string;
  /** Figma row `Question` : libellé court (« Usage du véhicule »). */
  label: string;
  /** Figma row `Answer` et `Show answer`. */
  answer?: ReactNode;
  /** Figma row `Status`. */
  status: QuestionStatus;
}

export interface QuestionSummaryGroup {
  id: string;
  /** Figma group `Title`. */
  title: string;
  items: QuestionSummaryItem[];
}

export interface QuestionSummaryProps {
  /** Contour du bloc sur ordinateur. Défaut : true. false : le fond blanc seul, sur un écran teinté. */
  bordered?: boolean;
  /** Figma `Title` (« Contrat auto »). */
  title: string;
  /** Figma `Subtitle`. */
  subtitle?: ReactNode;
  /** Figma `Show progress` : avancement de 0 à 100. */
  progress?: number;
  /** Figma `Progress text` (« 24 réponses sur 47 · environ 4 min »). */
  progressText?: ReactNode;
  groups: QuestionSummaryGroup[];
  /** Figma row `Active` : la question affichée. Son groupe s'ouvre. */
  activeId?: string;
  onSelect?: (id: string) => void;
  /** Figma `Show deposit card` : carte de dépôt ou autre contenu de pied. */
  footer?: ReactNode;
  /** Figma `Size` : desktop (colonne à contour) ou mobile (contenu d'une feuille, sans cadre). Défaut : desktop. */
  size?: 'desktop' | 'mobile';
  className?: string;
}

const FOCUS = 'outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--border-focus)]';
const LU: Record<QuestionStatus, string> = { answered: 'Répondu', empty: 'Pas encore répondu', unknown: 'Je ne sais pas', 'to-check': 'À vérifier' };

/** Pastille d'état d'une question : coche (répondu), cercle vide (pas répondu), « ? » (je ne sais pas), « ! » (à vérifier). */
export function QuestionStatusDot({ status }: { status: QuestionStatus }) {
  const base = 'type-body-12-semibold box-border inline-flex shrink-0 items-center justify-center rounded-[var(--radius-pill)]';
  const dim = { width: 'var(--size-question-list-status)', height: 'var(--size-question-list-status)' };
  if (status === 'answered') return <span aria-hidden className={cx(base, 'bg-action-primary-bg text-action-primary-fg')} style={dim}><Icon name="check" style={{ width: 'var(--size-question-list-status-icon)', height: 'var(--size-question-list-status-icon)' }} /></span>;
  if (status === 'to-check') return <span aria-hidden className={cx(base, 'bg-[color:var(--color-orange-500)] text-[color:var(--text-on-accent)]')} style={dim}>!</span>;
  if (status === 'unknown') return <span aria-hidden className={cx(base, 'border border-solid border-border-subtle bg-surface-subtle text-text-muted')} style={dim}>?</span>;
  return <span aria-hidden className={cx(base, 'border border-solid border-[color:var(--border-subtle-strong)]')} style={dim} />;
}

/**
 * Sommaire des questions : en-tête du contrat, avancement, puis les blocs repliables et leurs questions.
 * Figma : page « 🧭 Organismes / Question summary », set 17046:27702 (lignes : Question list row 16788:73, groupes : 16788:84).
 */
export function QuestionSummary({ title, subtitle, progress, progressText, groups, activeId, onSelect, footer, size = 'desktop', className, bordered = true }: QuestionSummaryProps) {
  const activeGroup = groups.find((g) => g.items.some((i) => i.id === activeId))?.id;
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const isOpen = (id: string) => opened[id] ?? id === activeGroup;
  const desktop = size === 'desktop';
  const liste = useRef<HTMLUListElement>(null);
  // La question en cours reste en vue : dès qu'elle descend sous le milieu de la liste (ou sort par le haut), la liste remonte toute seule.
  useEffect(() => {
    const box = liste.current;
    const item = box?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!box || !item || box.scrollHeight <= box.clientHeight) return;
    const b = box.getBoundingClientRect();
    const r = item.getBoundingClientRect();
    const haut = r.top - b.top;
    if (haut >= 0 && r.bottom - b.top <= b.height * 0.55) return;
    const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.scrollTo({ top: box.scrollTop + haut - b.height * 0.3, behavior: doux ? 'smooth' : 'auto' });
  }, [activeId, activeGroup]);
  return (
    <nav aria-label={`Sommaire : ${title}`} className={cx('box-border flex min-h-0 w-full flex-col font-[family-name:var(--font-family-body)]', desktop && 'h-full bg-surface-raised', desktop && bordered && 'border border-solid border-border-subtle', className)} style={{ borderRadius: desktop ? 'var(--radius-surface)' : undefined, gap: 'var(--space-stack-md)', padding: desktop ? 'var(--space-stack-md)' : undefined }}>
      <div className="flex shrink-0 flex-col" style={{ gap: 'var(--space-stack-xs)', padding: 'var(--space-stack-xs) var(--space-stack-sm)' }}>
        <p className="type-h5 m-0 text-text-heading">{title}</p>
        {subtitle != null && <p className="type-body-14-regular m-0 text-text-secondary">{subtitle}</p>}
        {progress != null && <ProgressBar value={progress} size="sm" label="Avancement des réponses" />}
        {progressText != null && <p className="type-body-12-regular m-0 text-text-muted">{progressText}</p>}
      </div>
      <span aria-hidden className="shrink-0 bg-[color:var(--border-subtle)]" style={{ height: 'var(--size-border-1)' }} />
      <ul ref={liste} className="m-0 flex min-h-0 flex-1 list-none flex-col overflow-y-auto p-0">
        {groups.map((g) => {
          const done = g.items.filter((i) => i.status === 'answered').length;
          const complete = done === g.items.length;
          const open = isOpen(g.id);
          return (
            <li key={g.id} style={{ paddingBottom: open ? 'var(--space-question-list-group-gap)' : undefined }}>
              <button type="button" aria-expanded={open} onClick={() => setOpened({ ...opened, [g.id]: !open })} className={cx('box-border flex w-full cursor-pointer items-center rounded-[var(--radius-sm)] border-0 bg-transparent text-left hover:bg-surface-subtle', FOCUS)} style={{ gap: 'var(--space-stack-xs)', padding: 'var(--space-stack-xs) var(--space-stack-sm)' }}>
                <span className="type-body-14-semibold min-w-0 flex-1 text-text-heading">{g.title}</span>
                {complete
                  ? <Badge size="sm" status="success" appearance="soft" showDot={false}><span className="inline-flex items-center" style={{ gap: 'var(--space-4)' }}><span className="sr-only">Terminé, </span><Icon name="check" size={16} />{done} / {g.items.length}</span></Badge>
                  : <span className="type-body-12-regular text-text-muted">{done} / {g.items.length}</span>}
                <Icon name={open ? 'chevron-down' : 'chevron-right'} size={16} className="text-text-secondary" />
              </button>
              {open && (
                <ul className="m-0 flex list-none flex-col p-0">
                  {g.items.map((q) => {
                    const active = q.id === activeId;
                    return (
                      <li key={q.id}>
                        <button type="button" aria-current={active ? 'step' : undefined} onClick={() => onSelect?.(q.id)} className={cx('box-border flex w-full cursor-pointer items-center rounded-[var(--radius-sm)] border-0 text-left transition-colors duration-[var(--motion-duration-fast)]', active ? 'bg-surface-soft-blue' : 'bg-transparent hover:bg-surface-subtle', FOCUS)} style={{ gap: 'var(--space-stack-sm)', padding: 'var(--space-stack-xs) var(--space-stack-sm)' }}>
                          <QuestionStatusDot status={q.status} />
                          <span className="flex min-w-0 flex-1 flex-col">
                            <span className={cx(active ? 'type-body-14-semibold text-text-heading' : 'type-body-14-regular text-text-body')}>{q.label}</span>
                            {q.status !== 'empty' && <span className={cx('type-body-12-regular overflow-hidden text-ellipsis whitespace-nowrap', q.status === 'to-check' ? 'text-accent-nouveaute-text' : 'text-text-muted')}>{q.status === 'unknown' ? 'Je ne sais pas' : q.answer}{q.status === 'to-check' ? ' · à vérifier' : ''}</span>}
                            <span className="sr-only">{LU[q.status]}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      {footer && <div className="shrink-0">{footer}</div>}
    </nav>
  );
}
