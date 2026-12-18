import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { ContractCard } from './ContractCard';

const meta: Meta<typeof ContractCard> = { title: 'Organismes/Contract card', component: ContractCard };
export default meta;
type Story = StoryObj<typeof ContractCard>;

/** Carte vivante : choisir un fichier lance un faux téléversement, puis la carte passe en « complété ». */
export const Depot = ({ size = 'desktop' as 'desktop' | 'mobile' }) => {
  const [name, setName] = useState<string | null>(null);
  const [p, setP] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!name || done) return undefined;
    if (p >= 100) { const t = setTimeout(() => setDone(true), 500); return () => clearTimeout(t); }
    const t = setTimeout(() => setP((x) => Math.min(100, x + 9)), 120);
    return () => clearTimeout(t);
  }, [name, p, done]);
  const reset = () => { setName(null); setP(0); setDone(false); };
  return (
    <ContractCard
      size={size}
      title="Assurance habitation"
      subtitle="AXA · contrat n° 123 456 789"
      illustration="habitation"
      insurer="axa"
      state={done ? 'complete' : 'incomplete'}
      file={`${name} · 240 Ko`}
      onRemoveFile={reset}
      upload={{ state: name ? 'loading' : 'idle', fileName: name ?? undefined, progress: p, onFiles: (f) => setName(f[0].name) }}
      onMandate={() => setName('contrat-habitation.pdf')}
    />
  );
};
Depot.storyName = 'Dépôt (démonstration)';
Depot.decorators = [(S: () => JSX.Element) => <div style={{ width: 480 }}><S /></div>];

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Contract card" intro="À compléter : déposer le document, ou donner mandat à Giva. Complété : le document et la coche.">
      <EnCours page="🧱 Organismes / Contract card" set="229:80" />
      <Section title="Desktop">
        <div style={{ alignItems: 'start', display: 'grid', gap: 16, gridTemplateColumns: 'repeat(2, 480px)' }}>
          <ContractCard title="Assurance habitation" subtitle="AXA · contrat n° 123 456 789" illustration="habitation" insurer="axa" />
          <ContractCard title="Assurance habitation" subtitle="AXA · contrat n° 123 456 789" illustration="habitation" insurer="axa" state="complete" file="contrat-habitation.pdf · 240 Ko" />
        </div>
      </Section>
      <Section title="Mobile">
        <div style={{ alignItems: 'start', display: 'grid', gap: 16, gridTemplateColumns: 'repeat(2, 358px)' }}>
          <ContractCard size="mobile" title="Assurance auto" subtitle="Allianz · contrat n° 987 654" illustration="voiture" insurer="allianz" />
          <ContractCard size="mobile" title="Assurance auto" subtitle="Allianz · contrat n° 987 654" illustration="voiture" insurer="allianz" state="complete" file="contrat-auto.pdf · 180 Ko" />
        </div>
      </Section>
    </Page>
  )
};
