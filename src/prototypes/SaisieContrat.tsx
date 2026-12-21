import { useEffect, useRef, useState } from 'react';

import { Button } from '../components/atoms/Button';
import { Divider } from '../components/atoms/Divider';
import { IconButton } from '../components/atoms/IconButton';
import { Illustration } from '../components/atoms/Illustration';
import { FormattedInput, Input, Select } from '../components/atoms/Input';
import { applyFormat, isFormatValid, type InputFormatName } from '../lib/formats';
import { Textarea } from '../components/atoms/Textarea';
import { InsurerIcon } from '../components/atoms/InsurerIcon';
import { Autocomplete } from '../components/molecules/Autocomplete';
import { DepositCard } from '../components/molecules/DepositCard';
import { SegmentedControl } from '../components/molecules/SegmentedControl';
import { InputGroup } from '../components/molecules/InputGroup';
import { NumberPicker } from '../components/molecules/NumberPicker';
import { Option } from '../components/molecules/Option';
import { QuestionIntro } from '../components/molecules/QuestionIntro';
import { QuestionRail } from '../components/molecules/QuestionRail';
import { QuestionTransition } from '../components/molecules/QuestionTransition';
import { UploadZone } from '../components/molecules/UploadZone';
import { QuestionBubble } from '../components/molecules/QuestionBubble';
import { SaveStatus } from '../components/molecules/SaveStatus';
import { Dialog } from '../components/organisms/Dialog';
import { Drawer } from '../components/organisms/Drawer';
import { HeaderBrand, HeaderContextSwitcher } from '../components/organisms/HeaderBrand';
import { JourneyActionBar } from '../components/organisms/JourneyActionBar';
import { QuestionBlock } from '../components/organisms/QuestionBlock';
import { QuestionStatusDot, QuestionSummary, type QuestionSummaryGroup } from '../components/organisms/QuestionSummary';

type Kind = 'text' | 'number' | 'date' | 'long' | 'yesno' | 'single' | 'multi' | 'address' | 'select' | 'stepper' | 'segments' | 'slider' | 'amount';
interface Choix { id: string; label: string; description?: string }
interface Question { id: string; groupe: string; court: string; question: string; kind: Kind; format?: InputFormatName; required?: boolean; aide?: string; aideTitre?: string; placeholder?: string; suffixe?: string; choix?: Choix[]; colonnes?: number; defaut?: string; min?: number; max?: number; pas?: number; note?: string }
type Valeur = string | string[] | undefined;

