import { useEffect, useRef, useState } from 'react';

import { Button } from '../components/atoms/Button';
import { Divider } from '../components/atoms/Divider';
import { IconButton } from '../components/atoms/IconButton';
import { Illustration } from '../components/atoms/Illustration';
import { FormattedInput, Input } from '../components/atoms/Input';
import { isFormatValid, type InputFormatName } from '../lib/formats';
import { Textarea } from '../components/atoms/Textarea';
import { InsurerIcon } from '../components/atoms/InsurerIcon';
import { DepositCard } from '../components/molecules/DepositCard';
import { Option } from '../components/molecules/Option';
import { QuestionIntro } from '../components/molecules/QuestionIntro';
import { QuestionRail } from '../components/molecules/QuestionRail';
import { QuestionTransition } from '../components/molecules/QuestionTransition';
import { UploadZone } from '../components/molecules/UploadZone';
import { QuestionBubble } from '../components/molecules/QuestionBubble';
import { SaveStatus } from '../components/molecules/SaveStatus';
import { Drawer } from '../components/organisms/Drawer';
import { HeaderBrand, HeaderContextSwitcher } from '../components/organisms/HeaderBrand';
import { JourneyActionBar } from '../components/organisms/JourneyActionBar';
import { QuestionBlock } from '../components/organisms/QuestionBlock';
import { QuestionStatusDot, QuestionSummary, type QuestionSummaryGroup } from '../components/organisms/QuestionSummary';

type Kind = 'text' | 'number' | 'date' | 'long' | 'yesno' | 'single' | 'multi';
interface Choix { id: string; label: string; description?: string }
interface Question { id: string; groupe: string; court: string; question: string; kind: Kind; format?: InputFormatName; required?: boolean; aide: string; placeholder?: string; suffixe?: string; choix?: Choix[] }
type Valeur = string | string[] | undefined;

const OUI_NON: Choix[] = [{ id: 'oui', label: 'Oui' }, { id: 'non', label: 'Non' }];
const QUESTIONS: Question[] = [
  { id: 'immat', groupe: 'Le véhicule', court: 'Immatriculation', question: 'Quelle est l\u2019immatriculation du véhicule ?', kind: 'text', format: 'plate', required: true, aide: 'Elle nous permet de retrouver le modèle exact et sa date de mise en circulation. Vous la trouvez sur la carte grise, case A.' },
  { id: 'usage', groupe: 'Le véhicule', court: 'Usage du véhicule', question: 'Quel usage faites-vous de votre véhicule ?', kind: 'single', required: true, aide: 'L\u2019usage fait varier le tarif : un trajet quotidien n\u2019expose pas au même risque qu\u2019un usage de loisir.', choix: [{ id: 'prive', label: 'Privé', description: 'Loisirs, sans trajet travail' }, { id: 'trajet', label: 'Privé et trajet travail', description: 'Vous allez au travail avec' }, { id: 'hors', label: 'Travail hors tournée', description: 'Rendez-vous ponctuels' }, { id: 'tournee', label: 'Travail avec tournée', description: 'Visites ou livraisons régulières' }] },
  { id: 'garage', groupe: 'Le véhicule', court: 'Garage fermé', question: 'Le véhicule est-il garé dans un garage fermé ?', kind: 'yesno', required: true, aide: 'Un véhicule garé à l\u2019abri est moins exposé au vol et aux dégradations.', choix: OUI_NON },
  { id: 'km', groupe: 'Le véhicule', court: 'Kilomètres par an', question: 'Combien de kilomètres faites-vous par an ?', kind: 'number', format: 'integer', required: true, suffixe: 'km par an', aide: 'Une estimation suffit. Vous pouvez la retrouver sur vos deux derniers contrôles techniques.' },
  { id: 'securite', groupe: 'Le véhicule', court: 'Équipements de sécurité', question: 'Quels équipements de sécurité a le véhicule ?', kind: 'multi', aide: 'Certains équipements donnent droit à une réduction.', choix: [{ id: 'alarme', label: 'Alarme', description: 'Homologuée SRA' }, { id: 'traceur', label: 'Traceur GPS', description: 'Géolocalisation' }, { id: 'anti', label: 'Antidémarrage', description: 'D\u2019origine ou ajouté' }, { id: 'aucun', label: 'Aucun' }] },
  { id: 'naissance', groupe: 'Le conducteur', court: 'Date de naissance', question: 'Quelle est la date de naissance du conducteur ?', kind: 'date', format: 'birthdate', required: true, aide: 'L\u2019âge du conducteur principal entre dans le calcul du tarif.' },
  { id: 'sinistre', groupe: 'Le conducteur', court: 'Sinistre récent', question: 'Avez-vous eu un sinistre ces trois dernières années ?', kind: 'yesno', required: true, aide: 'Les assureurs demandent l\u2019historique des trois dernières années. Il figure sur votre relevé d\u2019information.', choix: OUI_NON },
  { id: 'description', groupe: 'Le conducteur', court: 'Précisions', question: 'Souhaitez-vous ajouter une précision pour Giva ?', kind: 'long', placeholder: 'Décrivez en quelques mots votre situation…', aide: 'Facultatif. Tout ce qui aide Giva à comprendre votre contrat actuel.' }
];
const GROUPES = [...new Set(QUESTIONS.map((q) => q.groupe))];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

