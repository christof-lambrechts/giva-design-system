import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { Button } from '../../atoms/Button';
import { SavingsHero } from './SavingsHero';

const meta: Meta<typeof SavingsHero> = {
  title: 'Organismes/Savings hero',
  component: SavingsHero,
  args: { amount: '~720 €', filled: 2 },
  decorators: [(S) => <div style={{ width: 700 }}><S /></div>]
};
export default meta;
type Story = StoryObj<typeof SavingsHero>;

export const Default: Story = {};

const MONTANTS = ['~0 €', '~120 €', '~240 €', '~360 €', '~480 €', '~600 €', '~720 €'];
const Demo = () => {
  const [n, setN] = useState(2);
  return (
    <div style={{ display: 'grid', gap: 16, width: 700 }}>
      <SavingsHero amount={MONTANTS[n]} filled={n} />
      <div style={{ display: 'flex', gap: 12 }}>
        <Button size="sm" type="secondary" disabled={n === 0} onClick={() => setN(n - 1)}>Retirer un contrat</Button>
        <Button size="sm" disabled={n === 6} onClick={() => setN(n + 1)}>Ajouter un contrat</Button>
      </div>
    </div>
  );
};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  decorators: [(S) => <S />],
  render: () => (
    <Page title="Savings hero" intro="Bandeau d'économies de l'accueil. La jauge compte les contrats ajoutés sur 6, le montant est donné par l'application.">
      <EnCours page="📊 Organismes / Savings hero" set="17488:80" />
      <Section title="Desktop, en situation" hint="Ajoutez ou retirez un contrat : la jauge et le repère suivent."><Demo /></Section>
      <Section title="Mobile"><div style={{ width: 358 }}><SavingsHero size="mobile" amount="~720 €" filled={2} /></div></Section>
      <Section title="Sans repère, sans illustration"><div style={{ width: 700 }}><SavingsHero amount="~240 €" filled={1} showMarker={false} showIllustration={false} /></div></Section>
    </Page>
  )
};
