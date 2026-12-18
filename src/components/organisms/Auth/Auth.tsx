import { useEffect, useRef, useState, type ChangeEvent, type ClipboardEvent, type KeyboardEvent, type ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon } from '../../atoms/Icon';
import { Logo } from '../../atoms/Logo';

// Rythme des animations (ms), repris du DS Koovea. Le DS Giva n'a qu'un jeton de durée (motion/duration/fast) : à créer dans Figma si retenu.
const STAGGER = 60;
const MERGE = 300;
const HOLD = 600;
const SHAKE = [0, -8, 7, -5, 4, -2, 1, 0];
const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ---------- CodeInput : code de vérification à 6 chiffres ---------- */

export interface CodeInputLabels {
  group: string;
  digit: (n: number) => string;
  resend: string;
  resendIn: (t: string) => string;
  verified: string;
}
const FR: CodeInputLabels = { group: 'Code de vérification', digit: (n) => `Chiffre ${n}`, resend: 'Renvoyer le code', resendIn: (t) => `dans ${t}`, verified: 'Code vérifié' };

export interface CodeInputProps {
  /** Les chiffres saisis. */
  value: string;
  onChange: (value: string) => void;
  /** Nombre de cases. Défaut : 6. */
  length?: number;
  /** Message sous les cases ; passe les cases en erreur et les secoue. */
  error?: ReactNode;
  /** Changer cette valeur (compteur d'essais) rejoue la secousse sur une nouvelle erreur identique. */
  errorKey?: number | string;
  /** Secondes avant de pouvoir renvoyer le code. 0 : lien actif. */
  countdown?: number;
  onResend?: () => void;
  autoFocus?: boolean;
  /** 'success' : les cases passent à la couleur de marque une par une, se rejoignent au centre et laissent place à une coche ; puis onVerified. */
  status?: 'success';
  /** Fin de l'animation de validation (environ 1,2 s ; 0,4 s si l'utilisateur limite les animations). */
  onVerified?: () => void;
  labels?: CodeInputLabels;
  className?: string;
}

/**
 * Code de vérification : cases à la hauteur des champs Lg, un espace au milieu. Collage réparti, flèches et retour arrière.
 * Repris du DS Koovea aux variables Giva. Pas encore dans Figma.
 */
