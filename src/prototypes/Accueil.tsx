import { useState } from 'react';

import { Button } from '../components/atoms/Button';
import { IconButton } from '../components/atoms/IconButton';
import { InsurerIcon } from '../components/atoms/InsurerIcon';
import { SpaceSwitcher } from '../components/molecules/SpaceSwitcher';
import { HelpCard } from '../components/molecules/HelpCard';
import { ActionBanner } from '../components/organisms/ActionBanner';
import { ContractCardCompact } from '../components/organisms/ContractCardCompact';
import { TopBar } from '../components/organisms/TopBar';
import { MilestoneList, type MilestoneListStep } from '../components/organisms/MilestoneList';
import { BottomNav, type BottomNavItem } from '../components/organisms/BottomNav';
import { SavingsHero } from '../components/organisms/SavingsHero';
import { SideMenu, type SideMenuItem } from '../components/organisms/SideMenu';
import { AppLayout, AppSurface } from '../components/templates/AppLayout';
import { MobileScreen } from '../components/templates/MobileScreen';
import { SaisieContrat } from './SaisieContrat';

const MENU: SideMenuItem[] = [
  { id: 'accueil', label: 'Accueil', icon: 'home-02', activeIcon: 'duotone/home-02' },
  { id: 'situation', label: 'Ma situation', icon: 'multi-user', activeIcon: 'duotone/multi-user' },
  { id: 'contrats', label: 'Mes contrats', icon: 'contract-01', activeIcon: 'duotone/contract-01', counter: 4 },
  { id: 'proposition', label: 'Ma proposition', icon: 'new-releases', activeIcon: 'duotone/new-releases' }
];
const NAV: BottomNavItem[] = MENU.map(({ id, label, icon, activeIcon }) => ({ id, label, icon, activeIcon }));
// Les six contrats de la maquette « Accueil · Desktop · V2 » (fichier des parcours, 8418:7926). Données fictives.
const CONTRATS = [
  { id: 'hab-1', title: 'Habitation', subtitle: 'Habitation · résidence principale' },
  { id: 'hab-2', title: 'Habitation', subtitle: 'Habitation · résidence secondaire' },
  { id: 'auto', title: 'Assurance tous risques', subtitle: 'Auto · Peugeot 208' },
  { id: 'sante', title: 'Complémentaire santé', subtitle: 'Santé · complémentaire' },
  { id: 'pret', title: 'Prêt immobilier', subtitle: 'Emprunteur · prêt immobilier' },
  { id: 'gav', title: 'Garantie des accidents de la vie', subtitle: 'Prévoyance · garantie des accidents de la vie' }
];
const MONTANTS = ['~0 €', '~120 €', '~240 €', '~360 €', '~480 €', '~600 €', '~720 €'];

const etapes = (n: number, ajouter: () => void): MilestoneListStep[] => {
  const fini = n >= 6;
  return [
    { id: 'foyer', state: 'done', title: 'Mon foyer', meta: 'Terminé', linkLabel: 'Modifier mes informations' },
    fini
      ? { id: 'contrats', state: 'done', title: 'Compléter mes contrats', meta: 'Terminé' }
      : { id: 'contrats', state: 'current', number: 2, title: 'Compléter mes contrats', meta: `${6 - n} à ajouter`, actionLabel: 'Ajouter un contrat', onAction: ajouter },
    fini
      ? { id: 'donnees', state: 'current', number: 3, title: 'Vérifier mes données', meta: '10 min', description: 'Relisez les informations reprises de vos contrats.' }
      : { id: 'donnees', state: 'upcoming', number: 3, title: 'Vérifier mes données', meta: '10 min', description: 'Relisez les informations reprises de vos contrats.' }
  ];
};
const GIVA: MilestoneListStep[] = [{ id: 'compare', state: 'giva', title: 'Giva compare et négocie', meta: '5 jours ouvrés', note: 'Rien à faire de votre côté, Giva s\u2019en occupe.' }];

