import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../../atoms/Button';
import { Input } from '../../atoms/Input';
import { Callout } from '../../molecules/Callout';
import { OptionCard } from '../../molecules/OptionCard';
import { SheetHeader } from '../../molecules/SheetHeader';
import { UploadZone } from '../../molecules/UploadZone';
import { EnCours, Page, Section } from '../../../stories/helpers';
import { Dialog, type DialogProps } from './Dialog';

const meta: Meta<typeof Dialog> = { title: 'Organismes/Dialog', component: Dialog, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof Dialog>;

const Cadre = ({ h = 520, w, children }: { h?: number; w?: number; children: React.ReactNode }) => <div style={{ background: 'var(--surface-app)', borderRadius: 16, height: h, overflow: 'hidden', position: 'relative', width: w ?? '100%' }}>{children}</div>;
const pied = <><Button type="secondary" size="md">Annuler</Button><Button size="md">Ajouter</Button></>;
const Ouvrir = (p: Partial<DialogProps>) => { const [o, setO] = useState(false); return <><Button type="secondary" onClick={() => setO(true)}>Ouvrir la fenêtre</Button>{o && <Dialog title="Déposer mon contrat" description="Giva lit votre contrat et remplit les réponses qu’il y trouve." onClose={() => setO(false)} footer={<><Button type="secondary" onClick={() => setO(false)}>Annuler</Button><Button onClick={() => setO(false)}>Continuer</Button></>} {...p}><UploadZone /></Dialog>}</>; };
const Cartes = () => { const [s, setS] = useState<string[]>(['habitation']); const t = (id: string) => setS((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id])); return (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 582 }}>
    <OptionCard illustration="habitation" title="Multirisque habitation (MRH)" description="Protège la maison et les biens." selected={s.includes('habitation')} onClick={() => t('habitation')} />
    <OptionCard illustration="voiture" title="Auto" description="Votre voiture, au tiers ou tous risques." selected={s.includes('auto')} onClick={() => t('auto')} />
    <OptionCard illustration="deux-roues" title="Deux-roues" description="Moto, scooter, cyclomoteur." disabled />
    <OptionCard size="sm" icon="building" title="Local professionnel" description="Taille Sm, avec une icône." selected={s.includes('pro')} onClick={() => t('pro')} />
  </div>
); };

export const Etats: Story = {
  name: 'États',
  render: () => (
    <Page title="Dialog, Sheet header, Callout, Option card" intro="La fenêtre centrée de l'espace client et trois pièces qui l'accompagnent. Le focus reste dans la fenêtre, Échap et le voile la ferment.">
      <EnCours page="🧩 Organismes / Dialog" set="17310:3431" />
      <Section title="Dialog Md : surtitre, mention des champs obligatoires, pied">
        <Cadre h={560}><Dialog contained eyebrow="Mon foyer" title="Ajouter une personne" requiredNote onClose={() => {}} footer={pied}><Input label="Prénom" required /><Input label="Nom" required /></Dialog></Cadre>
      </Section>
      <Section title="Dialog Sm : confirmation">
        <Cadre h={320}><Dialog contained size="sm" title="Retirer Hugo du foyer ?" description="Ses contrats resteront dans votre dossier." onClose={() => {}} footer={<><Button type="secondary">Annuler</Button><Button type="danger">Retirer</Button></>} /></Cadre>
      </Section>
      <Section title="Dialog Mobile : feuille qui monte du bas">
        <Cadre h={560} w={390}><Dialog contained size="mobile" title="Déposer mon contrat" description="PDF ou photo." onClose={() => {}} footer={<><Button type="secondary" fullWidth>Annuler</Button><Button fullWidth>Continuer</Button></>}><UploadZone size="sm" /></Dialog></Cadre>
      </Section>
      <Section title="En vrai : ouvrir, tabuler, fermer avec Échap"><Ouvrir /></Section>
      <Section title="Sheet header : Md à gauche, Sm centré avec retour, Lg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 480 }}>
          <SheetHeader title="Ajouter une personne" description="Elle sera couverte par les contrats de votre foyer." onClose={() => {}} />
          <SheetHeader size="sm" align="center" title="Sommaire des questions" onBack={() => {}} onClose={() => {}} />
          <SheetHeader size="lg" title="Votre contrat" description="Peugeot 208 · AXA" onBack={() => {}} />
        </div>
      </Section>
      <Section title="Callout : Neutral, Blue, Peach ; avec action ; Sm et Lg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 420 }}>
          <Callout>Une seule chose vous est demandée : déposer vos contrats. Giva s’occupe du reste.</Callout>
          <Callout tone="blue" icon="lock">Vos documents servent uniquement à comparer vos garanties.</Callout>
          <Callout tone="peach" action={<Button type="tertiary" size="sm">Signer le mandat</Button>}>Avec un mandat, Giva récupère vos contrats chez vos assureurs.</Callout>
          <Callout size="sm">Taille Sm.</Callout>
          <Callout size="lg">Taille Lg, pour un écran d’accueil ou une étape importante.</Callout>
        </div>
      </Section>
      <Section title="Option card : choisie, au repos, désactivée, Sm avec icône. Cliquez."><Cartes /></Section>
    </Page>
  )
};
