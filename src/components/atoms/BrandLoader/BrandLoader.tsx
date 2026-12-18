import { useEffect, useId, useState, type HTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';

export type BrandLoaderSize = 'sm' | 'md' | 'lg';

// Symbole Giva, tracé relevé dans Figma (calque « Piste », grille 64).
const GLYPH =
  'M17.3635 46.6352H11.532C5.163 46.6352 0 41.4718 0 35.1024V11.5328C0 5.1634 5.163 0 11.532 0H35.0998C41.4687 0 46.6317 5.1634 46.6317 11.5328V16.029H52.4633C58.8322 16.029 63.9953 21.1925 63.9953 27.5619V52.4672C63.9953 58.8366 58.8322 64 52.4633 64H28.8955C22.5266 64 17.3635 58.8366 17.3635 52.4672V46.6352ZM19.072 40.0145C21.7847 40.0145 23.9837 42.2137 23.9837 44.9266V52.4672C23.9837 55.1801 26.1828 57.3793 28.8955 57.3793H52.4633C55.176 57.3793 57.3751 55.1801 57.3751 52.4672V27.5619C57.3751 24.849 55.176 22.6497 52.4633 22.6497H44.9233C42.2106 22.6497 40.0115 20.4505 40.0115 17.7376V11.5328C40.0115 8.8199 37.8125 6.6207 35.0998 6.6207H11.532C8.8193 6.6207 6.6202 8.8199 6.6202 11.5328V35.1024C6.6202 37.8153 8.8193 40.0145 11.532 40.0145H19.072Z';
const R = 32; // cercle de rayon 32 tracé en épaisseur 64 : un disque de rayon 64 qui couvre tout le symbole
const C = 2 * Math.PI * R;

export interface BrandLoaderProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `Size` : sm (32) · md (64) · lg (120). Défaut : md. */
  size?: BrandLoaderSize;
  /** Figma `Step` : avancement de 0 à 100. Sans valeur, le symbole se remplit en boucle. */
  value?: number;
  /** Texte lu par les lecteurs d'écran. Défaut : « Chargement ». */
  label?: string;
}

/**
 * Chargeur de marque : un secteur part de midi et révèle le symbole Giva sur une piste claire.
 * Réservé aux attentes en pleine page ; ailleurs, Spinner. Figma : page « 💬 Atomes / Brand loader », set 371:6491.
 */
export function BrandLoader({ size = 'md', value, label = 'Chargement', className, style, ...rest }: BrandLoaderProps) {
  const id = useId();
  const [calme, setCalme] = useState(false);
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) setCalme(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  const boucle = value === undefined;
  const v = boucle ? (calme ? 100 : 0) : Math.min(100, Math.max(0, value));
  return (
    <span
      role={boucle ? 'status' : 'progressbar'}
      aria-label={label}
      aria-valuemin={boucle ? undefined : 0}
      aria-valuemax={boucle ? undefined : 100}
      aria-valuenow={boucle ? undefined : Math.round(v)}
      className={cx('inline-flex shrink-0', className)}
      style={{ width: `var(--size-brand-loader-dim-${size})`, height: `var(--size-brand-loader-dim-${size})`, ...style }}
      {...rest}
    >
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden>
        <defs>
          <clipPath id={id}>
            <path d={GLYPH} fillRule="evenodd" clipRule="evenodd" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <rect width="64" height="64" style={{ fill: 'var(--border-subtle)' }} />
          <circle cx="32" cy="32" r={R} fill="none" strokeWidth={64} strokeDasharray={C} strokeDashoffset={C * (1 - v / 100)} transform="rotate(-90 32 32)" style={{ stroke: 'var(--action-primary-bg)' }}>
            {boucle && !calme && <animate attributeName="stroke-dashoffset" values={`${C};0;0`} keyTimes="0;0.8;1" dur="1.6s" repeatCount="indefinite" />}
          </circle>
        </g>
      </svg>
    </span>
  );
}
