import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Badge } from '../../atoms/Badge';
import { Button } from '../../atoms/Button';
import { Divider } from '../../atoms/Divider';
import { Icon } from '../../atoms/Icon';
import { ProgressBar } from '../../atoms/Progress';
import { Milestone, type MilestoneProps } from '../../molecules/Milestone';

export type MilestoneListStep = Omit<MilestoneProps, 'size' | 'last' | 'className'> & { id: string };

export interface MilestoneListProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `Title` et `Show header`. Défaut : « Votre parcours ». */
  title?: string;
  /** Figma `Subtitle` et `Show subtitle`. Masqué en densité compact. */
  subtitle?: ReactNode;
  /** Badge de l'en-tête (« 2 sur 5 »). */
  counter?: ReactNode;
  /** Figma `Show progress` : avancement de 0 à 100, avec son libellé. */
  progress?: number;
  progressLabel?: string;
  /** Étapes côté client. */
  steps: MilestoneListStep[];
  /** Figma `Show Giva steps` : ce que Giva prend en charge, sous le séparateur. */
  givaSteps?: MilestoneListStep[];
  /** Libellé du séparateur (Figma `Show divider`). Défaut : « Giva ». */
  dividerLabel?: string;
  /** Figma `Show action` : bouton de pied (Secondary). Masqué en densité compact. */
  actionLabel?: string;
  onAction?: () => void;
  /** Figma `Size` : mobile (390) ou desktop (512, étirable). */
  size?: 'desktop' | 'mobile';
  /** Figma `Style` : plain (bloc blanc sans contour, sur fond teinté) ou outline (contour, sur page blanche). Défaut : plain. */
  variant?: 'plain' | 'outline';
  /** Figma `Density` : compact n'affiche le détail que de l'étape en cours. Défaut : detailed. */
  density?: 'detailed' | 'compact';
}

/**
 * Liste des étapes du parcours : étapes du client, séparateur, puis ce que Giva prend en charge.
 * Figma : page « 📊 Organismes / Milestone list », set 128:351.
 */
export function MilestoneList({ title = 'Votre parcours', subtitle, counter, progress, progressLabel = 'Avancement du dossier', steps, givaSteps = [], dividerLabel = 'Giva', actionLabel, onAction, size = 'desktop', variant = 'plain', density = 'detailed', className, style, ...rest }: MilestoneListProps) {
  const d = size === 'desktop';
  const compact = density === 'compact';
  const k = d ? 'md' : 'sm';
  const trim = (s: MilestoneListStep): MilestoneListStep => (compact && s.state !== 'current' ? { ...s, description: undefined, note: undefined, linkLabel: undefined, meta: s.state === 'upcoming' ? undefined : s.meta } : s);
  const value = progress == null ? null : Math.max(0, Math.min(100, Math.round(progress)));
  return (
    <section
      aria-label={title}
      className={cx('box-border flex w-full flex-col font-[family-name:var(--font-family-body)]', variant === 'outline' ? 'border border-solid border-border-subtle bg-surface-page' : 'bg-surface-raised', className)}
      style={{ borderRadius: 'var(--radius-surface)', gap: `var(--space-task-${k}-gap)`, padding: `var(--space-task-${k}-pad)`, ...style }}
      {...rest}
    >
      <header className="flex flex-col" style={{ gap: d ? 'var(--space-6)' : 'var(--space-4)' }}>
        <div className="flex items-center" style={{ gap: 'var(--space-16)' }}>
          <h2 className="type-h6 m-0 min-w-0 flex-1 text-text-heading">{title}</h2>
          {counter != null && <Badge size="sm" status="info" appearance="outline" showDot={false}>{counter}</Badge>}
        </div>
        {subtitle != null && !compact && <p className={cx(d ? 'type-body-14-regular' : 'type-body-12-regular', 'm-0 text-text-body')}>{subtitle}</p>}
      </header>
      {value != null && (
        <div className="flex flex-col" style={{ gap: d ? 'var(--space-8)' : 'var(--space-4)' }}>
          <div className="type-body-12-semibold flex justify-between text-text-heading"><span>{progressLabel}</span><span aria-hidden>{value} %</span></div>
          <ProgressBar value={value} size={k} label={`${progressLabel} : ${value} %`} />
        </div>
      )}
      <ol className="m-0 flex list-none flex-col p-0">
        {steps.map((s, i) => { const { id, ...p } = trim(s); return <Milestone key={id} size={size} {...p} last={false} connector={p.connector ?? (i === steps.length - 1 ? 'dashed' : 'solid')} />; })}
      </ol>
      {givaSteps.length > 0 && (
        <>
          <Divider type="label" size={k} label={<span className="inline-flex items-center" style={{ gap: 'var(--space-4)' }}><Icon name="giva-star" size={16} />{dividerLabel}</span>} />
          <ol className="m-0 flex list-none flex-col p-0">
            {givaSteps.map((s, i) => { const { id, ...p } = trim(s); return <Milestone key={id} size={size} {...p} last={i === givaSteps.length - 1} />; })}
          </ol>
        </>
      )}
      {actionLabel && !compact && <div style={{ paddingTop: d ? 'var(--space-8)' : 'var(--space-4)' }}><Button type="secondary" size={d ? 'md' : 'sm'} fullWidth trailingIcon="arrow-right" onClick={onAction}>{actionLabel}</Button></div>}
    </section>
  );
}
