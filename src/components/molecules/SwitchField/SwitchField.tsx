import { useId, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Switch, type SwitchProps } from '../../atoms/Switch';

export interface SwitchFieldProps extends Omit<SwitchProps, 'label' | 'size'> {
  /** Figma `Label`. */
  label: ReactNode;
  /** Figma `Description` (`Show description`). */
  description?: ReactNode;
  /** Figma `Size` : sm · md (taille de l'interrupteur). Défaut : md. */
  size?: 'sm' | 'md';
}

/** Interrupteur avec libellé et description (accord RGPD, réglage). Figma : page « ✏️ Molécules / Switch field », set 17483:31278. */
export function SwitchField({ label, description, size = 'md', className, ...rest }: SwitchFieldProps) {
  const id = useId();
  return (
    <div className={cx('flex items-start justify-between font-[family-name:var(--font-family-body)]', className)} style={{ gap: 'var(--space-switch-field-gap)' }}>
      <div className="flex min-w-0 flex-1 flex-col" style={{ gap: 'var(--space-switch-field-text-gap)' }}>
        <span id={`${id}-l`} className="type-body-14-semibold text-field-label">{label}</span>
        {description && <span id={`${id}-d`} className="type-body-12-regular text-field-helper">{description}</span>}
      </div>
      <Switch size={size} aria-labelledby={`${id}-l`} aria-describedby={description ? `${id}-d` : undefined} {...rest} />
    </div>
  );
}
