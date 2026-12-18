import { cva } from 'class-variance-authority';
import { forwardRef, type ButtonHTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../Icon';

export type IconButtonType = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'success' | 'danger';
export type IconButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export const iconButtonVariants = cva(
  'inline-flex shrink-0 items-center justify-center rounded-[var(--radius-control)] ' +
    'transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)] ' +
    '[&>svg]:transition-transform [&>svg]:duration-[var(--motion-duration-fast)] [&>svg]:ease-[var(--motion-easing-standard)] [&:enabled:active>svg]:[transform:scale(0.82)] motion-reduce:[&>svg]:transition-none ' +
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)] disabled:cursor-not-allowed',
  {
    variants: {
      size: {
        xs: 'h-[var(--size-control-height-xs)] w-[var(--size-control-height-xs)]',
        sm: 'h-[var(--size-control-height-sm)] w-[var(--size-control-height-sm)]',
        md: 'h-[var(--size-control-height-md)] w-[var(--size-control-height-md)]',
        lg: 'h-[var(--size-control-height-lg)] w-[var(--size-control-height-lg)]'
      },
      type: {
        primary: 'border-0 bg-action-primary-bg text-action-primary-fg enabled:hover:bg-action-primary-bg-hover disabled:bg-action-primary-bg-disabled disabled:text-action-primary-fg-disabled',
        secondary:
          'border border-solid border-border-subtle bg-action-secondary-bg text-action-secondary-fg enabled:hover:bg-action-secondary-bg-hover disabled:bg-action-secondary-bg-disabled disabled:text-text-disabled',
        tertiary: 'border-0 bg-transparent text-action-tertiary-fg enabled:hover:bg-action-secondary-bg-hover disabled:text-text-disabled',
        ghost: 'border-0 bg-action-veil-bg text-action-veil-fg enabled:hover:bg-action-veil-bg-hover disabled:bg-action-veil-bg-disabled disabled:text-action-veil-fg-disabled',
        success: 'border-0 bg-action-success-bg text-action-success-fg enabled:hover:bg-action-success-bg-hover disabled:bg-action-success-bg-disabled disabled:text-action-success-fg-disabled',
        danger: 'border-0 bg-action-danger-bg text-action-danger-fg enabled:hover:bg-action-danger-bg-hover disabled:bg-action-danger-bg-disabled disabled:text-action-danger-fg-disabled'
      }
    },
    defaultVariants: { size: 'md', type: 'primary' }
  }
);

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Figma `Icon` : nom de l'icône. */
  icon: IconName;
  /** Nom accessible, obligatoire (aria-label), lu à la place de l'icône. Afficher aussi une infobulle si l'icône n'est pas évidente. */
  label: string;
  /** Figma `Type`. Défaut : primary. Un attribut HTML (`submit`, `reset`) est accepté comme `htmlType`. */
  type?: IconButtonType | 'button' | 'submit' | 'reset';
  /** Figma `Size` : xs · sm · md · lg. Défaut : md. Xs est réservé au desktop dense. */
  size?: IconButtonSize;
  htmlType?: 'button' | 'submit' | 'reset';
}

/** Bouton icône du DS Giva. Figma : page « 🎯 Atomes / Icon button », set 41:247. Remplace Button size="brandIcon…" de @giva/ui. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, type, size = 'md', htmlType, className, ...rest },
  ref
) {
  const html = type === 'button' || type === 'submit' || type === 'reset' ? type : htmlType;
  const t = (type && !['button', 'submit', 'reset'].includes(type) ? type : 'primary') as IconButtonType;
  return (
    <button ref={ref} type={html ?? 'button'} aria-label={label} title={rest.title} className={cx(iconButtonVariants({ size, type: t }), className)} {...rest}>
      <Icon name={icon} style={{ width: `var(--size-control-icon-${size})`, height: `var(--size-control-icon-${size})` }} />
    </button>
  );
});
