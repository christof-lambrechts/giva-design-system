import { useId, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Marker } from '../../atoms/Marker';
import { QuestionBubble } from '../../molecules/QuestionBubble';

export interface QuestionBlockProps {
  /** La question, au ton de Giva. */
  question: string;
  /** Figma `Show eyebrow` : repère (« Le véhicule · question 5 sur 9 »). */
  eyebrow?: ReactNode;
  /** Figma `Show required` : mention « Obligatoire ». */
  required?: boolean;
  /** Figma `Show prefilled` : mention « Pré-rempli, à vérifier ». */
  prefilled?: boolean;
  /** Texte de l'aide « Pourquoi on vous le demande ? ». */
  help?: ReactNode;
  /** Libellé du lien d'aide (« Où trouver cette information ? »). Défaut : celui de `QuestionBubble`. */
  helpLabel?: string;
  /** Figma : avatar Giva à côté de la question. `false` : pas d'avatar, la réponse s'aligne au bord gauche (essai du 21/12). Défaut : true. */
  showAvatar?: boolean;
  /** Zone de réponse : un champ, des `Option`, un sélecteur de date… (Figma `Type`). */
  children: ReactNode;
  /** Figma `Size` : lg (desktop) ou sm (mobile). Défaut : lg. */
  size?: 'lg' | 'sm';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

/**
 * La question centrale du parcours de saisie : repères, question en bulle, puis la zone de réponse alignée sous le texte de la question.
 * Figma : page « 💬 Organismes / Question block », set 16857:597. La zone de réponse est un groupe nommé par la question.
 */
export function QuestionBlock({ question, eyebrow, required = false, prefilled = false, help, helpLabel, showAvatar = true, children, size = 'lg', as, className }: QuestionBlockProps) {
  const id = useId();
  const lg = size === 'lg';
  return (
    <section className={cx('flex w-full flex-col font-[family-name:var(--font-family-body)]', className)} style={{ gap: 'var(--space-stack-lg)' }}>
      <div className="flex flex-col" style={{ gap: 'var(--space-stack-sm)' }}>
        {(eyebrow != null || required || prefilled) && (
          <div className="flex flex-wrap items-center" style={{ gap: 'var(--space-stack-xs)' }}>
            {eyebrow != null && <Marker size="sm" tone="blue" showDot={false}>{eyebrow}</Marker>}
            {required && <Marker size="sm" tone="red" showDot={false} icon="asterisk">Obligatoire</Marker>}
            {prefilled && <Marker size="sm" tone="orange" showDot={false}>Pré-rempli, à vérifier</Marker>}
          </div>
        )}
        <QuestionBubble question={question} help={help} helpLabel={helpLabel} showAvatar={showAvatar} size={size} as={as} questionId={id} />
      </div>
      <div className="flex" style={{ gap: lg && showAvatar ? 'var(--space-stack-sm)' : undefined }}>
        {lg && showAvatar && <span aria-hidden className="shrink-0" style={{ width: 'var(--size-avatar-dim-sm)' }} />}
        <div role="group" aria-labelledby={id} className="flex min-w-0 flex-1 flex-col" style={{ gap: 'var(--space-stack-sm)' }}>{children}</div>
      </div>
    </section>
  );
}
