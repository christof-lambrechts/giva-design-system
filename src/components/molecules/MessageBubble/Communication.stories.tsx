import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Divider } from '../../atoms/Divider';
import { CrmSideMenu } from '../../organisms/CrmSideMenu';
import { EnCours, Page, Section, row } from '../../../stories/helpers';
import { Attachment } from '../Attachment';
import { CrmNavItem } from '../CrmNavItem';
import { RecipientField } from '../RecipientField';
import { ThreadCard } from '../ThreadCard';
import { MessageBubble } from './MessageBubble';

const meta: Meta<typeof MessageBubble> = { title: 'Molecules/Message bubble', component: MessageBubble, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof MessageBubble>;

const pieces = <><Attachment fileName="attestation-habitation.pdf" fileSize="212 Ko" href="#" /><Attachment fileName="conditions-particulieres.pdf" fileSize="1,4 Mo" href="#" /></>;
const corps = 'Bonjour, vous trouverez ci-joint l’attestation d’assurance habitation demandée par mon propriétaire. Pouvez-vous me confirmer que la garantie dégât des eaux est bien incluse ?\n\nMerci d’avance,\nClaire Martin';
const MENU = [
  { id: 'prospects', label: 'Prospects', icon: 'rocket', activeIcon: 'duotone/rocket', counter: 4 },
  { id: 'clients', label: 'Clients', icon: 'user', activeIcon: 'duotone/multi-user' },
  { id: 'taches', label: 'Tâches', icon: 'task-done', activeIcon: 'duotone/task-done' },
  { id: 'dossiers', label: 'Dossiers', icon: 'file-search', activeIcon: 'duotone/file-search' },
  { id: 'reglages', label: 'Réglages', icon: 'settings', activeIcon: 'duotone/settings' }
] as const;
const Destinataires = ({ size }: { size?: 'sm' | 'md' }) => { const [v, setV] = useState(['claire.martin@exemple.fr', 'karim@giva']); return <div style={{ maxWidth: 480 }}><RecipientField size={size} label="À" value={v} onValueChange={setV} /></div>; };
const Rail = ({ variant }: { variant: 'ghost' | 'gradient' }) => { const [a, setA] = useState('prospects'); return <div style={{ background: 'var(--surface-app)', borderRadius: 16, display: 'flex', height: 720, overflow: 'hidden' }}><CrmSideMenu variant={variant} items={[...MENU]} activeId={a} onSelect={setA} notifications={2} /></div>; };

/** Le fil d'un dossier : le client à gauche, Giva à droite, le plus récent en bas, un séparateur par jour. */
export const Fil = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-stack-md)', maxWidth: 720, width: '100%' }}>
    <Divider type="label" size="sm" label="Hier" />
    <div style={{ alignSelf: 'flex-start', width: '100%' }}><ThreadCard type="mail-received" time="Hier · 16:05" meta="de Claire Martin <claire.martin@exemple.fr>" subject="Attestation d’assurance habitation" body={corps} attachments={pieces} /></div>
    <div style={{ alignSelf: 'flex-end', display: 'flex', justifyContent: 'flex-end', width: '100%' }}><ThreadCard type="call-outgoing" time="Hier · 17:20" meta="Karim Benali → Claire Martin · 4 min" summary={['La garantie dégât des eaux est bien incluse.', 'La cliente souhaite ajouter son contrat auto.', 'Rappel prévu jeudi pour le devis.']} /></div>
    <Divider type="label" size="sm" label="Aujourd’hui" />
    <div style={{ alignSelf: 'flex-start' }}><MessageBubble author="SMS · Claire Martin" time="09:12">Bonjour, je vous envoie l’ancien contrat auto ce soir.</MessageBubble></div>
    <div style={{ alignSelf: 'flex-start' }}><MessageBubble showAvatar={false} time="09:13">Vous avez besoin de la carte grise aussi ?</MessageBubble></div>
    <div style={{ alignSelf: 'flex-end' }}><MessageBubble side="giva" initials="KB" author="SMS · Karim Benali" time="09:30" sent>Bonjour Claire, oui, une photo de la carte grise suffit. Merci !</MessageBubble></div>
  </div>
);

