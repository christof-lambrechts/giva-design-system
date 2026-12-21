import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { Milestone } from '../../molecules/Milestone';
import { MilestoneList, type MilestoneListStep } from './MilestoneList';

export const ETAPES: MilestoneListStep[] = [
  { id: 'foyer', state: 'done', title: 'Mon foyer', meta: 'Terminé', linkLabel: 'Modifier mes informations' },
  { id: 'contrats', state: 'current', number: 2, title: 'Compléter mes contrats', meta: '2 min', actionLabel: 'Vérifier mon foyer' },
  { id: 'donnees', state: 'upcoming', number: 3, title: 'Vérifier mes données', meta: '10 min', description: 'Déposez vos contrats en photo ou signez un mandat : Giva les récupère pour vous.' }
];
export const ETAPES_GIVA: MilestoneListStep[] = [
  { id: 'compare', state: 'giva', title: 'Giva compare et négocie', meta: '5 jours ouvrés', note: 'Rien à faire de votre côté, Giva s\u2019en occupe.' }
];
const base = { counter: '2 sur 5', subtitle: 'Il vous reste 2 étapes, environ 12 minutes au total.', progress: 40, steps: ETAPES, givaSteps: ETAPES_GIVA, actionLabel: 'Revenir' };

const meta: Meta<typeof MilestoneList> = {
  title: 'Organismes/Milestone list',
  component: MilestoneList,
  args: base,
  decorators: [(S) => <div style={{ background: 'var(--surface-app)', padding: 24, width: 512 }}><S /></div>]
};
export default meta;
type Story = StoryObj<typeof MilestoneList>;

export const Default: Story = {};

const fond = { background: 'var(--surface-app)', borderRadius: 16, display: 'flex', flexWrap: 'wrap' as const, gap: 24, padding: 24, alignItems: 'flex-start' };
export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  decorators: [(S) => <S />],
  render: () => (
    <Page title="Milestone list" intro="Les étapes du parcours : celles du client, un séparateur, puis ce que Giva prend en charge.">
      <EnCours page="📊 Organismes / Milestone list" set="128:351" />
      <Section title="Desktop : Plain et Outline">
        <div style={fond}>
          <div style={{ width: 512 }}><MilestoneList {...base} /></div>
          <div style={{ width: 512 }}><MilestoneList {...base} variant="outline" /></div>
        </div>
      </Section>
      <Section title="Compact (colonne de droite de l'accueil) et mobile">
        <div style={fond}>
          <div style={{ width: 512 }}><MilestoneList {...base} density="compact" steps={[{ ...ETAPES[0], onEdit: () => undefined }, ETAPES[1], ETAPES[2]]} /></div>
          <div style={{ width: 390 }}><MilestoneList {...base} size="mobile" /></div>
        </div>
      </Section>
      <Section title="Milestone : les quatre états">
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, width: 345 }}>
          <Milestone state="done" title="Mon foyer" meta="Terminé" description="Vérifiez les personnes à assurer et votre adresse, tout est prérempli." />
          <Milestone state="current" number={2} title="Mon foyer" meta="2 min" description="Vérifiez les personnes à assurer et votre adresse, tout est prérempli." />
          <Milestone state="upcoming" number={3} title="Mon foyer" meta="10 min" description="Vérifiez les personnes à assurer et votre adresse, tout est prérempli." connector="dashed" />
          <Milestone state="giva" title="Mon foyer" meta="5 jours ouvrés" note="Rien à faire de votre côté, Giva s’en occupe." last />
        </ol>
      </Section>
    </Page>
  )
};
