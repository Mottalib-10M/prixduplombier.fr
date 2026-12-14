/**
 * Une page (guide ou page outil) = UN fichier de données dans `src/content/guides/` ou `outils/`.
 * Il porte les deux langues, le texte, la FAQ, les sources, le mini-simulateur et les liens ; le
 * cœur du site (routes, menus, pied de page, sitemap, hreflang, schémas, maillage) le lit seul.
 */
import type { SourceKey, Params } from './engine/params';

export type Lang = 'fr' | 'en';
export type Group = 'pannes' | 'bouchons' | 'droits' | 'villes';
/** Outil principal de la page : `prix` (estimateur et contrôle d'un prix), `devis` (contrôle d'un devis). */
export type Tool = 'prix' | 'devis';
export interface FAQ { q: string; a: string }

/** Outils d'écriture passés au corps : liens internes, nombres au format de la langue, moteur. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  eur: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  /** Fourchette « 80 € à 120 € » / « €80 to €120 ». */
  rng: (bas: number, haut: number) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  /** Jour de référence du build (heure de Paris). */
  today: string;
}

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 à 60 caractères, terme-clé en tête, année comprise (RECETTE §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  /** Chaîne, ou fonction quand le chapeau cite des prix calculés (Paris). */
  intro: string | ((h: Helpers) => string);
  /** Boutons d'ancre sous le H1, avant l'outil (page arnaque : « Il est devant moi » / « J'ai déjà payé »). */
  raccourcis?: Array<{ label: string; href: string }>;
  /** Bloc placé juste sous l'outil (ex. Marseille : la question des numéros en 04). */
  sousOutil?: (h: Helpers) => string;
  /** Bloc citable : UN paragraphe d'au moins 120 mots (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  mini?: string;
  miniHref?: string;
  tool?: Tool;
  /** L'outil en bas de page, pas en tête (page « qui paie » : hors sujet en premier écran, testeurs manche 1). */
  outilEnBas?: boolean;
  /** Réglages de l'outil propres à la page (valeurs par défaut, mode, liste restreinte). */
  outil?: Record<string, string | number | boolean | string[]>;
  related: string[];
  sources: SourceKey[];
  fr: PageText;
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;
