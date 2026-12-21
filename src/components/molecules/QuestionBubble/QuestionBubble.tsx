import { useId, useState, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon } from '../../atoms/Icon';
import { InsurerIcon } from '../../atoms/InsurerIcon';

export interface QuestionBubbleProps {
  /** Figma `Question`. */
  question: string;
  /** Figma `State` : current (question en focus) ou previous (question précédente, estompée, avec sa réponse). */
  state?: 'current' | 'previous';
  /** Figma `Answer` : réponse donnée (état previous). */
  answer?: ReactNode;
  /** Figma `Show help` : libellé du lien d'aide. Défaut : « Pourquoi on vous le demande ? ». */
  helpLabel?: string;
  /** Aide pilotée de l'extérieur : ouverte ou non. Sans cette propriété, la bulle gère l'ouverture elle-même. */
  helpOpen?: boolean;
  onHelpToggle?: (open: boolean) => void;
  /** Identifiant de l'encart d'aide quand il est affiché ailleurs (`QuestionBlock helpPlacement="aside"`) : la bulle ne montre alors que le lien. */
  helpPanelId?: string;
  /** Texte de l'aide (Figma `Help = Open`). Sans lui, pas de lien. */
  help?: ReactNode;
  /** Figma : avatar Giva à côté de la question. `false` pour une question sans avatar (essai du 21/12). Défaut : true. */
  showAvatar?: boolean;
  /** État previous : remplace l'avatar par ce repère d'état (coche si répondu, cercle vide sinon). */
  statusSlot?: ReactNode;
  /** Figma `Size` : lg (desktop, avatar à gauche) ou sm (mobile, avatar à droite). Défaut : lg. */
  size?: 'lg' | 'sm';
  /** Niveau du titre de la question en focus. Défaut : h2. */
  as?: 'h1' | 'h2' | 'h3';
  /** Identifiant posé sur le texte de la question, pour nommer la zone de réponse. */
  questionId?: string;
  className?: string;
}

/**
 * Question posée par Giva, en bulle avec l'avatar Giva. Figma : page « 💬 Molécules / Question bubble », set 16787:259.
 * Une seule question en état current à la fois.
 */
export function QuestionBubble({ question, state = 'current', answer, helpLabel = 'Pourquoi on vous le demande ?', help, helpOpen, onHelpToggle, helpPanelId, showAvatar = true, statusSlot, size = 'lg', as: H = 'h2', questionId, className }: QuestionBubbleProps) {
  const [interne, setInterne] = useState(false);
  const open = helpOpen ?? interne;
  const setOpen = (o: boolean) => { setInterne(o); onHelpToggle?.(o); };
  const id = useId();
  if (state === 'previous') {
    return (
      <div className={cx('flex min-w-0 items-start font-[family-name:var(--font-family-body)] opacity-50', className)} style={{ gap: 'var(--space-stack-sm)' }}>
        {statusSlot ? <span className="flex shrink-0 items-center" style={{ paddingTop: 'var(--space-stack-xs)' }}>{statusSlot}</span> : <InsurerIcon type="giva" border={false} size="var(--size-avatar-dim-xs)" />}
        <div className="flex min-w-0 flex-col bg-surface-subtle" style={{ borderRadius: 'var(--radius-card)', borderTopLeftRadius: 'var(--shape-xs)', gap: 'var(--space-stack-xs)', padding: 'var(--space-stack-xs) var(--space-stack-md)' }}>
          <p className="type-body-14-regular m-0 text-text-secondary">{question}</p>
          {answer != null && <p className="type-body-14-semibold m-0 flex items-center text-text-heading" style={{ gap: 'var(--space-stack-xs)' }}>{!statusSlot && <Icon name="check" size={16} />}<span className="sr-only">Votre réponse : </span>{answer}</p>}
        </div>
      </div>
    );
  }
  const lg = size === 'lg';
  const avatar = <InsurerIcon type="giva" border={false} size={lg ? 'var(--size-avatar-dim-sm)' : 'var(--size-avatar-dim-xs)'} />;
  return (
    <div className={cx('flex min-w-0 items-start font-[family-name:var(--font-family-body)]', !lg && 'w-full justify-between', className)} style={{ gap: 'var(--space-stack-sm)' }}>
      {lg && showAvatar && avatar}
      <div className="flex min-w-0 flex-1 flex-col items-start" style={{ gap: 'var(--space-stack-xs)', paddingTop: !showAvatar ? undefined : lg ? 'var(--space-8)' : 'var(--space-4)' }}>
        <H id={questionId} className={cx(lg ? 'type-h5' : 'type-body-18-semibold', 'm-0 text-text-heading')}>{question}</H>
        {help != null && (
          <>
            <button type="button" aria-expanded={open} aria-controls={helpPanelId ?? id} onClick={() => setOpen(!open)} className="type-body-14-semibold inline-flex cursor-pointer items-center border-0 bg-transparent p-0 text-[color:var(--text-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]" style={{ gap: 'var(--space-stack-xs)' }}>
              <Icon name="help-circle" size={16} />
              {helpLabel}
            </button>
            {open && !helpPanelId && <p id={id} className="type-body-14-regular m-0 bg-surface-soft-blue text-text-body" style={{ borderRadius: 'var(--radius-card)', padding: 'var(--space-stack-sm) var(--space-stack-md)' }}>{help}</p>}
          </>
        )}
      </div>
      {!lg && showAvatar && avatar}
    </div>
  );
}
