import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { cx } from '../../../lib/cx';
import { IconButton } from '../../atoms/IconButton';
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
  /** Où s'ouvre l'aide au clic sur le lien. inline (défaut) : sous la question. aside : dans un encart à droite de la question (taille lg seulement ; en sm elle reste sous la question). */
  helpPlacement?: 'inline' | 'aside';
  /** Avec `helpPlacement="aside"` : l'élément de la colonne d'aide de l'écran. L'encart s'y affiche, à la hauteur de la question, sans rétrécir la colonne de la question. Sans lui, l'encart se place à droite dans le bloc. */
  helpTarget?: HTMLElement | null;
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
export function QuestionBlock({ question, eyebrow, required = false, prefilled = false, help, helpLabel, helpPlacement = 'inline', helpTarget, showAvatar = true, children, size = 'lg', as, className }: QuestionBlockProps) {
  const id = useId();
  const aideId = useId();
  const [aide, setAide] = useState(false);
  const lg = size === 'lg';
  const aside = lg && helpPlacement === 'aside' && help != null;
  const racine = useRef<HTMLDivElement>(null);
  const [haut, setHaut] = useState(0);
  // Dans la colonne d'aide, l'encart se cale sur le haut de la question.
  useLayoutEffect(() => {
    if (!aside || !aide || !helpTarget || !racine.current) return undefined;
    const caler = () => setHaut(Math.max(0, racine.current!.getBoundingClientRect().top - helpTarget.getBoundingClientRect().top));
    caler();
    window.addEventListener('resize', caler);
    return () => window.removeEventListener('resize', caler);
  }, [aside, aide, helpTarget]);
  return (
    <div ref={racine} className={cx('flex w-full items-start', className)} style={{ gap: 'var(--space-stack-lg)' }}>
    <section className="flex min-w-0 flex-1 flex-col font-[family-name:var(--font-family-body)]" style={{ gap: 'var(--space-stack-lg)' }}>
      <div className="flex flex-col" style={{ gap: 'var(--space-stack-sm)' }}>
        {(eyebrow != null || required || prefilled) && (
          <div className="flex flex-wrap items-center" style={{ gap: 'var(--space-stack-xs)' }}>
            {eyebrow != null && <Marker size="sm" tone="blue" showDot={false}>{eyebrow}</Marker>}
            {required && <Marker size="sm" tone="red" showDot={false} icon="asterisk">Obligatoire</Marker>}
            {prefilled && <Marker size="sm" tone="orange" showDot={false}>Pré-rempli, à vérifier</Marker>}
          </div>
        )}
        <QuestionBubble question={question} help={help} helpLabel={helpLabel} helpOpen={aside ? aide : undefined} onHelpToggle={aside ? setAide : undefined} helpPanelId={aside ? aideId : undefined} showAvatar={showAvatar} size={size} as={as} questionId={id} />
      </div>
      <div className="flex" style={{ gap: lg && showAvatar ? 'var(--space-stack-sm)' : undefined }}>
        {lg && showAvatar && <span aria-hidden className="shrink-0" style={{ width: 'var(--size-avatar-dim-sm)' }} />}
        <div role="group" aria-labelledby={id} className="flex min-w-0 flex-1 flex-col" style={{ gap: 'var(--space-stack-sm)' }}>{children}</div>
      </div>
    </section>
    {aside && aide && (() => {
      const encart = (
      <aside id={aideId} aria-label={helpLabel ?? 'Aide'} className="box-border flex shrink-0 flex-col bg-surface-soft-blue font-[family-name:var(--font-family-body)]" style={{ borderRadius: 'var(--radius-card)', gap: 'var(--space-stack-xs)', padding: 'var(--space-stack-md)', marginTop: helpTarget ? haut : undefined, width: helpTarget ? '100%' : 'var(--size-menu-width-md)' }}>
        <div className="flex items-start justify-between" style={{ gap: 'var(--space-stack-xs)' }}>
          <p className="type-body-14-semibold m-0 text-[color:var(--text-link)]">{helpLabel ?? 'Pourquoi on vous le demande ?'}</p>
          <IconButton type="tertiary" size="xs" icon="close" label="Fermer l'aide" onClick={() => setAide(false)} />
        </div>
        <p className="type-body-14-regular m-0 text-text-body">{help}</p>
      </aside>
      );
      return helpTarget ? createPortal(encart, helpTarget) : encart;
    })()}
    </div>
  );
}
