import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc, mono } from '../../../stories/helpers';
import { ContractThumbnail } from '../ContractThumbnail';
import { PartnerLogo } from '../PartnerLogo';
import { InsurerIcon } from './InsurerIcon';
import { INSURER_ICON_TYPES } from './insurers.generated';

const meta: Meta<typeof InsurerIcon> = {
  title: 'Atomes/Insurer icon',
  component: InsurerIcon,
  args: { type: 'axa', border: true, size: 40 },
  argTypes: { type: { control: 'select', options: INSURER_ICON_TYPES } },
  parameters: { docs: { description: { component: figmaDoc({ page: '🎨 Atomes / Logos', set: '195:1054', texte: "Pastille d'identité ronde de 40 : logo d'un assureur, ou pictogramme de nature (document, dossier, personne, entreprise), Giva, ou inconnu. Exportée de Figma. Cette page montre aussi `PartnerLogo` et `ContractThumbnail`, de la même page Figma." }) } } }
};
export default meta;
type Story = StoryObj<typeof InsurerIcon>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Insurer icon" intro="Dix types, avec ou sans filet.">
      <EnCours page="🎨 Atomes / Logos" set="195:1054" />
      <Section title="Types">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          {INSURER_ICON_TYPES.map((t) => (
            <div key={t} style={{ alignItems: 'center', display: 'flex', flexDirection: 'column', gap: 8, width: 72 }}>
              <InsurerIcon type={t} />
              <span style={{ ...mono, fontSize: 10 }}>{t}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Filet et tailles">
        <Grid rows={[
          ['border', <><InsurerIcon type="axa" /><InsurerIcon type="document" /><InsurerIcon type="giva" /></>],
          ['sans', <><InsurerIcon type="axa" border={false} /><InsurerIcon type="document" border={false} /><InsurerIcon type="giva" border={false} /></>],
          ['tailles', <><InsurerIcon type="mma" size={24} /><InsurerIcon type="mma" size={32} /><InsurerIcon type="mma" /><InsurerIcon type="mma" size={56} /></>]
        ]} />
      </Section>
      <Section title="Partner logo (sans logo fourni) et Contract thumbnail">
        <div style={{ alignItems: 'center', display: 'flex', gap: 24 }}>
          <PartnerLogo />
          <ContractThumbnail insurer="axa" />
          <ContractThumbnail />
        </div>
      </Section>
    </Page>
  )
};
