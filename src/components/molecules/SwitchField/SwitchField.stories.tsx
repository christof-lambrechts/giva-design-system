import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { SwitchField } from './SwitchField';

const meta: Meta = { title: 'Molecules/Switch field' };
export default meta;
type Story = StoryObj;

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
    render: () => (
    <Page title="Switch field" intro="Interrupteur avec libellé et description. Cliquez pour le basculer.">
      <EnCours page="✏️ Molécules / Switch field" set="17483:31278" />
      <Section title="Tailles et états">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 358 }}>
          <SwitchField label="J'accepte que Giva analyse mon contrat" description="Obligatoire pour vérifier votre couverture. Vous pouvez retirer votre accord à tout moment." />
          <SwitchField size="sm" defaultChecked label="Recevoir les alertes par e-mail" description="Une alerte à chaque étape de votre dossier." />
          <SwitchField label="Sans description" />
          <SwitchField disabled label="Désactivé" description="Ce réglage ne peut pas être modifié." />
        </div>
      </Section>
    </Page>
  )
};
