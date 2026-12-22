import { cva } from 'class-variance-authority';
import { forwardRef, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { legacy, legacyProp } from '../../../lib/legacy';
import { Icon, type IconName } from '../Icon';

export type ButtonType = 'primary' | 'secondary' | 'tertiary' | 'black' | 'white' | 'ghost' | 'success' | 'danger';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

/** Anciens noms de @giva/ui (variant / size) acceptés en alias. */
const LEGACY_VARIANT: Record<string, ButtonType> = {
  brand: 'primary',
  brandOutline: 'secondary',
  brandGhost: 'tertiary',
  brandBlack: 'black',
  brandWhite: 'white',
  brandVeil: 'ghost',
  brandSuccess: 'success',
  brandDanger: 'danger'
};
const LEGACY_SIZE: Record<string, ButtonSize> = { brandXs: 'xs', brandSm: 'sm', brandMd: 'md', brandLg: 'lg' };
const LEGACY_ICON_SIZE: Record<string, ButtonSize> = { brandIconSm: 'sm', brandIconMd: 'md', brandIconLg: 'lg' };
const HTML_TYPES = new Set(['button', 'submit', 'reset']);

const base =
  'group relative inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--radius-control)] font-[family-name:var(--font-family-body)] font-[number:var(--font-weight-button)] ' +
  'transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)] ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)] ' +
  'disabled:cursor-not-allowed';

export const buttonVariants = cva(base, {
  variants: {
    size: {
      xs: 'h-[var(--size-control-height-xs)] px-[var(--space-button-xs-pad-x)] text-[length:var(--font-size-body-sm)] leading-[var(--font-line-height-body-sm)]',
      sm: 'h-[var(--size-control-height-sm)] px-[var(--space-button-sm-pad-x)] text-[length:var(--font-size-body-sm)] leading-[var(--font-line-height-body-sm)]',
      md: 'h-[var(--size-control-height-md)] px-[var(--space-button-md-pad-x)] text-[length:var(--font-size-body-md)] leading-[var(--font-line-height-body-md)]',
      lg: 'h-[var(--size-control-height-lg)] px-[var(--space-button-lg-pad-x)] text-[length:var(--font-size-body-lg)] leading-[var(--font-line-height-body-lg)]'
    },
    type: {
      primary:
        'border-0 bg-action-primary-bg text-action-primary-fg enabled:hover:bg-action-primary-bg-hover disabled:bg-action-primary-bg-disabled disabled:text-action-primary-fg-disabled',
      secondary:
        'border border-solid border-border-subtle bg-action-secondary-bg text-action-secondary-fg enabled:hover:border-border-strong enabled:hover:bg-action-secondary-bg-hover disabled:bg-action-secondary-bg-disabled disabled:text-text-disabled',
      tertiary: 'border-0 bg-transparent text-action-tertiary-fg enabled:hover:text-text-link disabled:text-text-disabled',
      black: 'border-0 bg-action-black-bg text-action-black-fg enabled:hover:bg-action-black-bg-hover disabled:bg-action-black-bg-disabled disabled:text-action-black-fg-disabled',
      white: 'border-0 bg-action-white-bg text-action-white-fg enabled:hover:bg-action-white-bg-hover disabled:bg-action-white-bg-disabled disabled:text-action-white-fg-disabled',
      ghost: 'border-0 bg-action-veil-bg text-action-veil-fg enabled:hover:bg-action-veil-bg-hover disabled:bg-action-veil-bg-disabled disabled:text-action-veil-fg-disabled',
      success: 'border-0 bg-action-success-bg text-action-success-fg enabled:hover:bg-action-success-bg-hover disabled:bg-action-success-bg-disabled disabled:text-action-success-fg-disabled',
      danger: 'border-0 bg-action-danger-bg text-action-danger-fg enabled:hover:bg-action-danger-bg-hover disabled:bg-action-danger-bg-disabled disabled:text-action-danger-fg-disabled'
    },
    iconChip: { true: '', false: '' },
    fullWidth: { true: 'w-full', false: '' }
  },
  compoundVariants: [
    // Tertiary : sans fond ni marge latérale, icône et libellé séparés par l'écart du contrôle.
    { type: 'tertiary', size: 'xs', class: 'gap-[var(--space-control-xs-gap)] px-0' },
    { type: 'tertiary', size: 'sm', class: 'gap-[var(--space-control-sm-gap)] px-0' },
    { type: 'tertiary', size: 'md', class: 'gap-[var(--space-control-md-gap)] px-0' },
    { type: 'tertiary', size: 'lg', class: 'gap-[var(--space-control-lg-gap)] px-0' },
    // Pastille d'icône : marge droite plus courte, la pastille porte la flèche.
    { iconChip: true, size: 'xs', class: 'pr-[var(--space-button-xs-pad-pastille)]' },
    { iconChip: true, size: 'sm', class: 'pr-[var(--space-button-sm-pad-pastille)]' },
    { iconChip: true, size: 'md', class: 'pr-[var(--space-button-md-pad-pastille)]' },
    { iconChip: true, size: 'lg', class: 'pr-[var(--space-button-lg-pad-pastille)]' }
  ],
  defaultVariants: { size: 'md', type: 'primary', iconChip: false, fullWidth: false }
});

/** Pastille (Icon chip = Yes) : opaque en …/fg, flèche en …/bg (…/bg-hover au survol) ; Disabled : surface/raised + fg-disabled. */
const CHIP: Record<ButtonType, string> = {
  primary: 'bg-action-primary-fg text-action-primary-bg group-enabled:group-hover:text-action-primary-bg-hover',
  secondary: 'bg-action-secondary-fg text-action-secondary-bg group-enabled:group-hover:text-action-secondary-bg-hover',
  tertiary: 'bg-action-tertiary-fg text-surface-raised group-enabled:group-hover:bg-text-link',
  black: 'bg-action-black-fg text-action-black-bg group-enabled:group-hover:text-action-black-bg-hover',
  white: 'bg-action-white-fg text-action-white-bg group-enabled:group-hover:text-action-white-bg-hover',
  ghost: 'bg-action-veil-fg text-surface-raised',
  success: 'bg-action-success-fg text-action-success-bg group-enabled:group-hover:text-action-success-bg-hover',
  danger: 'bg-action-danger-fg text-action-danger-bg group-enabled:group-hover:text-action-danger-bg-hover'
};
const CHIP_DISABLED = 'group-disabled:bg-surface-raised group-disabled:text-action-primary-fg-disabled';

// Classes écrites en entier (Tailwind ne lit pas les noms calculés).
const TEXT_PAD: Record<ButtonSize, string> = {
  xs: 'px-[var(--space-button-xs-text-pad)]',
  sm: 'px-[var(--space-button-sm-text-pad)]',
  md: 'px-[var(--space-button-md-text-pad)]',
  lg: 'px-[var(--space-button-lg-text-pad)]'
};
const CHIP_GAP: Record<ButtonSize, string> = {
  xs: 'pl-[var(--space-button-xs-pastille-gap)]',
  sm: 'pl-[var(--space-button-sm-pastille-gap)]',
  md: 'pl-[var(--space-button-md-pastille-gap)]',
  lg: 'pl-[var(--space-button-lg-pastille-gap)]'
};
const CHIP_SIZE: Record<ButtonSize, string> = {
  xs: 'h-[var(--size-button-pastille-xs)] w-[var(--size-button-pastille-xs)]',
  sm: 'h-[var(--size-button-pastille-sm)] w-[var(--size-button-pastille-sm)]',
  md: 'h-[var(--size-button-pastille-md)] w-[var(--size-button-pastille-md)]',
  lg: 'h-[var(--size-button-pastille-lg)] w-[var(--size-button-pastille-lg)]'
};
const SQUARE: Record<ButtonSize, string> = {
  xs: 'w-[var(--size-control-height-xs)]',
  sm: 'w-[var(--size-control-height-sm)]',
  md: 'w-[var(--size-control-height-md)]',
  lg: 'w-[var(--size-control-height-lg)]'
};

const iconStyle = (size: ButtonSize): CSSProperties => ({ width: `var(--size-control-icon-${size})`, height: `var(--size-control-icon-${size})` });

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Figma `Type`. Défaut : primary. Un attribut HTML (`submit`, `reset`, `button`) passé ici est accepté comme `htmlType`. */
  type?: ButtonType | 'button' | 'submit' | 'reset';
  /** Figma `Size` : xs · sm · md · lg. Défaut : md. */
  size?: ButtonSize | 'brandXs' | 'brandSm' | 'brandMd' | 'brandLg' | 'brandIconSm' | 'brandIconMd' | 'brandIconLg';
  /** Figma `Icon chip = Yes` : flèche dans une pastille à droite. `true` = arrow-right. */
  iconChip?: boolean | IconName;
  /** Figma `Show leading icon` + icône. */
  leadingIcon?: IconName;
  /** Figma `Show trailing icon` + icône (sans pastille). */
  trailingIcon?: IconName;
  /** Pleine largeur (libellé centré). */
  fullWidth?: boolean;
  /** Attribut HTML du bouton. Défaut : button. */
  htmlType?: 'button' | 'submit' | 'reset';
  /** @deprecated Ancien nom de @giva/ui : employer `type`. */
  variant?: string;
  /** @deprecated Ancien nom de @giva/ui : employer `fullWidth`. */
  width?: 'full';
  children?: ReactNode;
}

