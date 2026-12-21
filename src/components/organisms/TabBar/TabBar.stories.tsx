import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { Button } from '../../atoms/Button';
import { IconButton } from '../../atoms/IconButton';
import { SurfaceHeader } from '../SurfaceHeader';
import { TopBar } from '../TopBar';
import { TabBar, type TabBarItem } from './TabBar';

const ITEMS: TabBarItem[] = [
  { id: 'souscriptions', label: 'Souscriptions', icon: 'home-02', activeIcon: 'duotone/home-02', counter: 3 },
  { id: 'contrats', label: 'Contrats', icon: 'contract-01', activeIcon: 'duotone/contract-01', counter: 3 },
  { id: 'documents', label: 'Documents', icon: 'document' },
  { id: 'mandats', label: 'Mandats', icon: 'signature', disabled: true }
];
const Demo = (p: Partial<React.ComponentProps<typeof TabBar>>) => { const [id, setId] = useState('souscriptions'); return <TabBar label="Rubriques" items={ITEMS} activeId={id} onSelect={setId} {...p} />; };

const meta: Meta<typeof TabBar> = { title: 'Organismes/Tab bar', component: TabBar, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof TabBar>;

export const Default: Story = { render: () => <Demo /> };

export const Etats: Story = {
  name: 'États',
  render: () => (
    <Page title="Tab bar, Top bar, Surface header" intro="Les en-têtes d'une page de l'espace client. Onglets : cliquez, ou flèches gauche et droite au clavier.">
      <EnCours page="🧭 Organismes / Tab bar, Top bar, Surface header" set="104:164, 110:68, 17333:26096" />
      <Section title="Tab bar : Sm, Md, Lg"><div style={{ display: 'grid', gap: 24 }}><Demo size="sm" idPrefix="a" /><Demo idPrefix="b" actions={<><IconButton type="tertiary" icon="filter" label="Filtrer" /><IconButton type="tertiary" icon="search" label="Rechercher" /></>} /><Demo size="lg" idPrefix="c" /></div></Section>
      <Section title="Top bar : titre seul, puis retour, aide, chapô et action">
        <div style={{ display: 'grid', gap: 24 }}>
          <TopBar title="Mon tableau de bord" as="h2" />
          <TopBar title="Mes contrats" as="h2" subtitle="Les personnes de votre foyer et vos entreprises." onBack={() => undefined} onHelp={() => undefined} action={<Button size="sm" leadingIcon="plus">Ajouter un contrat</Button>} />
        </div>
      </Section>
      <Section title="Surface header : dans un bloc blanc, sur le fond teinté">
        <div style={{ background: 'var(--surface-app)', borderRadius: 16, padding: 16 }}>
          <div style={{ background: 'var(--surface-raised)', borderRadius: 'var(--radius-surface)', minHeight: 200 }}>
            <SurfaceHeader as="h2" title="Ma situation" action={<Button size="sm" leadingIcon="plus">Ajouter</Button>} tabs={<Demo idPrefix="d" showDivider={false} />} />
          </div>
        </div>
      </Section>
    </Page>
  )
};
