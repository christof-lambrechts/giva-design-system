import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { Button } from '../../atoms/Button';
import { Input } from '../../atoms/Input';
import { DepositCard } from '../../molecules/DepositCard';
import { Option } from '../../molecules/Option';
import { QuestionIntro } from '../../molecules/QuestionIntro';
import { QuestionRail } from '../../molecules/QuestionRail';
import { QuestionBubble } from '../../molecules/QuestionBubble';
import { SaveStatus } from '../../molecules/SaveStatus';
import { HeaderBrand } from '../HeaderBrand';
import { JourneyActionBar } from '../JourneyActionBar';
import { QuestionSummary } from '../QuestionSummary';
import { QuestionBlock } from './QuestionBlock';

const meta: Meta<typeof QuestionBlock> = { title: 'Organismes/Question block', component: QuestionBlock, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof QuestionBlock>;

const AIDE = 'L\u2019usage fait varier le tarif : un trajet quotidien n\u2019expose pas au même risque qu\u2019un usage de loisir.';
const Choix = ({ type = 'radio' as 'radio' | 'checkbox' }) => {
  const [v, setV] = useState<string[]>(['trajet']);
  const pick = (id: string) => setV(type === 'radio' ? [id] : v.includes(id) ? v.filter((x) => x !== id) : [...v, id]);
  return (
    <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
      {[['prive', 'Privé', 'Loisirs, sans trajet travail'], ['trajet', 'Privé et trajet travail', 'Vous allez au travail avec'], ['hors', 'Travail hors tournée', 'Rendez-vous ponctuels'], ['tournee', 'Travail avec tournée', 'Visites ou livraisons régulières']].map(([id, l, d]) => (
        <Option key={id} type={type} name={`demo-${type}`} label={l} description={d} checked={v.includes(id)} onChange={() => pick(id)} />
      ))}
    </div>
  );
};
const GROUPES = [
  { id: 'a', title: 'Mon contrat actuel', items: [{ id: 'a1', label: 'Assureur', answer: 'AXA', status: 'answered' as const }, { id: 'a2', label: 'Échéance', answer: '12 mars', status: 'answered' as const }] },
  { id: 'b', title: 'Paul Dupont', items: [{ id: 'b1', label: 'Date de naissance', answer: '14 / 03 / 1990', status: 'answered' as const }, { id: 'b2', label: 'Date du permis', answer: 'Juin 2012', status: 'to-check' as const }, { id: 'b3', label: 'Bonus-malus', status: 'unknown' as const }, { id: 'b4', label: 'Catégorie professionnelle', status: 'empty' as const }, { id: 'b5', label: 'Sinistres récents', status: 'empty' as const }] },
  { id: 'c', title: 'Le stationnement', items: [{ id: 'c1', label: 'Garage fermé', status: 'empty' as const }] }
];
const Sommaire = () => { const [id, setId] = useState('b4'); return <QuestionSummary title="Contrat auto" subtitle="Peugeot 208 · assuré chez AXA" progress={40} progressText="3 réponses sur 8 · environ 2 min" groups={GROUPES} activeId={id} onSelect={setId} />; };

export const Default: Story = { render: () => <div style={{ maxWidth: 760 }}><QuestionBlock question="Quel usage faites-vous de votre véhicule ?" eyebrow="Le véhicule · question 5 sur 9" required help={AIDE}><Choix /></QuestionBlock></div> };

export const Etats: Story = {
  name: 'États',
  render: () => (
    <Page title="Tunnel de questions" intro="Les composants de la saisie d'un contrat. Cliquez sur « Pourquoi on vous le demande ? » pour ouvrir l'aide.">
      <EnCours page="💬 Organismes / Question block, Question summary, Header / Brand, Journey action bar ; Molécules / Option, Question bubble" set="16857:597, 17046:27702, 16556:418, 311:63, 84:92, 16787:259, 16837:18600" />
      <Section title="Question block : choix unique, choix multiple, texte pré-rempli">
        <div style={{ display: 'grid', gap: 48, maxWidth: 760 }}>
          <QuestionBlock as="h3" question="Quel usage faites-vous de votre véhicule ?" eyebrow="Le véhicule · question 5 sur 9" required help={AIDE}><Choix /></QuestionBlock>
          <QuestionBlock as="h3" question="Quels équipements de sécurité a le véhicule ?" eyebrow="Le véhicule · question 6 sur 9"><Choix type="checkbox" /></QuestionBlock>
          <QuestionBlock as="h3" question="Quelle est l’immatriculation du véhicule ?" eyebrow="Le véhicule · question 1 sur 9" required prefilled help="Elle figure sur la carte grise, case A."><Input label="Immatriculation" showLabel={false} size="lg" defaultValue="AB-123-CD" /></QuestionBlock>
        </div>
      </Section>
      <Section title="Mobile (Sm) et question précédente">
        <div style={{ alignItems: 'start', display: 'flex', flexWrap: 'wrap', gap: 48 }}>
          <div style={{ width: 350 }}><QuestionBlock as="h3" size="sm" question="Le véhicule est-il garé dans un garage fermé ?" required help="Un véhicule à l'abri est moins exposé."><div style={{ display: 'grid', gap: 12, gridTemplateColumns: '1fr 1fr' }}><Option name="g" label="Oui" defaultChecked /><Option name="g" label="Non" /></div></QuestionBlock></div>
          <QuestionBubble state="previous" question="Quel usage faites-vous de votre véhicule ?" answer="Privé et trajet travail" />
        </div>
      </Section>
      <Section title="Question summary"><div style={{ height: 560, width: 328 }}><Sommaire /></div></Section>
      <Section title="Question intro : en ligne (ordinateur) et empilée (mobile)">
        <div style={{ alignItems: 'start', background: 'var(--surface-app)', borderRadius: 16, display: 'flex', flexWrap: 'wrap', gap: 24, padding: 24 }}>
          <div style={{ width: 760 }}><QuestionIntro title="Renseignons votre contrat auto" text="Répondez à quelques questions sur votre contrat. Vous l’avez sous la main ? Déposez-le, Giva remplit les réponses pour vous." helpText="Une question ? L’équipe Giva vous aide à remplir votre contrat." helpActionLabel="Être rappelé" actionLabel="Déposer mon contrat" /></div>
          <div style={{ width: 350 }}><QuestionIntro layout="stacked" title="Renseignons votre contrat auto" text="Répondez à quelques questions sur votre contrat. Vous l’avez sous la main ? Déposez-le, Giva remplit les réponses pour vous." helpText="Une question ? L’équipe Giva vous aide à remplir votre contrat." helpActionLabel="Être rappelé" actionLabel="Déposer mon contrat" /></div>
        </div>
      </Section>
      <Section title="Deposit card et Question rail" hint="Survolez les traits du rail : effet de loupe et aperçu de la question.">
        <div style={{ alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: 48 }}>
          <div style={{ width: 294 }}><DepositCard insurer="axa" text="Déposez votre contrat AXA, nous préremplissons jusqu’à 29 réponses." /></div>
          <div style={{ width: 294 }}><DepositCard illustration="depot" text="Déposez votre contrat AXA, nous préremplissons jusqu’à 29 réponses." /></div>
          <div style={{ width: 620 }}><DepositCard layout="inline" illustration="contrat" title="Renseignons votre contrat auto" text="8 questions, environ 3 minutes. Vous avez le contrat sous la main ? Déposez-le, Giva remplit les réponses pour vous." actionType="secondary" /></div>
          <div style={{ paddingLeft: 260 }}><QuestionRail activeId="q6" items={Array.from({ length: 14 }, (_, i) => ({ id: `q${i}`, question: `Question ${i + 1} du parcours ?`, answer: 'Réponse donnée', status: i === 3 ? 'to-check' as const : i < 6 ? 'answered' as const : 'empty' as const }))} /></div>
          <div style={{ paddingLeft: 260 }}><QuestionRail framed activeId="q6" items={Array.from({ length: 14 }, (_, i) => ({ id: `q${i}`, question: `Question ${i + 1} du parcours ?`, answer: 'Réponse donnée', status: i === 3 ? 'to-check' as const : i < 6 ? 'answered' as const : 'empty' as const }))} /></div>
        </div>
      </Section>
      <Section title="Header / Brand, Journey action bar, Save status">
        <div style={{ background: 'var(--surface-app)', borderRadius: 16, display: 'grid', gap: 24, padding: 16 }}>
          <HeaderBrand showBorder onBack={() => undefined} action={<Button type="secondary" size="sm" leadingIcon="customer-support">Je veux être rappelé</Button>} />
          <JourneyActionBar progress={30} questionsLabel="18 / 47" />
          <div style={{ maxWidth: 560 }}><JourneyActionBar placement="inline" continueDisabled secondary={<Button type="secondary" size="lg">Je ne sais pas, passer</Button>} /></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}><SaveStatus state="saving" /><SaveStatus state="saved" label="Enregistré il y a 30 s" action={<Button type="tertiary" size="xs">Reprendre plus tard</Button>} /><SaveStatus state="error" action={<Button type="tertiary" size="xs">Réessayer</Button>} /></div>
        </div>
      </Section>
    </Page>
  )
};
