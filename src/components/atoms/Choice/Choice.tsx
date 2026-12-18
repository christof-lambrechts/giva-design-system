import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { legacyProp } from '../../../lib/legacy';
import { Icon } from '../Icon';

export type ChoiceType = 'checkbox' | 'radio' | 'check';
export type ChoiceSize = 'sm' | 'md' | 'lg';

const BOX: Record<ChoiceSize, string> = {
  sm: 'h-[var(--size-select-box-sm)] w-[var(--size-select-box-sm)]',
  md: 'h-[var(--size-select-box-md)] w-[var(--size-select-box-md)]',
  lg: 'h-[var(--size-select-box-lg)] w-[var(--size-select-box-lg)]'
};
const LABEL: Record<ChoiceSize, string> = {
  sm: 'gap-[var(--space-8)] text-[length:var(--font-size-body-sm)] leading-[var(--font-line-height-body-sm)]',
  md: 'gap-[var(--space-8)] text-[length:var(--font-size-body-md)] leading-[var(--font-line-height-body-md)]',
  lg: 'gap-[var(--space-12)] text-[length:var(--font-size-body-lg)] leading-[var(--font-line-height-body-lg)]'
};

export interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Figma `Type` : checkbox (case carrée), radio (rond à point), check (rond à coche). Défaut : checkbox. */
  type?: ChoiceType;
  /** Figma `Size` : sm · md · lg (case de 16, 20, 24). Défaut : sm. */
  size?: ChoiceSize;
  /** Libellé cliquable à droite de la case. Sans libellé, fournir aria-label. */
  children?: ReactNode;
  /** @deprecated Ancien nom de @giva/ui (Checkbox shape="round") : employer `type="check"`. */
  shape?: 'square' | 'round';
}

/**
 * Case à cocher, bouton radio ou coche ronde. Figma : page « ✏️ Atomes / Choice », set 82:26.
 * Un vrai input natif (clavier, formulaires) sous un dessin aux jetons du DS. Remplace Checkbox et RadioGroupItem de @giva/ui.
 */
export const Choice = forwardRef<HTMLInputElement, ChoiceProps>(function Choice(
  { type, size = 'sm', shape, disabled, className, children, id, ...rest },
  ref
) {
  if (shape) legacyProp('Choice', 'shape', 'type="check"');
  const t: ChoiceType = type ?? (shape === 'round' ? 'check' : 'checkbox');
  const auto = useId();
  const fid = id ?? auto;
  const round = t !== 'checkbox';
  return (
    <label htmlFor={fid} className={cx('inline-flex items-center font-[family-name:var(--font-family-body)]', LABEL[size], disabled ? 'cursor-not-allowed text-text-disabled' : 'cursor-pointer text-text-body', className)}>
      <span className={cx('relative inline-flex shrink-0', BOX[size])}>
        <input ref={ref} id={fid} type={t === 'radio' ? 'radio' : 'checkbox'} disabled={disabled} className="peer absolute inset-0 m-0 cursor-[inherit] opacity-0" {...rest} />
        <span
          aria-hidden
          className={cx(
            'pointer-events-none flex h-full w-full items-center justify-center border border-solid transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)]',
            round ? 'rounded-[var(--radius-pill)]' : 'rounded-[var(--radius-xs)]',
            'border-field-border bg-field-bg text-transparent',
            'peer-checked:border-transparent peer-checked:bg-action-primary-bg peer-checked:text-action-primary-fg',
            'peer-disabled:border-border-subtle peer-disabled:bg-field-bg-disabled peer-checked:peer-disabled:bg-field-bg-disabled peer-checked:peer-disabled:text-text-disabled',
            'peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[color:var(--border-focus)]'
          )}
        >
          {t === 'radio' ? (
            <span className="h-[40%] w-[40%] rounded-full bg-current" />
          ) : (
            <Icon name="check" style={{ width: t === 'check' ? '75%' : '85%', height: t === 'check' ? '75%' : '85%' }} />
          )}
        </span>
      </span>
      {children}
    </label>
  );
});
