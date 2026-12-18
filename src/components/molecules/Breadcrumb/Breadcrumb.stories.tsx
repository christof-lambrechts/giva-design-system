import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { Breadcrumb } from './Breadcrumb';

const meta: Meta = { title: 'Molecules/Breadcrumb' };
export default meta;
type Story = StoryObj;

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
    render: () => (
    <Page title="Breadcrumb" intro="Fil d'Ariane, de deux à quatre niveaux. Le dernier est la page actuelle.">
      <EnCours page="🧭 Molécules / Breadcrumb" set="17611:385" />
      <Section title="Niveaux">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Breadcrumb items={[{ label: 'Accueil', href: '#' }, { label: 'Claire Martin' }]} />
          <Breadcrumb items={[{ label: 'Accueil', href: '#' }, { label: 'Clients', href: '#' }, { label: 'Claire Martin' }]} />
          <Breadcrumb items={[{ label: 'Accueil', href: '#' }, { label: 'Clients', href: '#' }, { label: 'Dossier n°1042', href: '#' }, { label: 'Claire Martin' }]} />
        </div>
      </Section>
    </Page>
  )
};
