import { cx } from '../../../lib/cx';
import { Icon } from '../../atoms/Icon';

export interface AddressChipProps {
  /** Figma `Address`. */
  address: string;
  /** Figma `State = Invalid` : adresse mal formée. */
  invalid?: boolean;
  onRemove?: () => void;
  className?: string;
}

/** Adresse e-mail en pastille, avec croix (champs À, Cc, Cci). Figma : page « ✏️ Molécules / Recipient field », set 17615:1919. */
export function AddressChip({ address, invalid = false, onRemove, className }: AddressChipProps) {
  return (
    <span
      className={cx(
        'type-body-12-medium inline-flex max-w-full items-center whitespace-nowrap rounded-[var(--radius-address-chip)] transition-colors duration-[var(--motion-duration-fast)]',
        invalid ? 'bg-[color:var(--surface-address-chip-bg-invalid)] text-[color:var(--text-address-chip-invalid)]' : 'bg-[color:var(--surface-address-chip-bg)] text-[color:var(--text-address-chip)] hover:bg-[color:var(--surface-address-chip-bg-hover)]',
        className
      )}
      style={{ height: 'var(--size-address-chip-height)', paddingLeft: 'var(--space-address-chip-pad-left)', paddingRight: 'var(--space-address-chip-pad-right)', gap: 'var(--space-address-chip-gap)' }}
    >
      <span className="min-w-0 overflow-hidden text-ellipsis">{address}</span>
      <button type="button" onClick={onRemove} aria-label={`Retirer ${address}`} className={cx('inline-flex cursor-pointer rounded-full border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--border-focus)]', invalid ? 'text-[color:var(--text-address-chip-invalid)]' : 'text-[color:var(--icon-address-chip-remove)]')}>
        <Icon name="close" style={{ width: 'var(--size-icon-sm)', height: 'var(--size-icon-sm)' }} />
      </button>
    </span>
  );
}
