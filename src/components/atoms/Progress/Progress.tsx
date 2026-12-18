import { useId, type CSSProperties, type HTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';

export type ProgressSize = 'sm' | 'md' | 'lg';
export type ProgressTone = 'primary' | 'black' | 'white';

const BAR_ON: Record<ProgressTone, string> = { primary: 'var(--action-primary-bg)', black: 'var(--surface-black)', white: 'var(--action-white-bg)' };
const SEG_ON: Record<ProgressTone, string> = { primary: 'var(--gauge-segment-on)', black: 'var(--surface-black)', white: 'var(--action-white-bg)' };
const SEG_OFF: Record<ProgressTone, string> = { primary: 'var(--gauge-segment-off)', black: 'var(--border-subtle)', white: 'var(--color-alpha-white-16)' };
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `Value` : 0 à 100. */
  value: number;
  /** Figma `Size` : hauteur 4 · 6 · 8. Défaut : md. */
  size?: ProgressSize;
  /** Figma `Tone` : primary (suit la marque), black (neutre, à côté d'une action bleue), white (sur fond sombre ou coloré). */
  tone?: ProgressTone;
  /** Ce que mesure la barre, lu par les lecteurs d'écran (« Dossier complété »). */
  label: string;
}

/** Barre de progression seule, sans libellé ni valeur. Figma : page « 📊 Atomes / Progress bar », set 82:51. */
export function ProgressBar({ value, size = 'md', tone = 'primary', label, className, style, ...rest }: ProgressBarProps) {
  const v = clamp(Math.round(value), 0, 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v}
      className={cx('w-full overflow-hidden rounded-[var(--radius-pill)]', className)}
      style={{ height: `var(--size-gauge-height-${size})`, background: tone === 'white' ? 'var(--color-alpha-white-16)' : 'var(--border-subtle)', ...style }}
      {...rest}
    >
      <div className="h-full rounded-[var(--radius-pill)] transition-[width] duration-[var(--motion-duration-fast)] ease-[var(--motion-easing-standard)]" style={{ width: `${v}%`, background: BAR_ON[tone] }} />
    </div>
  );
}

export interface ProgressSegmentedProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `Filled` : nombre de segments allumés. */
  filled: number;
  /** Nombre de segments, 3 à 5 (Figma `Show segment 4`, `Show segment 5`). Défaut : 5. */
  segments?: 3 | 4 | 5;
  size?: ProgressSize;
  tone?: ProgressTone;
  /** Ce que mesure la jauge (« Contrats renseignés »). */
  label: string;
}

/** Jauge segmentée : un segment par contrat attendu. Figma : page « 📊 Atomes / Progress segmented », set 282:111. */
export function ProgressSegmented({ filled, segments = 5, size = 'md', tone = 'primary', label, className, style, ...rest }: ProgressSegmentedProps) {
  const f = clamp(Math.round(filled), 0, segments);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={segments}
      aria-valuenow={f}
      aria-valuetext={`${f} sur ${segments}`}
      className={cx('flex w-full', className)}
      style={{ height: `var(--size-gauge-seg-h-${size})`, gap: `var(--space-gauge-seg-gap-${size})`, ...style }}
      {...rest}
    >
      {Array.from({ length: segments }, (_, i) => (
        <span key={i} className="h-full flex-1 rounded-[var(--radius-control)] transition-colors duration-[var(--motion-duration-fast)]" style={{ background: i < f ? SEG_ON[tone] : SEG_OFF[tone] }} />
      ))}
    </div>
  );
}

// Géométrie de la jauge en demi-cercle, relevée dans Figma (non liable à des variables) :
// rayon intérieur de l'anneau, et dépassement de l'arc après le dernier point allumé (en degrés).
const DIAL_INNER = { regular: { sm: 0.87, md: 0.87, lg: 0.87 }, bold: { sm: 0.8, md: 0.79, lg: 0.8 } } as const;
const DIAL_OVER: Record<ProgressSize, number> = { sm: 5.51, md: 4.13, lg: 3.83 };
const DIAL_TOTAL = 6;

export interface ProgressDialProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `Filled` : contrats renseignés, 0 à 6. À 6, la jauge passe aux couleurs « complet ». */
  filled: number;
  /** Figma `Size` : largeur 200 · 267 · 320. Défaut : md. */
  size?: ProgressSize;
  /** Figma `Weight` : regular ou bold (anneau plus épais, points plus gros). */
  weight?: 'regular' | 'bold';
  /** Texte lu par les lecteurs d'écran (« 2 contrats renseignés sur 6 »). */
  label: string;
}

/** Jauge en demi-cercle à six points, un par contrat. Figma : page « 📊 Atomes / Progress / Dial », set 16445:221. */
export function ProgressDial({ filled, size = 'md', weight = 'regular', label, className, style, ...rest }: ProgressDialProps) {
  const id = useId();
  const f = clamp(Math.round(filled), 0, DIAL_TOTAL);
  const inner = DIAL_INNER[weight][size];
  const rm = 50 * (1 + inner); // rayon du milieu de l'anneau, sur un demi-cercle de rayon 100
  const w = 100 * (1 - inner);
  const step = 180 / (DIAL_TOTAL + 1);
  const end = f === DIAL_TOTAL ? 180 : f * step + DIAL_OVER[size];
  const pt = (deg: number) => `${(100 - rm * Math.cos((deg * Math.PI) / 180)).toFixed(3)} ${(100 - rm * Math.sin((deg * Math.PI) / 180)).toFixed(3)}`;
  const arc = (deg: number) => `M ${pt(0)} A ${rm} ${rm} 0 0 1 ${pt(deg)}`;
  const complete = f === DIAL_TOTAL;
  const dot = weight === 'bold' ? `var(--size-contract-gauge-dot-bold-${size})` : `var(--size-dot-${size})`;
  return (
    <div role="img" aria-label={label} className={cx('relative shrink-0', className)} style={{ width: `var(--size-contract-gauge-dim-${size})`, aspectRatio: '2 / 1', ...style }} {...rest}>
      <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="0">
            <stop offset="0" style={{ stopColor: complete ? 'var(--gauge-complete-start)' : 'var(--chart-hint)' }} />
            <stop offset="1" style={{ stopColor: complete ? 'var(--gauge-complete-end)' : 'var(--gauge-segment-on)' }} />
          </linearGradient>
        </defs>
        <path d={arc(180)} fill="none" strokeWidth={w} style={{ stroke: complete ? 'var(--gauge-complete-track)' : 'var(--surface-soft-blue)' }} />
        {f > 0 && <path d={arc(end)} fill="none" strokeWidth={w} stroke={`url(#${id})`} />}
      </svg>
      {Array.from({ length: DIAL_TOTAL }, (_, i) => {
        const a = ((i + 1) * step * Math.PI) / 180;
        const s: CSSProperties = {
          width: dot,
          height: dot,
          left: `${50 - (rm / 2) * Math.cos(a)}%`,
          top: `${100 - rm * Math.sin(a)}%`,
          background: i < f ? 'var(--text-on-accent)' : 'var(--surface-accent-blue)'
        };
        return <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full" style={s} />;
      })}
    </div>
  );
}
