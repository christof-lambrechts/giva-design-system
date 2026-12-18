import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../../lib/cx';
import { Icon } from '../../atoms/Icon';

export interface BreadcrumbItem {
  label: ReactNode;
  /** Adresse du niveau. Absente sur le dernier élément (la page actuelle). */
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** Les niveaux, du premier à la page actuelle (2 à 4 dans Figma : `Level 1` à `Level 3`, `Current page`). */
  items: BreadcrumbItem[];
}

/** Fil d'Ariane. Le dernier élément est la page actuelle, non cliquable. Figma : page « 🧭 Molécules / Breadcrumb », composant 17611:385. */
export function Breadcrumb({ items, className, ...rest }: BreadcrumbProps) {
  return (
    <nav aria-label="Fil d'Ariane" className={cx('type-body-12-regular', className)} {...rest}>
      <ol className="m-0 flex list-none flex-wrap items-center p-0" style={{ gap: 'var(--space-breadcrumb-gap)' }}>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center" style={{ gap: 'var(--space-breadcrumb-gap)' }}>
              {last ? (
                <span aria-current="page" className="text-[color:var(--text-breadcrumb-current)]">{it.label}</span>
              ) : (
                <>
                  <a href={it.href} onClick={it.onClick} className="text-[color:var(--text-breadcrumb-link)] no-underline hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--border-focus)]">
                    {it.label}
                  </a>
                  <Icon name="chevron-right" style={{ width: 'var(--size-breadcrumb-separator)', height: 'var(--size-breadcrumb-separator)', color: 'var(--icon-breadcrumb-separator)' }} />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
