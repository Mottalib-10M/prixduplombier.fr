import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'nantes',
  group: 'villes',
  order: 6,
  tool: 'prix',
  outil: { defaultVille: 'nantes' },
  related: ['fuite-eau', 'recherche-fuite', 'arnaque-plombier', 'rennes', 'bordeaux'],
  sources: ['mesdepanneurs', 'habitatpresto', 'abctravaux', 'dgccrfEnquete', 'decret87712'],
  fr: {
    slug: 'plombier-nantes-prix',
    nav: 'Nantes',
    card: 'Maisons nantaises, hiver humide, gel : les fuites et leur prix.',
    title: 'Plombier Nantes : prix 2026 d’une fuite, d’une chasse d’eau',
    description: 'Plombier à Nantes : prix 2026 d’une fuite, d’une chasse d’eau qui coule ou d’un évier bouché, en journée et le soir, le seuil de refus et les bons réflexes.',
    h1: 'Plombier à Nantes : combien payer un dépannage en 2026',
    intro: (h) => { const ch = est(h, 'chasse', 'province'); return `À Nantes, une chasse d’eau qui coule sans arrêt se répare en général pour ${h.rng(ch.bas, ch.haut)} en journée ; en journée, refusez au-delà de ${h.eur(ch.alerte)}.`; },
    resume: (h) => {
      const f = est(h, 'fuite', 'province'), fn = est(h, 'fuite', 'province', 'hors'), ch = est(h, 'chasse', 'province');
      return `À Nantes, une grande partie des habitants vit en maison, des échoppes de Doulon aux maisons de ville de Chantenay, et de nombreux logements récents ont poussé sur l’île de Nantes et en périphérie. Les pannes les plus courantes sont modestes : une fuite sur un raccord ou sous un évier, réparée couramment pour ${h.rng(f.bas, f.haut)} en journée et ${h.rng(fn.bas, fn.haut)} le soir, la nuit ou le week-end ; une chasse d’eau qui coule, ${h.rng(ch.bas, ch.haut)} en journée. Une chasse d’eau qui fuit n’est jamais une urgence : fermez le petit robinet derrière les WC et attendez un jour de semaine. Nantes reçoit le prix national, faute de mesure publique d’un écart local. Ce qui coûte cher ici, ce sont les fuites qu’on ne voit pas : dans une maison ancienne, un tuyau peut fuir sous un plancher pendant des mois. Surveillez votre compteur d’eau et votre facture : une hausse sans raison est souvent le premier signe.`;
    },
    faqs: (h) => {
      const r = est(h, 'recherche_fuite', 'province');
      return [
        { q: 'À Nantes, comment savoir si j’ai une fuite cachée dans ma maison ?', a: 'Relevez l’index du compteur le soir, n’utilisez pas d’eau pendant la nuit, et relisez-le le matin. S’il a bougé, l’eau s’échappe quelque part. Fermez ensuite les robinets un par un, en commençant par celui des WC, pour isoler la zone avant d’appeler.' },
        { q: 'Quel prix pour une recherche de fuite à Nantes, et l’assurance paie-t-elle ?', a: `Comptez ${h.rng(r.bas, r.haut)} en journée pour une recherche non destructive, et refusez au-delà de ${h.eur(r.alerte)} sur ce créneau. L’assurance habitation la rembourse en général quand la fuite a provoqué un dégât des eaux ; sans dégât, elle reste souvent à votre charge.` },
        { q: 'Tuyau gelé à Nantes : faut-il appeler un plombier tout de suite ?', a: 'Coupez d’abord l’eau au robinet d’arrêt général. Un tuyau gelé sans fissure peut dégeler doucement avec de l’air chaud, jamais avec une flamme. Si le tuyau a éclaté, la réparation est une fuite à part entière : demandez le prix au téléphone avant le déplacement.' },
      ];
    },
    body: (h) => {
      const e = est(h, 'evier', 'province'), en = est(h, 'evier', 'province', 'hors'), d = h.M.deplacement('province');
      return `<h2>Prix d’un plombier à Nantes, problème par problème</h2>
${grilleVille(h, 'Nantes', 'province')}
<h2>Maison ancienne : les tuyaux qu’on ne voit pas</h2>
<p>Dans une maison d’avant-guerre, les canalisations passent souvent sous les planchers, dans les cloisons ou au sous-sol. Un raccord qui suinte peut abîmer un plafond ou un parquet avant d’être découvert. Si vous voyez une tache, une odeur de moisi ou une peinture qui gonfle, coupez l’eau et cherchez la source avant d’appeler. Un plombier qui propose d’ouvrir un mur doit chiffrer la remise en état sur le devis.</p>
<h2>L’hiver humide et le gel</h2>
<p>Les hivers nantais sont plutôt doux, mais quelques nuits de gel suffisent à faire éclater un tuyau dans un garage, un cellier ou un jardin. Purgez les robinets extérieurs à l’automne et isolez les tuyaux qui passent dans un local non chauffé : c’est le dépannage le plus facile à éviter.</p>
<h2>Évier et douche bouchés</h2>
<p>Avant d’appeler, démontez le siphon sous l’évier au-dessus d’une bassine. Si le plombier vient, un évier ou une douche se débouche couramment pour ${h.rng(e.bas, e.haut)} en journée et ${h.rng(en.bas, en.haut)} le soir, la nuit ou le week-end. Le déplacement, souvent ${h.rng(d.min, d.max)} quand il est compté à part, fait partie de ces totaux.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>D’où viennent ces prix</h2>
<p>Les fourchettes réunissent, par médiane, les prix publiés par ${h.src('mesdepanneurs', 'MesDépanneurs')}, ${h.src('habitatpresto', 'Habitatpresto')} et ${h.src('abctravaux', 'ABC Travaux')}. Aucun ne publie de prix propre à Nantes.</p>
<h2>Locataire : chasse d’eau et joints</h2>
<p>L’annexe du ${h.src('decret87712', 'texte officiel sur les réparations du locataire')} met à la charge du locataire les joints et flotteurs de la chasse d’eau et les joints des robinets. Une canalisation usée par le temps reste à la charge du propriétaire.</p>
<h2>Les contrôles en Loire-Atlantique</h2>
<p>Le ${h.src('dgccrfEnquete', 'service de l’État contre les fraudes a relevé des anomalies chez une majorité des dépanneurs contrôlés')} lors d’une enquête nationale. En Loire-Atlantique, la direction départementale de la protection des populations reçoit les signalements faits sur SignalConso.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-nantes-price',
    nav: 'Nantes',
    card: 'Nantes houses, damp winters, frost: leaks and their price.',
    title: 'Plumber in Nantes, France: 2026 prices for leaks, cisterns',
    description: 'Plumber in Nantes: 2026 price for a leak, a running toilet cistern or a blocked sink, by day and in the evening, with the amount to refuse and first steps.',
    h1: 'Plumber in Nantes: what to pay for a call-out in 2026',
    intro: (h) => { const ch = est(h, 'chasse', 'province'); return `Plumber in Nantes, France: a toilet that keeps running is usually repaired for ${h.rng(ch.bas, ch.haut)} by day; by day, refuse above ${h.eur(ch.alerte)}.`; },
    resume: (h) => {
      const f = est(h, 'fuite', 'province'), fn = est(h, 'fuite', 'province', 'hors'), ch = est(h, 'chasse', 'province');
      return `In Nantes a large share of residents live in houses, from the small terraced homes of Doulon to the town houses of Chantenay, and many new homes have gone up on the Île de Nantes and in the suburbs. The most common breakdowns are modest: a leak on a fitting or under a sink, usually repaired for ${h.rng(f.bas, f.haut)} by day and ${h.rng(fn.bas, fn.haut)} in the evening, at night or at weekends; a running toilet cistern, ${h.rng(ch.bas, ch.haut)} by day. A running cistern is never an emergency: close the small valve behind the toilet and wait for a weekday. Nantes gets the national price, for lack of any public measure of a local gap. What costs money here are the leaks you cannot see: in an old house a pipe can leak under a floor for months. Watch your water meter and your bill: an unexplained rise is often the first sign.`;
    },
    faqs: (h) => {
      const r = est(h, 'recherche_fuite', 'province');
      return [
        { q: 'In Nantes, how can I tell whether my house has a hidden leak?', a: 'Read the meter in the evening, use no water overnight, and read it again in the morning. If it has moved, water is escaping somewhere. Then close the valves one by one, starting with the toilet’s, to narrow down the area before calling.' },
        { q: 'What does leak detection cost in Nantes, and does insurance pay?', a: `Expect ${h.rng(r.bas, r.haut)} by day for a non-destructive search, and refuse above ${h.eur(r.alerte)} in that time slot. Home insurance usually refunds it when the leak has caused water damage; with no damage, it often stays your cost. Pay by card or cheque rather than cash: a record of the payment protects you later.` },
        { q: 'Frozen pipe in Nantes: should I call a plumber straight away?', a: 'First turn off the water at the main stopcock. A frozen pipe with no crack can thaw slowly with warm air, never with a flame. If the pipe has burst, the repair is a leak in its own right: ask for the price on the phone before the plumber travels.' },
      ];
    },
    body: (h) => {
      const e = est(h, 'evier', 'province'), en = est(h, 'evier', 'province', 'hors'), d = h.M.deplacement('province');
      return `<h2>Plumber prices in Nantes, problem by problem</h2>
${grilleVille(h, 'Nantes', 'province')}
<h2>Old houses: the pipes you cannot see</h2>
<p>In a pre-war house, pipes often run under floors, inside partition walls or in the cellar. A seeping joint can ruin a ceiling or a wooden floor before anyone finds it. If you see a stain, smell damp or notice paint bubbling, turn off the water and look for the source before calling. A plumber who proposes opening a wall must price the making-good on the quote.</p>
<h2>Damp winters and frost</h2>
<p>Winters in Nantes are fairly mild, but a few frosty nights are enough to burst a pipe in a garage, a utility room or a garden. Drain outdoor taps in autumn and lag pipes that run through unheated spaces: it is the easiest call-out to avoid.</p>
<h2>Blocked sink and shower</h2>
<p>Before calling, unscrew the trap under the sink over a bowl. If a plumber comes, a sink or shower is usually cleared for ${h.rng(e.bas, e.haut)} by day and ${h.rng(en.bas, en.haut)} in the evening, at night or at weekends. The call-out, often ${h.rng(d.min, d.max)} when billed separately, is part of these totals.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Where these prices come from</h2>
<p>The ranges combine, by median, the prices published by ${h.src('mesdepanneurs', 'MesDépanneurs')}, ${h.src('habitatpresto', 'Habitatpresto')} and ${h.src('abctravaux', 'ABC Travaux')}. None publishes a Nantes-specific price.</p>
<h2>Tenants: cistern and seals</h2>
<p>The annex to ${h.src('decret87712', 'official French list of tenant repairs')} makes the tenant pay for the seals and float of the toilet cistern and for tap washers. A pipe worn out by age stays the landlord’s cost.</p>
<h2>Inspections in the Loire-Atlantique</h2>
<p>The ${h.src('dgccrfEnquete', 'French anti-fraud office found irregularities at a majority of the call-out firms it checked')} in a national survey. In the Loire-Atlantique, the local consumer protection office receives reports made on SignalConso.</p>
</details>`;
    },
  },
});
