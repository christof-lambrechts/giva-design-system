import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Atomes/Textarea',
  component: Textarea,
  args: { label: 'Avez-vous un commentaire à ajouter ?', placeholder: 'Écrivez votre commentaire…', help: 'Facultatif · 500 caractères maximum.', showCounter: true, maxLength: 500, size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  parameters: {
    docs: {
      description: {
        component: figmaDoc({
          page: '✏️ Atomes / Textarea',
          set: '16971:979',
          texte: "Zone de texte de 128 de haut au moins, extensible. Aide à gauche, compteur à droite (`showCounter` + `maxLength`) ; la ligne disparaît quand il n'y a ni l'un ni l'autre."
        })
      }
    }
  }
};
export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Textarea" intro="Défaut, rempli, erreur, désactivé, sans aide ni compteur.">
      <EnCours page="✏️ Atomes / Textarea" set="16971:979" />
      <Section title="États">
        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(3, 300px)' }}>
          <Textarea label="Avez-vous un commentaire à ajouter ?" placeholder="Écrivez votre commentaire…" help="Facultatif · 500 caractères maximum." showCounter maxLength={500} />
          <Textarea label="Avez-vous un commentaire à ajouter ?" defaultValue="Mon contrat a été résilié en mars." showCounter maxLength={500} />
          <Textarea label="Précisez le sinistre" invalid errorMessage="Ce champ est obligatoire." />
          <Textarea label="Avez-vous un commentaire à ajouter ?" disabled placeholder="Écrivez votre commentaire…" help="Facultatif." />
          <Textarea label="Sans aide ni compteur" placeholder="La ligne du dessous disparaît." />
        </div>
      </Section>
    </Page>
  )
};
