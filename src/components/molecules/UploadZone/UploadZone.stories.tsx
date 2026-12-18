import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { Illustration } from '../../atoms/Illustration';
import { UploadZone } from './UploadZone';

const meta: Meta<typeof UploadZone> = { title: 'Molecules/Upload zone', component: UploadZone, decorators: [(S) => <div style={{ width: 432 }}><S /></div>] };
export default meta;
type Story = StoryObj<typeof UploadZone>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  decorators: [(S) => <S />],
  render: () => (
    <Page title="Upload zone" intro="Glisser un fichier sur la zone, ou la survoler, la passe en bleu. Les états suivants sont pilotés par l'application.">
      <EnCours page="✏️ Molécules / Upload zone" set="216:3321" />
      <Section title="États (Md)">
        <div style={{ alignItems: 'start', display: 'grid', gap: 16, gridTemplateColumns: 'repeat(2, 432px)' }}>
          <UploadZone />
          <UploadZone state="loading" fileName="contrat-habitation.pdf" progress={62} />
          <UploadZone state="dropped" fileName="contrat-habitation.pdf" fileInfo="240 Ko · ajouté à l'instant" />
          <UploadZone state="error" errorDetail="Format non pris en charge · PDF, JPG ou PNG · 10 Mo maximum" />
        </div>
      </Section>
      <Section title="Avec illustration, et taille Sm">
        <div style={{ alignItems: 'start', display: 'grid', gap: 16, gridTemplateColumns: 'repeat(2, 432px)' }}>
          <UploadZone title="Déposez votre pièce d'identité" visual={<Illustration type="identite-recto" size={56} />} />
          <UploadZone size="sm" />
        </div>
      </Section>
    </Page>
  )
};
