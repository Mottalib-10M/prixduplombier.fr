/** Grille de prix commune aux pages villes : seul le coefficient de zone change (Insee), le texte autour est propre à chaque ville. */
import type { Helpers } from './guide-types';
import type { Estimation, InterventionId, Zone } from './engine/prix';

const IDS: InterventionId[] = ['fuite', 'wc', 'evier', 'canalisation', 'hydrocurage', 'chasse', 'eau_chaude', 'groupe_securite', 'recherche_fuite'];
/** Lignes du tableau, nommées avec les mots du lecteur (court) dans l'ordre des IDS. */
export const lignes = (h: Helpers, ids: InterventionId[], cols: (id: InterventionId) => string[]) =>
  ids.map((id) => [h.P.interventions[id].court[h.lang], ...cols(id)]);

/** Une case de grille : le prix habituel, et sous lui le montant au-delà duquel refuser, pour la même combinaison. */
export const cellule = (h: Helpers, e: Estimation) =>
  `${h.rng(e.bas, e.haut)}<br><span class="text-sm font-semibold text-navy-900">${h.lang === 'fr' ? 'refusez au-delà de' : 'refuse above'} ${h.eur(e.alerte)}</span>`;

/** Testeurs manche 1 : les écarts prix / plafond paraissaient arbitraires ; la règle unique est dite sous chaque tableau. */
export const reglePlafond = (h: Helpers) =>
  `<p class="text-sm">${h.lang === 'fr'
    ? `« Refusez au-delà de » : le plus haut prix publié par l’un des guides pour ce problème, plus ${h.pct(h.P.marge_refus, 0)} de tolérance. L’écart avec la fourchette dépend donc de ce que publie le guide le plus cher.`
    : `“Refuse above”: the highest price published by any of the guides for that problem, plus a ${h.pct(h.P.marge_refus, 0)} margin. The gap with the range therefore depends on what the most expensive guide publishes.`}</p>`;

export const grilleVille = (h: Helpers, nom: string, zone: Zone) =>
  h.table(
    h.lang === 'fr' ? ['Votre problème', 'En journée (semaine)', 'Soir, nuit, week-end'] : ['Your problem', 'Daytime (weekday)', 'Evening, night, weekend'],
    lignes(h, IDS, (id) => [cellule(h, h.M.estimer(id, 'jour', zone)), cellule(h, h.M.estimer(id, 'hors', zone))]),
    h.lang === 'fr' ? `Plombier à ${nom}, prix total à payer, taxes et déplacement compris, estimation 2026` : `Plumber in ${nom}, total to pay incl. VAT and call-out, 2026 estimate`,
    ['l', 'r', 'r'],
  ) + reglePlafond(h);

/** Estimation d'une intervention pour la zone de la ville. */
export const est = (h: Helpers, id: InterventionId, zone: Zone, horaire: 'jour' | 'hors' = 'jour') => h.M.estimer(id, horaire, zone);
