import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon, type IconName } from '../../atoms/Icon';

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `Text`. */
  children: ReactNode;
  /** Figma `Glyph`. Défaut : badge-info. */
  icon?: IconName;
  /** Figma `Show action` : un bouton Tertiary Sm sous le texte. */
  action?: ReactNode;
  /** Figma `Tone`. Défaut : neutral. */
  tone?: 'neutral' | 'blue' | 'peach';
  /** Figma `Size`. Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
}

const TONE = { neutral: 'bg-surface-subtle', blue: 'bg-surface-soft-blue', peach: 'bg-surface-soft-beige' } as const;
const TEXT = { sm: 'type-body-12-regular', md: 'type-body-12-regular', lg: 'type-body-14-regular' } as const;
const PAD = { sm: 'var(--space-8)', md: 'var(--space-12)', lg: 'var(--space-16)' } as const;
const DOT = { sm: 'var(--space-24)', md: 'var(--space-32)', lg: 'var(--space-40)' } as const;

/** Encadré d'information discret, dans le fil d'un écran : une précision, une réassurance, une règle. Figma : page « 💬 Molécules / Callout », set 16466:1356. Ce n'est pas une alerte : il n'interrompt pas la lecture. */
export function Callout({ children, icon = 'badge-info', action, tone = 'neutral', size = 'md', className, style, ...rest }: CalloutProps) {
  return (
    <div className={cx('box-border flex w-full items-start font-[family-name:var(--font-family-body)]', TONE[tone], className)} style={{ borderRadius: 'var(--radius-card)', gap: 'var(--space-12)', padding: PAD[size], ...style }} {...rest}>
      <span aria-hidden className="inline-flex shrink-0 items-center justify-center bg-surface-raised text-text-secondary" style={{ borderRadius: 'var(--radius-pill)', height: DOT[size], width: DOT[size] }}><Icon name={icon} size={16} /></span>
      <div className="flex min-w-0 flex-1 flex-col items-start self-center" style={{ gap: 'var(--space-8)' }}>
        <div className={cx(TEXT[size], 'text-text-secondary')}>{children}</div>
        {action}
      </div>
    </div>
  );
}
