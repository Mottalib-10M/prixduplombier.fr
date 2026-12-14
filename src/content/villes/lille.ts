import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'lille',
  group: 'villes',
  order: 10,
  tool: 'prix',
  outil: { defaultVille: 'lille' },
  related: ['debouchage-canalisation', 'fuite-eau', 'arnaque-plombier', 'strasbourg'],
  sources: ['habitatpresto', 'mesdepanneursWc', 'dgccrfArnaques', 'signalConso'],
  fr: {
    slug: 'plombier-lille-prix',
    nav: 'Lille',
    card: 'Maisons de courée, caves humides, prix belges : bien comparer.',
    title: 'Plombier Lille : prix 2026, évier bouché et maisons à cave',
    description: 'Plombier à Lille : prix 2026 d’un évier ou de WC bouchés, d’une fuite ou d’un chauffe-eau, de jour et le soir, et pourquoi les prix belges ne comptent pas.',
    h1: 'Plombier à Lille : prix d’un dépannage en 2026',
    intro: (h) => { const e = est(h, 'evier', 'province'); return `À Lille, déboucher un évier ou une douche coûte en général ${h.rng(e.bas, e.haut)} en journée, en semaine ; au-delà de ${h.eur(e.alerte)} en journée, refusez.`; },
    resume: (h) => {
      const e = est(h, 'evier', 'province'), n = est(h, 'evier', 'province', 'hors'), f = est(h, 'fuite', 'province');
      return `À Lille, notre calcul applique les prix nationaux : il n’existe pas de mesure publique d’un écart propre à la métropole lilloise pour la plomberie. Un évier, un lavabo ou une douche débouché coûte couramment ${h.rng(e.bas, e.haut)} en journée et ${h.rng(n.bas, n.haut)} le soir, la nuit ou le week-end ; une fuite visible réparée, ${h.rng(f.bas, f.haut)} en journée. Deux particularités lilloises brouillent pourtant la comparaison. La première tient aux maisons : rangées de briques, maisons de courée desservies par une même cour, caves où arrivent l’eau et parfois les évacuations, avec des tuyaux qui ont souvent connu plusieurs propriétaires et plusieurs bricolages. La seconde tient à la frontière : en cherchant un prix en ligne, on tombe sur des guides belges qui affichent des montants hors TVA belge. Ils ne valent pas pour un dépannage en France : comparez toujours un total taxes comprises.`;
    },
    faqs: (h) => {
      const c = est(h, 'canalisation', 'province', 'hors');
      return [
        { q: 'L’eau monte dans la cave de ma maison lilloise : plombier ou pas ?', a: 'Regardez d’abord d’où elle vient. Si elle sort d’un regard ou d’une évacuation au sol, la canalisation vers la rue est peut-être engorgée : c’est un débouchage. Si elle suinte des murs après de fortes pluies, c’est de l’humidité ou une infiltration, pas un travail de plombier. Coupez l’électricité de la cave si l’eau approche des prises.' },
        { q: 'Les prix de plombier en Belgique valent-ils pour Lille ?', a: 'Non. Les guides belges affichent souvent des montants hors TVA, avec une TVA et des usages différents. Un plombier qui intervient à Lille doit vous remettre un devis en euros, total taxes comprises, selon les règles françaises : c’est ce total qu’il faut comparer à nos fourchettes.' },
        { q: 'Combien pour une canalisation bouchée un samedi soir à Lille ?', a: `D’après les prix publiés, ${h.rng(c.bas, c.haut)} le soir, la nuit ou le week-end, majoration comprise. Au-delà de ${h.eur(c.alerte)} sur ce créneau, aucun guide ne le justifie : demandez le détail écrit avant qu’il commence. Payez par carte ou par chèque plutôt qu’en liquide : la trace du paiement vous protège ensuite.` },
      ];
    },
    body: (h) => {
      const w = est(h, 'wc', 'province'), g = est(h, 'groupe_securite', 'province'), d = h.M.deplacement('province');
      return `<h2>Prix d’un plombier à Lille par problème</h2>
${grilleVille(h, 'Lille', 'province')}
<h2>Maisons de courée et maisons en rangée</h2>
<p>Dans les quartiers de Fives, de Wazemmes ou de Moulins, beaucoup de maisons ouvrières partagent une cour, et parfois une partie des évacuations. Si vos WC bouchés coïncident avec ceux du voisin, le bouchon est dans la partie commune : parlez-en avant de payer seul ${h.rng(w.bas, w.haut)} de débouchage en journée. Pour savoir qui doit quoi, demandez au propriétaire ou au bailleur social le plan des réseaux de la courée.</p>
<h2>Le chauffe-eau à la cave</h2>
<p>Le ballon d’eau chaude est souvent installé à la cave, loin des yeux. Un groupe de sécurité qui coule peut y goutter longtemps sans qu’on le voie, et l’humidité fatigue les raccords. Descendez de temps en temps : un filet continu sous le ballon justifie un remplacement du groupe, publié à ${h.rng(g.bas, g.haut)} en journée, pièce et déplacement compris.</p>
<h2>Les numéros trouvés en ligne</h2>
<p>Comme dans toute grande ville, les premiers résultats d’une recherche « plombier Lille » sont souvent des plateformes qui sous-traitent à des intervenants venus de loin. Le ${h.src('dgccrfArnaques', 'service de l’État contre les fraudes')} décrit le schéma : prix d’appel bas, suppléments à la facture. Demandez le nom de l’entreprise, son adresse et le total avant qu’on se déplace.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<p>Nos fourchettes sont des estimations tirées de prix publiés, dont ceux de ${h.src('mesdepanneursWc', 'MesDépanneurs')} pour le débouchage ; quand le déplacement est facturé à part, ${h.src('habitatpresto', 'Habitatpresto')} l’annonce à ${h.rng(d.min, d.max)} hors de l’Île-de-France.</p>
<p>Un litige se signale sur ${h.src('signalConso', 'SignalConso')}, qui le transmet à la direction départementale de la protection des populations du Nord.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-lille-price',
    nav: 'Lille',
    card: 'Terraced brick houses, damp cellars, Belgian prices: compare properly.',
    title: 'Plumber in Lille, France: 2026 prices, blocked sink, cellars',
    description: 'Plumber in Lille: 2026 price of a blocked sink or toilet, a leak or a water heater call-out, by day and in the evening, and why Belgian prices do not apply.',
    h1: 'Plumber in Lille: what a call-out costs in 2026',
    intro: (h) => { const e = est(h, 'evier', 'province'); return `Plumber in Lille, France: unblocking a sink or shower usually costs ${h.rng(e.bas, e.haut)} during weekday daytime; above ${h.eur(e.alerte)} in the daytime, refuse.`; },
    resume: (h) => {
      const e = est(h, 'evier', 'province'), n = est(h, 'evier', 'province', 'hors'), f = est(h, 'fuite', 'province');
      return `In Lille the estimator applies national prices: there is no public measure of a gap specific to the Lille area for plumbing. Unblocking a sink, basin or shower typically costs ${h.rng(e.bas, e.haut)} by day and ${h.rng(n.bas, n.haut)} in the evening, at night or at the weekend; a visible leak repair, ${h.rng(f.bas, f.haut)} by day. Two local features muddy the comparison. The first is the housing: rows of brick houses, courtyard cottages (maisons de courée) sharing one yard, and cellars where the water supply and sometimes the drains come in, with pipes that have seen several owners and plenty of DIY. The second is the border: searching for a price online brings up Belgian guides showing amounts before Belgian VAT. They do not apply to a call-out in France: always compare a total including VAT.`;
    },
    faqs: (h) => {
      const c = est(h, 'canalisation', 'province', 'hors');
      return [
        { q: 'Water is rising in the cellar of my Lille house: is it a plumbing job?', a: 'First see where it comes from. If it rises from a floor drain or inspection chamber, the pipe to the street may be clogged: that is an unblocking job. If it seeps through the walls after heavy rain, it is damp or infiltration, not plumbing. Switch off the cellar’s electricity if water nears the sockets.' },
        { q: 'Do Belgian plumber prices apply in Lille?', a: 'No. Belgian guides often show amounts before VAT, with a different VAT rate and practices. A plumber working in Lille must give you a quote in euros, total including VAT, under French rules: that total is what to compare with our ranges.' },
        { q: 'What does a blocked drain cost on a Saturday night in Lille?', a: `Based on published prices, ${h.rng(c.bas, c.haut)} in the evening, at night or at the weekend, surcharge included. Above ${h.eur(c.alerte)} in that time slot no guide supports it: ask for a written breakdown before work starts. Pay by card or cheque rather than cash: a record of the payment protects you later.` },
      ];
    },
    body: (h) => {
      const w = est(h, 'wc', 'province'), g = est(h, 'groupe_securite', 'province'), d = h.M.deplacement('province');
      return `<h2>Plumber prices in Lille by problem</h2>
${grilleVille(h, 'Lille', 'province')}
<h2>Courtyard cottages and terraced houses</h2>
<p>In Fives, Wazemmes or Moulins, many former workers’ houses share a courtyard and sometimes part of the drains. If your blocked toilet coincides with your neighbour’s, the blockage is in the shared section: talk to them before paying ${h.rng(w.bas, w.haut)} by day for unblocking on your own. To know who owes what, ask the landlord or social housing provider for the courtyard’s drain plan.</p>
<h2>The water heater in the cellar</h2>
<p>The hot-water tank often sits in the cellar, out of sight. A leaking safety valve can drip there for weeks unnoticed, and the damp wears the fittings. Go down now and then: a steady trickle under the tank justifies replacing the valve unit, published at ${h.rng(g.bas, g.haut)} by day, part and call-out included.</p>
<h2>Numbers found online</h2>
<p>As in any big city, the top results for a plumber in Lille are often platforms subcontracting to tradespeople from far away. The ${h.src('dgccrfArnaques', 'French fraud authority')} describes the pattern: a low teaser price, then extras on the bill. Ask for the firm’s name, address and the total before anyone sets off.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<p>Our ranges are estimates drawn from published prices, including ${h.src('mesdepanneursWc', 'MesDépanneurs')} for unblocking; when the call-out is billed separately, ${h.src('habitatpresto', 'Habitatpresto')} puts it at ${h.rng(d.min, d.max)} outside the Paris region.</p>
<p>A dispute can be reported on ${h.src('signalConso', 'SignalConso')}, which passes it to the Nord consumer protection office.</p>
</details>`;
    },
  },
});