export function CodeInput({ value, onChange, length = 6, error, errorKey, countdown, onResend, autoFocus, status, onVerified, labels = FR, className }: CodeInputProps) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const row = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'idle' | 'success' | 'merging' | 'verified'>('idle');
  const done = useRef(onVerified);
  done.current = onVerified;

  // Code faux : secousse de 0,4 s et retour à la première case.
  useEffect(() => {
    if (!error) return;
    refs.current[0]?.focus();
    if (!reduced()) row.current?.animate?.(SHAKE.map((x) => ({ transform: `translateX(${x}px)` })), { duration: 400, easing: 'cubic-bezier(.36,.07,.19,.97)' });
  }, [error, errorKey]);

  useEffect(() => {
    if (status !== 'success') { setPhase('idle'); return undefined; }
    if (reduced()) { setPhase('verified'); const t = setTimeout(() => done.current?.(), 400); return () => clearTimeout(t); }
    setPhase('success');
    const t1 = setTimeout(() => setPhase('merging'), length * STAGGER + 250);
    const t2 = setTimeout(() => setPhase('verified'), length * STAGGER + 250 + MERGE);
    const t3 = setTimeout(() => done.current?.(), length * STAGGER + 250 + MERGE + HOLD);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [status, length]);

  const digits = Array.from({ length }, (_, i) => value[i] ?? '');
  const half = Math.ceil(length / 2);
  const set = (i: number, d: string) => { const n = digits.slice(); n[i] = d; onChange(n.join('').replace(/\s/g, '').slice(0, length)); };
  const onKey = (i: number) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowRight' && i < length - 1) refs.current[i + 1]?.focus();
  };
  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const d = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!d) return;
    e.preventDefault();
    onChange(d);
    refs.current[Math.min(d.length, length - 1)]?.focus();
  };
  const mm = countdown ? `${Math.floor(countdown / 60)}:${String(countdown % 60).padStart(2, '0')}` : '';
  const ok = phase !== 'idle';
  const merged = phase === 'merging' || phase === 'verified';

  return (
    <div className={cx('flex flex-col gap-[var(--space-12)] font-[family-name:var(--font-family-body)]', className)}>
      <div ref={row} role="group" aria-label={labels.group} className="relative flex w-fit gap-[var(--space-8)]">
        {digits.map((d, i) => {
          // Déplacement de la case vers le centre de la rangée (l'espace du milieu compris).
          const k = (length - 1) / 2 - i;
          const dx = `calc(${k} * (var(--size-control-height-md) + var(--space-8)) ${i < half ? '+' : '-'} var(--space-8) / 2)`;
          return (
            <span key={i} className="contents">
              {i === half && <span aria-hidden className="w-[var(--space-8)] flex-none" />}
              <input
                ref={(el) => { refs.current[i] = el; }}
                aria-label={labels.digit(i + 1)}
                aria-invalid={!!error || undefined}
                autoComplete={i === 0 ? 'one-time-code' : 'off'}
                autoFocus={autoFocus && i === 0}
                inputMode="numeric"
                maxLength={1}
                readOnly={ok}
                value={d}
                onChange={(e: ChangeEvent<HTMLInputElement>) => { const ch = e.target.value.replace(/\D/g, '').slice(-1); set(i, ch); if (ch && i < length - 1) refs.current[i + 1]?.focus(); }}
                onKeyDown={onKey(i)}
                onPaste={onPaste}
                className={cx(
                  'type-body-18-semibold box-border h-[var(--size-control-height-lg)] w-[var(--size-control-height-md)] rounded-[var(--radius-field-md)] border border-solid p-0 text-center outline-none [caret-color:var(--field-border-focus)]',
                  ok
                    ? 'border-action-primary-bg bg-surface-soft-blue text-[color:var(--text-link)]'
                    : error
                      ? 'border-field-border-error bg-field-bg text-field-helper-error shadow-[inset_0_0_0_1px_var(--field-border-error)]'
                      : 'border-field-border bg-field-bg text-field-text hover:border-field-border-hover focus:border-field-border-focus focus:shadow-[inset_0_0_0_1px_var(--field-border-focus)]'
                )}
                style={{
                  opacity: phase === 'verified' ? 0 : phase === 'merging' ? 0.85 : 1,
                  transform: merged ? `translateX(${dx}) scale(.92)` : 'none',
                  transition: ok ? `border-color .2s, background-color .2s, color .2s, transform ${MERGE}ms cubic-bezier(.4,0,.2,1), opacity ${MERGE}ms` : 'border-color var(--motion-duration-fast), box-shadow var(--motion-duration-fast)',
                  transitionDelay: phase === 'success' ? `${i * STAGGER}ms` : '0s'
                }}
              />
            </span>
          );
        })}
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 flex h-[var(--size-control-height-lg)] w-[var(--size-control-height-lg)] -translate-x-1/2 items-center justify-center rounded-full bg-action-primary-bg text-action-primary-fg shadow-ds-md"
          style={{ opacity: phase === 'verified' ? 1 : 0, scale: phase === 'verified' ? '1' : '.6', transition: 'opacity .25s, scale .35s cubic-bezier(.34,1.56,.64,1)' }}
        >
          <Icon name="check" style={{ width: 'var(--space-32)', height: 'var(--space-32)' }} />
        </span>
      </div>
      {ok && <span role="status" className="sr-only">{labels.verified}</span>}
      {error && <p key={errorKey} role="alert" className="type-body-12-regular m-0 max-w-[360px] text-field-helper-error">{error}</p>}
      {onResend && (
        <p className="type-body-12-regular m-0 flex gap-[var(--space-4)] transition-opacity" style={{ opacity: ok ? 0 : 1 }}>
          <button type="button" disabled={!!countdown} onClick={onResend} className="cursor-pointer border-0 bg-transparent p-0 font-semibold text-[color:var(--text-link)] [font-size:inherit] disabled:cursor-default disabled:text-text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]">
            {labels.resend}
          </button>
          {countdown ? <span className="text-text-muted">{labels.resendIn(mm)}</span> : null}
        </p>
      )}
    </div>
  );
}

