/**
 * Estimateur du prix juste d'un plombier : problème × moment × lieu, et verdict sur un prix annoncé.
 * Moteur : lib/engine/prix.ts (médiane des prix publiés, « refusez au-delà de », majoration du soir, Paris et sa région).
 * Repris de prixserrurier.fr avec ses 12 manches de testeurs naïfs : aucun prix avant que le lecteur ait dit son
 * problème ; « Quand ? » se règle sur son heure ; la case du prix juste sous le prix ; une seule liste
 * « Et maintenant ? » à l'écran (avant le prix tapé : les conseils ; après : celle du verdict).
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import { Shell, Note } from '../calc/kit';
import { estimer, juger, deplacement, type InterventionId, type Horaire } from '../../lib/engine/prix';
import { creneau, maintenant } from '../../lib/creneau';
import { villeById } from '../../data/villes';
import { formatMoney } from '../../lib/format';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';

type L = 'fr' | 'en';
const T = <A,>(l: L, fr: A, en: A) => (l === 'en' ? en : fr);
const eur = (x: number, l: L) => formatMoney(x, 0, l);
type Lieu = 'idf' | 'autre';
/** Règle de paiement unique du site (devis signé ou pas) : même phrase dans l'outil et les pages. */
export const PAIEMENT = {
  fr: 'Payez par carte ou chèque, jamais plus que le devis signé s’il y en a un, gardez la facture, puis contestez si le prix vous paraît abusif.',
  en: 'Pay by card or cheque, never more than the signed quote if there is one, keep the invoice, then dispute it if the price seems abusive.',
};
const lieu = (v?: string | null): Lieu => (v === 'paris' || v === 'idf' || villeById(v ?? '')?.zone === 'idf' ? 'idf' : 'autre');

/** Les problèmes, dans les mots du lecteur ; chacun est une intervention chiffrée (l'hydrocurage s'affiche sous « canalisation »). */
type Probleme = Exclude<InterventionId, 'hydrocurage'>;
const PROBLEMES: Probleme[] = ['fuite', 'wc', 'evier', 'canalisation', 'eau_chaude', 'groupe_securite', 'chasse', 'recherche_fuite'];
const depuis = (id?: string | null): Probleme | null =>
  id === 'hydrocurage' ? 'canalisation' : (PROBLEMES as string[]).includes(id ?? '') ? (id as Probleme) : null;

interface Props {
  lang: L; id?: string; methodHref?: string; devisHref?: string;
  /** Lien vers les recours (page arnaque), proposé quand le plombier a déjà commencé. */
  recoursHref?: string;
  /** Accueil : liens d'urgence sous les boutons (plombier déjà là, déjà payé). */
  urgence?: boolean;
  /** Problème déjà connu par la page ; absent = le lecteur choisit d'abord. */
  defaultIntervention?: InterventionId;
  /** Moment imposé par la page ; absent = l'heure du visiteur. */
  defaultHoraire?: Horaire;
  /** Identifiant de ville (src/data/villes.ts) ou 'idf' / 'autre'. */
  defaultVille?: string;
  defaultPrix?: number;
  /** Page arnaque : le montant à juger peut être celui de la facture. */
  facture?: boolean;
}