const rempli = (q: Question, v: Valeur) => (Array.isArray(v) ? v.length > 0 : typeof v === 'string' && (q.format ? isFormatValid(q.format, v) : v.trim() !== ''));
const lisible = (q: Question, v: Valeur): string => {
  if (!rempli(q, v)) return '';
  if (Array.isArray(v)) return v.map((id) => q.choix?.find((c) => c.id === id)?.label).join(', ');
  if (q.choix) return q.choix.find((c) => c.id === v)?.label ?? '';
  if (q.kind === 'date') { const [d, m, y] = (v as string).split(' / ').map(Number); return `${d} ${MOIS[m - 1]} ${y}`; }
  return q.suffixe ? `${v} ${q.suffixe}` : (v as string);
};

/** Prototype du tunnel de questions : sommaire, question en focus, enregistrement automatique. Données fictives. */
// Contrats fictifs à compléter : le sélecteur du bandeau passe de l'un à l'autre.
const CONTRATS = [
  { id: 'auto', type: 'auto', bien: 'Peugeot 208', assureur: 'AXA', icone: 'axa' },
  { id: 'moto', type: 'moto', bien: 'Yamaha MT-07', assureur: 'Allianz', icone: 'allianz' },
  { id: 'auto-2', type: 'auto', bien: 'Renault Clio', assureur: 'MMA', icone: 'mma' }
] as const;

