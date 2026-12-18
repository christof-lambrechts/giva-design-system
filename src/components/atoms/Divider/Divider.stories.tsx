import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Button } from '../Button';
import { Divider } from './Divider';

const meta: Meta<typeof Divider> = {
  title: 'Atomes/Divider',
  component: Divider,
  args: { size: 'md', label: 'OU' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, type: { control: 'inline-radio', options: ['plain', 'label', 'vertical'] } },
  parameters: { docs: { description: { component: figmaDoc({ page: '🧱 Atomes / Divider', set: '296:27', texte: 'Trait de séparation : seul, avec un libellé centré (« OU »), ou vertical entre deux contrôles (hauteur des contrôles). Le type Logo de Figma viendra avec le composant Logo.' }) } } }
};
export default meta;
type Story = StoryObj<typeof Divider>;

export const Default: Story = { decorators: [(S) => <div style={{ width: 320 }}><S /></div>] };

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Divider" intro="Trait de 1 en border/subtle.">
      <EnCours page="🧱 Atomes / Divider" set="296:27" />
      <Section title="Types × tailles">
        <Grid rows={(['sm', 'md', 'lg'] as const).map((s) => [s, <><div style={{ width: 240 }}><Divider size={s} /></div><div style={{ width: 240 }}><Divider size={s} label="OU" /></div><Divider size={s} type="vertical" /></>])} />
      </Section>
      <Section title="En contexte">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 320 }}>
          <Button fullWidth>Déposer un contrat</Button>
          <Divider label="OU" />
          <Button type="secondary" fullWidth>Répondre aux questions</Button>
        </div>
      </Section>
    </Page>
  )
};
