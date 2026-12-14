/** Fabrique les outils d'écriture (`Helpers`) passés au corps de chaque guide. */
import { route, ROUTES, type Locale } from '../i18n/routes';
import { P } from './engine/params';
import type { SourceKey } from './engine/params';
import * as M from './engine/index';
import type { Helpers } from './guide-types';
import { formatMoney, formatNumber, formatPercent, displayDate } from './format';
import { LANG_TAGS } from '../data/site-config';
import { BUILD_TODAY } from './today';

const esc = (s: string | number) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;');

/** Sites de prix concurrents : cités, jamais liés dans le texte. */
const GUIDES_PRIX = new Set<string>(['habitatpresto', 'abctravaux', 'thermor', 'mesdepanneurs', 'mesdepanneursWc', 'mesdepanneursGroupe', 'mesdepanneursResistance', 'mesdepanneursThermostat']);

const GENERIQUE: Record<string, [string, string]> = {
  mesdepanneurs: ['un grand site de dépannage', 'a large call-out website'],
  habitatpresto: ['un site de devis travaux', 'a building-quote website'],
  abctravaux: ['un guide de prix des travaux', 'a building price guide'],
  thermor: ['un fabricant de chauffe-eau', 'a water-heater maker'],
};

export function helpers(lang: Locale): Helpers {
  return {
    lang, P, M, today: BUILD_TODAY,
    a: (id, text) => (ROUTES.some((r) => r.id === id) ? `<a href="${route(id, lang)}">${text}</a>` : text),
    eur: (n, d = 0) => formatMoney(n, d, lang),
    rng: (bas, haut) => `${formatMoney(bas, 0, lang)} ${lang === 'en' ? 'to' : 'à'} ${formatMoney(haut, 0, lang)}`,
    num: (n, d = 0) => formatNumber(n, d, lang),
    pct: (x, d = 1) => formatPercent(x, d, lang),
    date: (iso) => displayDate(iso, LANG_TAGS[lang]),
    src: (key: SourceKey, text?: string) => {
      const s = P.sources[key];
      // Testeurs naïfs 2026-11-23 : un site de prix lié dans le texte passait pour un serrurier recommandé. Pas de lien
      // dans le texte (la liste des sources garde le lien), et une précision à la première mention de la page.
      // Testeurs naïfs (manches 1 et 2, 2026-11-23) : un nom de site de prix passait pour un plombier recommandé ou un concurrent.
      // Dans le texte : une périphrase, sans lien ; le nom et le lien restent dans la méthode et la liste des sources.
      if (GUIDES_PRIX.has(key)) return GENERIQUE[key.startsWith('mesdepanneurs') ? 'mesdepanneurs' : key][lang === 'en' ? 1 : 0];
      return `<a href="${s.url}" target="_blank" rel="nofollow noopener noreferrer">${text ?? s.label[lang]}</a>`;
    },
    table: (headers, rows, caption, align = []) => {
      const al = (i: number) => (align[i] === 'r' ? 'text-right' : 'text-left');
      return `<div class="not-prose my-6 overflow-x-auto"><table class="w-full text-sm">${caption ? `<caption class="mb-2 text-left text-sm text-navy-800">${caption}</caption>` : ''}<thead><tr>${headers.map((h, i) => `<th scope="col" class="border-b border-navy-300 bg-navy-50 px-3 py-2 font-semibold text-navy-900 ${al(i)}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r, ri) => `<tr class="${ri % 2 ? 'bg-navy-50/40' : ''}">${r.map((c, i) => `<td class="tabular-nums border-b border-navy-100 px-3 py-2 text-navy-800 ${al(i)}">${typeof c === 'number' ? esc(formatNumber(c, 0, lang)) : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
  };
}