const OUI_NON: Choix[] = [{ id: 'oui', label: 'Oui' }, { id: 'non', label: 'Non' }];
const AUTO: Question[] = [
  { id: 'immat', groupe: 'Le véhicule', court: 'Immatriculation', question: 'Quelle est l\u2019immatriculation du véhicule ?', kind: 'text', format: 'plate', required: true, aide: 'Elle nous permet de retrouver le modèle exact et sa date de mise en circulation. Vous la trouvez sur la carte grise, case A.' },
  { id: 'usage', groupe: 'Le véhicule', court: 'Usage du véhicule', question: 'Quel usage faites-vous de votre véhicule ?', kind: 'single', required: true, aide: 'L\u2019usage fait varier le tarif : un trajet quotidien n\u2019expose pas au même risque qu\u2019un usage de loisir.', choix: [{ id: 'prive', label: 'Privé', description: 'Loisirs, sans trajet travail' }, { id: 'trajet', label: 'Privé et trajet travail', description: 'Vous allez au travail avec' }, { id: 'hors', label: 'Travail hors tournée', description: 'Rendez-vous ponctuels' }, { id: 'tournee', label: 'Travail avec tournée', description: 'Visites ou livraisons régulières' }] },
  { id: 'garage', groupe: 'Le véhicule', court: 'Garage fermé', question: 'Le véhicule est-il garé dans un garage fermé ?', kind: 'yesno', required: true, aide: 'Un véhicule garé à l\u2019abri est moins exposé au vol et aux dégradations.', choix: OUI_NON },
  { id: 'km', groupe: 'Le véhicule', court: 'Kilomètres par an', question: 'Combien de kilomètres faites-vous par an ?', kind: 'number', format: 'integer', required: true, suffixe: 'km par an', aide: 'Une estimation suffit. Vous pouvez la retrouver sur vos deux derniers contrôles techniques.' },
  { id: 'securite', groupe: 'Le véhicule', court: 'Équipements de sécurité', question: 'Quels équipements de sécurité a le véhicule ?', kind: 'multi', aide: 'Certains équipements donnent droit à une réduction.', choix: [{ id: 'alarme', label: 'Alarme', description: 'Homologuée SRA' }, { id: 'traceur', label: 'Traceur GPS', description: 'Géolocalisation' }, { id: 'anti', label: 'Antidémarrage', description: 'D\u2019origine ou ajouté' }, { id: 'aucun', label: 'Aucun' }] },
  { id: 'naissance', groupe: 'Le conducteur', court: 'Date de naissance', question: 'Quelle est la date de naissance du conducteur ?', kind: 'date', format: 'birthdate', required: true, aide: 'L\u2019âge du conducteur principal entre dans le calcul du tarif.' },
  { id: 'sinistre', groupe: 'Le conducteur', court: 'Sinistre récent', question: 'Avez-vous eu un sinistre ces trois dernières années ?', kind: 'yesno', required: true, aide: 'Les assureurs demandent l\u2019historique des trois dernières années. Il figure sur votre relevé d\u2019information.', choix: OUI_NON },
  { id: 'description', groupe: 'Le conducteur', court: 'Précisions', question: 'Souhaitez-vous ajouter une précision pour Giva ?', kind: 'long', placeholder: 'Décrivez en quelques mots votre situation…', aide: 'Facultatif. Tout ce qui aide Giva à comprendre votre contrat actuel.' }
];
// Contrat habitation : questions, types de réponse et aides relevés le 21/12 sur l'application de test (contrat multirisque habitation). Réponses et adresse fictives.
const LOGEMENT = 'Mon logement';
const BIENS = 'Mes biens et mes sinistres';
const HABITATION: Question[] = [
  { id: 'adresse', groupe: LOGEMENT, court: 'Adresse du logement', question: 'À quelle adresse se trouve le logement ?', kind: 'address', required: true, placeholder: 'Tapez le début de l\u2019adresse' },
  { id: 'type', groupe: LOGEMENT, court: 'Type de logement', question: 'Quel type de logement assurez-vous ?', kind: 'single', required: true, choix: [{ id: 'maison', label: 'Maison' }, { id: 'appartement', label: 'Appartement' }, { id: 'mobile', label: 'Mobile Home' }] },
  { id: 'niveaux', groupe: LOGEMENT, court: 'Plain-pied ou étages', question: 'La maison est-elle de plain-pied ou sur plusieurs niveaux ?', kind: 'single', choix: [{ id: 'plain', label: 'De plain-pied' }, { id: 'niveaux', label: 'Sur plusieurs niveaux' }] },
  { id: 'soussol', groupe: LOGEMENT, court: 'Sous-sol', question: 'La maison a-t-elle un sous-sol ?', kind: 'yesno', required: true, choix: OUI_NON },
  { id: 'distance', groupe: LOGEMENT, court: 'Habitation la plus proche', question: 'À quelle distance se trouve l\u2019habitation la plus proche ?', kind: 'single', required: true, choix: [{ id: 'm50', label: 'Moins de 50m' }, { id: 'm100', label: 'Entre 50 et 100m' }, { id: 'p100', label: 'Plus de 100m' }] },
  { id: 'statut', groupe: LOGEMENT, court: 'Propriétaire ou locataire', question: 'Êtes-vous propriétaire ou locataire du logement ?', kind: 'single', required: true, choix: [{ id: 'loc', label: 'Locataire' }, { id: 'meuble', label: 'Locataire en meublé' }, { id: 'po', label: 'Propriétaire occupant' }, { id: 'gratuit', label: 'Occupant à titre gratuit' }, { id: 'pno', label: 'Propriétaire non occupant' }] },
  { id: 'residence', groupe: LOGEMENT, court: 'Résidence principale', question: 'Est-ce votre résidence principale ou secondaire ?', kind: 'single', required: true, choix: [{ id: 'principale', label: 'Principale' }, { id: 'secondaire', label: 'Secondaire' }] },
  { id: 'location', groupe: LOGEMENT, court: 'Location occasionnelle', question: 'Louez-vous ce logement de temps en temps, par exemple sur Airbnb ?', kind: 'yesno', choix: OUI_NON },
  { id: 'activite', groupe: LOGEMENT, court: 'Travail dans le logement', question: 'Quelqu\u2019un travaille-t-il dans ce logement ?', kind: 'multi', required: true, aideTitre: 'Où trouver cette information ?', aide: 'En télétravail : un salarié qui travaille parfois de chez lui. À son compte : une activité exercée dans le logement, comme un bureau, un cabinet, un atelier ou de la vente.', choix: [{ id: 'aucun', label: 'Non (personne)' }, { id: 'teletravail', label: 'En télétravail' }, { id: 'compte', label: 'À son compte' }] },
  { id: 'construction', groupe: LOGEMENT, court: 'Année de construction', question: 'Quand le logement a-t-il été construit ?', kind: 'single', required: true, aideTitre: 'Où trouver cette information ?', aide: 'La période de construction figure sur votre acte de vente ou votre bail.', choix: [{ id: 'a1945', label: 'Avant 1945' }, { id: 'a1980', label: 'De 1945 à 1980' }, { id: 'a2015', label: 'De 1980 à 2015' }, { id: 'p2015', label: 'Après 2015' }, { id: 'nsp', label: 'Je ne sais pas' }] },
  { id: 'monument', groupe: LOGEMENT, court: 'Monument historique', question: 'Le logement est-il un monument historique ?', kind: 'yesno', choix: OUI_NON },
  { id: 'surface', groupe: LOGEMENT, court: 'Surface totale', question: 'Quelle est la surface totale du logement ?', kind: 'number', format: 'integer', required: true, suffixe: 'm²', aideTitre: 'Où trouver cette information ?', aide: 'Elle figure sur votre bail ou votre acte de vente.' },
  { id: 'pieces', groupe: LOGEMENT, court: 'Nombre de pièces', question: 'Combien de pièces compte le logement ?', kind: 'segments', required: true, min: 1, max: 20, suffixe: 'pièce', aideTitre: 'Où trouver cette information ?', aide: 'Comptez le séjour, les chambres et le bureau. Ne comptez pas la cuisine, la salle de bain, les toilettes ni l\u2019entrée.' },
  { id: 'grandes', groupe: LOGEMENT, court: 'Pièces de plus de 40 m²', question: 'Combien de ces pièces font plus de 40 m² ?', kind: 'stepper', required: true, defaut: '0', min: 0, max: 20, suffixe: 'pièce', aideTitre: 'Où trouver cette information ?', aide: 'Un grand séjour, par exemple. Mettez 0 s\u2019il n\u2019y en a pas.' },
  { id: 'equipements', groupe: 'Ses équipements', court: 'Équipements du logement', question: 'Qu\u2019y a-t-il dans votre logement ?', kind: 'multi', required: true, colonnes: 3, choix: [{ id: 'dependance', label: 'Dépendance', description: 'garage, abri, atelier' }, { id: 'cave', label: 'Cave' }, { id: 'jardin', label: 'Jardin ou terrain' }, { id: 'veranda', label: 'Véranda ou loggia' }, { id: 'piscine', label: 'Piscine' }, { id: 'alarme', label: 'Alarme' }, { id: 'cheminee', label: 'Cheminée ou poêle' }, { id: 'pac', label: 'Pompe à chaleur' }, { id: 'solaire', label: 'Panneaux solaires' }, { id: 'eolienne', label: 'Éolienne' }, { id: 'aucun', label: 'Aucun' }] },
  { id: 'meubles', groupe: BIENS, court: 'Valeur des meubles et objets', question: 'Quelle est la valeur de vos meubles et objets ?', kind: 'slider', required: true, defaut: '5000', min: 2000, max: 100000, pas: 1000, note: 'Valeur proposée d\u2019après le nombre de pièces. Déplacez le curseur, puis continuez.', aideTitre: 'Comment l\u2019estimer ?', aide: 'Comptez ce qu\u2019il faudrait pour tout racheter à neuf : meubles, électroménager, télévision et informatique, vêtements, vaisselle, linge. Repère : environ 5 000 € par pièce pour un équipement courant. Ne comptez pas les bijoux et objets de valeur, on vous les demande juste après.' },
  { id: 'valeur', groupe: BIENS, court: 'Bijoux et objets de valeur', question: 'Avez-vous des bijoux ou des objets de valeur ?', kind: 'yesno', required: true, aideTitre: 'Où trouver cette information ?', aide: 'Bijoux, montres, œuvres d\u2019art, objets de collection.', choix: OUI_NON },
  { id: 'sinistres', groupe: BIENS, court: 'Sinistres sur 3 ans', question: 'Combien de sinistres avez-vous eus ces 3 dernières années ?', kind: 'single', required: true, aideTitre: 'Où trouver cette information ?', aide: 'Dégât des eaux, vol, incendie, bris de glace… Comptez ceux que vous avez déclarés à votre assureur.', choix: [{ id: '0', label: 'Aucun' }, { id: '1', label: '1' }, { id: '2', label: '2' }, { id: '3', label: '3 et plus' }] },
  { id: 'resilie', groupe: BIENS, court: 'Résiliation par un assureur', question: 'Un assureur a-t-il résilié votre contrat habitation ces 3 dernières années ?', kind: 'yesno', required: true, choix: OUI_NON },
  { id: 'garanties', groupe: 'Mes garanties', court: 'Garanties actuelles', question: 'Votre contrat actuel couvre-t-il l\u2019un de ces points ?', kind: 'multi', colonnes: 3, aideTitre: 'Où trouver cette information ?', aide: 'Cochez ce que votre contrat couvre. Si vous ne savez pas, laissez vide : votre conseiller vérifiera sur votre contrat.', choix: [{ id: 'vol', label: 'Vol et cambriolage' }, { id: 'piscine', label: 'Piscine' }, { id: 'jardin', label: 'Jardin et extérieurs' }, { id: 'valeur', label: 'Objets de valeur' }, { id: 'neuf', label: 'Remboursement à neuf' }, { id: 'solaire', label: 'Panneaux solaires' }, { id: 'electro', label: 'Panne d\u2019électroménager' }, { id: 'juridique', label: 'Protection juridique' }, { id: 'scolaire', label: 'Assurance scolaire' }] },
  { id: 'assureur', groupe: 'Mon contrat actuel', court: 'Assureur actuel', question: 'Quel est votre assureur actuel ?', kind: 'select', required: true, placeholder: 'Choisissez votre assureur', aideTitre: 'Où trouver cette information ?', aide: 'Son nom figure en haut de vos conditions particulières et de votre avis d\u2019échéance.', choix: [{ id: 'allianz', label: 'Allianz' }, { id: 'axa', label: 'AXA' }, { id: 'mma', label: 'MMA' }, { id: 'pacifica', label: 'Pacifica' }, { id: 'swiss', label: 'Swiss Life' }, { id: 'autre', label: 'Un autre assureur' }] },
  { id: 'prix', groupe: 'Mon contrat actuel', court: 'Prix du contrat', question: 'Combien payez-vous pour ce contrat ?', kind: 'amount', required: true, placeholder: 'Ex. : 450', aideTitre: 'Où trouver cette information ?', aide: 'Le montant annuel, taxes comprises, figure sur votre avis d\u2019échéance.' }
];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

