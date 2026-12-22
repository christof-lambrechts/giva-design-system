import { cx } from '../../../lib/cx';
import { ProgressBar } from '../../atoms/Progress';

type Taille = 'sm' | 'md' | 'lg';
const TEXTE = { sm: 'type-body-12-semibold', md: 'type-body-14-semibold', lg: 'type-body-16-semibold' };
const GAP = { sm: 'var(--space-4)', md: 'var(--space-8)', lg: 'var(--space-12)' };

export interface ProgressLabelledProps {
  /** Figma `Label`. */
  label: string;
  /** Avancement, de 0 à 100. */
  value: number;
  /** Figma `Value` : texte affiché à droite. Défaut : « 60 % ». */
  valueLabel?: string;
  /** Figma `Tone`. White : sur un fond foncé. Défaut : primary. */
  tone?: 'primary' | 'black' | 'white';
  /** Figma `Size`. Défaut : md. */
  size?: Taille;
  className?: string;
}

/** Barre de progression avec son libellé et sa valeur. Figma : page « 📊 Molécules / Progress / Labelled », set 84:165. */
export function ProgressLabelled({ label, value, valueLabel, tone = 'primary', size = 'md', className }: ProgressLabelledProps) {
  const blanc = tone === 'white';
  return (
    <div className={cx('flex flex-col font-[family-name:var(--font-family-body)]', className)} style={{ gap: GAP[size] }}>
      <div className={cx(TEXTE[size], 'flex items-center justify-between')} style={{ gap: 'var(--space-8)' }}>
        <span className={blanc ? 'text-[color:var(--text-on-inverse)]' : 'text-text-body'}>{label}</span>
        <span aria-hidden className={blanc ? 'text-[color:var(--text-on-inverse)]' : 'text-text-secondary'}>{valueLabel ?? `${Math.round(value)} %`}</span>
      </div>
      <ProgressBar value={value} size={size} tone={tone} label={label} />
    </div>
  );
}
