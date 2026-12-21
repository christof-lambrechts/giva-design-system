import { useState } from 'react';

import { Button } from '../components/atoms/Button';
import { IconButton } from '../components/atoms/IconButton';
import { InsurerIcon, type InsurerIconType } from '../components/atoms/InsurerIcon';
import { DetailList, type DetailListItem } from '../components/molecules/DetailList';
import { SituationCard, SituationCardAdd } from '../components/molecules/SituationCard';
import { SpaceSwitcher } from '../components/molecules/SpaceSwitcher';
import { BottomNav, type BottomNavItem } from '../components/organisms/BottomNav';
import { ContractCardCompact } from '../components/organisms/ContractCardCompact';
import { Drawer, DrawerSection } from '../components/organisms/Drawer';
import { SideMenu, type SideMenuItem } from '../components/organisms/SideMenu';
import { SurfaceHeader } from '../components/organisms/SurfaceHeader';
import { TabBar } from '../components/organisms/TabBar';
import { AppLayout, AppSurface } from '../components/templates/AppLayout';
import { MobileScreen } from '../components/templates/MobileScreen';

const MENU: SideMenuItem[] = [
  { id: 'accueil', label: 'Accueil', icon: 'home-02', activeIcon: 'duotone/home-02' },
  { id: 'situation', label: 'Ma situation', icon: 'multi-user', activeIcon: 'duotone/multi-user' },
  { id: 'contrats', label: 'Mes contrats', icon: 'contract-01', activeIcon: 'duotone/contract-01', counter: 4 },
  { id: 'proposition', label: 'Ma proposition', icon: 'new-releases', activeIcon: 'duotone/new-releases' }
];
const NAV: BottomNavItem[] = MENU.map(({ id, label, icon, activeIcon }) => ({ id, label, icon, activeIcon }));

interface Fiche { id: string; type: 'person' | 'company'; name: string; role: string; resume: DetailListItem[]; infos: DetailListItem[]; contrats: Array<{ title: string; subtitle: string; insurer: InsurerIconType; saving: string }>; aCompleter?: boolean }
const FICHES: Fiche[] = [
  { id: 'claire', type: 'person', name: 'Claire Lefèvre', role: 'Vous', resume: [{ label: 'Date de naissance', value: '12 mars 1988' }], infos: [{ label: 'Lien avec vous', value: 'Vous' }, { label: 'Date de naissance', value: '12 mars 1988' }, { label: 'E-mail', value: 'claire.lefevre@email.fr' }, { label: 'Téléphone', value: '06 12 34 56 78' }, { label: 'Situation professionnelle', value: 'Salariée' }], contrats: [{ title: 'Complémentaire santé', subtitle: 'Santé · MMA', insurer: 'mma', saving: '≈ 120 €/an' }, { title: 'Prévoyance', subtitle: 'Garantie des accidents de la vie · AXA', insurer: 'axa', saving: '≈ 85 €/an' }] },
  { id: 'marc', type: 'person', name: 'Marc Lefèvre', role: 'Conjoint', resume: [{ label: 'Date de naissance', value: '3 juin 1986' }], infos: [{ label: 'Lien avec vous', value: 'Conjoint' }, { label: 'Date de naissance', value: '3 juin 1986' }, { label: 'Situation professionnelle', value: 'Indépendant' }], contrats: [{ title: 'Assurance auto', subtitle: 'Auto · Allianz', insurer: 'allianz', saving: '≈ 120 €/an' }] },
  { id: 'lea', type: 'person', name: 'Léa Lefèvre', role: 'Enfant', resume: [{ label: 'Date de naissance', value: '21 septembre 2015' }], infos: [{ label: 'Lien avec vous', value: 'Enfant' }, { label: 'Date de naissance', value: '21 septembre 2015' }], contrats: [], aCompleter: true },
  { id: 'atelier', type: 'company', name: 'Atelier Lefèvre', role: 'SASU', resume: [{ label: 'SIRET', value: '812 345 678 00019' }], infos: [{ label: 'SIRET', value: '812 345 678 00019' }, { label: 'Adresse', value: '12 rue de la Loge, 34000 Montpellier' }, { label: 'Code APE', value: '6201Z' }], contrats: [{ title: 'Responsabilité civile pro', subtitle: 'Professionnel · Swiss Life', insurer: 'swiss-life', saving: '≈ 240 €/an' }] }
];
const lien = (n: number) => (n === 0 ? 'Aucun contrat rattaché' : `${n} contrat${n > 1 ? 's' : ''} rattaché${n > 1 ? 's' : ''}`);

