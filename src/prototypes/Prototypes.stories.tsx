import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EcranDeConnexion } from '../components/organisms/Auth/Auth.stories';
import { MesContrats } from '../components/templates/AppLayout/AppLayout.stories';
import { Accueil } from './Accueil';
import { EspaceClientMobile } from './EspaceClientMobile';
import { MaSituation } from './MaSituation';
import { ParcoursPartenaire } from './ParcoursPartenaire';
import { SaisieContrat } from './SaisieContrat';
import { TunnelDeVente } from './TunnelDeVente';

const meta: Meta = {
  title: 'Prototypes/Espace client',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: "Écrans complets et cliquables, montés uniquement avec les composants du DS, pour les tester en situation réelle. Données fictives. Les réglages de la barre du haut (thème, marque Giva ou Zilo, forme) s'appliquent à tout l'écran." } }
  }
};
export default meta;
type Story = StoryObj;

export const Connexion: Story = { name: '1 · Connexion', render: EcranDeConnexion.render };
export const MesContratsDesktop: Story = { name: '2 · Mes contrats (ordinateur)', render: MesContrats.render };
export const MesContratsMobile: Story = {
  name: '3 · Mes contrats et dépôt (mobile)',
  render: () => (
    <div style={{ background: 'var(--surface-subtle)', display: 'grid', minHeight: '100vh', placeItems: 'center' }}>
      <div data-typography="mobile" style={{ border: '10px solid var(--surface-inverse)', borderRadius: 48, height: 844, overflow: 'hidden', width: 390 }}>
        <EspaceClientMobile />
      </div>
    </div>
  )
};

export const AccueilDesktop: Story = { name: '4 · Accueil (ordinateur)', render: () => <Accueil /> };
export const AccueilMobile: Story = {
  name: '5 · Accueil (mobile)',
  render: () => (
    <div style={{ background: 'var(--surface-subtle)', display: 'grid', minHeight: '100vh', placeItems: 'center' }}>
      <div data-typography="mobile" style={{ border: '10px solid var(--surface-inverse)', borderRadius: 48, height: 844, overflow: 'hidden', width: 390 }}>
        <Accueil mobile />
      </div>
    </div>
  )
};

export const MaSituationDesktop: Story = { name: '6 · Ma situation (ordinateur)', render: () => <MaSituation /> };
export const MaSituationMobile: Story = {
  name: '7 · Ma situation (mobile)',
  render: () => (
    <div style={{ background: 'var(--surface-subtle)', display: 'grid', minHeight: '100vh', placeItems: 'center' }}>
      <div data-typography="mobile" style={{ border: '10px solid var(--surface-inverse)', borderRadius: 48, height: 844, overflow: 'hidden', width: 390 }}>
        <MaSituation mobile />
      </div>
    </div>
  )
};

// Hors de « Mes contrats », le retour relance la démonstration.
const Saisie = ({ mobile = false, contrat = 'auto' }: { mobile?: boolean; contrat?: 'auto' | 'habitation' }) => { const [k, setK] = useState(0); return <SaisieContrat key={k} mobile={mobile} contratInitial={contrat} onExit={() => setK(k + 1)} />; };

export const SaisieDesktop: Story = { name: '8 · Compléter un contrat (ordinateur)', render: () => <Saisie /> };
export const SaisieMobile: Story = {
  name: '9 · Compléter un contrat (mobile)',
  render: () => (
    <div style={{ background: 'var(--surface-subtle)', display: 'grid', minHeight: '100vh', placeItems: 'center' }}>
      <div data-typography="mobile" style={{ border: '10px solid var(--surface-inverse)', borderRadius: 48, height: 844, overflow: 'hidden', width: 390 }}>
        <Saisie mobile />
      </div>
    </div>
  )
};

// Contrat habitation : questions relevées sur l'application de test, pour comparer avec le contrat auto.
export const SaisieHabitationDesktop: Story = { name: '10 · Compléter un contrat habitation (ordinateur)', render: () => <Saisie contrat="habitation" /> };
export const SaisieHabitationMobile: Story = {
  name: '11 · Compléter un contrat habitation (mobile)',
  render: () => (
    <div style={{ background: 'var(--surface-subtle)', display: 'grid', minHeight: '100vh', placeItems: 'center' }}>
      <div data-typography="mobile" style={{ border: '10px solid var(--surface-inverse)', borderRadius: 48, height: 844, overflow: 'hidden', width: 390 }}>
        <Saisie mobile contrat="habitation" />
      </div>
    </div>
  )
};

// Parcours d'un client arrivé par un partenaire. Passez la marque sur Zilo dans la barre d'outils pour voir le thème du partenaire.
export const PartenaireDesktop: Story = { name: '12 · Parcours partenaire (ordinateur)', render: () => <div style={{ height: '100vh' }}><ParcoursPartenaire /></div> };
export const PartenaireMobile: Story = {
  name: '13 · Parcours partenaire (mobile)',
  render: () => (
    <div style={{ background: 'var(--surface-subtle)', display: 'grid', minHeight: '100vh', placeItems: 'center' }}>
      <div data-typography="mobile" style={{ border: '10px solid var(--surface-inverse)', borderRadius: 48, height: 844, overflow: 'hidden', width: 390 }}>
        <ParcoursPartenaire mobile />
      </div>
    </div>
  )
};

// Tunnel de vente, mise en page V7 du fichier des parcours : logo centré, carte blanche, progression en tête de carte, navigation sous la carte.
export const TunnelDesktop: Story = { name: '14 · Tunnel de vente (ordinateur)', render: () => <div style={{ height: '100vh' }}><TunnelDeVente /></div> };
export const TunnelMobile: Story = {
  name: '15 · Tunnel de vente (mobile)',
  render: () => (
    <div style={{ background: 'var(--surface-subtle)', display: 'grid', minHeight: '100vh', placeItems: 'center' }}>
      <div data-typography="mobile" style={{ border: '10px solid var(--surface-inverse)', borderRadius: 48, height: 844, overflow: 'hidden', width: 390 }}>
        <TunnelDeVente mobile />
      </div>
    </div>
  )
};
