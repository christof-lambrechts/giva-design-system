import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section, figmaDoc } from '../../../stories/helpers';
import { ScrollArea } from './ScrollArea';

const lignes = Array.from({ length: 24 }, (_, i) => `Question ${i + 1}`);
const boite = { background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)', borderRadius: 16 };
const Liste = () => (
  <ScrollArea style={{ ...boite, height: 220, width: 280 }}>
    <ul style={{ listStyle: 'none', margin: 0, padding: 16 }}>
      {lignes.map((l) => <li key={l} className="type-body-14-regular" style={{ color: 'var(--text-body)', padding: '6px 0' }}>{l}</li>)}
    </ul>
  </ScrollArea>
);

const meta: Meta<typeof ScrollArea> = {
  title: 'Atomes/Scrollbar',
  component: ScrollArea,
  parameters: { docs: { description: { component: figmaDoc({ page: '🧱 Atomes / Scrollbar', set: '17083:1335', texte: "En code, le composant est `ScrollArea` : la zone qui défile, avec la barre discrète du DS (curseur de 4 sans piste ; 8 et plus contrasté au survol de la barre, sur une piste très claire). C'est la barre native du navigateur, habillée aux jetons : clavier, molette et tactile fonctionnent seuls." }) } } }
};
export default meta;
type Story = StoryObj<typeof ScrollArea>;

export const Default: Story = { render: () => <Liste /> };

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Scrollbar" intro="Faites défiler, puis survolez la barre.">
      <EnCours page="🧱 Atomes / Scrollbar" set="17083:1335" />
      <Section title="Vertical">
        <Liste />
      </Section>
      <Section title="Horizontal">
        <ScrollArea orientation="horizontal" style={{ ...boite, width: 280 }}>
          <div className="type-body-14-regular" style={{ color: 'var(--text-body)', padding: 16, whiteSpace: 'nowrap' }}>{lignes.slice(0, 10).join(' · ')}</div>
        </ScrollArea>
      </Section>
    </Page>
  )
};
