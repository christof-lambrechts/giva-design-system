import { useEffect, useId, useRef, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { IconButton } from '../../atoms/IconButton';

export interface DrawerProps {
  /** Titre de l'en-tête (Sheet header, Figma `Title`). */
  title: string;
  /** Ligne sous le titre (rôle, forme juridique). */
  description?: ReactNode;
  /** Corps : des `DrawerSection`. Il défile entre l'en-tête et le pied. */
  children: ReactNode;
  /** Figma `Show footer` : actions du pied (secondaire puis principale). */
  footer?: ReactNode;
  /** Figma `Show close`. Sans `onClose`, pas de croix. */
  onClose?: () => void;
  /** Figma `Placement` : overlay (superposé sur un voile, avec ombre) ou inline (posé dans la page, en colonne). Défaut : overlay. */
  placement?: 'overlay' | 'inline';
  /** Figma `Size` : desktop (480 à droite) ou mobile (feuille depuis le bas). Défaut : desktop. */
  size?: 'desktop' | 'mobile';
  /** Overlay seulement : le voile reste dans le parent positionné le plus proche au lieu de couvrir la fenêtre (cadre de téléphone, démonstration). */
  contained?: boolean;
  className?: string;
}

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Panneau de détail ouvert au clic sur une carte (personne, entreprise, contrat).
 * Figma : page « 🧩 Organismes / Drawer », set 17335:251. Le monter seulement quand il est ouvert.
 * Overlay : Échap et clic sur le voile ferment, le focus entre dans le panneau et revient à l'élément d'origine à la fermeture.
 */
export function Drawer({ title, description, children, footer, onClose, placement = 'overlay', size = 'desktop', contained = false, className }: DrawerProps) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const overlay = placement === 'overlay';
  const mobile = size === 'mobile';
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const from = document.activeElement as HTMLElement | null;
    if (overlay) el.focus();
    if (!reduced()) el.animate([{ opacity: 0, transform: overlay && mobile ? 'translateY(var(--space-48))' : 'translateX(var(--space-24))' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(0.2, 0, 0, 1)' });
    return () => { if (overlay) from?.focus?.(); };
  }, [overlay, mobile]);
  const body = (
    <div
      ref={panel}
      role={overlay ? 'dialog' : 'region'}
      aria-modal={overlay || undefined}
      aria-labelledby={id}
      tabIndex={-1}
      onKeyDown={(e) => { if (overlay && e.key === 'Escape') onClose?.(); }}
      className={cx('relative box-border flex max-h-full min-h-0 flex-col bg-surface-raised font-[family-name:var(--font-family-body)] outline-none', overlay ? 'shadow-ds-lg' : 'h-full', overlay && mobile ? 'w-full' : 'w-[var(--size-drawer-width-desktop)] max-w-full', !overlay && className)}
      style={overlay && mobile ? { borderTopLeftRadius: 'var(--radius-drawer)', borderTopRightRadius: 'var(--radius-drawer)', height: '100%' } : { borderRadius: overlay ? 'var(--radius-drawer)' : 'var(--radius-drawer-inline)', height: '100%' }}
    >
      <header className="flex shrink-0 flex-col" style={{ gap: 'var(--space-4)', padding: `var(--space-drawer-pad) ${onClose ? 'var(--space-drawer-title-end)' : 'var(--space-drawer-pad)'} 0 var(--space-drawer-pad)` }}>
        <h2 id={id} className="type-h4 m-0 text-text-heading">{title}</h2>
        {description != null && <p className="type-body-14-regular m-0 text-text-secondary">{description}</p>}
      </header>
      {onClose && <span className="absolute" style={{ right: 'var(--space-drawer-pad-end)', top: 'var(--space-drawer-pad-end)' }}><IconButton type="ghost" icon="close" label="Fermer" onClick={onClose} /></span>}
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto" style={{ gap: 'var(--space-drawer-section-gap)', padding: 'var(--space-drawer-pad)' }}>{children}</div>
      {footer && <footer className="flex shrink-0 items-center border-0 border-t border-solid border-border-subtle [&>*:last-child]:flex-1" style={{ gap: 'var(--space-drawer-footer-gap)', padding: 'var(--space-drawer-pad)' }}>{footer}</footer>}
    </div>
  );
  if (!overlay) return body;
  return (
    <div className={cx(contained ? 'absolute' : 'fixed', 'inset-0 z-50 box-border flex', mobile ? 'items-end' : 'justify-end', className)} style={{ padding: mobile ? 'var(--space-drawer-mobile-offset-top) 0 0' : 'var(--space-drawer-offset)' }}>
      <button type="button" aria-label="Fermer le panneau" tabIndex={-1} onClick={onClose} className="absolute inset-0 cursor-default border-0 bg-[color:var(--surface-scrim)] p-0" />
      {body}
    </div>
  );
}

export interface DrawerSectionProps {
  /** Figma `Section 1 title`, `Section 2 title` : titre en capitales. */
  title: string;
  children: ReactNode;
}

/** Section du corps d'un Drawer : titre en capitales puis contenu. */
export function DrawerSection({ title, children }: DrawerSectionProps) {
  return (
    <section className="flex flex-col" style={{ gap: 'var(--space-drawer-title-gap)' }}>
      <h3 className="type-body-11-semibold m-0 uppercase text-text-muted">{title}</h3>
      {children}
    </section>
  );
}
