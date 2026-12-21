import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Button } from '../../atoms/Button';
import { Icon } from '../../atoms/Icon';
import { Illustration, type IllustrationType } from '../../atoms/Illustration';
import { Marker } from '../../atoms/Marker';

export interface QuestionIntroProps {
  /** Titre de l'introduction (« Renseignons votre contrat auto »). */
  title: string;
  /** Une ou deux phrases : ce qu'on va faire, et le raccourci possible. */
  text: ReactNode;
  /** Repères courts sous le titre (« 8 questions », « Environ 3 min »). */
  facts?: string[];
  /** Bandeau d'aide sous le bloc d'introduction, sur le dégradé jaune : phrase courte et lien pour contacter le service (« Être rappelé par Giva »). */
  helpText?: ReactNode;
  helpActionLabel?: string;
  onHelp?: () => void;
  /** Illustration de marque. Défaut : contrat. */
  illustration?: IllustrationType;
  /** Action secondaire : déposer le contrat pour aller plus vite. */
  actionLabel?: string;
  onAction?: () => void;
  /** inline : bloc compact au-dessus de la première question (ordinateur). stacked : écran d'introduction (mobile). Défaut : inline. */
  layout?: 'inline' | 'stacked';
  /** Niveau du titre. Défaut : h2. */
  as?: 'h1' | 'h2';
  className?: string;
}

/** Bandeau d'aide sur le dégradé jaune : une phrase et un lien pour contacter le service. Employé sous l'introduction, ou seul plus bas dans l'écran. */
export function QuestionIntroHelp({ text, actionLabel, onAction }: { text?: ReactNode; actionLabel?: string; onAction?: () => void }) {
  return (
    <div className="box-border flex w-full flex-wrap items-center font-[family-name:var(--font-family-body)] text-[color:var(--color-blue-950)]" style={{ background: 'var(--gradient-jaune)', borderRadius: 'var(--radius-surface)', gap: 'var(--space-stack-xs) var(--space-stack-sm)', padding: 'var(--space-stack-sm) var(--space-stack-md)' }}>
      <span aria-hidden className="inline-flex shrink-0 items-center justify-center rounded-[var(--radius-pill)] bg-[color:var(--color-blue-950)] text-[color:var(--color-white)]" style={{ height: 'var(--space-32)', width: 'var(--space-32)' }}><Icon name="customer-support" size={16} /></span>
      {text != null && <span className="type-body-14-medium min-w-0 flex-1">{text}</span>}
      {actionLabel && <button type="button" onClick={onAction} className="type-body-14-semibold cursor-pointer border-0 bg-transparent p-0 text-inherit underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]">{actionLabel}</button>}
    </div>
  );
}

/**
 * Introduction d'un parcours de saisie : ce qu'on va demander, combien de temps, et le raccourci du dépôt de contrat.
 * Pas de composant Figma : essai du 21/12, monté avec Illustration, Marker et Button.
 * Bloc blanc sans ombre ; la tuile est calée en haut à gauche, à la même distance des deux bords ; le bouton est sous le texte.
 */
export function QuestionIntro({ title, text, facts = [], helpText, helpActionLabel, onHelp, illustration = 'contrat', actionLabel, onAction, layout = 'inline', as: H = 'h2', className }: QuestionIntroProps) {
  const stacked = layout === 'stacked';
  const tuile = (
    <span aria-hidden className="inline-flex shrink-0 items-center justify-center bg-surface-soft-blue" style={{ borderRadius: 'var(--radius-card)', height: stacked ? 'var(--space-96)' : 'var(--space-80)', width: stacked ? 'var(--space-96)' : 'var(--space-80)' }}>
      <Illustration type={illustration} size={stacked ? 'var(--space-72)' : 'var(--space-56)'} />
    </span>
  );
  const bouton = actionLabel && <Button type="secondary" size={stacked ? 'md' : 'xs'} leadingIcon="upload" fullWidth={stacked} onClick={onAction}>{actionLabel}</Button>;
  const aide = (helpText != null || helpActionLabel) && <QuestionIntroHelp text={helpText} actionLabel={helpActionLabel} onAction={onHelp} />;
  return (
    <div className={cx('flex w-full flex-col', className)} style={{ gap: 'var(--space-stack-sm)' }}>
    <section className={cx('box-border flex w-full items-start bg-surface-raised font-[family-name:var(--font-family-body)]', stacked && 'flex-col')} style={{ borderRadius: 'var(--radius-surface)', gap: stacked ? 'var(--space-stack-lg)' : 'var(--space-stack-md)', padding: stacked ? 'var(--space-stack-lg)' : 'var(--space-stack-md)' }}>
      {tuile}
      <div className={cx('flex min-w-0 flex-col items-start', stacked ? 'w-full' : 'flex-1')} style={{ gap: 'var(--space-stack-xs)' }}>
        <H className={cx(stacked ? 'type-h4' : 'type-h6', 'm-0 text-text-heading')}>{title}</H>
        <p className={cx(stacked ? 'type-body-16-regular' : 'type-body-14-regular', 'm-0 text-text-secondary')} style={{ maxWidth: 'var(--size-journey-head-max-sm)', textWrap: 'balance' }}>{text}</p>
        {facts.length > 0 && <div className="flex flex-wrap" style={{ gap: 'var(--space-stack-xs)', paddingTop: 'var(--space-4)' }}>{facts.map((f) => <Marker key={f} size="sm" tone="blue" showDot={false}>{f}</Marker>)}</div>}
        {bouton && <div className={cx(stacked && 'w-full')} style={{ paddingTop: 'var(--space-stack-xs)' }}>{bouton}</div>}
      </div>
    </section>
    {aide}
    </div>
  );
}
