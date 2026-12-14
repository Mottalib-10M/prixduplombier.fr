/** Les 12 villes mesurées au Keyword Planner (« plombier + ville », 2026-11-21) : département, autorité locale
 *  de contrôle (DDPP, qui exerce les missions de la DGCCRF dans le département) et zone de prix Insee. */
export interface Ville { id: string; nom: string; dep: string; depNom: string; zone: 'idf' | 'province' }
export const VILLES: Ville[] = [
  { id: 'paris', nom: 'Paris', dep: '75', depNom: 'Paris', zone: 'idf' },
  { id: 'marseille', nom: 'Marseille', dep: '13', depNom: 'Bouches-du-Rhône', zone: 'province' },
  { id: 'lyon', nom: 'Lyon', dep: '69', depNom: 'Rhône', zone: 'province' },
  { id: 'toulouse', nom: 'Toulouse', dep: '31', depNom: 'Haute-Garonne', zone: 'province' },
  { id: 'nice', nom: 'Nice', dep: '06', depNom: 'Alpes-Maritimes', zone: 'province' },
  { id: 'nantes', nom: 'Nantes', dep: '44', depNom: 'Loire-Atlantique', zone: 'province' },
  { id: 'strasbourg', nom: 'Strasbourg', dep: '67', depNom: 'Bas-Rhin', zone: 'province' },
  { id: 'montpellier', nom: 'Montpellier', dep: '34', depNom: 'Hérault', zone: 'province' },
  { id: 'bordeaux', nom: 'Bordeaux', dep: '33', depNom: 'Gironde', zone: 'province' },
  { id: 'lille', nom: 'Lille', dep: '59', depNom: 'Nord', zone: 'province' },
  { id: 'rennes', nom: 'Rennes', dep: '35', depNom: 'Ille-et-Vilaine', zone: 'province' },
  { id: 'toulon', nom: 'Toulon', dep: '83', depNom: 'Var', zone: 'province' },
];
export const villeById = (id: string) => VILLES.find((v) => v.id === id);
