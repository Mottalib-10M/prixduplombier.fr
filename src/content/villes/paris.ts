import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'paris',
  group: 'villes',
  order: 1,
  tool: 'prix',
  outil: { defaultVille: 'paris' },
  related: ['debouchage-canalisation', 'recherche-fuite', 'plombier-urgence', 'lyon'],
  sources: ['inseePrix', 'mesdepanneurs', 'habitatpresto', 'spDegatEaux', 'dgccrfFiche'],
  fr: {
    slug: 'plombier-paris-prix',
    nav: 'Paris',
    card: 'Immeubles anciens, colonnes communes, prix parisiens : ce qui change.',
    title: 'Plombier Paris : prix 2026 d’une fuite ou d’un débouchage',
    description: 'Plombier à Paris : prix 2026 d’une fuite, de WC bouchés ou d’un chauffe-eau, de jour et le soir, avec l’écart parisien de l’Insee et qui paie en copropriété.',
    h1: 'Plombier à Paris : le prix d’un dépannage en 2026',
    intro: (h) => { const w = est(h, 'wc', 'idf'); return `À Paris, déboucher des WC coûte en général ${h.rng(w.bas, w.haut)} en journée ; en journée, refusez au-delà de ${h.eur(w.alerte)}.`; },
    resume: (h) => {
      const f = est(h, 'fuite', 'idf'), fn = est(h, 'fuite', 'idf', 'hors'), p = est(h, 'fuite', 'province');
      return `À Paris, réparer une fuite visible sous un évier ou sur un raccord coûte couramment ${h.rng(f.bas, f.haut)} en journée, contre ${h.rng(p.bas, p.haut)} hors de l’Île-de-France, et ${h.rng(fn.bas, fn.haut)} le soir, la nuit ou le week-end. Notre calcul ajoute aux prix publiés l’écart de 7 % que l’Insee mesure entre la région parisienne et la province, rien de plus. Ce qui rend la plomberie parisienne particulière, c’est moins le tarif que l’immeuble : canalisations anciennes, colonnes d’eau et d’évacuation partagées entre tous les étages, appartements empilés où une fuite descend vite chez le voisin. Avant d’appeler, il faut donc savoir si le problème est chez vous ou dans les parties communes, car dans le second cas c’est le syndic qui commande et paie. Et un dégât des eaux se déclare à l’assurance dans les cinq jours ouvrés.`;
    },
    faqs: (h) => {
      const c = est(h, 'canalisation', 'idf');
      return [
        { q: 'À Paris, qui paie le plombier quand la colonne de l’immeuble est bouchée ?', a: `La colonne d’évacuation qui dessert tous les étages fait partie des parties communes : c’est le syndic qui fait intervenir le plombier et la copropriété qui paie. Prévenez le syndic et le gardien avant d’appeler qui que ce soit. Si le bouchon est dans votre propre évacuation, avant la colonne, la facture est pour vous : en journée à Paris, ${h.rng(c.bas, c.haut)} pour une canalisation débouchée au furet.` },
        { q: 'Un plombier parisien peut-il facturer le stationnement ?', a: 'Seulement si ce frais a été annoncé au téléphone et figure sur le devis signé avant le travail. Une ligne « stationnement » ou « frais de zone » découverte à la fin, sans accord écrit, se conteste par écrit auprès de l’entreprise.' },
        { q: 'Mon voisin du dessous à Paris a une tache au plafond : que faire ?', a: 'Coupez l’eau chez vous, regardez sous l’évier, la baignoire et les WC, puis remplissez avec lui un constat amiable dégât des eaux. Chacun prévient son assureur dans les cinq jours ouvrés. Si la fuite reste introuvable, une recherche de fuite est en général organisée et remboursée par l’assureur de l’occupant.' },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'idf'), gn = est(h, 'groupe_securite', 'idf', 'hors'), d = h.M.deplacement('idf');
      return `<h2>Prix d’un plombier à Paris, problème par problème</h2>
${grilleVille(h, 'Paris', 'idf')}
<h2>L’immeuble parisien, première cause des dépannages</h2>
<p>Une grande partie des logements parisiens se trouvent dans des immeubles de plus d’un siècle, souvent remaniés plusieurs fois. Les tuyaux y cohabitent : plomb ou acier galvanisé d’origine sur certains tronçons, cuivre et PVC ajoutés au fil des travaux. Les raccords entre ces matériaux sont des points faibles classiques, et une fuite y commence souvent par un simple suintement sous l’évier. Coupez l’eau au petit robinet d’arrêt avant de chercher plus loin.</p>
<p>Les évacuations partent dans des colonnes verticales communes. Quand l’eau remonte dans votre douche alors que vous n’utilisez rien, le bouchon peut se trouver plus bas, dans la colonne : prévenez le gardien ou le syndic avant de payer un débouchage qui ne vous revient pas.</p>
<h2>Le chauffe-eau dans un petit appartement</h2>
<p>Beaucoup de studios parisiens ont un petit ballon électrique caché dans un placard ou au-dessus des WC. Un groupe de sécurité qui goutte en chauffant, c’est normal ; un filet continu ne l’est pas. Son remplacement coûte en général ${h.rng(g.bas, g.haut)} en journée et ${h.rng(gn.bas, gn.haut)} le soir, la nuit ou le week-end. Un accès très étroit peut justifier un prix plus haut, à condition d’être écrit sur le devis.</p>
<h2>Le déplacement et la circulation</h2>
<p>Nos prix sont des totaux, déplacement compris. Quand le plombier le facture à part, il pèse souvent ${h.rng(d.min, d.max)} en Île-de-France. Demandez au téléphone si le prix annoncé le comprend, et notez l’heure d’arrivée promise.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>L’écart parisien, mesuré et non supposé</h2>
<p>L’${h.src('inseePrix', 'Insee')} a mesuré en 2022 des prix à la consommation supérieurs de 7 % en région parisienne. Nous appliquons ces 7 % aux prix publiés, faute de mesure propre à la plomberie. Certains guides, comme ${h.src('mesdepanneurs', 'MesDépanneurs')} ou ${h.src('habitatpresto', 'Habitatpresto')}, annoncent un écart bien plus fort pour Paris, sans dire comment ils le mesurent : nous ne le reprenons pas.</p>
<h2>Dégât des eaux en copropriété</h2>
<p>La fiche ${h.src('spDegatEaux', 'Service-public.fr sur le dégât des eaux')} rappelle le délai de déclaration de cinq jours ouvrés et précise qu’en immeuble, la recherche d’une fuite dans un logement occupé est organisée par l’assureur de l’occupant, et celle des parties communes par l’assureur de l’immeuble.</p>
<h2>Une plainte contre un dépanneur à Paris</h2>
<p>Les contrôles du dépannage à domicile relèvent, à Paris, de la direction départementale de la protection des populations. Le plus simple reste un signalement en ligne sur SignalConso, qui la transmet. La ${h.src('dgccrfFiche', 'fiche du service de l’État contre les fraudes')} explique comment choisir un professionnel avant l’urgence.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-paris-price',
    nav: 'Paris',
    card: 'Old buildings, shared stacks, Paris prices: what changes.',
    title: 'Plumber in Paris, France: 2026 prices for leaks and drains',
    description: 'Plumber in Paris: 2026 price for a leak, a blocked toilet or a water heater, by day and evening, with the Insee Paris gap and who pays in a block of flats.',
    h1: 'Plumber in Paris: what a call-out costs in 2026',
    intro: (h) => { const w = est(h, 'wc', 'idf'); return `Plumber in Paris, France: unblocking a toilet usually costs ${h.rng(w.bas, w.haut)} by day; by day, refuse above ${h.eur(w.alerte)}.`; },
    resume: (h) => {
      const f = est(h, 'fuite', 'idf'), fn = est(h, 'fuite', 'idf', 'hors'), p = est(h, 'fuite', 'province');
      return `In Paris, repairing a visible leak under a sink or on a fitting usually costs ${h.rng(f.bas, f.haut)} by day, against ${h.rng(p.bas, p.haut)} outside the Paris region, and ${h.rng(fn.bas, fn.haut)} in the evening, at night or at weekends. Our estimate adds to the published prices the 7% gap that Insee, the national statistics office, measures between the Paris region and the rest of France, and nothing more. What makes Paris plumbing different is less the rate than the building: old pipes, water and waste stacks shared by every floor, and flats stacked on top of each other, so a leak quickly reaches the neighbour below. Before calling, work out whether the problem is in your flat or in the common parts: in the second case the managing agent (syndic) orders the work and the building pays. Water damage must be reported to your insurer within five working days.`;
    },
    faqs: (h) => {
      const c = est(h, 'canalisation', 'idf');
      return [
        { q: 'Who pays the plumber in Paris when the building’s waste stack is blocked?', a: `The vertical waste stack serving every floor is a common part: the managing agent calls the plumber and the building pays. Tell the syndic and the caretaker before calling anyone. If the blockage is in your own pipe, before it joins the stack, the bill is yours: by day in Paris, ${h.rng(c.bas, c.haut)} for a drain cleared with an auger.` },
        { q: 'Can a Paris plumber charge for parking?', a: 'Only if the charge was announced on the phone and appears on the quote signed before the work. A “parking” or “zone” line found at the end, with no written agreement, can be disputed in writing with the company. If in doubt, ask for the breakdown in writing before work starts, and keep the invoice safe.' },
        { q: 'My downstairs neighbour in Paris has a stain on the ceiling: what now?', a: 'Turn off your water, look under the sink, the bath and the toilet, then fill in a joint water-damage report (constat amiable) with them. Each of you tells your insurer within five working days. If the leak cannot be found, leak detection is usually arranged and paid for by the occupier’s insurer.' },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'idf'), gn = est(h, 'groupe_securite', 'idf', 'hors'), d = h.M.deplacement('idf');
      return `<h2>Plumber prices in Paris, problem by problem</h2>
${grilleVille(h, 'Paris', 'idf')}
<h2>The Paris building, the first cause of call-outs</h2>
<p>A large share of Paris homes are in buildings more than a century old, often reworked several times. Pipes of different ages sit side by side: original lead or galvanised steel on some runs, copper and PVC added during later works. The joints between these materials are classic weak points, and a leak often starts as a slow seep under the sink. Close the small shut-off valve before looking any further.</p>
<p>Waste water leaves through shared vertical stacks. If water rises in your shower while nothing is running, the blockage may be lower down, in the stack: tell the caretaker (gardien) or the managing agent before paying for an unblocking that is not yours to pay.</p>
<h2>The water heater in a small flat</h2>
<p>Many Paris studios have a small electric tank tucked into a cupboard or above the toilet. A safety valve that drips while heating is normal; a steady trickle is not. Replacing it usually costs ${h.rng(g.bas, g.haut)} by day and ${h.rng(gn.bas, gn.haut)} in the evening, at night or at weekends. Very tight access can justify a higher price, provided it is written on the quote.</p>
<h2>Call-out charge and traffic</h2>
<p>Our prices are totals, call-out included. When a plumber bills it separately, it often comes to ${h.rng(d.min, d.max)} in Île-de-France. Ask on the phone whether the price quoted includes it, and note the arrival time you are promised.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>The Paris gap, measured rather than assumed</h2>
<p>${h.src('inseePrix', 'Insee')} measured consumer prices 7% higher in the Paris region in 2022. We apply that 7% to published prices, for lack of a measure specific to plumbing. Some guides, such as ${h.src('mesdepanneurs', 'MesDépanneurs')} or ${h.src('habitatpresto', 'Habitatpresto')}, claim a much wider gap for Paris without saying how they measure it: we do not use it.</p>
<h2>Water damage in a block of flats</h2>
<p>The ${h.src('spDegatEaux', 'Service-public.fr page on water damage')} sets the five-working-day reporting deadline and explains that, in a building, a leak search inside an occupied flat is arranged by the occupier’s insurer, and one in the common parts by the building’s insurer.</p>
<h2>Complaining about a call-out firm in Paris</h2>
<p>In Paris, checks on home call-out firms are carried out by the local consumer protection office. The simplest route is an online report on SignalConso, which forwards it. The ${h.src('dgccrfFiche', 'French anti-fraud office guidance')} explains how to pick a professional before an emergency.</p>
</details>`;
    },
  },
});