const rempli = (q: Question, v: Valeur) => (Array.isArray(v) ? v.length > 0 : typeof v === 'string' && (q.kind === 'amount' ? v.split('|')[0].trim() !== '' : q.format ? isFormatValid(q.format, v) : v.trim() !== ''));
const euros = (n: string) => `${Number(n).toLocaleString('fr-FR').replace(/\u202f/g, ' ')} €`;
const lisible = (q: Question, v: Valeur): string => {
  if (!rempli(q, v)) return '';
  if (Array.isArray(v)) return v.map((id) => q.choix?.find((c) => c.id === id)?.label).join(', ');
  if (q.choix) return q.choix.find((c) => c.id === v)?.label ?? '';
  if (q.kind === 'amount') { const [m, p] = (v as string).split('|'); return `${m} € par ${p === 'mois' ? 'mois' : 'an'}`; }
  if (q.kind === 'slider') return euros(v as string);
  if (q.kind === 'stepper' || q.kind === 'segments') return `${v} ${q.suffixe}${Number(v) > 1 ? 's' : ''}`;
  if (q.kind === 'date') { const [d, m, y] = (v as string).split(' / ').map(Number); return `${d} ${MOIS[m - 1]} ${y}`; }
  return q.suffixe ? `${v} ${q.suffixe}` : (v as string);
};

