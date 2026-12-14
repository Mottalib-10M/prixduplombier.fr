import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'toulon',
  group: 'villes',
  order: 12,
  tool: 'prix',
  outil: { defaultVille: 'toulon' },
  related: ['recherche-fuite', 'plombier-urgence', 'assurance-plombier', 'montpellier'],
  sources: ['spDegatEaux', 'quechoisirIrsi', 'mesdepanneurs', 'abctravaux'],
  fr: {
    slug: 'plombier-toulon-prix',
    nav: 'Toulon',
    card: 'Appartement fermé des mois, fuite au retour : prix et assurance.',
    title: 'Plombier Toulon : prix 2026, fuite cachée, logement fermé',
    description: 'Plombier à Toulon : prix 2026 d’une recherche de fuite, d’une fuite ou de WC bouchés, de jour et le week-end, et que faire au retour dans un logement fermé.',
    h1: 'Plombier à Toulon : prix d’un dépannage en 2026',
    intro: (h) => { const r = est(h, 'recherche_fuite', 'province'); return `À Toulon, une recherche de fuite cachée coûte en général ${h.rng(r.bas, r.haut)} en journée, en semaine ; au-delà de ${h.eur(r.alerte)} en journée, refusez.`; },
    resume: (h) => {
      const r = est(h, 'recherche_fuite', 'province'), f = est(h, 'fuite', 'province'), n = est(h, 'fuite', 'province', 'hors');
      return `Toulon et sa rade mêlent deux populations qui appellent le plombier pour des raisons différentes. Il y a les familles de marins et de militaires, souvent locataires et mutées tous les deux ou trois ans, qui découvrent l’installation d’un logement qu’elles connaissent mal. Et il y a les appartements de vacances du littoral, fermés une partie de l’année, où une fuite peut couler des semaines avant qu’on la voie. Notre calcul applique les prix nationaux, faute de mesure propre au Var. Une recherche de fuite non destructive coûte couramment ${h.rng(r.bas, r.haut)} en journée ; la réparation d’une fuite visible, ${h.rng(f.bas, f.haut)} en journée et ${h.rng(n.bas, n.haut)} le soir, la nuit ou le week-end. L’été, la demande monte avec la population saisonnière : un délai plus long n’autorise pas pour autant un prix au-dessus de ces montants. Exigez un devis écrit avant le début du travail.`;
    },
    faqs: (h) => {
      const w = est(h, 'wc', 'province', 'hors');
      return [
        { q: 'En rentrant dans mon appartement de Toulon, je trouve une tache d’eau : que faire ?', a: 'Coupez l’eau au robinet d’arrêt, photographiez les dégâts, relevez l’index du compteur et prévenez votre assureur dans les cinq jours ouvrés. Si l’origine n’est pas visible, une recherche de fuite est nécessaire ; ses frais sont en général pris en charge par l’assureur de celui qui la demande. Prévenez aussi le syndic et les voisins.' },
        { q: 'Muté à Toulon, je loue : qui paie le plombier ?', a: 'Le locataire paie l’entretien courant lié à l’usage, comme déboucher un évier ou changer le joint d’un robinet. Le propriétaire paie ce qui vient de l’usure ou d’un défaut : un chauffe-eau en panne, une canalisation qui fuit par vétusté. Écrivez au propriétaire avant d’engager une dépense importante.' },
        { q: 'Des WC bouchés un dimanche d’été à Toulon : quel prix est normal ?', a: `D’après les prix publiés, ${h.rng(w.bas, w.haut)} le soir, la nuit ou le week-end, majoration comprise. La saison touristique ne change pas ce repère : au-delà de ${h.eur(w.alerte)} sur ce créneau, demandez le détail écrit ou appelez quelqu’un d’autre.` },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'province'), c = est(h, 'chasse', 'province'), d = h.M.deplacement('province');
      return `<h2>Prix d’un plombier à Toulon par problème</h2>
${grilleVille(h, 'Toulon', 'province')}
<h2>Fermer un logement pour plusieurs mois</h2>
<p>La plupart des mauvaises surprises au retour viennent d’une installation restée sous pression pendant l’absence. Avant de partir : fermez le robinet d’arrêt général, coupez le chauffe-eau au tableau électrique, et notez l’index du compteur. Au retour, relisez le compteur avant d’ouvrir l’eau : s’il a tourné alors que tout était fermé, l’eau fuyait en amont, souvent dans les parties communes, et c’est au syndic de chercher.</p>
<p>Un chauffe-eau resté coupé longtemps peut se mettre à goutter par son groupe de sécurité à la remise en chauffe. Quelques gouttes sont normales ; un filet continu justifie un remplacement, publié à ${h.rng(g.bas, g.haut)} en journée.</p>
<h2>Logement de fonction ou location après une mutation</h2>
<p>Arrivé dans un logement inconnu, repérez dès le premier jour le robinet d’arrêt, le compteur et le tableau électrique. Une chasse d’eau qui coule sans arrêt se règle sans urgence : fermez le petit robinet derrière les WC et prenez rendez-vous en semaine, autour de ${h.rng(c.bas, c.haut)} en journée.</p>
<h2>Air marin et vieux immeubles</h2>
<p>Dans les immeubles anciens de la basse ville comme dans les résidences du bord de mer, les raccords et robinets métalliques vieillissent plus vite à l’humidité. Un robinet d’arrêt grippé qu’on n’arrive plus à fermer est un vrai problème le jour d’une fuite : faites-le vérifier lors d’une intervention prévue, pas en urgence.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<p>Déclaration du dégât des eaux sous cinq jours ouvrés et rôle de l’assureur dans la recherche de fuite : ${h.src('spDegatEaux', 'Service-public.fr')}. Prise en charge des frais de recherche sous 5 000 euros hors taxes par l’assureur de celui qui la demande : ${h.src('quechoisirIrsi', 'Que Choisir')}.</p>
<p>Nos fourchettes sont des estimations tirées des prix publiés par ${h.src('mesdepanneurs', 'MesDépanneurs')} et ${h.src('abctravaux', 'ABC Travaux')}, entre autres, taxes et déplacement compris (souvent ${h.rng(d.min, d.max)} de ce total quand il est détaillé). Un litige se signale à la direction départementale de la protection des populations du Var, via SignalConso.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-toulon-price',
    nav: 'Toulon',
    card: 'Flat closed for months, leak on return: prices and insurance.',
    title: 'Plumber in Toulon, France: 2026 prices and hidden leaks',
    description: 'Plumber in Toulon: 2026 price of leak detection, a visible leak or a blocked toilet, by day and at weekends, and what to do when you return to a closed flat.',
    h1: 'Plumber in Toulon: what a call-out costs in 2026',
    intro: (h) => { const r = est(h, 'recherche_fuite', 'province'); return `Plumber in Toulon, France: tracing a hidden leak usually costs ${h.rng(r.bas, r.haut)} during weekday daytime; above ${h.eur(r.alerte)} in the daytime, refuse.`; },
    resume: (h) => {
      const r = est(h, 'recherche_fuite', 'province'), f = est(h, 'fuite', 'province'), n = est(h, 'fuite', 'province', 'hors');
      return `Toulon and its harbour bring together two groups who call a plumber for different reasons. There are naval and military families, often renting and posted somewhere new every two or three years, discovering the plumbing of a home they barely know. And there are holiday flats along the coast, closed for part of the year, where a leak can run for weeks before anyone sees it. The estimator applies national prices, as no source measures a gap for the Var. Non-destructive leak detection typically costs ${h.rng(r.bas, r.haut)} by day; repairing a visible leak, ${h.rng(f.bas, f.haut)} by day and ${h.rng(n.bas, n.haut)} in the evening, at night or at the weekend. In summer demand rises with the seasonal population: a longer wait does not justify a price above these amounts. Insist on a written quote before work begins.`;
    },
    faqs: (h) => {
      const w = est(h, 'wc', 'province', 'hors');
      return [
        { q: 'Coming back to my Toulon flat, I find a water stain: what should I do?', a: 'Turn off the stopcock, photograph the damage, note the meter reading and tell your insurer within five working days. If the source is not visible, a leak search is needed; its cost is usually covered by the insurer of whoever orders it. Tell the managing agent and the neighbours too.' },
        { q: 'Posted to Toulon and renting: who pays the plumber?', a: 'The tenant pays for routine upkeep arising from use, such as clearing a sink or replacing a tap washer. The landlord pays for wear or defects: a broken water heater, a pipe leaking through age. Write to the landlord before committing to a large expense.' },
        { q: 'A blocked toilet on a summer Sunday in Toulon: what price is normal?', a: `Based on published prices, ${h.rng(w.bas, w.haut)} in the evening, at night or at the weekend, surcharge included. The tourist season does not change that benchmark: above ${h.eur(w.alerte)} in that time slot, ask for a written breakdown or call someone else.` },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'province'), c = est(h, 'chasse', 'province'), d = h.M.deplacement('province');
      return `<h2>Plumber prices in Toulon by problem</h2>
${grilleVille(h, 'Toulon', 'province')}
<h2>Closing a home for several months</h2>
<p>Most nasty surprises on return come from plumbing left under pressure while you were away. Before leaving: shut the main stopcock, switch off the water heater at the fuse board, and note the meter reading. On return, read the meter before turning the water back on: if it moved while everything was off, water was leaking upstream, often in shared parts, and the managing agent must trace it.</p>
<p>A water heater left off for a long time can start dripping from its safety valve when it heats up again. A few drops are normal; a steady trickle justifies a replacement, published at ${h.rng(g.bas, g.haut)} by day.</p>
<h2>Service housing or a rental after a posting</h2>
<p>In an unfamiliar home, find the stopcock, the meter and the fuse board on day one. A toilet that keeps running is not urgent: close the small valve behind it and book a weekday visit, around ${h.rng(c.bas, c.haut)} by day.</p>
<h2>Sea air and old buildings</h2>
<p>In the old blocks of the lower town as in seafront residences, metal fittings and taps age faster in the damp. A seized stopcock you can no longer close is a real problem on the day of a leak: have it checked during a planned visit, not in an emergency.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<p>Reporting water damage within five working days and the insurer’s role in tracing leaks: ${h.src('spDegatEaux', 'Service-public.fr')}. Leak-search costs below 5,000 euros before VAT paid by the insurer of whoever orders it: ${h.src('quechoisirIrsi', 'Que Choisir')}.</p>
<p>Our ranges are estimates drawn from prices published by ${h.src('mesdepanneurs', 'MesDépanneurs')} and ${h.src('abctravaux', 'ABC Travaux')}, among others, including VAT and call-out (often ${h.rng(d.min, d.max)} of that total when itemised). A dispute can be reported to the Var consumer protection office, through SignalConso.</p>
</details>`;
    },
  },
});
