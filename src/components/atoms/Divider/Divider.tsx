import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';

export type DividerSize = 'sm' | 'md' | 'lg';
export type DividerType = 'plain' | 'label' | 'vertical';

const LABEL: Record<DividerSize, string> = { sm: 'type-body-12-semibold', md: 'type-body-14-semibold', lg: 'type-body-16-semibold' };

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `Type` : plain (trait), label (trait · texte · trait), vertical (entre deux contrôles). Déduit : `label` fourni → label. */
  type?: DividerType;
  /** Figma `Size` : écart autour du libellé, ou hauteur du trait vertical (celle des contrôles). Défaut : md. */
  size?: DividerSize;
  /** Figma `Label` : « OU » par défaut dans Figma. */
  label?: ReactNode;
}

const line = 'bg-border-subtle';

/** Séparateur du DS Giva. Figma : page « 🧱 Atomes / Divider », set 296:27. Le type Logo attend le composant Logo. */
export function Divider({ type, size = 'md', label, className, style, ...rest }: DividerProps) {
  const t: DividerType = type ?? (label ? 'label' : 'plain');
  if (t === 'vertical')
    return <div role="separator" aria-orientation="vertical" className={cx('shrink-0', line, className)} style={{ width: 'var(--size-border-1)', height: `var(--size-control-height-${size})`, ...style }} {...rest} />;
  const trait = <span aria-hidden className={cx('flex-1', line)} style={{ height: 'var(--size-border-1)' }} />;
  return (
    <div role="separator" className={cx('flex w-full items-center', className)} style={{ gap: `var(--space-divider-gap-${size})`, ...style }} {...rest}>
      {trait}
      {t === 'label' && (
        <>
          <span className={cx(LABEL[size], 'text-text-muted')}>{label ?? 'OU'}</span>
          {trait}
        </>
      )}
    </div>
  );
}
