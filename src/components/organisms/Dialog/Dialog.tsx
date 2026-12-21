import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { IconButton } from '../../atoms/IconButton';

export interface DialogProps {
  /** Figma `Eyebrow` et `Show eyebrow` : surtitre en capitales (« MON FOYER »). */
  eyebrow?: ReactNode;
  /** Figma `Title`. */
  title: ReactNode;
  /** Figma `Description` et `Show description`. */
  description?: ReactNode;
  /** Figma `Show required note` : « Les champs marqués d'un astérisque (*) sont obligatoires. » */
  requiredNote?: boolean;
  /** Contenu : champs, zone de dépôt, texte. */
  children?: ReactNode;
  /** Figma `Show footer` : un bouton Secondary (Annuler) et l'action principale, alignés à droite. */
  footer?: ReactNode;
  /** Figma `Show close`. Sans `onClose`, pas de croix, et ni Échap ni le voile ne ferment. */
  onClose?: () => void;
  /** Figma `Size` : sm 400 · md 520 · lg 640 ; mobile : feuille pleine largeur qui monte du bas. Défaut : md. */
  size?: 'sm' | 'md' | 'lg' | 'mobile';
  /** Le voile reste dans le parent positionné le plus proche au lieu de couvrir la fenêtre (cadre de téléphone, démonstration). */
  contained?: boolean;
  className?: string;
}

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Fenêtre de l'espace client, posée sur un voile. Figma : page « 🧩 Organismes / Dialog », set 17310:3431. La monter seulement quand elle est ouverte.
 * Le focus entre dans la fenêtre et y reste (Tab tourne en boucle), Échap et le clic sur le voile ferment, le focus revient ensuite à l'élément d'origine.
 */
export function Dialog({ eyebrow, title, description, requiredNote = false, children, footer, onClose, size = 'md', contained = false, className }: DialogProps) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const mobile = size === 'mobile';
  useEffect(() => {
    const el = panel.current;
    if (!el) return undefined;
    const before = document.activeElement as HTMLElement | null;
    (el.querySelector<HTMLElement>('[data-autofocus]') ?? el).focus({ preventScroll: true });
    if (!reduced() && typeof el.animate === 'function') {
      el.animate(mobile ? [{ transform: 'translateY(100%)' }, { transform: 'none' }] : [{ opacity: 0, transform: 'translateY(var(--space-16))' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(0.2, 0, 0, 1)' });
    }
    return () => before?.focus?.({ preventScroll: true });
  }, [mobile]);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' && onClose) { e.stopPropagation(); onClose(); return; }
    if (e.key !== 'Tab') return;
    const f = Array.from(panel.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter((x) => x.offsetParent !== null);
    if (!f.length) { e.preventDefault(); return; }
    const first = f[0]; const last = f[f.length - 1]; const a = document.activeElement;
    if (e.shiftKey && (a === first || a === panel.current)) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  };
  return (
    <div className={cx(contained ? 'absolute' : 'fixed', 'inset-0 z-50 flex justify-center', mobile ? 'items-end' : 'items-center')} style={mobile ? undefined : { padding: 'var(--space-stack-lg)' }}>
      <button type="button" aria-label="Fermer la fenêtre" tabIndex={-1} onClick={onClose} className="absolute inset-0 cursor-default border-0 bg-[color:var(--surface-scrim)] p-0" />
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={description != null ? `${id}-d` : undefined} tabIndex={-1} onKeyDown={onKey}
        className={cx('relative box-border flex max-h-full flex-col overflow-y-auto bg-surface-raised font-[family-name:var(--font-family-body)] shadow-ds-lg outline-none', className)}
        style={{ borderRadius: mobile ? 'var(--radius-dialog) var(--radius-dialog) 0 0' : 'var(--radius-dialog)', gap: 'var(--space-dialog-gap)', maxWidth: '100%', padding: 'var(--space-dialog-pad)', width: mobile ? '100%' : `var(--size-dialog-width-${size})` }}>
        <div className="flex items-start" style={{ gap: 'var(--space-dialog-gap)' }}>
          <div className="flex min-w-0 flex-1 flex-col" style={{ gap: 'var(--space-dialog-header-gap)' }}>
            {eyebrow != null && <p className="type-body-12-semibold m-0 uppercase tracking-wide text-text-muted">{eyebrow}</p>}
            <h2 id={`${id}-t`} className="type-h4 m-0 text-text-heading">{title}</h2>
            {description != null && <p id={`${id}-d`} className="type-body-16-regular m-0 text-text-secondary">{description}</p>}
          </div>
          {onClose && <IconButton type="tertiary" size="sm" icon="close" label="Fermer" onClick={onClose} />}
        </div>
        {requiredNote && <p className="type-body-12-regular m-0 text-text-muted">Les champs marqués d’un astérisque (*) sont obligatoires.</p>}
        {children != null && <div className="flex flex-col" style={{ gap: 'var(--space-dialog-gap)' }}>{children}</div>}
        {footer != null && <div className={cx('flex', mobile ? 'flex-col-reverse' : 'justify-end')} style={{ gap: 'var(--space-dialog-actions-gap)' }}>{footer}</div>}
      </div>
    </div>
  );
}