/**
 * Bouton du DS Giva. Figma : page « 🎯 Atomes / Button », set 34:110.
 * Noms de propriétés Figma ; anciens noms de @giva/ui (variant="brand…", size="brand…", width="full") acceptés en alias.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { type, size, iconChip = false, leadingIcon, trailingIcon, fullWidth, htmlType, variant, width, className, children, ...rest },
  ref
) {
  // Type : nom Figma, ancien variant, ou attribut HTML passé par habitude.
  let html = htmlType;
  let t: ButtonType | undefined;
  if (type && HTML_TYPES.has(type)) html = html ?? (type as 'button' | 'submit' | 'reset');
  else t = type as ButtonType | undefined;
  t = t ?? legacy('Button', 'variant', variant, LEGACY_VARIANT) ?? 'primary';

  // Taille : nom Figma ou ancien size="brand…". brandIcon* rend un bouton carré (préférer IconButton).
  const iconOnly = size && size in LEGACY_ICON_SIZE ? legacy('Button', 'size', size, LEGACY_ICON_SIZE) : undefined;
  const s: ButtonSize = iconOnly ?? legacy('Button', 'size', size, LEGACY_SIZE) ?? ((size as ButtonSize) || 'md');

  if (width === 'full') legacyProp('Button', 'width="full"', 'fullWidth');
  const full = fullWidth ?? width === 'full';
  const chip = iconChip === true ? 'arrow-right' : iconChip || undefined;

  return (
    <button
      ref={ref}
      type={html ?? 'button'}
      className={cx(
        buttonVariants({ size: s, type: t, iconChip: Boolean(chip), fullWidth: full }),
        iconOnly && cx('px-0', SQUARE[s]),
        className
      )}
      {...rest}
    >
      {leadingIcon && <Icon name={leadingIcon} style={iconStyle(s)} />}
      {iconOnly ? (
        children
      ) : (
        <span className={cx(t === 'tertiary' ? 'px-0' : TEXT_PAD[s], full && 'flex-1 text-center')}>
          {t === 'tertiary' ? (
            <span className="border-0 border-b border-solid border-[color:var(--action-tertiary-underline)] group-enabled:group-hover:border-[color:var(--text-link)] group-disabled:border-[color:var(--text-disabled)]">
              {children}
            </span>
          ) : (
            children
          )}
        </span>
      )}
      {trailingIcon && !chip && <Icon name={trailingIcon} style={iconStyle(s)} />}
      {chip && (
        <span className={cx('flex', CHIP_GAP[s])}>
          <span
            className={cx(
              'inline-flex items-center justify-center rounded-[var(--radius-control)] transition-colors duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)]',
              CHIP_SIZE[s],
              CHIP[t],
              CHIP_DISABLED
            )}
          >
            <Icon name={chip} style={iconStyle(s)} />
          </span>
        </span>
      )}
    </button>
  );
});
