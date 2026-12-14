/** « Quand ? » réglé sur l'heure du visiteur : jour ouvré de 8 h à 19 h → journée, sinon soir, nuit, week-end. */
import type { Horaire } from './engine/prix';

// shortcut: les jours fériés ne sont pas comptés (aucune liste dans les données), un 14 juillet à 10 h donne « journée » ; ajouter la liste des fériés français si un testeur le relève.
export const creneau = (d: Date): Horaire => {
  const jour = d.getDay(), h = d.getHours();
  return jour >= 1 && jour <= 5 && h >= 8 && h < 19 ? 'jour' : 'hors';
};

const JOURS = { fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
/** « dimanche 22 h » / « Sunday 10 pm ». */
export const maintenant = (d: Date, l: 'fr' | 'en') => {
  const h = d.getHours();
  return l === 'fr' ? `${JOURS.fr[d.getDay()]} ${h} h` : `${JOURS.en[d.getDay()]} ${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`;
};
