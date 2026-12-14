/**
 * Estimation du prix juste d'un dépannage de plomberie (params-2026.json).
 * Aucun barème officiel n'existe : on part des fourchettes PUBLIÉES par plusieurs guides de prix.
 *  - prix courant : médiane des bornes basses publiées → médiane des bornes hautes publiées ;
 *  - « refusez au-delà de » : la plus haute borne publiée + 10 %, avec les MÊMES coefficients que le prix courant ;
 *  - soir, nuit, week-end : × (1 + 50 %) ; Île-de-France : × 1,07 (Insee Première n° 1959) ;
 *  - prix courant arrondi aux 5 € les plus proches, seuil arrondi aux 5 € supérieurs (toujours > haut).
 */
import { P } from './params';

export type InterventionId = keyof typeof P.interventions;
export type Horaire = 'jour' | 'hors';
export type Zone = 'idf' | 'province';
export const INTERVENTIONS = Object.keys(P.interventions) as InterventionId[];

export interface Estimation {
  intervention: InterventionId;
  horaire: Horaire;
  zone: Zone;
  /** Fourchette de prix courant TTC, déplacement compris dans la plupart des forfaits publiés. */
  bas: number;
  haut: number;
  /** Au-dessus : prix anormal au regard de tous les prix publiés relevés. */
  alerte: number;
  /** Nombre de sources publiées derrière la fourchette. */
  nbSources: number;
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
export const arrondi = (x: number) => Math.round(x / P.arrondi_eur) * P.arrondi_eur;

/** Prix publiés bruts, de jour, pour une intervention. */
export const publies = (id: InterventionId) => P.interventions[id].prix;

export function estimer(id: InterventionId, horaire: Horaire = 'jour', zone: Zone = 'province'): Estimation {
  const prix = publies(id);
  if (!prix?.length) throw new Error(`intervention inconnue : ${id}`);
  const z = P.zones[zone];
  const k = (horaire === 'hors' ? 1 + P.horaires.majoration_courante : 1) * z;
  return {
    intervention: id,
    horaire,
    zone,
    bas: arrondi(median(prix.map((p) => p.min)) * k),
    haut: arrondi(median(prix.map((p) => p.max)) * k),
    // arrondi au centime d'abord : 200 × 1,1 vaut 220,000…03 en flottant et monterait à 225.
    alerte: Math.ceil(Math.round(Math.max(...prix.map((p) => p.max)) * (1 + P.marge_refus) * k * 100) / 100 / P.arrondi_eur) * P.arrondi_eur,
    nbSources: prix.length,
  };
}

export type Verdict = 'bas' | 'juste' | 'eleve' | 'anormal';
/** Où se place un prix annoncé (ou facturé) par rapport à l'estimation. */
export function juger(prixAnnonce: number, e: Estimation): Verdict {
  if (prixAnnonce > e.alerte) return 'anormal';
  if (prixAnnonce > e.haut) return 'eleve';
  if (prixAnnonce < e.bas) return 'bas';
  return 'juste';
}

/** Écart entre le prix annoncé et le haut de la fourchette courante (positif = au-dessus). */
export const ecartHaut = (prixAnnonce: number, e: Estimation) => prixAnnonce - e.haut;

export type MentionId = (typeof P.devis.mentions)[number]['id'];
export const MENTIONS = P.devis.mentions.map((m) => m.id) as MentionId[];
/** Mentions du devis absentes, dans l'ordre de la liste officielle. */
export const mentionsManquantes = (presentes: Iterable<string>) => {
  const s = new Set(presentes);
  return MENTIONS.filter((m) => !s.has(m));
};

/** Supplément du soir en euros (écart des milieux de fourchette), arrondi : les lecteurs comprennent « +30 € », pas « +30 % ». */
export function supplementSoir(id: InterventionId = 'fuite', zone: Zone = 'province') {
  const m = (e: Estimation) => (e.bas + e.haut) / 2;
  return arrondi(m(estimer(id, 'hors', zone)) - m(estimer(id, 'jour', zone)));
}

/**
 * Le seuil « refusez au-delà de », étape par étape, pour la page méthode : chaque étape est un montant
 * au centime qu'un lecteur peut additionner (testeurs, manche 7 : la formule résumée ne se vérifiait pas).
 */
export function etapesSeuil(id: InterventionId, horaire: Horaire = 'jour', zone: Zone = 'province') {
  const c = (x: number) => Math.round(x * 100) / 100;
  const max = Math.max(...publies(id).map((p) => p.max));
  const marge = c(max * P.marge_refus);
  const soir = horaire === 'hors' ? c((max + marge) * P.horaires.majoration_courante) : 0;
  const paris = zone === 'idf' ? c((max + marge + soir) * (P.zones.idf - 1)) : 0;
  const brut = c(max + marge + soir + paris);
  return { max, marge, soir, paris, brut, seuil: Math.ceil(brut / P.arrondi_eur) * P.arrondi_eur };
}

/** Frais de déplacement publiés quand ils sont facturés à part : une PART du prix total, jamais ajoutée. */
export const deplacement = (zone: Zone = 'province') => { const [min, max] = P.deplacement[zone]; return { min, max }; };

/** Nombre de sites de prix distincts derrière les fourchettes (un site peut avoir plusieurs pages relevées). */
export const nbGuides = () =>
  new Set(Object.values(P.interventions).flatMap((i) => i.prix.map((p) => P.sources[p.src as keyof typeof P.sources].label.fr.split(' — ')[0]))).size;
