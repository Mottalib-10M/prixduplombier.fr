import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'bordeaux',
  group: 'villes',
  order: 9,
  tool: 'prix',
  outil: { defaultVille: 'bordeaux' },
  related: ['wc-bouches', 'recherche-fuite', 'devis-plombier', 'rennes'],
  sources: ['abctravaux', 'mesdepanneurs', 'spReparations', 'incDevis'],
  fr: {
    slug: 'plombier-bordeaux-prix',
    nav: 'Bordeaux',
    card: 'Échoppes, vieux tuyaux, fuite sous dallage : prix et pièges.',
    title: 'Plombier Bordeaux : prix 2026, WC bouchés, vieilles échoppes',
    description: 'Plombier à Bordeaux : prix 2026 de WC bouchés, d’une fuite ou d’une recherche de fuite, de jour et le soir, et ce qui change dans une échoppe ancienne.',
    h1: 'Plombier à Bordeaux : prix d’un dépannage en 2026',
    intro: (h) => { const w = est(h, 'wc', 'province'); return `À Bordeaux, déboucher des WC coûte en général ${h.rng(w.bas, w.haut)} en journée, en semaine ; au-delà de ${h.eur(w.alerte)} en journée, refusez.`; },
    resume: (h) => {
      const w = est(h, 'wc', 'province'), n = est(h, 'wc', 'province', 'hors'), r = est(h, 'recherche_fuite', 'province');
      return `À Bordeaux, notre calcul retient les prix nationaux : aucune source publique ne chiffre un écart girondin pour la plomberie. Des WC bouchés coûtent couramment ${h.rng(w.bas, w.haut)} en journée et ${h.rng(n.bas, n.haut)} le soir, la nuit ou le week-end. Le bâti bordelais pèse pourtant sur la facture d’une autre manière. Les échoppes, ces maisons basses en pierre alignées dans les quartiers de Saint-Augustin, de Caudéran ou des Chartrons, ont souvent des évacuations anciennes, longues et peu pentues, qui se bouchent plus volontiers que des tuyaux récents. Leurs arrivées d’eau courent parfois sous un dallage ou un parquet : une fuite cachée y coûte d’abord une recherche, ${h.rng(r.bas, r.haut)} en journée, avant toute réparation. Exigez que le devis sépare ces deux lignes : la recherche peut être remboursée par l’assurance, la réparation de la cause presque jamais.`;
    },
    faqs: (h) => {
      const c = est(h, 'chasse', 'province');
      return [
        { q: 'Une échoppe bordelaise a-t-elle encore des tuyaux en plomb ?', a: 'C’est possible dans un logement très ancien jamais rénové : le plomb se reconnaît à un tuyau gris mat, mou, qui marque à l’ongle. Il ne fuit pas plus qu’un autre, mais son remplacement relève de travaux, pas d’un dépannage : demandez un devis séparé, sans urgence, et comparez-en plusieurs.' },
        { q: 'Quel prix pour une chasse d’eau qui coule à Bordeaux ?', a: `D’après les prix publiés, ${h.rng(c.bas, c.haut)} en journée, mécanisme ou joint compris. Fermez d’abord le petit robinet derrière les WC : l’eau s’arrête et vous pouvez attendre un rendez-vous en semaine, sans majoration. Au-delà de ${h.eur(c.alerte)} en journée, refusez.` },
        { q: 'Où signaler un plombier malhonnête à Bordeaux ?', a: 'À la direction départementale de la protection des populations de la Gironde, chargée de la répression des fraudes dans le département, le plus simplement via SignalConso. Joignez le devis, la facture et la preuve de paiement ; un paiement par carte facilite la preuve.' },
      ];
    },
    body: (h) => {
      const w = est(h, 'wc', 'province'), e = est(h, 'evier', 'province', 'hors'), d = h.M.deplacement('province');
      return `<h2>Prix d’un plombier à Bordeaux par problème</h2>
${grilleVille(h, 'Bordeaux', 'province')}
<h2>Échoppes et maisons de pierre : ce qui se bouche, ce qui fuit</h2>
<p>Dans une échoppe, la cuisine et la salle d’eau sont souvent au fond, côté jardin, et l’évacuation traverse toute la maison jusqu’à la rue. Une longue canalisation peu pentue retient graisses et cheveux : avant d’appeler, démontez le siphon sous l’évier et nettoyez-le au-dessus d’une bassine. Si l’eau stagne dans tous les points d’eau à la fois, le bouchon est plus loin, dans la canalisation commune de la maison.</p>
<p>Pour des WC bouchés, une ventouse et un furet suffisent presque toujours : c’est ce que couvrent les ${h.rng(w.bas, w.haut)} publiés en journée. Un plombier qui parle d’emblée de caméra ou de camion doit le justifier et le chiffrer avant de commencer.</p>
<h2>Immeubles anciens du centre</h2>
<p>Dans les immeubles de pierre du centre historique, une fuite chez le voisin du dessus traverse vite un plancher. Prévenez-le et coupez l’eau si elle vient de chez vous ; faites ensuite un constat amiable dégât des eaux avec lui. Un évier bouché le soir, la nuit ou le week-end coûte ${h.rng(e.bas, e.haut)} : si vous pouvez attendre le matin, attendez.</p>
<h2>Le devis, même pour un petit dépannage</h2>
<p>Le plombier doit annoncer ses prix et vous remettre un devis écrit avant de commencer, quel que soit le montant. Les mentions à y trouver sont listées par l’${h.src('incDevis', 'INC')} : prix de chaque pièce, déplacement, total taxes comprises.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<p>Nos fourchettes viennent des prix publiés par ${h.src('mesdepanneurs', 'MesDépanneurs')} et ${h.src('abctravaux', 'ABC Travaux')}, entre autres ; ce sont des estimations, taxes et déplacement compris (souvent ${h.rng(d.min, d.max)} de ce total quand il est détaillé).</p>
<p>Locataire : déboucher les évacuations et changer les joints sont des réparations locatives ; l’usure d’une canalisation ancienne revient au propriétaire, comme le rappelle ${h.src('spReparations', 'Service-public.fr')}.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-bordeaux-price',
    nav: 'Bordeaux',
    card: 'Stone houses, old pipes, leaks under the floor: prices and pitfalls.',
    title: 'Plumber in Bordeaux, France: 2026 prices, blocked toilets',
    description: 'Plumber in Bordeaux: 2026 price of a blocked toilet, a leak or leak detection, by day and in the evening, and what changes in an old stone échoppe house.',
    h1: 'Plumber in Bordeaux: what a call-out costs in 2026',
    intro: (h) => { const w = est(h, 'wc', 'province'); return `Plumber in Bordeaux, France: unblocking a toilet usually costs ${h.rng(w.bas, w.haut)} during weekday daytime; above ${h.eur(w.alerte)} in the daytime, refuse.`; },
    resume: (h) => {
      const w = est(h, 'wc', 'province'), n = est(h, 'wc', 'province', 'hors'), r = est(h, 'recherche_fuite', 'province');
      return `In Bordeaux the estimator keeps national prices: no public source puts a figure on a Gironde gap for plumbing. A blocked toilet typically costs ${h.rng(w.bas, w.haut)} by day and ${h.rng(n.bas, n.haut)} in the evening, at night or at the weekend. The local housing still shapes the bill, in another way. The échoppes, low single-storey stone houses lined up in Saint-Augustin, Caudéran or the Chartrons, often have old, long, shallow drains that clog more readily than modern pipes. Their supply pipes sometimes run under stone flags or floorboards, so a hidden leak first costs a leak search, ${h.rng(r.bas, r.haut)} by day, before any repair. Make sure the quote lists the two separately: the search may be refunded by your insurer, fixing the cause almost never is.`;
    },
    faqs: (h) => {
      const c = est(h, 'chasse', 'province');
      return [
        { q: 'Does an old Bordeaux échoppe still have lead pipes?', a: 'It can, in a very old home never renovated: lead shows as a dull grey, soft pipe that a fingernail can mark. It does not leak more than other pipes, but replacing it is building work, not a call-out: ask for a separate quote with no rush, and compare several.' },
        { q: 'What does a running toilet cistern cost to fix in Bordeaux?', a: `Based on published prices, ${h.rng(c.bas, c.haut)} by day, mechanism or seal included. Close the small valve behind the toilet first: the water stops and you can wait for a weekday appointment without a surcharge. Above ${h.eur(c.alerte)} in the daytime, refuse.` },
        { q: 'Where can I report a dishonest plumber in Bordeaux?', a: 'To the Gironde consumer protection office, which handles fraud enforcement in the département, most easily through SignalConso, the government reporting site. Attach the quote, the invoice and proof of payment; paying by card makes proof easier. Also note the company name and its SIRET number: you will need them if a dispute follows.' },
      ];
    },
    body: (h) => {
      const w = est(h, 'wc', 'province'), e = est(h, 'evier', 'province', 'hors'), d = h.M.deplacement('province');
      return `<h2>Plumber prices in Bordeaux by problem</h2>
${grilleVille(h, 'Bordeaux', 'province')}
<h2>Échoppes and stone houses: what clogs, what leaks</h2>
<p>In an échoppe, the kitchen and bathroom are often at the back, on the garden side, and the drain runs through the whole house to the street. A long, shallow pipe traps grease and hair: before calling, unscrew the trap under the sink and clean it over a bowl. If water sits in every sink and shower at once, the blockage is further down, in the house’s main drain.</p>
<p>For a blocked toilet, a plunger and an auger are nearly always enough, which is what the published ${h.rng(w.bas, w.haut)} by day covers. A plumber who talks straight away about a camera or a jetting truck must justify and price it before starting.</p>
<h2>Old city-centre buildings</h2>
<p>In the stone blocks of the historic centre, a leak upstairs soon comes through a floor. Tell the neighbour, turn off your water if it comes from you, then fill in a water-damage report form together. A sink blocked in the evening, at night or at the weekend costs ${h.rng(e.bas, e.haut)}: if you can wait until morning, wait.</p>
<h2>A quote, even for a small job</h2>
<p>The plumber must state prices and give you a written quote before starting, whatever the amount. The items it must show are listed by the ${h.src('incDevis', 'INC, the French consumer institute')}: price of each part, call-out, total including VAT.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<p>Our ranges come from prices published by ${h.src('mesdepanneurs', 'MesDépanneurs')} and ${h.src('abctravaux', 'ABC Travaux')}, among others; they are estimates including VAT and call-out (often ${h.rng(d.min, d.max)} of that total when itemised).</p>
<p>Tenants: clearing drains and changing seals are tenant repairs; wear of an old pipe falls to the landlord, as ${h.src('spReparations', 'Service-public.fr')} explains.</p>
</details>`;
    },
  },
});