/** Prototype du tunnel de questions : sommaire, question en focus, enregistrement automatique. Données fictives. */
// Adresses inventées : dans l'application, c'est le service d'adresses qui fournit les suggestions.
const ADRESSES = [
  { id: 'a1', label: '12 rue des Lilas', subtitle: '34000 Montpellier' },
  { id: 'a2', label: '12 rue des Lilas', subtitle: '34970 Lattes' },
  { id: 'a3', label: '12 rue des Lavandes', subtitle: '34170 Castelnau-le-Lez' },
  { id: 'a4', label: '12 rue de la Loge', subtitle: '34000 Montpellier' },
  { id: 'a5', label: '120 avenue de Lodève', subtitle: '34070 Montpellier' }
];

// Contrats fictifs à compléter : le sélecteur du bandeau passe de l'un à l'autre.
const CONTRATS = [
  { id: 'auto', type: 'auto', bien: 'Peugeot 208', assureur: 'AXA', icone: 'axa' },
  { id: 'moto', type: 'moto', bien: 'Yamaha MT-07', assureur: 'Allianz', icone: 'allianz' },
  { id: 'habitation', type: 'habitation', bien: '12 rue des Lilas, Montpellier', assureur: 'Swiss Life', icone: 'swiss-life' },
  { id: 'auto-2', type: 'auto', bien: 'Renault Clio', assureur: 'MMA', icone: 'mma' }
] as const;

