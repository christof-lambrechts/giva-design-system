import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { ActionBanner } from './ActionBanner';

const meta: Meta<typeof ActionBanner> = {
  title: 'Organismes/Action banner',
  component: ActionBanner,
  args: { title: 'Préparez et ajoutez', keyword: 'vos contrats', actionLabel: 'Compléter mes contrats' },
  decorators: [(S) => <div style={{ padding: 24, width: 702 }}><S /></div>]
};
export default meta;
type Story = StoryObj<typeof ActionBanner>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  decorators: [(S) => <S />],
  render: () => (
    <Page title="Action banner" intro="Bandeau d'action de l'accueil : une phrase en deux temps et une seule action.">
      <EnCours page="🎯 Organismes / Action banner" set="17488:153" />
      <Section title="Desktop"><div style={{ paddingBottom: 32, width: 702 }}><ActionBanner title="Préparez et ajoutez" keyword="vos contrats" actionLabel="Compléter mes contrats" /></div></Section>
      <Section title="Mobile"><div style={{ paddingBottom: 32, width: 358 }}><ActionBanner size="mobile" title="Préparez et ajoutez" keyword="vos contrats" actionLabel="Compléter mes contrats" /></div></Section>
      <Section title="Sans mot clé, sans mascotte, sans halo"><div style={{ width: 702 }}><ActionBanner title="Votre proposition est prête" showMascot={false} showHalo={false} actionLabel="Voir ma proposition" /></div></Section>
    </Page>
  )
};