export function SaisieContrat({ mobile = false, onExit }: { mobile?: boolean; onExit?: () => void }) {
  const [contratId, setContratId] = useState<string>('auto');
  const contrat = CONTRATS.find((c) => c.id === contratId) ?? CONTRATS[0];
  const [reponses, setReponses] = useState<Record<string, Valeur>>({});
  const [inconnues, setInconnues] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [fini, setFini] = useState(false);
  const [sauvegarde, setSauvegarde] = useState<'saved' | 'saving'>('saved');
  const [sommaire, setSommaire] = useState(false);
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
  const deposer = () => { setDepose(true); setReponses((r) => ({ immat: 'FG-482-KL', usage: 'trajet', km: '12 000', naissance: '14 / 03 / 1990', ...r })); setAVerifier(['immat', 'usage', 'km', 'naissance'].filter((id) => reponses[id] === undefined)); enregistrer(); };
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
  const ok = rempli(q, v);
  const repondues = QUESTIONS.filter((x) => rempli(x, reponses[x.id])).length;
  const progress = Math.round((repondues / QUESTIONS.length) * 100);
  const dansGroupe = QUESTIONS.filter((x) => x.groupe === q.groupe);

  // À chaque question, le focus va dans la zone de réponse.
  useEffect(() => { if (!fini) zone.current?.querySelector<HTMLElement>('input, textarea')?.focus({ preventScroll: true }); }, [index, fini]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const enregistrer = () => { setSauvegarde('saving'); clearTimeout(timer.current); timer.current = setTimeout(() => setSauvegarde('saved'), 700); };
  const repondre = (val: Valeur) => { confirmer(q.id); setReponses((r) => ({ ...r, [q.id]: val })); setInconnues((l) => l.filter((id) => id !== q.id)); enregistrer(); };
  const aller = (i: number) => { setSens(fini || i < index ? 'back' : 'forward'); if (i >= QUESTIONS.length) { setSens('forward'); setFini(true); } else { setFini(false); setIndex(Math.max(0, i)); } setSommaire(false); };
  const suivant = () => { confirmer(q.id); aller(index + 1); };
  const passer = () => { setInconnues((l) => [...new Set([...l, q.id])]); setReponses((r) => ({ ...r, [q.id]: undefined })); enregistrer(); suivant(); };
  // Choix unique : le clic enregistre et passe à la question suivante, après un court délai pour voir la sélection.
  const choisir = (id: string) => { repondre(id); clearTimeout(timer.current); timer.current = setTimeout(() => { setSauvegarde('saved'); suivant(); }, 450); };

  const groupes: QuestionSummaryGroup[] = GROUPES.map((g) => ({ id: g, title: g, items: QUESTIONS.filter((x) => x.groupe === g).map((x) => ({ id: x.id, label: x.court, answer: lisible(x, reponses[x.id]), status: aVerifier.includes(x.id) ? 'to-check' : rempli(x, reponses[x.id]) ? 'answered' : inconnues.includes(x.id) ? 'unknown' : 'empty' })) }));
  const resume = <QuestionSummary bordered={false} size={mobile ? 'mobile' : 'desktop'} title={`Contrat ${contrat.type}`} subtitle={`${contrat.bien} · assuré chez ${contrat.assureur}`} progress={progress} progressText={`${repondues} réponse${repondues > 1 ? 's' : ''} sur ${QUESTIONS.length} · environ ${Math.max(1, Math.ceil((QUESTIONS.length - repondues) / 3))} min`} groups={groupes} activeId={fini ? undefined : q.id} onSelect={(id) => aller(QUESTIONS.findIndex((x) => x.id === id))} footer={depose || (!mobile && index === 0 && !fini) ? undefined : <DepositCard illustration="depot" text={`Déposez votre contrat ${contrat.assureur}, nous préremplissons jusqu\u2019à ${QUESTIONS.length - 4} réponses.`} onDeposit={() => { setSommaire(false); setDepot(true); }} />} />;
  const contexte = <HeaderContextSwitcher size={mobile ? 'sm' : 'md'} activeId={contrat.id} onSelect={changer} options={CONTRATS.map((c) => ({ id: c.id, visual: <InsurerIcon type={c.icone} size={mobile ? 'var(--size-avatar-dim-xs)' : 'var(--size-avatar-dim-sm)'} />, title: `Contrat ${c.type}`, subtitle: `${c.bien} · ${c.assureur}`, meta: c.id === contrat.id ? `${repondues} / ${QUESTIONS.length}` : `0 / ${QUESTIONS.length}` }))} />;
  const rail = <QuestionRail framed items={QUESTIONS.map((x) => ({ id: x.id, question: x.question, answer: lisible(x, reponses[x.id]) || 'Je ne sais pas', status: aVerifier.includes(x.id) ? 'to-check' : rempli(x, reponses[x.id]) || inconnues.includes(x.id) ? 'answered' : 'empty' }))} activeId={fini ? undefined : q.id} onSelect={(id) => aller(QUESTIONS.findIndex((x) => x.id === id))} />;

  const colonnes = !mobile && q.kind !== 'yesno' ? 'repeat(2, minmax(0, 1fr))' : q.kind === 'yesno' ? 'repeat(2, minmax(0, 1fr))' : '1fr';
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
    if (q.format) return <FormattedInput format={q.format} label={q.court} showLabel={false} size={taille} help={q.suffixe ? `En ${q.suffixe}.` : undefined} value={typeof v === 'string' ? v : ''} onValueChange={(val) => repondre(val)} onKeyDown={entree} />;
    return <Input label={q.court} showLabel={false} size={taille} placeholder={q.placeholder} value={typeof v === 'string' ? v : ''} onChange={(e) => repondre(e.target.value)} onKeyDown={entree} />;
  };

  const bloc = (
    <div ref={zone} key={q.id}>
      <QuestionBlock as="h1" showAvatar={false} size={mobile ? 'sm' : 'lg'} question={q.question} eyebrow={mobile ? undefined : `${dansGroupe.indexOf(q) + 1} sur ${dansGroupe.length}`} required={q.required} prefilled={aVerifier.includes(q.id)} help={q.aide}>{reponse()}</QuestionBlock>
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
  const modale = depot && (
    <Drawer contained={mobile} size={mobile ? 'mobile' : 'desktop'} title="Déposer mon contrat" description="Giva lit votre contrat et remplit les réponses qu'il y trouve. Vous les vérifiez ensuite." onClose={() => { setDepot(false); setFichier(null); setEnvoi(0); }}>
      <UploadZone state={fichier ? 'loading' : 'idle'} fileName={fichier ?? undefined} progress={envoi} onFiles={(f) => setFichier(f[0].name)} />
      {!fichier && <Button type="tertiary" size="sm" onClick={() => setFichier('contrat-auto-axa.pdf')} style={{ alignSelf: 'flex-start' }}>Essayer avec un contrat d'exemple</Button>}
      <p className="type-body-12-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>PDF ou photo. Votre contrat sert uniquement à remplir ce questionnaire.</p>
    </Drawer>
  );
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
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 'var(--space-stack-lg)', justifyContent: 'center', minHeight: 0, overflowY: 'auto', padding: 'var(--space-24) var(--space-20)' }}>
          <QuestionIntro as="h1" layout="stacked" title={introTitre} text={introTexte} {...introAide} actionLabel="Déposer mon contrat" onAction={() => setDepot(true)} />
        </div>
        <JourneyActionBar size="sm" fullWidth continueLabel="Commencer" onContinue={() => setCommence(true)} />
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
                <p className="type-body-12-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>{q.groupe} · question {dansGroupe.indexOf(q) + 1} sur {dansGroupe.length}</p>
                {bloc}
                <Button type="tertiary" size="md" onClick={passer} style={{ alignSelf: 'flex-start' }}>Je ne sais pas, passer</Button>
              </div>
            )}
          </QuestionTransition>
        </div>
        {!fini && <JourneyActionBar size="sm" progress={progress} questionsLabel={`${repondues} / ${QUESTIONS.length}`} onQuestions={() => setSommaire(true)} continueDisabled={!ok} onContinue={suivant} />}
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
      <div style={{ display: 'flex', flex: 1, gap: 'var(--space-40)', minHeight: 0, padding: 'var(--space-stack-md) var(--space-header-lg-pad-x) var(--space-40)' }}>
        <div style={{ flexShrink: 0, width: 328 }}>{resume}</div>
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
        <div style={{ alignSelf: 'center', flexShrink: 0 }}>{rail}</div>
      </div>
      {modale}
    </div>
  );
}
