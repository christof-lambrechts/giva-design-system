import type { ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Avatar } from '../../atoms/Avatar';
import { BrandLoader } from '../../atoms/BrandLoader';
import { IconButton } from '../../atoms/IconButton';
import { Illustration, type IllustrationType } from '../../atoms/Illustration';
import { Tag } from '../../atoms/Tag';

type Size = 'sm' | 'md' | 'lg';
const TITLE = { sm: 'type-h5', md: 'type-h4', lg: 'type-h3' } as const;
const INTRO = { sm: 'type-body-14-regular', md: 'type-body-16-regular', lg: 'type-body-18-regular' } as const;
const AVATAR = { sm: 'md', md: 'xl', lg: 'xxl' } as const;

export interface JourneyHeaderProps {
  /** Figma `Show tag` : étiquette au-dessus du titre (« Étape 2 sur 4 »). */
  tag?: ReactNode;
  /** Figma `Title`. */
  title: ReactNode;
  /** Figma `Intro` et `Show intro` : chapô. */
  intro?: ReactNode;
  /** Figma `Visual = Tile` : illustration sur tuile, au-dessus du texte. */
  illustration?: IllustrationType;
  /** Figma `Visual = Loading` : chargeur de marque à la place de la tuile. `true` : boucle ; un nombre : avancement de 0 à 100. */
  loading?: boolean | number;
  /** Figma `Show action` : bouton icône Primary à droite du bloc texte, aligné en haut. */
  onAction?: () => void;
  /** Nom du bouton d'action pour les lecteurs d'écran. Défaut : « Ajouter ». */
  actionLabel?: string;
  /** Figma `Size` : sm 480 · md 582 · lg 752 de large au plus. Défaut : md. */
  size?: Size;
  /** Figma `Align` : center (écrans de choix) ou left (formulaires). Défaut : left. */
  align?: 'left' | 'center';
  /** Niveau du titre. Défaut : h1. */
  as?: 'h1' | 'h2';
  className?: string;
}

/** Bloc d'introduction d'un écran de parcours : étiquette, titre, chapô, visuel ou chargeur. Figma : page « 🧭 Molécules / Journey header », set 306:4466. */
export function JourneyHeader({ tag, title, intro, illustration, loading, onAction, actionLabel = 'Ajouter', size = 'md', align = 'left', as: H = 'h1', className }: JourneyHeaderProps) {
  const center = align === 'center';
  const charge = loading !== undefined && loading !== false;
  return (
    <div className={cx('flex w-full flex-col font-[family-name:var(--font-family-body)]', center ? 'items-center' : 'items-start', className)} style={{ gap: `var(--space-journey-head-tag-gap-${size})`, maxWidth: `var(--size-journey-head-max-${size})` }}>
      {charge ? <BrandLoader size={size === 'sm' ? 'sm' : 'md'} value={typeof loading === 'number' ? loading : undefined} />
        : illustration ? <Avatar size={AVATAR[size]} shape="rounded" tone="blue" type="illustration"><Illustration type={illustration} /></Avatar> : null}
      <div className="flex w-full items-start" style={{ gap: 'var(--space-journey-head-action-gap)' }}>
        <div className={cx('flex min-w-0 flex-1 flex-col', center ? 'items-center text-center' : 'items-start')} style={{ gap: `var(--space-journey-head-tag-gap-${size})` }}>
          {tag != null && <Tag size="md">{tag}</Tag>}
          <div className={cx('flex w-full flex-col', center && 'items-center')} style={{ gap: `var(--space-journey-head-gap-${size})` }}>
            <H className={cx(TITLE[size], 'm-0 text-text-heading')} style={{ textWrap: 'balance' }}>{title}</H>
            {intro != null && <p className={cx(INTRO[size], 'm-0 text-text-secondary')}>{intro}</p>}
          </div>
        </div>
        {onAction && <IconButton size={size === 'lg' ? 'lg' : 'md'} icon="plus" label={actionLabel} onClick={onAction} />}
      </div>
    </div>
  );
}