export default function PrixTool({ lang: l, id = 'prix', methodHref, devisHref, recoursHref, urgence = false, defaultIntervention, defaultHoraire, defaultVille, defaultPrix = 0, facture = false }: Props) {
  const [prob, setProb] = useState<Probleme | null>(depuis(defaultIntervention));
  const [horaire, setHoraire] = useState<Horaire>(defaultHoraire ?? 'jour');
  const [auto, setAuto] = useState<string | null>(null);
  const [ville, setVille] = useState<Lieu>(lieu(defaultVille));
  const [prix, setPrix] = useState(defaultPrix);
  const [voirQuand, setVoirQuand] = useState(false);
  useEffect(() => {
    const sp = readParams(window.location.search);
    const i = depuis(sp.get('i')); if (i) setProb(i);
    const h = sp.get('h');
    if (h === 'jour' || h === 'hors') setHoraire(h);
    else if (!defaultHoraire) { const now = new Date(); setHoraire(creneau(now)); setAuto(maintenant(now, l)); }
    const v = sp.get('v'); if (v) setVille(lieu(v));
    const p = Number(sp.get('p')); if (p > 0) setPrix(Math.min(p, 5000));
  }, []);
  useEffect(() => { updateURL({ i: prob ?? undefined, h: auto ? undefined : horaire, v: ville, p: prix || undefined }); }, [prob, horaire, auto, ville, prix]);

  const villePage = villeById(defaultVille ?? '');
  const zone = ville === 'idf' ? 'idf' : 'province';
  const NOM: Record<Probleme, [string, string?]> = {
    fuite: [T(l, 'Ça fuit', 'Something is leaking'), T(l, 'sous l’évier ou le lavabo, un tuyau, le pied des WC', 'under the sink or basin, a pipe, the toilet base')],
    wc: [T(l, 'WC bouchés', 'Blocked toilet'), T(l, 'seulement les WC', 'only the toilet')],
    evier: [T(l, 'Évier ou douche bouché', 'Blocked sink or shower'), T(l, 'un seul écoulement', 'just one drain')],
    canalisation: [T(l, 'L’eau remonte ailleurs', 'Water comes up elsewhere'), T(l, 'elle sort par un autre écoulement', 'it comes out of another drain')],
    eau_chaude: [T(l, 'Plus d’eau chaude', 'No hot water'), T(l, 'gros ballon blanc, souvent dans un placard ; chaudière au gaz : ce prix ne s’applique pas', 'big white tank, often in a cupboard; gas boiler: this price does not apply')],
    groupe_securite: [T(l, 'Le chauffe-eau goutte', 'Water heater dripping'), T(l, 'par le tuyau sous le ballon', 'from the pipe under the tank')],
    chasse: [T(l, 'La chasse d’eau coule sans arrêt', 'Toilet keeps running')],
    recherche_fuite: [T(l, 'Fuite cachée', 'Hidden leak'), T(l, 'tache au plafond, compteur qui tourne', 'stain on the ceiling, meter turning')],
  };
  const quoi = prob ? NOM[prob][0].replace(/^(?!WC)\S/u, (c) => c.toLowerCase()) : '';
  const QUAND = { jour: T(l, 'en journée, en semaine', 'daytime, on a weekday'), hors: T(l, 'soir, nuit ou week-end', 'evening, night or weekend') };
  const OU = ville === 'idf' ? T(l, 'Paris et sa région', 'Paris and its region') : villePage && villePage.zone !== 'idf' ? villePage.nom : T(l, 'hors Paris et sa région', 'outside Paris and its region');
  // L'heure seule (« lundi 10 h ») ne dit pas quel tarif s'applique : on le précise.
  const QUAND_COURT = auto ? `${auto} (${horaire === 'hors' ? T(l, 'tarif soir, nuit et week-end', 'evening, night and weekend rate') : T(l, 'tarif de jour', 'daytime rate')})` : QUAND[horaire];
  const changerHeure = (
    <button type="button" data-changer-heure className="ml-1 inline-flex min-h-9 items-center whitespace-nowrap rounded-md border-2 border-accent-600 bg-white px-2 font-semibold text-accent-700 underline"
      onClick={() => { setVoirQuand(true); setTimeout(() => document.getElementById(`${id}-h`)?.focus(), 0); }}>
      {T(l, 'Changer', 'Change')}
    </button>
  );
  const choixLieu = (
    <div role="group" aria-labelledby={`${id}-v-label`} data-lieu>
      <span id={`${id}-v-label`} className="mb-1 block text-base font-semibold text-navy-900">{T(l, 'Où êtes-vous ?', 'Where are you?')}</span>
      <div className="grid grid-cols-2 gap-2">
        {(['idf', 'autre'] as Lieu[]).map((k) => (
          <div key={k} className="flex">
            <button type="button" aria-pressed={ville === k} onClick={() => setVille(k)}
              className={`flex min-h-12 w-full items-center justify-center rounded-lg border-2 px-3 py-2 text-center text-sm font-semibold leading-snug ${ville === k ? 'border-accent-600 bg-accent-600 text-white' : 'border-navy-400 bg-white text-navy-900 hover:bg-navy-50'}`}>
              {ville === k ? '✓ ' : ''}{k === 'idf' ? T(l, 'Paris / Île-de-France', 'Paris / Île-de-France') : villePage && villePage.zone !== 'idf' ? villePage.nom : T(l, 'Reste de la France (Lyon, Lille…)', 'Rest of France (Lyon, Lille…)')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  /** Après un choix : le prix et la case du prix d'un seul écran (375 × 667), sans défiler à la main. */
  const montrer = () => setTimeout(() => {
    // La case et sa ligne d'aide (parent du parent du champ), pas seulement le champ : sinon le bord du champ est coupé.
    const fin = document.getElementById(`${id}-p`)?.parentElement?.parentElement;
    if (fin && fin.getBoundingClientRect().bottom > window.innerHeight) window.scrollBy({ top: fin.getBoundingClientRect().bottom - window.innerHeight + 12 });
  }, 120);
  const choixProbleme = (
    <div role="group" aria-labelledby={`${id}-pb-label`}>
      <span id={`${id}-pb-label`} className="mb-1 block text-sm font-medium text-navy-700">{T(l, 'Touchez votre problème : le prix s’affiche aussitôt.', 'Tap your problem: the price shows straight away.')}</span>
      {/* auto-rows-fr : toutes les cases à la même hauteur (check-layout, bascules pleine zone). */}
      <div className="grid auto-rows-fr grid-cols-2 gap-2">
        {PROBLEMES.map((k) => (
          // Chaque bouton dans son propre cadre : check-layout mesure une bascule sur le parent du premier bouton.
          <div key={k} className="flex">
            <button type="button" aria-pressed={prob === k} data-probleme={k} onClick={() => { setProb(k); montrer(); }}
              className={`flex min-h-12 w-full items-center gap-2 rounded-lg border-2 px-3 py-2 text-left text-[0.95rem] font-semibold leading-snug shadow-sm ${prob === k ? 'border-accent-600 bg-accent-600 text-white' : 'border-navy-400 bg-white text-navy-900 hover:bg-navy-50'}`}>
              <span>{prob === k ? `✓ ${NOM[k][0]}` : NOM[k][0]}
                {NOM[k][1] && <span className={`block text-xs font-normal ${prob === k ? 'text-white' : 'text-navy-700'}`}>{NOM[k][1]}</span>}
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  // Par problème, d'après la liste officielle des réparations du locataire (décret n° 87-712) : plus de conseil générique.
  const locataire: Record<Probleme, string> = {
    fuite: T(l, 'Locataire ? Joint, collier, flexible : à votre charge. Tuyau usé par l’âge : au propriétaire, prévenez-le.', 'Renting? Washer, clamp, hose: yours to pay. Pipe worn out with age: the landlord’s, tell them.'),
    wc: T(l, 'Locataire ? WC bouchés par l’usage : à votre charge. Canalisation de l’immeuble : propriétaire ou syndic.', 'Renting? Toilet blocked through use: yours to pay. Building pipe: landlord or managing agent.'),
    evier: T(l, 'Locataire ? Évier ou douche bouchés par l’usage : à votre charge. Canalisation de l’immeuble : propriétaire ou syndic.', 'Renting? Sink or shower blocked through use: yours to pay. Building pipe: landlord or managing agent.'),
    canalisation: T(l, 'Locataire ? Canalisation du logement bouchée par l’usage : à votre charge. Colonne de l’immeuble : syndic, prévenez le propriétaire.', 'Renting? Your home’s drain blocked through use: yours to pay. Building stack: managing agent, tell the landlord.'),
    eau_chaude: T(l, 'Locataire ? Résistance, thermostat ou ballon ne sont pas dans la liste des réparations du locataire : prévenez le propriétaire avant d’appeler.', 'Renting? Element, thermostat or tank are not on the tenant repairs list: tell the landlord before calling.'),
    groupe_securite: T(l, 'Locataire ? Le remplacer n’est pas dans la liste des réparations du locataire : prévenez le propriétaire avant d’appeler.', 'Renting? Replacing it is not on the tenant repairs list: tell the landlord before calling.'),
    chasse: T(l, 'Locataire ? Joints et flotteur de la chasse d’eau : à votre charge.', 'Renting? Cistern seals and float: yours to pay.'),
    recherche_fuite: T(l, 'Locataire ? La recherche après un dégât des eaux passe par votre assurance ; la réparation ensuite : vous ou le propriétaire, selon la cause.', 'Renting? Finding the leak after water damage goes through your insurance; the repair after that: you or the landlord, depending on the cause.'),
  };

  /** Le seul résultat chiffré : prix, paliers, « Prix pour maintenant · Changer l'heure ». */
  const carte = prob && (() => {
    const e = estimer(prob, horaire, zone);
    const dep = deplacement(zone);
    const hydro = prob === 'canalisation' ? estimer('hydrocurage', horaire, zone) : null;
    // Testeurs manche 1 : le premier geste dans la carte elle-même, pas seulement en bas de page.
    const geste = { wc: T(l, 'Ne tirez plus la chasse ; coupez l’eau au petit robinet derrière les WC.', 'Stop flushing; turn off the small valve behind the toilet.'), canalisation: T(l, 'N’utilisez plus l’eau. Locataire ? Si c’est la colonne de l’immeuble, c’est le syndic : prévenez le propriétaire.', 'Stop using water. Renting? If it is the building’s stack, it is the managing agent’s: tell the landlord.'), fuite: T(l, 'Coupez l’eau d’abord.', 'Turn off the water first.') }[prob as string];
    // Le soir, un bouchon isolé peut attendre le tarif de jour ; un débordement, non (aucun chiffre : seulement l'écart jour / soir déjà affiché).
    const attendre = horaire === 'hors' && (prob === 'wc' || prob === 'evier')
      ? (prob === 'wc' ? T(l, 'Un seul WC bouché ? Ventouse, puis attendre demain coûte souvent moins. L’eau déborde ou remonte ailleurs ? Appelez ce soir.', 'Only the toilet blocked? Plunger, then waiting until tomorrow often costs less. Water overflowing or coming up elsewhere? Call tonight.')
        : T(l, 'Un seul évier ? N’utilisez plus l’eau, attendre demain coûte souvent moins. Ça déborde ou ça remonte ailleurs ? Appelez ce soir.', 'Only one sink? Stop using the water; waiting until tomorrow often costs less. Overflowing or coming up elsewhere? Call tonight.'))
      : null;
    const B = P.references.ballon_200;
    return (
      <div id={`${id}-carte`} data-ligne-prix className="-mt-2 scroll-mt-24 space-y-1 rounded-lg bg-accent-50 px-3 py-3 text-navy-900">
        <p className="text-lg font-bold leading-snug">{prob === 'canalisation' ? T(l, 'Furet : ', 'Auger: ') : ''}{eur(e.bas, l)} – {eur(e.haut, l)} · {T(l, 'refusez au-delà de', 'refuse above')} {eur(e.alerte, l)}</p>
        <p className="text-sm" data-calcule-pour>
          {auto ? T(l, `Prix si le plombier vient maintenant (${auto}). Il vient à un autre moment ?`, `Price if the plumber comes now (${auto}). Coming at another time?`) : T(l, `Prix pour : ${QUAND[horaire]}. Un autre moment ?`, `Price for: ${QUAND[horaire]}. Another time?`)} {changerHeure}
        </p>
        {(voirQuand || !auto) && (
          <SelectField id={`${id}-h`} label={T(l, 'Quand ?', 'When?')} value={horaire} onChange={(x) => { setHoraire(x as Horaire); setAuto(null); }}
            options={[{ value: 'jour', label: T(l, 'En journée, en semaine', 'Daytime, on a weekday') }, { value: 'hors', label: T(l, 'Soir, nuit, week-end', 'Evening, night, weekend') }]} />
        )}
        {geste && <p className="text-sm font-semibold" data-geste>{geste}</p>}
        {attendre && <p className="text-sm" data-attendre>{attendre}</p>}
        {prob === 'eau_chaude' && <p className="text-sm" data-ballon>{T(l, `Ce prix vaut pour une pièce changée (résistance, thermostat). Ballon neuf : autre prix, souvent ${eur(B.min, l)} à ${eur(B.max, l)} posé pour 200 litres (le plus courant pour une famille de 4 à 5 personnes). Il se justifie surtout si le ballon a plus de 10 ans, fuit beaucoup ou tombe souvent en panne, d’après un grand site de dépannage.`, `This price is for a replaced part (element, thermostat). New tank: another price, often ${eur(B.min, l)} to ${eur(B.max, l)} fitted for 200 litres (the most common for a family of 4 to 5). It is mainly justified if the tank is over 10 years old, leaks heavily or keeps breaking down, according to a large call-out website.`)}</p>}
        {hydro && <p className="text-sm font-semibold" data-hydrocurage>{T(l, `Seulement si le furet échoue, eau sous pression (hydrocurage) : ${eur(hydro.bas, l)} à ${eur(hydro.haut, l)}, refusez au-delà de ${eur(hydro.alerte, l)}.`, `Only if the auger fails, high-pressure jetting: ${eur(hydro.bas, l)} to ${eur(hydro.haut, l)}, refuse above ${eur(hydro.alerte, l)}.`)}</p>}
        <p className="text-sm">{horaire === 'hors' ? T(l, 'Tarif soir, nuit et week-end, déjà compté. ', 'Evening, night and weekend rate, already counted. ') : ''}{T(l, `Taxes et déplacement compris (le déplacement compte souvent pour ${eur(dep.min, l)} à ${eur(dep.max, l)}).`, `VAT and call-out included (the call-out often accounts for ${eur(dep.min, l)} to ${eur(dep.max, l)}).`)}</p>
      </div>
    );
  })();

  const champPrix = prob && <NumberField id={`${id}-p`} label={T(l, 'On vous a donné un prix ? Tapez-le', 'Been given a price? Type it')} value={prix} onChange={setPrix} unit="€" max={5000}
    placeholder={T(l, 'Tapez le prix annoncé', 'Type the price quoted')}
    help={<Verdict />} />;
  const form = (
    <>
      {!villePage && choixLieu}
      {choixProbleme}
      {!prob && <p className="-mt-2 text-sm text-navy-700" data-attente>{T(l, 'On vous a annoncé un prix ? Touchez d’abord votre problème : une case apparaîtra pour le taper.', 'Been quoted a price? First tap your problem: a box will appear to type it.')}</p>}
      {carte}
      {champPrix}
      {prob && !facture && (
        // Testeurs manche 1 : après le prix, aucune piste pour faire venir quelqu'un. On ne recommande aucune entreprise.
        <p className="-mt-2 rounded-lg border border-navy-200 px-3 py-2 text-sm text-navy-800" data-trouver>
          <strong className="block text-navy-900">{T(l, 'Trouver un plombier', 'Finding a plumber')}</strong>
          {T(l, 'Assuré ? Appelez d’abord l’assistance de votre assurance habitation (numéro sur le contrat) : certains contrats paient le déplacement et la première heure. Sinon, cherchez « plombier + votre quartier » sur un plan, choisissez une entreprise avec une vraie adresse et des avis, évitez les annonces « Sponsorisé » sans adresse ni SIRET, appelez-en deux et comparez au prix ci-dessus.',
            'Insured? First call your home insurance assistance line (number on the policy): some policies pay the call-out and the first hour. Otherwise, search “plumber + your area” on a map, pick a company with a real address and reviews, avoid “Sponsored” ads with no address or SIRET number, call two and compare with the price above.')}
        </p>
      )}
      {urgence && (
        <p className="-mt-2 space-y-1 text-sm" data-urgence>
          {devisHref && <a href={devisHref} className="block font-semibold text-accent-700 underline">{T(l, 'Le plombier est déjà chez vous ? Vérifiez son devis (7 points)', 'Plumber already there? Check their quote (7 points)')}</a>}
          {recoursHref && <a href={recoursHref} className="block font-semibold text-accent-700 underline">{T(l, 'Déjà payé trop cher ? Les recours', 'Already overpaid? Your remedies')}</a>}
        </p>
      )}
      {prob && villePage && choixLieu}
    </>
  );

  function Verdict() {
    if (!prob) return null;
    const e = estimer(prob, horaire, zone);
    const v = prix > 0 ? juger(prix, e) : null;
    if (!v) return <>{facture ? T(l, 'Le prix annoncé, ou le montant de votre facture : on vous dit s’il est normal ou s’il faut refuser.', 'The price quoted, or the amount on your bill: we tell you whether it is normal or should be refused.') : T(l, 'On vous dit s’il est normal ou s’il faut refuser.', 'We tell you whether it is normal or should be refused.')}</>;
    const b$ = eur(e.bas, l), h$ = eur(e.haut, l), r$ = eur(e.alerte, l), p$ = eur(prix, l);
    const bouchon = prob === 'wc' || prob === 'evier';
    const BL = P.references.ballon_200;
    // Eau chaude au-dessus du plafond d'une pièce : prix d'un ballon neuf (verdict à part, sans rouge), au-delà rouge.
    const neuf = prob === 'eau_chaude' && v === 'anormal' && prix >= BL.min && prix <= BL.max;
    const ballon = prob === 'eau_chaude' && prix < BL.min;
    const tropNeuf = prob === 'eau_chaude' && prix > BL.max;
    const TXT = {
      bas: T(l, 'bas. Sous les prix publiés : demandez si le déplacement et tout le travail sont compris.', 'low. Below published prices: ask whether the call-out and all the work are included.'),
      juste: T(l, 'prix habituel. Exigez quand même le devis écrit avant qu’il commence.', 'usual price. Still insist on the written quote before work starts.'),
      // Testeurs manche 1 : la zone orange donne la limite et tranche.
      eleve: T(l, `plus cher que d’habitude (${b$} à ${h$}), mais sous la limite de ${r$}. Acceptez seulement s’il explique pourquoi, par écrit.`, `more than usual (${b$} to ${h$}), but under the limit of ${r$}. Accept only if they explain why, in writing.`)
        + (bouchon ? T(l, ' Une ventouse ou un furet suffit le plus souvent.', ' A plunger or an auger is usually enough.') : ''),
      // Plus d'eau chaude : le prix juge une pièce changée ; un ballon à remplacer est un autre prix, jamais « refusez » sans le dire.
      anormal: ballon
        ? T(l, `trop cher pour une résistance ou un thermostat (au-delà de ${r$}). S’il dit qu’il faut remplacer tout le ballon, c’est un autre prix, souvent ${eur(BL.min, l)} à ${eur(BL.max, l)} posé pour 200 litres : devis écrit et deuxième avis avant d’accepter.`, `too expensive for an element or thermostat (above ${r$}). If they say the whole tank must be replaced, that is another price, often ${eur(BL.min, l)} to ${eur(BL.max, l)} fitted for 200 litres: written quote and a second opinion before accepting.`)
        : tropNeuf
          ? T(l, `trop cher, même pour un ballon neuf posé (souvent ${eur(BL.min, l)} à ${eur(BL.max, l)}). Refusez avant qu’il commence.`, `too expensive, even for a new tank fitted (often ${eur(BL.min, l)} to ${eur(BL.max, l)}). Refuse before work starts.`)
          : T(l, `trop cher (refusez au-delà de ${r$}). Refusez avant qu’il commence.`, `too expensive (refuse above ${r$}). Refuse before work starts.`),
      neuf: T(l, `c’est le prix d’un ballon neuf posé (souvent ${eur(BL.min, l)} à ${eur(BL.max, l)}), pas d’une réparation (${b$} à ${h$}). Demandez-lui par écrit pourquoi une pièce ne suffit pas.`, `that is the price of a new tank fitted (often ${eur(BL.min, l)} to ${eur(BL.max, l)}), not of a repair (${b$} to ${h$}). Ask them in writing why a part will not do.`),
    } as const;
    const k = neuf ? 'neuf' : v;
    const COULEUR = { anormal: 'bg-red-50 text-red-800', eleve: 'bg-amber-50 text-amber-900', juste: 'bg-green-50 text-green-900', bas: 'bg-navy-50 text-navy-900', neuf: 'bg-navy-50 text-navy-900' } as const;
    const TITRE = { juste: T(l, 'Prix normal.', 'Normal price.'), eleve: T(l, 'Un peu cher : demandez pourquoi.', 'A bit expensive: ask why.'), anormal: ballon ? T(l, 'Trop cher pour une pièce : demandez ce qu’il change.', 'Too much for a part: ask what they are replacing.') : T(l, 'Trop cher : refusez.', 'Too expensive: refuse.'), bas: T(l, 'Prix bas : vérifiez ce qu’il comprend.', 'Low price: check what it includes.'), neuf: T(l, 'Prix d’un ballon neuf, pas d’une réparation.', 'The price of a new tank, not a repair.') } as const;
    const DIRE = {
      juste: T(l, '« D’accord pour ce prix, avec un devis écrit, total taxes comprises, avant que vous commenciez. »', '“Agreed on this price, with a written quote, total including VAT, before you start.”'),
      bas: T(l, '« Ce prix comprend-il le déplacement, les pièces et tout le travail ? Pouvez-vous l’écrire sur le devis ? »', '“Does this price include the call-out, the parts and all the work? Can you write it on the quote?”'),
      eleve: T(l, `« C’est au-dessus du prix habituel de ${b$} à ${h$}. Pouvez-vous me détailler votre prix par écrit ? »`, `“That is above the usual price of ${b$} to ${h$}. Can you break your price down in writing?”`),
      neuf: T(l, '« Pourquoi changer tout le ballon plutôt qu’une pièce ? Pouvez-vous l’écrire sur le devis ? »', '“Why replace the whole tank rather than a part? Can you write it on the quote?”'),
      anormal: ballon ? T(l, `« Pour une pièce, le prix habituel est de ${b$} à ${h$}. Vous changez une pièce ou tout le ballon ? Je veux un devis écrit avant que vous commenciez. »`, `“For a part, the usual price is ${b$} to ${h$}. Are you replacing a part or the whole tank? I want a written quote before you start.”`) : T(l, `« Le prix habituel est de ${b$} à ${h$}. Je veux un devis écrit, total taxes et déplacement compris, avant que vous commenciez. »`, `“The usual price is ${b$} to ${h$}. I want a written quote, total including VAT and call-out, before you start.”`),
    } as const;
    const fort = v === 'eleve' || v === 'anormal';
    const etapes = neuf
      ? [T(l, 'Demandez par écrit pourquoi une pièce ne suffit pas.', 'Ask in writing why a part will not do.'), T(l, 'Deuxième avis avant d’accepter.', 'A second opinion before accepting.')]
      : fort
      ? [v === 'anormal' ? (ballon ? T(l, 'Il parle de changer le ballon ? Devis écrit et deuxième avis avant d’accepter.', 'Talking about replacing the tank? Written quote and a second opinion before accepting.') : T(l, 'Au téléphone : refusez et appelez quelqu’un d’autre.', 'On the phone: refuse and call someone else.')) : T(l, 'Au téléphone : demandez la raison avant qu’il se déplace.', 'On the phone: ask for the reason before they travel.'), T(l, 'Sur place : lisez-lui la phrase ci-dessus avant qu’il commence.', 'On site: read them the sentence above before they start.')]
      : [T(l, 'Lisez-lui la phrase ci-dessus.', 'Read them the sentence above.')];
    etapes.push(T(l, 'Devis écrit et signé avant qu’il commence.', 'A written, signed quote before they start.'), T(l, 'Par carte ou chèque, jamais en liquide.', 'By card or cheque, never in cash.'));
    return (
      <span data-verdict={k} className={`mt-1 block rounded-lg px-3 py-2 text-sm ${COULEUR[k]}`}>
        <strong className="mb-1 block text-base" data-verdict-titre>{TITRE[k]}</strong>
        <span className="block">{T(l, `${p$} pour « ${quoi} », ${QUAND_COURT}, ${OU} : `, `${p$} for “${quoi}”, ${QUAND_COURT}, ${OU}: `)}{TXT[k]}</span>
        <span className="mt-2 block font-semibold" data-dites>{T(l, 'Dites-lui : ', 'Tell them: ')}{DIRE[k]}</span>
        {k === 'anormal' && (
          <span className="mt-2 block">{T(l, 'Il a déjà commencé sans devis ? Ne payez pas en liquide : carte, facture détaillée, nom et numéro SIRET de l’entreprise notés, puis ', 'Already started without a quote? Do not pay cash: card, itemised invoice, company name and SIRET number noted, then ')}
            {recoursHref ? <a href={recoursHref} className="font-semibold underline">{T(l, 'les recours', 'the remedies')}</a> : T(l, 'les recours', 'the remedies')}.</span>
        )}
        <span className="mt-3 block border-t border-current/20 pt-2" data-maintenant-prix>
          <strong className="block">{T(l, 'Et maintenant ?', 'What now?')}</strong>
          {etapes.map((x, i) => <span key={x} className="block">{i + 1}. {x}</span>)}
        </span>
        {/* Testeurs manche 2 : qui paie reste visible une fois le prix tapé. */}
        {!facture && <span className="mt-2 block" data-locataire>{locataire[prob]}</span>}
      </span>
    );
  }

  /** Une seule liste avant le prix tapé : le geste qui limite les dégâts, puis qui appeler. */
  const conseils = () => {
    const geste: Record<Probleme, string> = {
      fuite: T(l, 'Coupez l’eau : le petit robinet sous l’évier ou les WC, sinon le robinet d’arrêt général (près du compteur).', 'Turn off the water: the small valve under the sink or toilet, otherwise the main stopcock (near the meter).'),
      wc: T(l, 'Ne tirez plus la chasse. Essayez une ventouse, puis de l’eau très chaude avec du liquide vaisselle.', 'Stop flushing. Try a plunger, then very hot water with washing-up liquid.'),
      evier: T(l, 'Démontez et videz le siphon (le coude sous l’évier) au-dessus d’une bassine : souvent, cela suffit.', 'Unscrew and empty the trap (the bend under the sink) over a bowl: often, that is enough.'),
      canalisation: T(l, 'N’utilisez plus l’eau. En immeuble, prévenez le syndic : si la colonne commune est bouchée, ce n’est pas à vous de payer.', 'Stop using water. In a block of flats, tell the managing agent: if the shared stack is blocked, it is not yours to pay.'),
      eau_chaude: T(l, 'Regardez le disjoncteur du chauffe-eau au tableau électrique ; attendez quelques heures (heures creuses) : il chauffe parfois la nuit seulement.', 'Check the water heater’s breaker on the fuse board; wait a few hours (off-peak): it sometimes heats at night only.'),
      groupe_securite: T(l, 'Quelques gouttes quand il chauffe, c’est normal. Un filet continu : coupez l’eau froide du ballon.', 'A few drops while heating is normal. A steady trickle: turn off the tank’s cold-water supply.'),
      chasse: T(l, 'Fermez le petit robinet derrière les WC : l’eau ne coule plus, rien ne presse.', 'Close the small valve behind the toilet: the water stops, nothing is urgent.'),
      recherche_fuite: T(l, 'Notez l’index du compteur, ne tirez pas d’eau pendant 2 heures, relisez-le. Prévenez votre assurance dans les 5 jours ouvrés.', 'Note the meter reading, use no water for 2 hours, read it again. Tell your insurer within 5 working days.'),
    };
    return (
      <div className="text-sm text-navy-800" data-maintenant>
        <p className="font-semibold text-navy-900">{T(l, 'Et maintenant ?', 'What now?')}</p>
        <ol className="mt-1 list-decimal space-y-1 pl-5">
          <li className="font-semibold text-navy-900">{geste[prob!]}</li>
          <li>{locataire[prob!]}</li>
          <li>{T(l, 'Appelez un plombier avec une vraie adresse. Demandez le prix total au téléphone, puis un devis écrit avant qu’il commence.', 'Call a plumber with a real address. Ask the total price on the phone, then a written quote before they start.')}</li>
        </ol>
      </div>
    );
  };

  let result = null;
  if (prob) {
    const e = estimer(prob, horaire, zone);
    const v = prix > 0 ? juger(prix, e) : null;
    result = (
      <>
        {!v && conseils()}
        <Note>{T(l, `Nous ne sommes pas plombiers et ne vous envoyons personne. ${PAIEMENT.fr} Ces prix sont une estimation tirée de prix publiés, pas un tarif officiel.`, `We are not plumbers and send no one. ${PAIEMENT.en} These prices are an estimate drawn from published prices, not an official rate.`)}</Note>
        <p className="mt-3 text-sm text-navy-800" data-nb-guides>
          {e.nbSources > 1 ? T(l, `Nos prix sont le milieu de ceux publiés par ${e.nbSources} guides de prix pour ce problème ; « refusez au-delà » : le plus haut prix publié, plus ${Math.round(P.marge_refus * 100)} %.`, `Our prices are the middle of those published by ${e.nbSources} price guides for this problem; “refuse above”: the highest published price, plus ${Math.round(P.marge_refus * 100)}%.`)
            : T(l, 'Une seule source pour ce cas : exigez surtout un devis écrit détaillé avant qu’il commence.', 'Only one source for this case: above all, insist on a detailed written quote before they start.')}
          {methodHref && <> <a href={methodHref} className="font-medium text-accent-700 underline">{T(l, 'D’où viennent ces prix', 'Where these prices come from')}</a></>}
        </p>
      </>
    );
  }
  return <Shell id={id} form={form} result={result} rappel={false} />;
}
