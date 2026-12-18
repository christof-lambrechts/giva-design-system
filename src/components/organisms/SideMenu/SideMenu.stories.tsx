import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { SpaceSwitcher } from '../../molecules/SpaceSwitcher';
import { SideMenu, type SideMenuItem } from './SideMenu';

const MENU: SideMenuItem[] = [
  { id: 'accueil', label: 'Accueil', icon: 'home-02', activeIcon: 'duotone/home-02' },
  { id: 'situation', label: 'Ma situation', icon: 'multi-user', activeIcon: 'duotone/multi-user' },
  { id: 'contrats', label: 'Mes contrats', icon: 'contract-01', activeIcon: 'duotone/contract-01', counter: 4 },
  { id: 'proposition', label: 'Ma proposition', icon: 'new-releases', activeIcon: 'duotone/new-releases' }
];

const meta: Meta<typeof SideMenu> = { title: 'Organismes/Side menu', component: SideMenu };
export default meta;
type Story = StoryObj;

const Demo = ({ variant, defaultCollapsed = false }: { variant: 'ghost' | 'filled'; defaultCollapsed?: boolean }) => {
  const [id, setId] = useState('accueil');
  return (
    <div style={{ background: 'var(--surface-app)', borderRadius: 16, display: 'flex', height: 560 }}>
      <SideMenu items={MENU} activeId={id} onSelect={setId} variant={variant} defaultCollapsed={defaultCollapsed} header={(c) => <SpaceSwitcher name="Claire" compact={c} />} />
    </div>
  );
};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Side menu" intro="Posé sur le fond de l'écran, sans fond ni filet. Le chevron du pied le réduit en rail d'icônes de 72 ; les libellés passent en infobulle.">
      <EnCours page="🧭 Organismes / Side menu" set="116:92" />
      <Section title="Ghost (défaut) et Filled, dépliés et réduits" hint="Cliquez sur une entrée, puis sur le chevron.">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
          <Demo variant="ghost" />
          <Demo variant="ghost" defaultCollapsed />
          <Demo variant="filled" />
          <Demo variant="filled" defaultCollapsed />
        </div>
      </Section>
      <Section title="Space switcher">
        <div style={{ alignItems: 'center', background: 'var(--surface-app)', borderRadius: 16, display: 'flex', gap: 16, padding: 24, width: 'fit-content' }}>
          <div style={{ width: 234 }}><SpaceSwitcher name="Claire" /></div>
          <div style={{ width: 234 }}><SpaceSwitcher name="Claire" space="business" /></div>
          <SpaceSwitcher name="Claire" compact />
        </div>
      </Section>
    </Page>
  )
};
