import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Button } from '../../atoms/Button';
import { ProgressBar } from '../../atoms/Progress';

export interface JourneyActionBarProps {
  /** Libellé de l'action de poursuite. Défaut : « Continuer ». */
  continueLabel?: string;
  onContinue?: () => void;
  /** Continuer reste visible, désactivé tant qu'il n'y a pas de réponse. */
  continueDisabled?: boolean;
  /** Figma `Back = Visible` : action de retour à gauche. */
  onBack?: () => void;
  backLabel?: string;
  /** Figma `Back = Questions` : bouton du sommaire (« 18 / 47 »). */
  questionsLabel?: ReactNode;
  onQuestions?: () => void;
  /** Figma `Show progress` : avancement de 0 à 100, sur le bord haut de la barre. */
  progress?: number;
  /** Continuer prend toute la largeur (écran d'introduction sur mobile, sans autre action). */
  fullWidth?: boolean;
  /** Actions supplémentaires à gauche de Continuer (« Je ne sais pas, passer »). */
  secondary?: ReactNode;
  /** Figma `Placement` : footer (pied d'écran) ou inline (dans le contenu, sans fond). Défaut : footer. */
  placement?: 'footer' | 'inline';
  /** Figma `Size` : sm (mobile) · md · lg (desktop). Défaut : lg. */
  size?: 'sm' | 'md' | 'lg';
  /** Taille des boutons, si elle doit différer de celle de la barre. Sur mobile (`size="sm"`), préférer md : 48 de haut, plus facile au doigt. Défaut : celle de `size`. */
  buttonSize?: 'sm' | 'md' | 'lg';
  className?: string;
}

/** Actions d'un écran de parcours : progression, retour ou sommaire, poursuite. Figma : page « 🧭 Organismes / Journey action bar », set 311:63. */
export function JourneyActionBar({ continueLabel = 'Continuer', onContinue, continueDisabled = false, onBack, backLabel = 'Retour', questionsLabel, onQuestions, progress, fullWidth = false, secondary, placement = 'footer', size = 'lg', className, buttonSize }: JourneyActionBarProps) {
  const footer = placement === 'footer';
  const b = buttonSize ?? (size === 'sm' ? 'sm' : size === 'md' ? 'md' : 'lg');
  return (
    <div className={cx('box-border flex w-full shrink-0 flex-col font-[family-name:var(--font-family-body)]', footer && 'bg-surface-raised', className)} style={{ gap: footer ? `var(--space-journey-bar-gap-${size})` : undefined, paddingBottom: footer ? `var(--space-journey-bar-pad-y-${size})` : undefined }}>
      {footer && progress != null && <ProgressBar value={progress} size="sm" label="Avancement du parcours" />}
      <div className={cx('flex items-center', footer ? 'justify-between' : 'justify-end')} style={{ gap: 'var(--space-16)', padding: footer ? `0 var(--space-journey-bar-pad-x-${size})` : undefined }}>
        {(onBack || questionsLabel != null) && (
          <div className="flex items-center" style={{ gap: 'var(--space-16)' }}>
            {onBack && <Button type="secondary" size={b} leadingIcon="arrow-left" onClick={onBack}>{backLabel}</Button>}
            {questionsLabel != null && <Button type="secondary" size={b} leadingIcon="contract-01" aria-label={`Sommaire des questions, ${typeof questionsLabel === 'string' ? questionsLabel : ''}`} onClick={onQuestions}>{questionsLabel}</Button>}
          </div>
        )}
        <div className={cx('flex items-center', (!footer || fullWidth) && 'w-full', footer && !fullWidth && 'ml-auto')} style={{ gap: 'var(--space-stack-lg)' }}>
          {secondary}
          <span className={cx((!footer || fullWidth) && 'flex-1')}><Button size={b} iconChip fullWidth={!footer || fullWidth} disabled={continueDisabled} onClick={onContinue}>{continueLabel}</Button></span>
        </div>
      </div>
    </div>
  );
}