export function SaisieContrat({ mobile = false, onExit, contratInitial = 'auto' }: { mobile?: boolean; onExit?: () => void; contratInitial?: 'auto' | 'habitation' }) {
  const [contratId, setContratId] = useState<string>(contratInitial);
  const contrat = CONTRATS.find((c) => c.id === contratId) ?? CONTRATS[0];
  const QUESTIONS = contrat.id === 'habitation' ? HABITATION : AUTO;
  const GROUPES = [...new Set(QUESTIONS.map((x) => x.groupe))];
  const [reponses, setReponses] = useState<Record<string, Valeur>>({});
  const [inconnues, setInconnues] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [fini, setFini] = useState(false);
  const [sauvegarde, setSauvegarde] = useState<'saved' | 'saving'>('saved');
  const [sommaire, setSommaire] = useState(false);
  // Troisième colonne de l'écran sur ordinateur : l'aide de la question s'y ouvre.
  const [colAide, setColAide] = useState<HTMLElement | null>(null);
  const [sens, setSens] = useState<'forward' | 'back'>('forward');
  const [depose, setDepose] = useState(false);
  // Introduction : sur mobile, un écran avant la première question ; sur ordinateur, un bloc au-dessus de la première question.
  const [commence, setCommence] = useState(!mobile);
  // Modale de dépôt du contrat et avancement du téléversement simulé.
  const [depot, setDepot] = useState(false);
  const [fichier, setFichier] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(0);
  // Réponses lues dans le contrat déposé : à vérifier tant que la personne ne les a pas confirmées.
  const [aVerifier, setAVerifier] = useState<string[]>([]);
  const deposer = () => { setDepose(true); const lu: Record<string, Valeur> = contrat.id === 'habitation' ? { adresse: '12 rue des Lilas, 34000 Montpellier', type: 'maison', surface: '92', pieces: '4', assureur: 'swiss', prix: '438|an' } : { immat: 'FG-482-KL', usage: 'trajet', km: '12 000', naissance: '14 / 03 / 1990' }; setReponses((r) => ({ ...lu, ...r })); setAVerifier(Object.keys(lu).filter((id) => reponses[id] === undefined)); enregistrer(); };
  // Changer de contrat : on repart de la première question (les réponses du contrat quitté sont enregistrées, la démonstration ne les garde pas).
  const changer = (id: string) => { setContratId(id); setReponses({}); setInconnues([]); setAVerifier([]); setDepose(false); setFini(false); setSens('forward'); setIndex(0); };
  const confirmer = (id: string) => setAVerifier((l) => l.filter((x) => x !== id));
  useEffect(() => {
    if (!fichier) return undefined;
    if (envoi >= 100) { const t = setTimeout(() => { deposer(); setDepot(false); setFichier(null); setEnvoi(0); setCommence(true); }, 500); return () => clearTimeout(t); }
    const t = setTimeout(() => setEnvoi((x) => Math.min(100, x + 12)), 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fichier, envoi]);
  const zone = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const q = QUESTIONS[index];
  const v = reponses[q.id];
  // Curseur et compteur partent d'une valeur proposée : Continuer est possible sans y toucher.
  const ok = rempli(q, v) || q.defaut !== undefined;
  const repondues = QUESTIONS.filter((x) => rempli(x, reponses[x.id])).length;
  const progress = Math.round((repondues / QUESTIONS.length) * 100);
  const dansGroupe = QUESTIONS.filter((x) => x.groupe === q.groupe);

  // À chaque question, le focus va dans la zone de réponse.
  // Pas de focus sur l'écran d'introduction mobile : le clavier ne doit pas s'ouvrir avant que la personne ne touche le champ.
  useEffect(() => { if (!fini && commence) zone.current?.querySelector<HTMLElement>('input, textarea')?.focus({ preventScroll: true }); }, [index, fini, commence]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const enregistrer = () => { setSauvegarde('saving'); clearTimeout(timer.current); timer.current = setTimeout(() => setSauvegarde('saved'), 700); };
  const repondre = (val: Valeur) => { confirmer(q.id); setReponses((r) => ({ ...r, [q.id]: val })); setInconnues((l) => l.filter((id) => id !== q.id)); enregistrer(); };
  const aller = (i: number) => { setSens(fini || i < index ? 'back' : 'forward'); if (i >= QUESTIONS.length) { setSens('forward'); setFini(true); } else { setFini(false); setIndex(Math.max(0, i)); } setSommaire(false); };
  const suivant = () => { confirmer(q.id); if (v === undefined && q.defaut !== undefined) setReponses((r) => ({ ...r, [q.id]: q.defaut })); aller(index + 1); };
  const passer = () => { setInconnues((l) => [...new Set([...l, q.id])]); setReponses((r) => ({ ...r, [q.id]: undefined })); enregistrer(); suivant(); };
  // Choix unique : le clic enregistre et passe à la question suivante, après un court délai pour voir la sélection.
  const choisir = (id: string) => { repondre(id); clearTimeout(timer.current); timer.current = setTimeout(() => { setSauvegarde('saved'); suivant(); }, 450); };

  const groupes: QuestionSummaryGroup[] = GROUPES.map((g) => ({ id: g, title: g, items: QUESTIONS.filter((x) => x.groupe === g).map((x) => ({ id: x.id, label: x.court, answer: lisible(x, reponses[x.id]), status: aVerifier.includes(x.id) ? 'to-check' : rempli(x, reponses[x.id]) ? 'answered' : inconnues.includes(x.id) ? 'unknown' : 'empty' })) }));
  const resume = <QuestionSummary bordered={false} size={mobile ? 'mobile' : 'desktop'} title={`Contrat ${contrat.type}`} subtitle={`${contrat.bien} · assuré chez ${contrat.assureur}`} progress={progress} progressText={`${repondues} réponse${repondues > 1 ? 's' : ''} sur ${QUESTIONS.length} · environ ${Math.max(1, Math.ceil((QUESTIONS.length - repondues) / 3))} min`} groups={groupes} activeId={fini ? undefined : q.id} onSelect={(id) => aller(QUESTIONS.findIndex((x) => x.id === id))} footer={depose || (!mobile && index === 0 && !fini) ? undefined : <DepositCard illustration="depot" text={`Déposez votre contrat ${contrat.assureur}, nous préremplissons jusqu\u2019à ${QUESTIONS.length - 4} réponses.`} onDeposit={() => { setSommaire(false); setDepot(true); }} />} />;
  const contexte = <HeaderContextSwitcher size={mobile ? 'sm' : 'md'} activeId={contrat.id} onSelect={changer} options={CONTRATS.map((c) => ({ id: c.id, visual: <InsurerIcon type={c.icone} size={mobile ? 'var(--size-avatar-dim-xs)' : 'var(--size-avatar-dim-sm)'} />, title: `Contrat ${c.type}`, subtitle: `${c.bien} · ${c.assureur}`, meta: c.id === contrat.id ? `${repondues} / ${QUESTIONS.length}` : `0 / ${QUESTIONS.length}` }))} />;
  const rail = <QuestionRail framed items={QUESTIONS.map((x) => ({ id: x.id, question: x.question, answer: lisible(x, reponses[x.id]) || 'Je ne sais pas', status: aVerifier.includes(x.id) ? 'to-check' : rempli(x, reponses[x.id]) || inconnues.includes(x.id) ? 'answered' : 'empty' }))} activeId={fini ? undefined : q.id} onSelect={(id) => aller(QUESTIONS.findIndex((x) => x.id === id))} />;

  const colonnes = !mobile ? `repeat(${q.colonnes ?? 2}, minmax(0, 1fr))` : q.kind === 'yesno' ? 'repeat(2, minmax(0, 1fr))' : '1fr';
  const reponse = () => {
    const taille = mobile ? 'md' : 'lg';
    if (q.kind === 'single' || q.kind === 'yesno') return (
      <div role="radiogroup" aria-label={q.court} style={{ display: 'grid', gap: 'var(--space-stack-sm)', gridTemplateColumns: colonnes }}>
        {q.choix!.map((c) => <Option key={c.id} name={q.id} label={c.label} description={c.description} checked={v === c.id} onChange={() => choisir(c.id)} onClick={() => v === c.id && choisir(c.id)} />)}
      </div>
    );
    if (q.kind === 'multi') { const liste = Array.isArray(v) ? v : []; const basculer = (id: string) => repondre(id === 'aucun' ? (liste.includes('aucun') ? [] : ['aucun']) : liste.includes(id) ? liste.filter((x) => x !== id) : [...liste.filter((x) => x !== 'aucun'), id]); return (
      <div style={{ display: 'grid', gap: 'var(--space-stack-sm)', gridTemplateColumns: colonnes }}>
        {q.choix!.map((c) => <Option key={c.id} type="checkbox" label={c.label} description={c.description} checked={liste.includes(c.id)} onChange={() => basculer(c.id)} />)}
      </div>
    ); }
    if (q.kind === 'long') return <Textarea label={q.court} showLabel={false} size={taille} placeholder={q.placeholder} help="Quelques phrases suffisent." showCounter maxLength={500} value={typeof v === 'string' ? v : ''} onChange={(e) => repondre(e.target.value)} />;
    const entree = (e: { key: string }) => { if (e.key === 'Enter' && ok) suivant(); };
    if (q.kind === 'address') { const saisi = typeof v === 'string' ? v : ''; return (
      <Autocomplete label={q.court} size={taille} placeholder={q.placeholder} title="Adresses suggérées" value={saisi} onValueChange={(t) => repondre(t)} onEnter={() => ok && suivant()}
        suggestions={ADRESSES.filter((a) => a.label.toLowerCase().includes(saisi.trim().toLowerCase()) && `${a.label}, ${a.subtitle}` !== saisi)} onSelect={(a) => repondre(`${a.label}, ${a.subtitle}`)}
        footer={<Button type="ghost" size="sm" onMouseDown={(e) => e.preventDefault()}>Saisir mon adresse manuellement</Button>} />
    ); }
    if (q.kind === 'select') return <Select label={q.court} showLabel={false} size={taille} placeholder={q.placeholder} value={typeof v === 'string' ? v : ''} onChange={(e) => repondre(e.target.value || undefined)}>{q.choix!.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</Select>;
    if (q.kind === 'segments') return <NumberPicker display="segments" label={q.court} unit={q.suffixe} hints={q.id === 'pieces' ? Object.fromEntries(Array.from({ length: 20 }, (_, i) => [i + 1, i ? `T${i + 1}` : 'Studio'])) : undefined} size={mobile ? 'md' : 'lg'} min={q.min} max={q.max} value={typeof v === 'string' ? Number(v) : undefined} onValueChange={(n) => repondre(String(n))} />;
    if (q.kind === 'stepper') return <NumberPicker display="stepper" label={q.court} unit={q.suffixe} size={mobile ? 'md' : 'lg'} min={q.min} max={q.max} value={Number(v ?? q.defaut)} onValueChange={(n) => repondre(String(n))} />;
    if (q.kind === 'slider') { const n = Number(v ?? q.defaut); return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-stack-sm)' }}>
        <span className="type-h2" aria-hidden style={{ color: 'var(--text-heading)' }}>{euros(String(n))}</span>
        <input type="range" aria-label={q.court} aria-valuetext={euros(String(n))} min={q.min} max={q.max} step={q.pas} value={n} onChange={(e) => repondre(e.target.value)} style={{ accentColor: 'var(--action-primary-bg)', cursor: 'pointer', margin: 0, width: '100%' }} />
        {q.note && <p className="type-body-12-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>{q.note}</p>}
      </div>
    ); }
    if (q.kind === 'amount') { const [m = '', p = 'an'] = typeof v === 'string' ? v.split('|') : []; return (
      <div style={{ alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-stack-sm)' }}>
        <div style={{ flex: '1 1 0', minWidth: 'var(--size-menu-width-sm)' }}><InputGroup label={q.court} showLabel={false} suffix="€" inputMode="numeric" placeholder={q.placeholder} value={m} onChange={(e) => repondre(`${applyFormat('integer', e.target.value)}|${p}`)} onKeyDown={entree} /></div>
        <SegmentedControl label="Période" size={mobile ? 'sm' : 'md'} items={[{ id: 'an', label: 'par an' }, { id: 'mois', label: 'par mois' }]} value={p} onValueChange={(x) => repondre(`${m}|${x}`)} />
      </div>
    ); }
    if (q.kind === 'number' && q.suffixe === 'm²') return <InputGroup label={q.court} showLabel={false} suffix={q.suffixe} inputMode="numeric" placeholder="Ex. : 85" value={typeof v === 'string' ? v : ''} onChange={(e) => repondre(applyFormat('integer', e.target.value))} onKeyDown={entree} />;
    if (q.format) return <FormattedInput format={q.format} label={q.court} showLabel={false} size={taille} help={q.suffixe ? `En ${q.suffixe}.` : undefined} value={typeof v === 'string' ? v : ''} onValueChange={(val) => repondre(val)} onKeyDown={entree} />;
    return <Input label={q.court} showLabel={false} size={taille} placeholder={q.placeholder} value={typeof v === 'string' ? v : ''} onChange={(e) => repondre(e.target.value)} onKeyDown={entree} />;
  };

  const bloc = (
    <div ref={zone} key={q.id}>
      <QuestionBlock as="h1" showAvatar={false} size={mobile ? 'sm' : 'lg'} question={q.question} eyebrow={`${dansGroupe.indexOf(q) + 1} sur ${dansGroupe.length}`} required={q.required} prefilled={aVerifier.includes(q.id)} help={q.aide} helpLabel={q.aideTitre} helpPlacement="aside" helpTarget={colAide}>{reponse()}</QuestionBlock>
    </div>
  );
  const fin = (
    <div style={{ alignItems: mobile ? 'stretch' : 'flex-start', display: 'flex', flexDirection: 'column', gap: 'var(--space-stack-lg)' }}>
      <Illustration type="objectif-atteint" size={96} />
      <div>
        <h1 className="type-h4" style={{ color: 'var(--text-heading)', margin: 0 }}>Merci, votre contrat est renseigné</h1>
        <p className="type-body-16-regular" style={{ color: 'var(--text-secondary)', margin: 'var(--space-8) 0 0' }}>{repondues} réponse{repondues > 1 ? 's' : ''} sur {QUESTIONS.length}{inconnues.length ? `, ${inconnues.length} à compléter plus tard` : ''}. Giva s'occupe de la suite : analyse des garanties, puis négociation.</p>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-stack-sm)' }}>
        <Button type="secondary" size={mobile ? 'md' : 'lg'} onClick={() => aller(0)}>Relire mes réponses</Button>
        <Button size={mobile ? 'md' : 'lg'} iconChip onClick={onExit}>Revenir à mes contrats</Button>
      </div>
    </div>
  );
  const fermerDepot = () => { setDepot(false); setFichier(null); setEnvoi(0); };
  const depotCorps = (
    <>
      <UploadZone state={fichier ? 'loading' : 'idle'} fileName={fichier ?? undefined} progress={envoi} onFiles={(f) => setFichier(f[0].name)} />
      {!fichier && <Button type="tertiary" size="sm" onClick={() => setFichier(`contrat-${contrat.type}.pdf`)} style={{ alignSelf: 'flex-start' }}>Essayer avec un contrat d'exemple</Button>}
      <p className="type-body-12-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>PDF ou photo. Votre contrat sert uniquement à remplir ce questionnaire.</p>
    </>
  );
  // Ordinateur : fenêtre centrée. Mobile : feuille qui monte du bas.
  const modale = depot && (mobile
    ? <Drawer contained size="mobile" title="Déposer mon contrat" description="Giva lit votre contrat et remplit les réponses qu'il y trouve. Vous les vérifiez ensuite." onClose={fermerDepot}>{depotCorps}</Drawer>
    : <Dialog title="Déposer mon contrat" description="Giva lit votre contrat et remplit les réponses qu’il y trouve. Vous les vérifiez ensuite." onClose={fermerDepot}>{depotCorps}</Dialog>);
  const introTitre = `Renseignons votre contrat ${contrat.type}`;
  const introTexte = 'Répondez à quelques questions sur votre contrat. Vous l\u2019avez sous la main ? Déposez-le, Giva remplit les réponses pour vous.';
  const introAide = { helpText: 'Une question ? L\u2019équipe Giva vous aide à remplir votre contrat.', helpActionLabel: 'Être rappelé' };
  const jaune = { background: 'var(--gradient-jaune)', color: 'var(--color-blue-950)' };
  // Mobile : icône seule, le sélecteur de contrat prend la place du libellé.
  const rappel = mobile ? <IconButton type="ghost" size="sm" icon="customer-support" label="Je veux être rappelé" style={jaune} /> : <Button type="ghost" size="sm" leadingIcon="customer-support" style={jaune}>Je veux être rappelé</Button>;
  const precedente = index > 0 && !fini ? QUESTIONS[index - 1] : null;

  if (mobile && !commence) {
    return (
      <div style={{ background: 'var(--surface-app)', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
        <HeaderBrand size="sm" compact showBorder showLogo={false} context={contexte} onBack={onExit} backLabel="Revenir à mes contrats" action={rappel} />
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 'var(--space-stack-lg)', minHeight: 0, overflowY: 'auto', padding: 'var(--space-16) var(--space-20) var(--space-24)' }}>
          <QuestionIntro layout="stacked" title={introTitre} text={introTexte} actionLabel="Déposer mon contrat" onAction={() => setDepot(true)} />
          {/* La première question est déjà là, sous l'introduction : on peut y répondre tout de suite. */}
          <Divider type="label" size="sm" label={<span className="text-text-secondary">{q.groupe}</span>} />
          {bloc}
        </div>
        <JourneyActionBar size="sm" buttonSize="md" fullWidth continueLabel={ok ? 'Continuer' : 'Commencer'} onContinue={() => { setCommence(true); if (ok) suivant(); }} />
        {modale}
      </div>
    );
  }
  if (mobile) {
    return (
      <div style={{ background: 'var(--surface-app)', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
        <HeaderBrand size="sm" compact showBorder showLogo={false} context={contexte} onBack={onExit} backLabel="Revenir à mes contrats" action={rappel} />
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 'var(--space-16)', minHeight: 0, overflowY: 'auto', padding: 'var(--space-20) var(--space-20) var(--space-24)' }}>
          <QuestionTransition id={fini ? 'fin' : q.id} direction={sens}>
            {fini ? fin : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
                <Divider type="label" size="sm" label={<span className="text-text-secondary">{q.groupe}</span>} />
                {bloc}
                <Button type="tertiary" size="md" onClick={passer} style={{ alignSelf: 'flex-start' }}>Je ne sais pas, passer</Button>
              </div>
            )}
          </QuestionTransition>
        </div>
        {!fini && <JourneyActionBar size="sm" buttonSize="md" progress={progress} questionsLabel={`${repondues} / ${QUESTIONS.length}`} onQuestions={() => setSommaire(true)} continueDisabled={!ok} onContinue={suivant} />}
        {sommaire && <Drawer contained size="mobile" title="Vos réponses" onClose={() => setSommaire(false)}>{resume}</Drawer>}
        {modale}
      </div>
    );
  }
  return (
    <div style={{ background: 'var(--surface-app)', display: 'flex', flexDirection: 'column', height: '100vh', minHeight: 720 }}>
      <div style={{ flexShrink: 0, padding: 'var(--space-stack-md) var(--space-header-lg-pad-x) 0', position: 'relative', zIndex: 2 }}>
        <HeaderBrand size="lg" compact floating showLogo={false} context={contexte} onBack={onExit} backLabel="Revenir à mes contrats" backText="Mes contrats" action={rappel} />
      </div>
      <div style={{ display: 'flex', flex: 1, gap: 'var(--space-stack-lg)', minHeight: 0, padding: 'var(--space-stack-md) var(--space-header-lg-pad-x) var(--space-40)' }}>
        <div style={{ flexShrink: 0, marginRight: 'var(--space-stack-md)', width: 328 }}>{resume}</div>
        <main style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 'var(--space-48)', minWidth: 0, overflowY: 'auto' }}>
          <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 'var(--space-stack-lg)', maxWidth: 760 }}>
            {precedente && (
              <div style={{ alignItems: 'center', display: 'flex', gap: 'var(--space-16)', justifyContent: 'space-between' }}>
                <QuestionBubble state="previous" statusSlot={<QuestionStatusDot status={aVerifier.includes(precedente.id) ? 'to-check' : rempli(precedente, reponses[precedente.id]) ? 'answered' : inconnues.includes(precedente.id) ? 'unknown' : 'empty'} />} question={precedente.question} answer={lisible(precedente, reponses[precedente.id]) || (inconnues.includes(precedente.id) ? 'Je ne sais pas' : 'Pas encore répondu')} />
                <IconButton type="secondary" icon="arrow-left" label="Revenir à la question précédente" onClick={() => aller(index - 1)} />
              </div>
            )}
            <QuestionTransition id={fini ? 'fin' : q.id} direction={sens}>
            {fini ? fin : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-stack-xl)' }}>
                {index === 0 && !depose && <QuestionIntro title={introTitre} text={introTexte} {...introAide} actionLabel="Déposer mon contrat" onAction={() => setDepot(true)} />}
                {/* Le thème reste affiché sur toutes ses questions ; le badge ne porte plus que « 1 sur 5 ». */}
                <Divider type="label" size="sm" label={<span className="text-text-secondary">{q.groupe}</span>} />
                {bloc}
                <div style={{ display: 'flex', gap: 'var(--space-stack-sm)' }}>
                  <div style={{ flex: 1, minWidth: 0 }}><JourneyActionBar placement="inline" secondary={<Button type="secondary" size="lg" onClick={passer}>Je ne sais pas, passer</Button>} continueDisabled={!ok} onContinue={suivant} /></div>
                </div>
              </div>
            )}
            </QuestionTransition>
          </div>
          <div style={{ display: 'flex', maxWidth: 760 }}>
            <SaveStatus actionPosition="start" state={sauvegarde} label={sauvegarde === 'saved' ? (repondues ? 'Enregistré à l\u2019instant' : 'Vos réponses s\u2019enregistrent toutes seules') : undefined} action={<Button type="tertiary" size="xs" onClick={onExit}>Reprendre plus tard</Button>} />
          </div>
        </main>
        <div ref={setColAide} style={{ flexShrink: 0, width: 'var(--size-menu-width-md)' }} />
        <div style={{ alignSelf: 'center', flexShrink: 0 }}>{rail}</div>
      </div>
      {modale}
    </div>
  );
}
