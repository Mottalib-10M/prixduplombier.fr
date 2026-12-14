import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'montpellier',
  group: 'villes',
  order: 8,
  tool: 'prix',
  outil: { defaultVille: 'montpellier' },
  related: ['debouchage-canalisation', 'recherche-fuite', 'assurance-plombier', 'toulon'],
  sources: ['mesdepanneursWc', 'abctravaux', 'quechoisirIrsi', 'dgccrfFiche', 'spGaranties'],
  fr: {
    slug: 'plombier-montpellier-prix',
    nav: 'Montpellier',
    card: 'Logement neuf, gros orage, eau qui remonte : qui appeler, à quel prix.',
    title: 'Plombier Montpellier : prix 2026, débouchage, logement neuf',
    description: 'Plombier à Montpellier : prix 2026 d’un débouchage, d’une fuite ou d’un chauffe-eau, de jour et le week-end, et vos recours dans un logement neuf garanti.',
    h1: 'Plombier à Montpellier : prix d’un dépannage en 2026',
    intro: (h) => { const c = est(h, 'canalisation', 'province'); return `À Montpellier, déboucher une canalisation au furet coûte en général ${h.rng(c.bas, c.haut)} en journée, en semaine ; au-delà de ${h.eur(c.alerte)} en journée, refusez.`; },
    resume: (h) => {
      const c = est(h, 'canalisation', 'province'), y = est(h, 'hydrocurage', 'province'), r = est(h, 'recherche_fuite', 'province');
      return `Montpellier a beaucoup construit en trente ans, de Port Marianne aux nouveaux quartiers de l’est, et une bonne partie de ses habitants vivent dans des logements récents. Cela change la première question à poser : le problème relève-t-il d’un plombier que vous payez, ou du constructeur, encore tenu par ses garanties ? Pour le reste, notre calcul applique les prix nationaux, faute de mesure propre à l’Hérault. Une canalisation débouchée au furet coûte couramment ${h.rng(c.bas, c.haut)} en journée ; s’il faut l’eau sous haute pression (hydrocurage), comptez ${h.rng(y.bas, y.haut)} en journée. Les épisodes de pluie méditerranéens, brefs et violents, saturent parfois les réseaux et font remonter l’eau par les siphons de sol : ce n’est alors pas votre canalisation qui est bouchée. Une tache au plafond sans origine visible demande une recherche de fuite, ${h.rng(r.bas, r.haut)} en journée, souvent remboursée par l’assurance.`;
    },
    faqs: (h) => {
      const w = est(h, 'wc', 'province', 'hors');
      return [
        { q: 'Mon logement neuf à Montpellier a une fuite : dois-je payer le plombier ?', a: `Dans l’année qui suit la réception, signalez d’abord le défaut par écrit au promoteur ou au constructeur : la garantie de parfait achèvement l’oblige à le réparer. Les équipements qu’on peut démonter, comme le chauffe-eau, restent couverts deux ans (${h.src('spGaranties', 'Service-public.fr')}). Payer un plombier vous-même peut compliquer le remboursement : écrivez avant.` },
        { q: 'Après un orage à Montpellier, l’eau remonte par la douche : que faire ?', a: 'N’utilisez plus l’eau et attendez que la pluie cesse : si le réseau public est saturé, aucun débouchage n’y changera rien. Si l’eau ne redescend pas après l’orage, la canalisation de la maison est peut-être engorgée. En immeuble, prévenez le syndic avant d’appeler un plombier.' },
        { q: 'Combien coûtent des WC bouchés le week-end à Montpellier ?', a: `D’après les prix publiés, ${h.rng(w.bas, w.haut)} le soir, la nuit ou le week-end, majoration comprise. Au-delà de ${h.eur(w.alerte)} sur ce créneau, demandez le détail par écrit avant qu’il commence. Essayez d’abord la ventouse : bien souvent, elle suffit et vous évite le déplacement.` },
      ];
    },
    body: (h) => {
      const c = est(h, 'canalisation', 'province', 'hors'), f = est(h, 'fuite', 'province');
      return `<h2>Prix d’un plombier à Montpellier par problème</h2>
${grilleVille(h, 'Montpellier', 'province')}
<h2>Logement récent : vérifiez les garanties avant de payer</h2>
<p>Dans un appartement livré il y a peu, une fuite sous l’évier, un raccord qui suinte ou une évacuation mal posée sont des défauts de construction tant que l’usage n’y est pour rien. Trois réflexes : relire la date de réception sur votre acte ou votre procès-verbal, écrire au promoteur avec photos, et ne faire réparer vous-même que ce qui ne peut pas attendre, en gardant la facture. En copropriété neuve, le syndic centralise souvent les réclamations sur les parties communes.</p>
<p>Si la fuite est franche et l’eau coule, coupez l’arrivée d’eau de l’appartement : la réparation d’une fuite visible est publiée à ${h.rng(f.bas, f.haut)} en journée, montant qu’il faudra peut-être avancer.</p>
<h2>Pluies méditerranéennes et canalisations</h2>
<p>Les orages d’automne déversent en quelques heures ce qui tombe ailleurs en un mois. Les quartiers bas et les rez-de-chaussée sont les plus exposés aux remontées par les siphons de sol et les douches à l’italienne. Un plombier appelé en pleine nuit d’orage facture le tarif du soir : ${h.rng(c.bas, c.haut)} pour une canalisation débouchée le soir, la nuit ou le week-end. Souvent, attendre que l’eau baisse suffit.</p>
<h2>Résidences étudiantes et locations</h2>
<p>Ville universitaire, Montpellier compte beaucoup de studios loués. Un locataire paie le débouchage d’un évier bouché par l’usage, pas la réparation d’une installation usée : prévenez le propriétaire avant d’engager des frais.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<p>Les prix du débouchage et de l’hydrocurage viennent de ${h.src('mesdepanneursWc', 'MesDépanneurs')} ; ${h.src('abctravaux', 'ABC Travaux')} publie aussi les majorations du soir et du week-end. Ce sont des estimations tirées de prix publiés, pas des tarifs officiels.</p>
<p>Les frais de recherche de fuite sont pris en charge par l’assureur de la personne qui l’a demandée sous 5 000 euros hors taxes, selon la convention entre assureurs résumée par ${h.src('quechoisirIrsi', 'Que Choisir')}. Pour bien choisir un professionnel, voir la ${h.src('dgccrfFiche', 'fiche du service de l’État contre les fraudes')}.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-montpellier-price',
    nav: 'Montpellier',
    card: 'New build, heavy storm, water backing up: who to call, at what price.',
    title: 'Plumber in Montpellier, France: 2026 prices and new homes',
    description: 'Plumber in Montpellier: 2026 price of a blocked drain, a leak or a water heater call-out, by day and at weekends, and your rights in a new home under warranty.',
    h1: 'Plumber in Montpellier: what a call-out costs in 2026',
    intro: (h) => { const c = est(h, 'canalisation', 'province'); return `Plumber in Montpellier, France: unblocking a drain with an auger usually costs ${h.rng(c.bas, c.haut)} during weekday daytime; above ${h.eur(c.alerte)} in the daytime, refuse.`; },
    resume: (h) => {
      const c = est(h, 'canalisation', 'province'), y = est(h, 'hydrocurage', 'province'), r = est(h, 'recherche_fuite', 'province');
      return `Montpellier has built a great deal in thirty years, from Port Marianne to the new eastern districts, and many residents live in recent homes. That changes the first question: is the problem one you pay a plumber for, or one the builder must still fix under warranty? Otherwise the estimator applies national prices, as no source measures a gap for the Hérault. Unblocking a drain with an auger typically costs ${h.rng(c.bas, c.haut)} by day; if high-pressure jetting is needed, allow ${h.rng(y.bas, y.haut)} by day. Short, violent Mediterranean downpours sometimes overload the sewers and push water back up through floor drains: then it is not your pipe that is blocked. A ceiling stain with no visible cause calls for leak detection, ${h.rng(r.bas, r.haut)} by day, often refunded by home insurance.`;
    },
    faqs: (h) => {
      const w = est(h, 'wc', 'province', 'hors');
      return [
        { q: 'My new-build flat in Montpellier has a leak: do I pay the plumber?', a: `Within a year of handover, first report the defect in writing to the developer or builder: the one-year completion warranty obliges them to fix it. Removable fittings such as the water heater stay covered for two years (${h.src('spGaranties', 'Service-public.fr')}). Paying a plumber yourself can make reimbursement harder, so write first.` },
        { q: 'After a storm in Montpellier, water comes up through the shower: what now?', a: 'Stop using water and wait for the rain to ease: if the public sewer is overloaded, no unblocking will help. If the water does not drain away after the storm, your own pipe may be clogged. In a block of flats, tell the managing agent before calling a plumber.' },
        { q: 'What does a blocked toilet cost at the weekend in Montpellier?', a: `Based on published prices, ${h.rng(w.bas, w.haut)} in the evening, at night or at the weekend, surcharge included. Above ${h.eur(w.alerte)} in that time slot, ask for a written breakdown before work starts. Also note the company name and its SIRET number: you will need them if a dispute follows.` },
      ];
    },
    body: (h) => {
      const c = est(h, 'canalisation', 'province', 'hors'), f = est(h, 'fuite', 'province');
      return `<h2>Plumber prices in Montpellier by problem</h2>
${grilleVille(h, 'Montpellier', 'province')}
<h2>Recent home: check the warranties before paying</h2>
<p>In a recently delivered flat, a leak under the sink, a weeping joint or a badly laid drain are construction defects as long as normal use did not cause them. Three steps: check the handover date on your deed or handover report, write to the developer with photos, and only have urgent work done yourself, keeping the invoice. In a new block, the managing agent often gathers claims about shared parts.</p>
<p>If water is actually running, turn off the flat’s supply: a visible leak repair is published at ${h.rng(f.bas, f.haut)} by day, which you may have to pay up front.</p>
<h2>Mediterranean rain and drains</h2>
<p>Autumn storms can drop in a few hours what falls elsewhere in a month. Low-lying districts and ground floors are most exposed to water backing up through floor drains and walk-in showers. A plumber called out in the middle of a stormy night charges the evening rate: ${h.rng(c.bas, c.haut)} for a drain unblocked in the evening, at night or at the weekend. Often, waiting for the water to go down is enough.</p>
<h2>Student flats and rentals</h2>
<p>As a university city, Montpellier has many rented studios. A tenant pays for clearing a sink blocked through use, not for repairing worn plumbing: tell the landlord before running up costs.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<p>Unblocking and jetting prices come from ${h.src('mesdepanneursWc', 'MesDépanneurs')}; ${h.src('abctravaux', 'ABC Travaux')} also publishes evening and weekend surcharges. These are estimates drawn from published prices, not official rates.</p>
<p>Leak detection costs are paid by the insurer of whoever ordered it, below 5,000 euros before VAT, under the insurers’ agreement summed up by ${h.src('quechoisirIrsi', 'Que Choisir')}. For choosing a tradesperson, see the ${h.src('dgccrfFiche', 'French fraud authority guidance')}.</p>
</details>`;
    },
  },
});
