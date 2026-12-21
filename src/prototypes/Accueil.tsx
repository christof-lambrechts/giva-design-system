import { useState } from 'react';

import { IconButton } from '../components/atoms/IconButton';
import { SpaceSwitcher } from '../components/molecules/SpaceSwitcher';
import { ActionBanner } from '../components/organisms/ActionBanner';
import { BottomNav, type BottomNavItem } from '../components/organisms/BottomNav';
import { SavingsHero } from '../components/organisms/SavingsHero';
import { SideMenu, type SideMenuItem } from '../components/organisms/SideMenu';
import { AppLayout, AppSurface } from '../components/templates/AppLayout';
import { MobileScreen } from '../components/templates/MobileScreen';

const MENU: SideMenuItem[] = [
  { id: 'accueil', label: 'Accueil', icon: 'home-02', activeIcon: 'duotone/home-02' },
  { id: 'situation', label: 'Ma situation', icon: 'multi-user', activeIcon: 'duotone/multi-user' },
  { id: 'contrats', label: 'Mes contrats', icon: 'contract-01', activeIcon: 'duotone/contract-01', counter: 4 },
  { id: 'proposition', label: 'Ma proposition', icon: 'new-releases', activeIcon: 'duotone/new-releases' }
];
const NAV: BottomNavItem[] = MENU.map(({ id, label, icon, activeIcon }) => ({ id, label, icon, activeIcon }));
const MONTANTS = ['~0 €', '~120 €', '~240 €', '~360 €', '~480 €', '~600 €', '~720 €'];

/** Prototype de l'accueil : le bouton du bandeau simule l'ajout d'un contrat (données fictives). */
export function Accueil({ mobile = false }: { mobile?: boolean }) {
  const [n, setN] = useState(2);
  const done = n >= 6;
  const size = mobile ? 'mobile' : 'desktop';
  const contenu = (
    <div style={{ display: 'grid', gap: 'var(--space-stack-lg)' }}>
      <div>
        <h1 className="type-h4" style={{ color: 'var(--text-heading)', margin: 0 }}>Bonjour Claire</h1>
        <p className="type-body-14-regular" style={{ color: 'var(--text-secondary)', margin: 'var(--space-4) 0 0' }}>{done ? 'Tous vos contrats sont ajoutés, Giva négocie pour vous.' : 'Ajoutez vos contrats, Giva s\'occupe du reste.'}</p>
      </div>
      <SavingsHero size={size} amount={MONTANTS[n]} filled={n} />
      {done
        ? <ActionBanner size={size} title="Votre dossier est complet" keyword="bravo" actionLabel="Recommencer la démonstration" onAction={() => setN(2)} />
        : <ActionBanner size={size} title="Préparez et ajoutez" keyword="vos contrats" actionLabel="Compléter mes contrats" onAction={() => setN(n + 1)} />}
    </div>
  );
  if (mobile) {
    return (
      <MobileScreen style={{ height: '100%' }} header={<SpaceSwitcher size="sm" name="Claire" />} action={<IconButton type="secondary" icon="help-circle" label="Aide" />} bottomNav={<BottomNav items={NAV} activeId="accueil" />}>
        {contenu}
      </MobileScreen>
    );
  }
  return (
    <AppLayout style={{ height: '100vh' }} menu={<SideMenu items={MENU} activeId="accueil" header={(k) => <SpaceSwitcher name="Claire" compact={k} />} />}>
      <AppSurface fill><div style={{ margin: '0 auto', maxWidth: 'var(--size-savings-hero-max-lg)' }}>{contenu}</div></AppSurface>
    </AppLayout>
  );
}
