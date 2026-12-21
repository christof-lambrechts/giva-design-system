import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../../atoms/Icon';
import { FieldFrame, PAD_X, RADIUS, TEXT, boxClasses, controlClasses } from '../../atoms/Input/Field';

type Size = 'sm' | 'md';
const HEIGHT: Record<Size, string> = { sm: 'h-[var(--size-control-height-sm)]', md: 'h-[var(--size-control-height-md)]' };

export interface InputGroupProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  /** Nom du champ. Toujours fourni ; `showLabel={false}` le masque à l'écran. */
  label: ReactNode;
  showLabel?: boolean;
  help?: ReactNode;
  errorMessage?: ReactNode;
  /** Figma `State = Error`. */
  invalid?: boolean;
  /** Figma `Show icon`. */
  icon?: IconName;
  /** Figma `Prefix` et `Show prefix` (« € » devant la valeur). */
  prefix?: ReactNode;
  /** Figma `Suffix` et `Show suffix` (« € », « % », « m² », « km »). */
  suffix?: ReactNode;
  /** Élément accolé à gauche dans le même cadre, derrière un filet (indicatif du téléphone). Absent de Figma. */
  leading?: ReactNode;
  /** Filet entre `leading` et la saisie. Défaut : true. false : l'élément (une pastille) flotte dans le champ. */
  leadingDivider?: boolean;
  /** Figma `Show button` et `Button icon` : bouton collé à droite (effacer, afficher, signaler). */
  buttonIcon?: IconName;
  /** Nom du bouton pour les lecteurs d'écran. Obligatoire avec `buttonIcon`. */
  buttonLabel?: string;
  onButtonClick?: () => void;
  /** Panneau flottant ouvert sous le cadre (liste de pays, suggestions), posé 4 dessous. */
  popover?: ReactNode;
  /** Figma `Size`. Défaut : md. */
  size?: Size;
}

/**
 * Champ avec des éléments accolés dans le même cadre : icône, préfixe ou suffixe, bouton collé à droite.
 * Figma : page « ✏️ Molécules / Input group », set 16871:19183 (`Type = Text` ; `Type = Select` : voir `Select`).
 */
export const InputGroup = forwardRef<HTMLInputElement, InputGroupProps>(function InputGroup(
  { label, showLabel = true, help, errorMessage, invalid = false, icon, prefix, suffix, leading, leadingDivider = true, buttonIcon, buttonLabel, onButtonClick, popover, size = 'md', disabled = false, className, id, ...rest }, ref
) {
  const auto = useId();
  const fid = id ?? auto;
  const dim = { width: 'var(--size-control-icon-sm)', height: 'var(--size-control-icon-sm)' };
  const affixe = cx(TEXT[size], 'shrink-0 text-field-placeholder');
  return (
    <FieldFrame id={fid} size={size} label={label} showLabel={showLabel} help={help} errorMessage={errorMessage} invalid={invalid} disabled={disabled} className={className}>
      <div className="relative">
      <div className={cx('box-border flex items-stretch overflow-hidden', HEIGHT[size], RADIUS[size], boxClasses(invalid, disabled))}>
        {leading != null && <div className={cx('flex shrink-0', leadingDivider ? 'items-stretch border-0 border-r border-solid border-field-border' : 'items-center')} style={leadingDivider ? undefined : { paddingLeft: 'var(--space-stack-sm)' }}>{leading}</div>}
        <div className={cx('flex min-w-0 flex-1 items-center', PAD_X[size])} style={{ gap: 'var(--space-stack-xs)', paddingLeft: leading != null && !leadingDivider ? 'var(--space-stack-xs)' : undefined }}>
          {icon && <Icon name={icon} className="shrink-0 text-text-secondary" style={dim} />}
          {prefix != null && <span aria-hidden className={affixe}>{prefix}</span>}
          <input ref={ref} id={fid} disabled={disabled} aria-invalid={invalid || undefined} aria-describedby={help || (invalid && errorMessage) ? `${fid}-aide` : undefined} className={cx(controlClasses, TEXT[size], 'h-full')} {...rest} />
          {suffix != null && <span aria-hidden className={affixe}>{suffix}</span>}
        </div>
        {buttonIcon && (
          <button type="button" aria-label={buttonLabel} disabled={disabled} onClick={onButtonClick} className="inline-flex shrink-0 cursor-pointer items-center justify-center border-0 border-l border-solid border-field-border bg-transparent p-0 text-text-body transition-colors duration-[var(--motion-duration-fast)] hover:bg-field-bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--border-focus)] disabled:cursor-not-allowed disabled:text-text-disabled" style={{ width: `var(--size-control-height-${size})` }}>
            <Icon name={buttonIcon} style={dim} />
          </button>
        )}
      </div>
      {popover != null && <div className="absolute left-0 z-20" style={{ marginTop: 'var(--space-4)', top: '100%' }}>{popover}</div>}
      </div>
    </FieldFrame>
  );
});
