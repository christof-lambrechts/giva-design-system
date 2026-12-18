import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
  title: 'Atomes/Switch',
  component: Switch,
  args: { label: 'Recevoir les alertes', size: 'md', tone: 'primary', defaultChecked: true },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, tone: { control: 'inline-radio', options: ['primary', 'success'] } },
  parameters: {
    docs: {
      description: {
        component: figmaDoc({
          page: '✏️ Atomes / Switch',
          set: '160:147',
          texte: 'Interrupteur : prend effet tout de suite (sinon, employer une case à cocher). Éteint : petite pastille à gauche ; allumé : grande pastille à droite. `role="switch"`, nom accessible obligatoire (`label` ou libellé lié). Primary suit la marque (jaune en Zilo).'
        })
      }
    }
  }
};
export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Switch" intro="Cliquez pour voir la pastille glisser (150 ms). Focus clavier : anneau border/focus.">
      <EnCours page="✏️ Atomes / Switch" set="160:147" />
      <Section title="Ton × état">
        <Grid rows={(['primary', 'success'] as const).map((t) => [t, <><Switch tone={t} label="Éteint" /><Switch tone={t} defaultChecked label="Allumé" /><Switch tone={t} disabled label="Désactivé" /><Switch tone={t} disabled defaultChecked label="Désactivé allumé" /></>])} />
      </Section>
      <Section title="Tailles">
        <Grid rows={(['sm', 'md', 'lg'] as const).map((s) => [s, <><Switch size={s} label="Éteint" /><Switch size={s} defaultChecked label="Allumé" /></>])} />
      </Section>
    </Page>
  )
};
