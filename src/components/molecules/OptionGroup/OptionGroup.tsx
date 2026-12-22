import { useId, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Option } from '../Option';

export interface OptionGroupItem { value: string; label: ReactNode; description?: ReactNode; disabled?: boolean }

export interface OptionGroupProps {
  /** Figma `Label` et `Show label` : la question posée. */
  label?: ReactNode;
  options: OptionGroupItem[];
  value?: string;
  onValueChange?: (value: string) => void;
  /** Figma `Direction`. Horizontal : options côte à côte, de même largeur. Défaut : vertical. */
  direction?: 'vertical' | 'horizontal';
  /** Taille des options. Défaut : md. */
  size?: 'sm' | 'md' | 'lg';
  name?: string;
  className?: string;
}

/** Un choix unique parmi deux à quatre options encadrées, sous une question. Figma : page « ✏️ Molécules / Option group », set 17377:2721. */
export function OptionGroup({ label, options, value, onValueChange, direction = 'vertical', size = 'md', name, className }: OptionGroupProps) {
  const auto = useId();
  return (
    <fieldset className={cx('m-0 flex min-w-0 flex-col border-0 p-0', className)} style={{ gap: 'var(--space-option-group-label-gap)' }}>
      {label != null && <legend className="type-body-14-semibold mb-[var(--space-option-group-label-gap)] p-0 text-field-label">{label}</legend>}
      <div className={cx('flex', direction === 'horizontal' ? 'flex-row [&>*]:flex-1' : 'flex-col')} style={{ gap: 'var(--space-option-group-gap)' }}>
        {options.map((o) => (
          <Option key={o.value} type="radio" size={size} name={name ?? auto} value={o.value} label={o.label} description={o.description} disabled={o.disabled} checked={value === o.value} onChange={() => onValueChange?.(o.value)} />
        ))}
      </div>
    </fieldset>
  );
}
