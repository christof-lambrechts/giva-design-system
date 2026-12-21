import { useEffect, useState, type ReactNode } from 'react';

import { Button } from '../components/atoms/Button';
import { Divider } from '../components/atoms/Divider';
import { IconButton } from '../components/atoms/IconButton';
import type { IllustrationType } from '../components/atoms/Illustration';
import { Input } from '../components/atoms/Input';
import { Logo } from '../components/atoms/Logo';
import { Marker } from '../components/atoms/Marker';
import { ProgressBar } from '../components/atoms/Progress';
import { Callout } from '../components/molecules/Callout';
import { JourneyHeader } from '../components/molecules/JourneyHeader';
import { OptionCard } from '../components/molecules/OptionCard';
import { JourneyCard } from '../components/organisms/JourneyCard';
import { SavingsHero } from '../components/organisms/SavingsHero';
import { JourneyScreen } from '../components/templates/JourneyScreen';

// Tunnel de vente, mise en page V7 du fichier des parcours (nœud 8527:4421) : logo centré, carte blanche avec la progression en tête,
// navigation sous la carte (rappel à gauche, retour et Continuer à droite). Textes repris des maquettes. Données fictives.
type Opt = { id: string; titre: string; texte: string; ill: IllustrationType };
const CATEGORIES: Opt[] = [
  { id: 'habitation', titre: 'Habitation', texte: 'Loyers impayés, multirisque habitation, propriétaire non occupant.', ill: 'habitation' },
  { id: 'loisirs', titre: 'Loisirs', texte: 'Chasse, chien & chat, plaisance.', ill: 'chasse' },
  { id: 'prevoyance', titre: 'Prévoyance', texte: 'Décès, dépendance, emprunteur, garantie accident de la vie, santé.', ill: 'prevoyance' },
  { id: 'roulants', titre: 'Roulant', texte: '2 roues, voiture, auto malus, caravane, mobilité électrique, remorque.', ill: 'voiture' },
  { id: 'pro', titre: 'Pro', texte: 'Responsabilité civile professionnelle.', ill: 'work' }
];
const GARANTIES: Record<string, { nom: string; grille: boolean; options: Opt[] }> = {
  habitation: { nom: 'habitation', grille: false, options: [
    { id: 'mrh', titre: 'Multirisque habitation (MRH)', texte: 'Protège la maison et les biens.', ill: 'habitation' },
    { id: 'gli', titre: 'Loyers impayés (GLI)', texte: 'Couvre les impayés de loyers.', ill: 'loyers' },
    { id: 'pno', titre: 'Propriétaire non occupant (PNO)', texte: 'Assure le propriétaire non occupant.', ill: 'proprietaire' }] },
  loisirs: { nom: 'loisirs', grille: false, options: [
    { id: 'chasse', titre: 'Chasse', texte: 'Assurance pour la pratique de la chasse.', ill: 'chasse' },
    { id: 'chien', titre: 'Chien & chat', texte: 'Protège les chiens et les chats.', ill: 'chien' },
    { id: 'plaisance', titre: 'Plaisance', texte: 'Assure les bateaux de loisirs.', ill: 'bateau' }] },
  roulants: { nom: 'roulants', grille: true, options: [
    { id: 'voiture', titre: 'Voiture', texte: 'Assurance pour les véhicules automobiles.', ill: 'voiture' },
    { id: 'deux-roues', titre: '2 roues', texte: 'Couvre motos, scooters et vélos électriques.', ill: 'deux-roues' },
    { id: 'malus', titre: 'Auto malus', texte: 'Assurance pour les conducteurs avec malus.', ill: 'auto-malus' },
    { id: 'caravane', titre: 'Caravane', texte: 'Protège les caravanes contre divers risques.', ill: 'caravane' },
    { id: 'nvei', titre: 'Mobilité électrique (NVEI)', texte: 'Assure les véhicules électriques personnels.', ill: 'mobilite' },
    { id: 'remorque', titre: 'Remorque', texte: 'Assurance pour les remorques de véhicules.', ill: 'remorque' },
    { id: 'tracteur', titre: 'Tracteur et matériel agricole', texte: 'Couvre les tracteurs et équipements agricoles.', ill: 'tracteur' },
    { id: 'collection', titre: 'Voiture de collection', texte: 'Assure les voitures de collection.', ill: 'voiture' },
    { id: 'voiturette', titre: 'Voiturette', texte: 'Assurance pour les quadricycles légers.', ill: 'voiturette' }] },
  prevoyance: { nom: 'prévoyance', grille: true, options: [
    { id: 'deces', titre: 'Décès', texte: 'Indemnisation en cas de décès de l’assuré.', ill: 'deces' },
    { id: 'dependance', titre: 'Dépendance', texte: 'Couvre les frais liés à la perte d’autonomie.', ill: 'dependance' },
    { id: 'emprunteur', titre: 'Emprunteur', texte: 'Assurance liée à un prêt.', ill: 'emprunteur' },
    { id: 'gav', titre: 'Accident de la vie (GAV)', texte: 'Protection complète contre les accidents.', ill: 'risque-de-la-vie' },
    { id: 'obseques', titre: 'Obsèques', texte: 'Couvre les frais d’obsèques.', ill: 'obseques' },
    { id: 'prevoyance', titre: 'Prévoyance', texte: 'Protège en cas d’incapacité ou d’invalidité.', ill: 'prevoyance' },
    { id: 'pj', titre: 'Protection juridique (PJ)', texte: 'Assistance juridique en cas de litige.', ill: 'juridique' },
    { id: 'sante', titre: 'Santé', texte: 'Couvre les frais médicaux et hospitaliers.', ill: 'sante' },
    { id: 'scolaire', titre: 'Scolaire', texte: 'Assure les élèves contre les accidents.', ill: 'scolaire' }] }
};
// L'en-tête a une largeur maximale : on le centre dans la carte.
const Tete = ({ children }: { children: ReactNode }) => <div className="flex justify-center">{children}</div>;
const ORDRE = ['habitation', 'loisirs', 'roulants', 'prevoyance'];
const SUGGESTIONS: { de: string; opt: Opt }[] = [
  { de: 'automobile', opt: GARANTIES.prevoyance.options[6] },
  { de: 'prévoyance', opt: GARANTIES.prevoyance.options[4] },
  { de: 'emprunteur', opt: GARANTIES.prevoyance.options[0] }
];

