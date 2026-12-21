import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { DetailList } from '../DetailList';
import { SituationCard, SituationCardAdd } from './SituationCard';

const naissance = [{ label: 'Date de naissance', value: '12 mars 1988' }];
const meta: Meta<typeof SituationCard> = {
  title: 'Molecules/Situation card',
  component: SituationCard,
  args: { name: 'Claire Lefèvre', role: 'Conjointe', details: naissance, contractsLabel: '2 contrats rattachés' },
  decorators: [(S) => <div style={{ width: 359 }}><S /></div>]
};
export default meta;
type Story = StoryObj<typeof SituationCard>;

export const Default: Story = {};

const grid = { display: 'grid', gap: 16, gridTemplateColumns: 'repeat(3, 320px)' };
export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  decorators: [(S) => <S />],
  render: () => (
    <Page title="Situation card" intro="Une seule carte pour les personnes et les entreprises. Survolez : fond gris léger et contour plus foncé. Toute la carte est cliquable.">
      <EnCours page="🧱 Molécules / Situation card" set="17345:441" />
      <Section title="Personne, sélectionnée, entreprise">
        <div style={grid}>
          <SituationCard name="Claire Lefèvre" role="Conjointe" details={naissance} contractsLabel="2 contrats rattachés" />
          <SituationCard name="Claire Lefèvre" role="Conjointe" details={naissance} contractsLabel="2 contrats rattachés" selected />
          <SituationCard type="company" name="Atelier Lefèvre" role="SASU" details={[{ label: 'SIRET', value: '812 345 678 00019' }]} contractsLabel="1 contrat rattaché" />
        </div>
      </Section>
      <Section title="À compléter, ajout">
        <div style={grid}>
          <SituationCard name="Léa Lefèvre" role="Enfant" details={naissance} status="À compléter" completeLabel="Compléter la fiche" />
          <SituationCardAdd label="Ajouter une personne" />
          <SituationCardAdd label="Ajouter une personne" showLabel description="Ajoutez votre conjoint ou vos enfants pour retrouver leurs contrats." />
        </div>
      </Section>
      <Section title="Tailles Sm, Md, Lg">
        <div style={{ alignItems: 'start', ...grid }}>
          <SituationCard size="sm" name="Claire Lefèvre" role="Vous" details={naissance} contractsLabel="2 contrats rattachés" />
          <SituationCard size="md" name="Claire Lefèvre" role="Vous" details={naissance} contractsLabel="2 contrats rattachés" />
          <SituationCard size="lg" name="Claire Lefèvre" role="Vous" details={naissance} contractsLabel="2 contrats rattachés" />
        </div>
      </Section>
      <Section title="Detail list : Stacked Sm, Stacked Md, Inline avec filets">
        <div style={grid}>
          <DetailList size="sm" items={[{ label: 'SIRET', value: '812 345 678 00019' }, { label: 'Code APE', value: '6201Z' }]} />
          <DetailList items={[{ label: 'SIRET', value: '812 345 678 00019' }, { label: 'Code APE', value: '6201Z' }]} />
          <DetailList layout="inline" divided items={[{ label: 'SIRET', value: '812 345 678 00019' }, { label: 'Code APE', value: '6201Z' }, { label: 'Adresse', value: '12 rue de la Loge, 34000 Montpellier' }]} />
        </div>
      </Section>
    </Page>
  )
};