export const Etats: Story = {
  name: 'États',
  render: () => (
    <Page title="Message bubble, Thread card, Recipient field, CRM nav item, CRM side menu" intro="Les pièces de l'outil de communication interne : le fil d'un dossier, le champ des destinataires et le rail de navigation.">
      <EnCours page="💬 Molécules / Message bubble" set="17531:446" />
      <Section title="Message bubble : client à gauche, Giva à droite" hint="La bulle ne se place pas seule, c'est le fil qui l'aligne. Sans avatar, la place reste réservée.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 520 }}>
          <MessageBubble author="SMS · Claire Martin" time="14:32">Bonjour, je vous envoie l’attestation demandée dans la journée.</MessageBubble>
          <MessageBubble showAvatar={false} time="14:33">Merci de votre patience.</MessageBubble>
          <div style={{ alignSelf: 'flex-end' }}><MessageBubble side="giva" initials="KB" author="SMS · Karim Benali" time="14:40" sent>Parfait, merci Claire.</MessageBubble></div>
        </div>
      </Section>
      <Section title="Thread card : mail reçu, mail envoyé, appels (bandeau teinté)">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <ThreadCard type="mail-received" time="Hier · 16:05" meta="de Claire Martin <claire.martin@exemple.fr>" subject="Attestation d’assurance habitation" body={corps} attachments={pieces} />
          <ThreadCard type="mail-sent" defaultExpanded time="Hier · 16:40" meta="Envoyé depuis Outlook · signé Karim Benali" subject="Re : Attestation d’assurance habitation" body={'Bonjour Claire,\n\nLa garantie dégât des eaux est bien incluse dans votre contrat.\n\nBien à vous,\nKarim'} />
          <ThreadCard type="call-incoming" time="Hier · 17:20" meta="Claire Martin → ligne de Karim · 4 min" summary={['La cliente demande à ajouter son contrat auto.', 'Elle envoie l’ancien contrat par mail.']} />
        </div>
      </Section>
      <Section title="Thread card : en-tête Plain (icône et badge)">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <ThreadCard header="plain" type="mail-sent" time="Hier · 16:05" meta="Envoyé depuis Outlook · signé Karim Benali" subject="Attestation d’assurance habitation" body={corps} attachments={pieces} />
          <ThreadCard header="plain" type="call-outgoing" time="Lundi · 10:02" meta="Karim Benali → Claire Martin" summary={['Message laissé sur le répondeur.']} aiNote={false} />
        </div>
      </Section>
      <Section title="Recipient field : Md et Sm" hint="Entrée, virgule ou espace pose l'adresse. Retour arrière sur un champ vide retire la dernière. Une adresse mal formée reste, en erreur.">
        <Destinataires /><Destinataires size="sm" />
      </Section>
      <Section title="CRM nav item : Ghost et Gradient, repos et actif">
        <div style={row}>
          <CrmNavItem icon="rocket" activeIcon="duotone/rocket" label="Prospects" />
          <CrmNavItem icon="rocket" activeIcon="duotone/rocket" label="Prospects" active />
          <CrmNavItem icon="rocket" activeIcon="duotone/rocket" label="Prospects" counter={4} />
          <span style={{ background: 'var(--gradient-crm-menu)', borderRadius: 12, display: 'inline-flex', gap: 8, padding: 12 }}>
            <CrmNavItem variant="gradient" icon="rocket" label="Prospects" />
            <CrmNavItem variant="gradient" icon="rocket" label="Prospects" active />
          </span>
        </div>
      </Section>
      <Section title="CRM side menu : Ghost (72) et Gradient (48)">
        <div style={{ ...row, alignItems: 'flex-start', gap: 32 }}><Rail variant="ghost" /><Rail variant="gradient" /></div>
      </Section>
    </Page>
  )
};

export const EnContexte: Story = { name: 'En contexte : fil d’un dossier', render: () => <div style={{ background: 'var(--surface-app)', borderRadius: 16, display: 'flex', justifyContent: 'center', padding: 32 }}><Fil /></div> };