export function TunnelDeVente({ mobile = false }: { mobile?: boolean }) {
  const [i, setI] = useState(0);
  const [cats, setCats] = useState<string[]>([]);
  const [choix, setChoix] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [charge, setCharge] = useState(0);
  const bascule = (liste: string[], pose: (v: string[]) => void, id: string) => pose(liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id]);
  const etapes = ['accueil', 'categories', ...ORDRE.filter((c) => cats.includes(c)), 'detail', 'verification', 'calcul', 'compte', 'resultat', 'espace'];
  const etape = etapes[Math.min(i, etapes.length - 1)];
  const attente = etape === 'calcul' || etape === 'espace';
  useEffect(() => {
    if (!attente) return undefined;
    setCharge(0);
    const t = setInterval(() => setCharge((c) => { if (c >= 100) { clearInterval(t); if (etape === 'calcul') setI((n) => n + 1); return 100; } return c + 4; }), 120);
    return () => clearInterval(t);
  }, [attente, etape]);
  const s = mobile ? 'sm' : 'md';
  const toutes = ORDRE.flatMap((c) => GARANTIES[c].options.map((o) => ({ ...o, id: `${c}:${o.id}`, cat: c })));
  const retenues = toutes.filter((o) => choix.includes(o.id));
  const liste = (options: Opt[], prefixe: string, grille: boolean, taille: 'sm' | 'md' | 'lg', nom: string) => (
    <div role="group" aria-label={nom} style={{ display: 'grid', gap: 'var(--space-stack-md)', gridTemplateColumns: grille && !mobile ? '1fr 1fr' : '1fr' }}>
      {options.map((o) => { const id = prefixe ? `${prefixe}:${o.id}` : o.id; const l = prefixe ? choix : cats; return <OptionCard key={id} size={mobile ? 'sm' : taille} illustration={o.ill} title={o.titre} description={o.texte} selected={l.includes(id)} onClick={() => bascule(l, prefixe ? setChoix : setCats, id)} />; })}
    </div>
  );
  const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  let contenu: ReactNode; let peut = true;
  if (etape === 'categories') {
    peut = cats.length > 0;
    contenu = <><Tete><JourneyHeader size={s} align="center" title="Sélectionnez les catégories où vous avez des contrats d’assurance" /></Tete>{liste(CATEGORIES, '', false, 'md', 'Catégories')}</>;
  } else if (ORDRE.includes(etape)) {
    const g = GARANTIES[etape];
    contenu = <><Tete><JourneyHeader size={s} align="center" title={`Quelles sont vos garanties ${g.nom} ?`} intro="Sélectionnez toutes les garanties que vous détenez aujourd’hui." /></Tete>{liste(g.options, etape, g.grille, g.grille ? 'md' : 'lg', `Garanties ${g.nom}`)}</>;
  } else if (etape === 'detail') {
    contenu = (
      <>
        <Tete><JourneyHeader size={s} align="center" title="Détaillons vos contrats" intro={retenues.length ? `Nous estimons que vous avez ${retenues.length} contrat${retenues.length > 1 ? 's' : ''}. Précisez-les pour affiner votre étude.` : 'Vous n’avez sélectionné aucune garantie. Vous pourrez ajouter vos contrats dans votre espace.'} /></Tete>
        {retenues.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-stack-lg)' }}>
            {retenues.slice(0, 4).map((o) => (
              <div key={o.id} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-stack-sm)' }}>
                <Divider type="label" size={mobile ? 'sm' : 'lg'} label={`Votre contrat ${o.titre}`} />
                <div style={{ display: 'grid', gap: 'var(--space-stack-md)', gridTemplateColumns: o.cat === 'roulants' && !mobile ? '1fr 1fr' : '1fr' }}>
                  <Input size={mobile ? 'md' : 'lg'} label="Nom de la compagnie" placeholder="AXA, Maif, Allianz…" />
                  {o.cat === 'roulants' && <Input size={mobile ? 'md' : 'lg'} label="Modèle et marque" placeholder="Peugeot 208" />}
                </div>
              </div>
            ))}
            {retenues.length > 4 && <Callout tone="neutral">Les {retenues.length - 4} autres contrats se complètent dans votre espace.</Callout>}
          </div>
        )}
      </>
    );
  } else if (etape === 'verification') {
    contenu = (
      <>
        <Tete><JourneyHeader size={s} align="center" title="Vérifions vos assurances : rien ne manque ?" intro="Ces garanties sont souvent souscrites avec celles que vous avez sélectionnées." /></Tete>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-stack-md)' }}>
          {SUGGESTIONS.map(({ de, opt }) => { const id = `prevoyance:${opt.id}`; return (
            <div key={id} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-stack-xs)' }}>
              <Divider type="label" size={mobile ? 'sm' : 'lg'} label={`Souvent associé à la garantie ${de}`} />
              <OptionCard size={mobile ? 'sm' : 'md'} illustration={opt.ill} title={opt.titre} description={opt.texte} selected={choix.includes(id)} onClick={() => bascule(choix, setChoix, id)} />
            </div>
          ); })}
        </div>
        <Callout tone="peach" icon="badge-info" size={mobile ? 'md' : 'lg'}><strong>Pourquoi cette question ?</strong> Les personnes qui détiennent des contrats similaires aux vôtres ont souvent aussi ces garanties.</Callout>
      </>
    );
  } else if (etape === 'calcul') {
    contenu = <Tete><JourneyHeader size={s} align="center" loading={charge} title="Nous calculons votre situation" intro="Encore quelques secondes, nous comparons vos garanties avec les offres de nos partenaires." /></Tete>;
  } else if (etape === 'compte') {
    peut = emailValide;
    contenu = (
      <>
        <Tete><JourneyHeader size={s} align="center" title="Créez votre compte gratuitement" intro="Nous vous enverrons par e-mail un lien de connexion, sans mot de passe." /></Tete>
        <div style={{ alignSelf: 'center', display: 'flex', flexDirection: 'column', gap: 'var(--space-stack-lg)', maxWidth: 'var(--size-journey-head-max-sm)', width: '100%' }}>
          <Input size={mobile ? 'md' : 'lg'} type="email" label="Adresse e-mail" placeholder="prenom.nom@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button size={mobile ? 'md' : 'lg'} fullWidth disabled={!emailValide} onClick={() => setI(i + 1)}>M’inscrire avec mon e-mail</Button>
          <Divider type="label" size="lg" label="OU" />
          <Button type="secondary" size={mobile ? 'md' : 'lg'} leadingIcon="google" onClick={() => setI(i + 1)} style={{ alignSelf: 'center' }}>M’inscrire avec Google</Button>
          <p className="type-body-12-regular m-0 text-center text-text-secondary">En vous inscrivant, vous acceptez nos conditions générales et notre politique de confidentialité.</p>
        </div>
      </>
    );
  } else if (etape === 'resultat') {
    contenu = (
      <>
        <SavingsHero size={mobile ? 'mobile' : 'desktop'} amount="720 €" filled={Math.min(6, Math.max(1, retenues.length))} />
        <Button type="black" size={mobile ? 'md' : 'lg'} trailingIcon="arrow-right" fullWidth={mobile} onClick={() => setI(i + 1)} style={{ alignSelf: 'center' }}>Je commence à faire des économies</Button>
      </>
    );
  } else if (etape === 'espace') {
    contenu = (
      <>
        <Tete><JourneyHeader size={s} align="center" loading={charge} title="Super ! Nous préparons votre espace Giva" intro="Vos contrats y seront rassemblés dans un instant." /></Tete>
        {charge >= 100 && <Button type="tertiary" size="sm" onClick={() => { setI(0); setCats([]); setChoix([]); setEmail(''); }} style={{ alignSelf: 'center' }}>Recommencer la démonstration</Button>}
      </>
    );
  }
  const marque = <div className="flex shrink-0 justify-center" style={{ padding: mobile ? 'var(--space-stack-lg) 0 var(--space-stack-xs)' : 'var(--space-stack-2xl) 0 var(--space-stack-md)' }}><Logo size="lg" /></div>;
  if (etape === 'accueil') {
    return (
      <JourneyScreen format={mobile ? 'mobile' : 'desktop'} background="plain" valign="center" header={marque}>
        <div className="flex flex-col items-center text-center" style={{ gap: 'var(--space-stack-lg)' }}>
          <Marker>Gratuit et sans engagement</Marker>
          <h1 className={mobile ? 'type-h3 m-0 text-text-heading' : 'type-h1 m-0 text-text-heading'}>Regroupez vos assurances et économisez</h1>
          <p className="type-body-16-regular m-0 text-text-secondary" style={{ maxWidth: 'var(--size-journey-head-max-sm)' }}>Simulez vos économies et découvrez comment payer moins cher en combinant vos assurances.</p>
          <Button type="black" size="lg" trailingIcon="arrow-right" onClick={() => setI(1)}>J’estime mes économies</Button>
          <span className="type-body-14-regular text-text-secondary">3 minutes</span>
        </div>
      </JourneyScreen>
    );
  }
  const nav = !attente && etape !== 'resultat';
  const avance = Math.round((i / (etapes.length - 1)) * 100);
  const retour = <IconButton type="secondary" size={mobile ? 'md' : 'lg'} icon="arrow-left" label="Étape précédente" onClick={() => setI(etape === 'compte' ? i - 2 : i - 1)} />;
  const suite = <Button size={mobile ? 'md' : 'lg'} trailingIcon="arrow-right" disabled={!peut} onClick={() => setI(i + 1)}>Continuer</Button>;
  const fleches = <div className="flex items-center" style={{ gap: 'var(--space-stack-xs)' }}>{retour}{suite}</div>;
  return (
    <JourneyScreen format={mobile ? 'mobile' : 'desktop'} background="plain" header={marque}
      below={nav && !mobile ? <div className="flex items-center justify-between"><Button type="white" size="md" leadingIcon="customer-support">Je veux être rappelé</Button>{fleches}</div> : undefined}
      bar={nav && mobile ? <div className="flex shrink-0 items-center justify-between" style={{ padding: 'var(--space-stack-md)' }}><IconButton type="secondary" size="md" icon="customer-support" label="Je veux être rappelé" />{fleches}</div> : undefined}>
      <JourneyCard size={mobile ? 'mobile' : 'desktop'} key={etape} style={{ gap: 'var(--space-40)' }}>
        {!attente && etape !== 'resultat' && <ProgressBar size="sm" value={avance} label="Avancement de l’étude" />}
        {contenu}
      </JourneyCard>
    </JourneyScreen>
  );
}