/** Prototype « Ma situation » : onglets foyer et entreprises, cartes, détail dans un Drawer (en colonne sur ordinateur, en feuille sur mobile). */
export function MaSituation({ mobile = false }: { mobile?: boolean }) {
  const [tab, setTab] = useState('foyer');
  const [open, setOpen] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const liste = FICHES.filter((f) => (tab === 'foyer' ? f.type === 'person' : f.type === 'company'));
  const fiche = FICHES.find((f) => f.id === open);
  const ouvrir = (id: string | null) => { setOpen(id); if (!mobile) setCollapsed(!!id); };
  const tabs = (
    <TabBar
      label="Ma situation"
      idPrefix="situation"
      showDivider={false}
      surface={mobile ? 'tinted' : 'page'}
      size={mobile ? 'sm' : 'md'}
      activeId={tab}
      onSelect={(id) => { setTab(id); ouvrir(null); }}
      items={[{ id: 'foyer', label: 'Mon foyer', icon: 'multi-user', activeIcon: 'duotone/multi-user', counter: 3 }, { id: 'entreprises', label: 'Mes entreprises', icon: 'building', counter: 1 }]}
    />
  );
  const cartes = (
    <div id={`situation-panel-${tab}`} role="tabpanel" aria-labelledby={`situation-tab-${tab}`} style={{ display: 'grid', gap: 'var(--space-stack-md)', gridTemplateColumns: mobile ? '1fr' : 'repeat(auto-fill, minmax(280px, 1fr))' }}>
      {liste.map((f) => (
        <SituationCard key={f.id} size={mobile ? 'sm' : 'md'} type={f.type} name={f.name} role={f.role} details={f.resume} contractsLabel={lien(f.contrats.length)} status={f.aCompleter ? 'À compléter' : undefined} selected={open === f.id} onClick={() => ouvrir(open === f.id ? null : f.id)} />
      ))}
      <SituationCardAdd size={mobile ? 'sm' : 'md'} showLabel label={tab === 'foyer' ? 'Ajouter une personne' : 'Ajouter une entreprise'} description={tab === 'foyer' ? 'Ajoutez votre conjoint ou vos enfants pour retrouver leurs contrats.' : 'Ajoutez votre entreprise pour retrouver ses contrats.'} />
    </div>
  );
  const detail = fiche && (
    <Drawer
      key={fiche.id}
      placement={mobile ? 'overlay' : 'inline'}
      size={mobile ? 'mobile' : 'desktop'}
      contained={mobile}
      title={fiche.name}
      description={fiche.role}
      onClose={() => ouvrir(null)}
      footer={<><Button type="secondary" size={mobile ? 'sm' : 'md'}>{fiche.type === 'person' ? 'Retirer du foyer' : 'Retirer'}</Button><Button size={mobile ? 'sm' : 'md'}>Modifier la fiche</Button></>}
    >
      <DrawerSection title="Informations"><DetailList layout="inline" divided items={fiche.infos} /></DrawerSection>
      <DrawerSection title={`Contrats rattachés · ${fiche.contrats.length}`}>
        {fiche.contrats.length === 0
          ? <p className="type-body-14-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>Aucun contrat n'est encore rattaché à cette fiche.</p>
          : <div style={{ display: 'grid', gap: 'var(--space-stack-xs)' }}>{fiche.contrats.map((c) => <ContractCardCompact key={c.title} title={c.title} subtitle={c.subtitle} state="complete" saving={c.saving} visual={<InsurerIcon type={c.insurer} />} />)}</div>}
      </DrawerSection>
    </Drawer>
  );
  if (mobile) {
    return (
      <div style={{ height: '100%', position: 'relative' }}>
        <MobileScreen style={{ height: '100%' }} header={<SpaceSwitcher size="sm" name="Claire" />} action={<IconButton type="secondary" icon="help-circle" label="Aide" />} bottomNav={<BottomNav items={NAV} activeId="situation" />}>
          <div style={{ display: 'grid', gap: 'var(--space-stack-md)' }}>
            <h1 className="type-h4" style={{ color: 'var(--text-heading)', margin: 0 }}>Ma situation</h1>
            {tabs}
            {cartes}
          </div>
        </MobileScreen>
        {detail}
      </div>
    );
  }
  return (
    <AppLayout style={{ height: '100vh' }} asideWidth={480} aside={detail || undefined} menu={<SideMenu items={MENU} activeId="situation" collapsed={collapsed} onCollapsedChange={setCollapsed} header={(k) => <SpaceSwitcher name="Claire" compact={k} />} />}>
      <AppSurface fill style={{ padding: 0 }}>
        <SurfaceHeader title="Ma situation" subtitle="Les personnes de votre foyer et vos entreprises." tabs={tabs} action={<Button size="sm" leadingIcon="plus">Ajouter</Button>} />
        <div style={{ padding: 'var(--space-surface-pad)' }}>{cartes}</div>
      </AppSurface>
    </AppLayout>
  );
}
