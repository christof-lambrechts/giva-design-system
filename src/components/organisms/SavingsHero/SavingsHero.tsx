import { useRef, type HTMLAttributes } from 'react';

import { cx } from '../../../lib/cx';
import { useNarrow } from '../../../lib/useNarrow';
import { Illustration, type IllustrationType } from '../../atoms/Illustration';
import { Marker } from '../../atoms/Marker';
import { ProgressDial } from '../../atoms/Progress';

export interface SavingsHeroProps extends HTMLAttributes<HTMLElement> {
  /** Figma `Label`. Défaut : « Économies estimées ». */
  label?: string;
  /** Figma `Amount` : montant estimé, déjà mis en forme (« ~720 € »). */
  amount: string;
  /** Figma `Period`. Défaut : « /an ». */
  period?: string;
  /** Jauge exposée, Figma `Filled` : contrats ajoutés, de 0 à 6. */
  filled: number;
  /** Figma `Show marker` : repère « n contrats sur 6 ajoutés ». Défaut : true. */
  showMarker?: boolean;
  /** Texte du repère. Défaut : calculé depuis `filled`. */
  markerLabel?: string;
  /** Figma `Show illustration`. Défaut : true. Masquée d'office quand l'encart est trop étroit. */
  showIllustration?: boolean;
  /** Illustration exposée. Défaut : economies. */
  illustration?: IllustrationType;
  /** Figma `Size` : desktop (jauge à gauche, posée sur le bord bas) ou mobile (jauge au-dessus de l'encart). */
  size?: 'desktop' | 'mobile';
}

const GRADIENT = 'linear-gradient(90deg, var(--surface-savings-hero-gradient-start) 0%, var(--surface-savings-hero-gradient-mid) 48%, var(--surface-savings-hero-gradient-end) 100%)';

/**
 * Bandeau d'économies de l'accueil : jauge des contrats ajoutés et encart blanc avec le montant estimé.
 * Figma : page « 📊 Organismes / Savings hero », set 17488:80. Le fond en dégradé suit la marque.
 */
export function SavingsHero({ label = 'Économies estimées', amount, period = '/an', filled, showMarker = true, markerLabel, showIllustration = true, illustration = 'economies', size = 'desktop', className, style, ...rest }: SavingsHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Encart étroit (sous size/contract-gauge/dim/lg) : l'illustration laisse la place au montant.
  const narrow = useNarrow(ref, '--size-contract-gauge-dim-lg');
  const mobile = size === 'mobile';
  const n = Math.max(0, Math.min(6, Math.round(filled)));
  const marker = markerLabel ?? `${n} contrat${n > 1 ? 's' : ''} sur 6 ajouté${n > 1 ? 's' : ''}`;
  return (
    <section
      aria-label={`${label} : ${amount} ${period}`}
      className={cx('box-border flex w-full overflow-hidden font-[family-name:var(--font-family-body)]', mobile ? 'flex-col items-center' : 'items-stretch', className)}
      style={{
        background: GRADIENT,
        borderRadius: 'var(--radius-savings-hero)',
        gap: mobile ? 'var(--space-savings-hero-mobile-pad)' : 'var(--space-savings-hero-gap)',
        padding: mobile
          ? 'var(--space-savings-hero-pad-top) var(--space-savings-hero-mobile-pad) var(--space-savings-hero-mobile-pad)'
          : 'var(--space-savings-hero-pad-top) var(--space-savings-hero-pad-end) 0 var(--space-savings-hero-pad-start)',
        ...style
      }}
      {...rest}
    >
      <div className={cx('flex shrink-0', mobile ? '' : 'items-end')}>
        <ProgressDial filled={n} size="md" weight="bold" label={marker} />
      </div>
      <div className={cx('flex min-w-0 flex-col justify-center', mobile ? 'w-full' : 'flex-1')} style={{ paddingBottom: mobile ? undefined : 'var(--space-savings-hero-pad-end)' }}>
        <div ref={ref} className="box-border flex items-center bg-[color:var(--surface-savings-hero-panel)] shadow-ds-md" style={{ borderRadius: 'var(--radius-savings-hero-panel)', gap: 'var(--space-savings-hero-panel-gap)', padding: 'var(--space-savings-hero-panel-pad-y) var(--space-savings-hero-panel-pad-x)' }}>
          <div className="flex min-w-0 flex-1 flex-col items-start" style={{ gap: 'var(--space-savings-hero-text-gap)' }}>
            <div>
              <p className="type-body-12-regular m-0 text-text-body">{label}</p>
              <p className="m-0 flex items-baseline whitespace-nowrap text-text-heading" style={{ gap: 'var(--space-4)' }}>
                <span className="type-h2">{amount}</span>
                <span className="type-h5">{period}</span>
              </p>
            </div>
            {showMarker && <Marker size="xs" tone="blue">{marker}</Marker>}
          </div>
          {showIllustration && !narrow && <Illustration type={illustration} className="shrink-0" />}
        </div>
      </div>
    </section>
  );
}