/* ---------- PasswordStrength ---------- */

export type PasswordLevel = 'weak' | 'medium' | 'good' | 'excellent';
const LEVEL: Record<PasswordLevel, [number, string, 'error' | 'warning' | 'success']> = { weak: [1, 'Faible', 'error'], medium: [2, 'Moyen', 'warning'], good: [3, 'Bon', 'success'], excellent: [4, 'Excellent', 'success'] };

export interface PasswordStrengthProps {
  level: PasswordLevel;
  /** Règles et leur état (coche verte quand la règle est respectée). */
  rules?: Array<{ label: string; ok: boolean }>;
  className?: string;
}

/** Force du mot de passe : 4 segments, libellé du niveau, règles cochées. */
export function PasswordStrength({ level, rules, className }: PasswordStrengthProps) {
  const [n, label, tone] = LEVEL[level];
  return (
    <div className={cx('flex flex-col gap-[var(--space-8)] font-[family-name:var(--font-family-body)]', className)}>
      <div className="flex items-center gap-[var(--space-12)]">
        <div aria-hidden className="flex flex-1 gap-[var(--space-4)]">
          {[1, 2, 3, 4].map((i) => (
            <span key={i} className="h-[var(--size-gauge-height-sm)] flex-1 rounded-[var(--radius-pill)] transition-colors duration-[var(--motion-duration-fast)]" style={{ background: i <= n ? `var(--feedback-${tone}-accent)` : 'var(--border-subtle)' }} />
          ))}
        </div>
        <span aria-live="polite" className="type-body-12-medium" style={{ color: `var(--feedback-${tone}-text)` }}>{label}</span>
      </div>
      {rules && (
        <ul className="m-0 flex list-none flex-col gap-[var(--space-4)] p-0">
          {rules.map((r) => (
            <li key={r.label} className="type-body-12-regular flex items-center gap-[var(--space-8)] transition-colors duration-[var(--motion-duration-fast)]" style={{ color: r.ok ? 'var(--feedback-success-text)' : 'var(--text-muted)' }}>
              <Icon name={r.ok ? 'check' : 'close'} size={16} />
              {r.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- AuthPanel ---------- */

export interface AuthPanelProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  /** Illustration du bas (dessin de marque, capture du produit). */
  illustration?: ReactNode;
  className?: string;
}

/** Colonne de marque des écrans de connexion : logo, accroche, illustration, sur le dégradé de la marque (Gradient/Journey, suit le partenaire). */
export function AuthPanel({ title = 'Vos assurances, mieux négociées.', subtitle = 'Déposez vos contrats : Giva compare les garanties et négocie pour vous.', illustration, className }: AuthPanelProps) {
  return (
    <aside className={cx('flex h-full min-h-0 flex-col gap-[var(--space-32)] overflow-hidden bg-gradient-journey', className)}>
      <div className="flex flex-col gap-[var(--space-32)] px-[var(--space-64)] pt-[var(--space-64)]">
        <Logo size="lg" className="self-start" />
        <div className="flex max-w-[460px] flex-col gap-[var(--space-12)]">
          <h2 className="type-h3 m-0 text-text-heading">{title}</h2>
          {subtitle && <p className="type-body-16-regular m-0 text-text-secondary">{subtitle}</p>}
        </div>
      </div>
      {illustration && <div className="flex min-h-0 flex-1 items-end px-[var(--space-64)] pb-[var(--space-48)]">{illustration}</div>}
    </aside>
  );
}