/** Prototype de l'accueil : le bandeau, les cartes à compléter et « Ajouter un contrat » ouvrent le tunnel de questions ; en sortant, un contrat de plus est compté (données fictives). */
export function Accueil({ mobile = false }: { mobile?: boolean }) {
  const [n, setN] = useState(2);
  const [saisie, setSaisie] = useState(false);
  const done = n >= 6;
  const size = mobile ? 'mobile' : 'desktop';
  if (saisie) return <SaisieContrat mobile={mobile} onExit={() => { setSaisie(false); setN(Math.min(6, n + 1)); }} />;
  const vosContrats = (
    <section style={{ display: 'grid', gap: 'var(--space-stack-sm)' }}>
      <TopBar as="h2" size="sm" inset="none" showDivider={false} title="Vos contrats" subtitle={done ? 'Tous vos contrats sont renseignés' : `${6 - n} contrat${6 - n > 1 ? 's' : ''} à renseigner sur 6`}
        action={<Button size="sm" leadingIcon="plus" onClick={() => setSaisie(true)}>{mobile ? 'Ajouter' : 'Ajouter un contrat'}</Button>} />
      <div style={{ display: 'grid', gap: 'var(--space-stack-md)', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr' }}>
        {CONTRATS.map((k, j) => {
          const complet = j < n;
          return <ContractCardCompact key={k.id} size={size} title={k.title} subtitle={k.subtitle} state={complet ? 'complete' : 'incomplete'} saving={complet ? '≈ 120 €/an' : undefined} visual={<InsurerIcon type="axa" />} onClick={complet ? undefined : () => setSaisie(true)} />;
        })}
      </div>
    </section>
  );
  const contenu = (
    <div style={{ display: 'grid', gap: 'var(--space-stack-lg)' }}>
      <div>
        <h1 className="type-h4" style={{ color: 'var(--text-heading)', margin: 0 }}>Bonjour Claire</h1>
        <p className="type-body-14-regular" style={{ color: 'var(--text-secondary)', margin: 'var(--space-4) 0 0' }}>{done ? 'Tous vos contrats sont ajoutés, Giva négocie pour vous.' : 'Ajoutez vos contrats, Giva s\'occupe du reste.'}</p>
      </div>
      <SavingsHero size={size} amount={MONTANTS[n]} filled={n} />
      {done
        ? <ActionBanner size={size} title="Votre dossier est complet" keyword="bravo" actionLabel="Recommencer la démonstration" onAction={() => setN(2)} />
        : <ActionBanner size={size} title="Préparez et ajoutez" keyword="vos contrats" actionLabel="Compléter mes contrats" onAction={() => setSaisie(true)} />}
      {vosContrats}
    </div>
  );
  const parcours = <MilestoneList size={size} density={mobile ? 'detailed' : 'compact'} counter={done ? '2 sur 4' : '1 sur 4'} subtitle={done ? 'Il vous reste 1 étape.' : 'Il vous reste 2 étapes.'} progress={Math.round(25 + (n / 6) * 25)} steps={etapes(n, () => setSaisie(true))} givaSteps={GIVA} />;
  if (mobile) {
    return (
      <MobileScreen style={{ height: '100%' }} header={<SpaceSwitcher size="sm" name="Claire" />} action={<IconButton type="secondary" icon="help-circle" label="Aide" />} bottomNav={<BottomNav items={NAV} activeId="accueil" />}>
        <div style={{ display: 'grid', gap: 'var(--space-stack-lg)' }}>{contenu}{parcours}<HelpCard size="md" /></div>
      </MobileScreen>
    );
  }
  return (
    <AppLayout style={{ height: '100vh' }} asideWidth={360} aside={<>{parcours}<HelpCard /></>} menu={<SideMenu items={MENU} activeId="accueil" header={(k) => <SpaceSwitcher name="Claire" compact={k} />} />}>
      <AppSurface fill><div style={{ margin: '0 auto', maxWidth: 'var(--size-savings-hero-max-lg)' }}>{contenu}</div></AppSurface>
    </AppLayout>
  );
}
