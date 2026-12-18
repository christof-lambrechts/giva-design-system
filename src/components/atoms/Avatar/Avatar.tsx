import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../Icon';

export type AvatarSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';
export type AvatarType = 'photo' | 'illustration' | 'initials' | 'icon';
export type AvatarTone = 'blue' | 'beige' | 'neutral' | 'white';
export type AvatarShape = 'circle' | 'rounded';

// Styles de texte des initiales, par taille (Figma : Body/12 à Body/18 Semibold, puis Heading/H5 et H4).
const INITIALS: Record<AvatarSize, string> = {
  xxs: 'type-body-12-semibold',
  xs: 'type-body-12-semibold',
  sm: 'type-body-14-semibold',
  md: 'type-body-16-semibold',
  lg: 'type-body-18-semibold',
  xl: 'type-h5',
  xxl: 'type-h4',
  xxxl: 'type-h4'
};
const TONE: Record<AvatarTone, string> = {
  blue: 'bg-surface-soft-blue',
  beige: 'bg-surface-soft-beige',
  neutral: 'bg-surface-subtle',
  white: 'bg-surface-raised'
};

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Figma `Type` : photo, illustration, initials, icon. Déduit si absent : `src` → photo, `initials` → initials, `children` → illustration, sinon icon. */
  type?: AvatarType;
  /** Figma `Size` : xxs (24) · xs (32) · sm (40) · md (48) · lg (56) · xl (64) · xxl (80) · xxxl (96). Défaut : md. */
  size?: AvatarSize;
  /** Figma `Tone` : fond de l'avatar (icône et illustration). Défaut : blue. */
  tone?: AvatarTone;
  /** Figma `Shape` : circle (personne) ou rounded (objet, contrat). Défaut : circle. */
  shape?: AvatarShape;
  /** Figma `Initials` : une ou deux lettres. */
  initials?: string;
  /** Figma `Glyph` : icône du type icon. Défaut : user-circle. */
  icon?: IconName;
  /** Adresse de la photo (type photo). */
  src?: string;
  /** Nom de la personne ou de l'objet, lu par les lecteurs d'écran. Sans `label`, l'avatar est décoratif. */
  label?: string;
  /** Illustration du DS (type illustration). */
  children?: ReactNode;
}

/** Avatar du DS Giva. Figma : page « 🎨 Atomes / Avatar », set 61:454. */
export function Avatar({ type, size = 'md', tone = 'blue', shape = 'circle', initials, icon = 'user-circle', src, label, children, className, style, ...rest }: AvatarProps) {
  const t: AvatarType = type ?? (src ? 'photo' : initials ? 'initials' : children ? 'illustration' : 'icon');
  const box: CSSProperties = {
    width: `var(--size-avatar-dim-${size})`,
    height: `var(--size-avatar-dim-${size})`,
    borderRadius: shape === 'circle' ? 'var(--radius-pill)' : `var(--radius-avatar-rounded-${size})`,
    ...style
  };
  const inner = (kind: 'glyphe' | 'illustration'): CSSProperties => ({ width: `var(--size-avatar-${kind}-${size})`, height: `var(--size-avatar-${kind}-${size})` });
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx('inline-flex shrink-0 items-center justify-center overflow-hidden', t === 'initials' ? 'bg-surface-accent-blue' : t === 'photo' ? 'bg-surface-subtle' : TONE[tone], className)}
      style={box}
      {...rest}
    >
      {t === 'photo' && src && <img src={src} alt="" className="h-full w-full object-cover" />}
      {t === 'initials' && <span className={cx(INITIALS[size], 'text-text-link')}>{(initials ?? '').slice(0, 2).toUpperCase()}</span>}
      {t === 'icon' && <Icon name={icon} className="text-text-link" style={inner('glyphe')} />}
      {t === 'illustration' && <span className="inline-flex items-center justify-center [&>*]:!h-full [&>*]:!w-full" style={inner('illustration')}>{children}</span>}
    </span>
  );
}
