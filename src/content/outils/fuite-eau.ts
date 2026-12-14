import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({
  j: h.M.estimer('fuite'), n: h.M.estimer('fuite', 'hors'), p: h.M.estimer('fuite', 'jour', 'idf'),
  ch: h.M.estimer('chasse'), r: h.M.estimer('recherche_fuite'), d: h.M.deplacement('province'), sup: h.M.supplementSoir('fuite'),
});

export default defineGuide({
  id: 'fuite-eau',
  group: 'pannes',
  order: 1,
  tool: 'prix',
  outil: { defaultIntervention: 'fuite' },
  related: ['recherche-fuite', 'assurance-plombier', 'plombier-urgence', 'devis-plombier'],
  sources: ['mesdepanneurs', 'habitatpresto', 'abctravaux', 'spReparations', 'arrete2017'],
  fr: {
    slug: 'fuite-eau-prix-plombier',
    nav: 'Ça fuit : prix d’une réparation',
    card: 'Fuite sous l’évier, d’un tuyau ou d’un raccord : le prix habituel et le montant à refuser.',
    title: 'Fuite d’eau : prix d’un plombier en 2026, jour et nuit',
    description: 'Fuite d’eau sous l’évier, sur un tuyau ou un raccord : prix habituel d’un plombier en 2026, de jour comme le soir, montant à refuser et gestes avant l’appel.',
    h1: 'Fuite d’eau : le prix d’un plombier en 2026',
    intro: (h) => { const e = ex(h); return `Ça fuit sous l’évier, sur un tuyau ou au pied des WC ? En journée, une réparation coûte en général ${h.rng(e.j.bas, e.j.haut)}. Coupez l’eau d’abord.`; },
    resume: (h) => {
      const e = ex(h);
      return `Une fuite visible, celle qu’on voit goutter sous un évier, sur un raccord ou au pied des WC, se répare le plus souvent en une visite : un joint, un raccord ou un flexible changé. D’après les guides de prix que nous relevons, la réparation coûte en général ${h.rng(e.j.bas, e.j.haut)} en journée, en semaine, prix total taxes et déplacement compris, hors Paris et sa région. Le soir, la nuit ou le week-end, comptez ${h.rng(e.n.bas, e.n.haut)}. À Paris et dans sa région, en journée, ${h.rng(e.p.bas, e.p.haut)}. Au-delà de ${h.eur(e.j.alerte)} en journée, ou de ${h.eur(e.n.alerte)} le soir, la nuit ou le week-end, aucun prix publié ne le justifie : demandez le détail par écrit ou refusez. Une fuite qu’on ne voit pas, révélée par une tache ou un compteur qui tourne, est un autre travail, plus cher : la recherche de fuite. Dans tous les cas, le plombier doit annoncer son prix et remettre un devis écrit avant de commencer.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Combien coûte un plombier pour une fuite sous l’évier ?', a: `En journée, en semaine, le prix habituel va de ${h.rng(e.j.bas, e.j.haut)}, taxes et déplacement compris, quand il suffit de changer un joint, un raccord ou un flexible. Le soir, la nuit ou le week-end, comptez ${h.rng(e.n.bas, e.n.haut)}. Si le plombier annonce le remplacement de tout le siphon ou du mitigeur, demandez le prix de la pièce séparé sur le devis.` },
        { q: 'Une fuite d’eau peut-elle attendre le lendemain pour faire venir le plombier ?', a: `Souvent oui, une fois l’eau coupée. Le petit robinet sous l’évier ou derrière les WC suffit, sinon le robinet général près du compteur. Une fuite coupée ne fait plus de dégâts : attendre le matin évite le tarif du soir, soit environ ${h.eur(e.sup)} de plus en moyenne pour cette réparation.` },
        { q: 'Qui paie la réparation d’une fuite quand on est locataire ?', a: 'Le remplacement des joints et des colliers fait partie de l’entretien courant, donc du locataire. Une fuite due à un tuyau usé par le temps relève du propriétaire. Prévenez-le par écrit avant de faire réparer, photo à l’appui. Dans le doute, demandez le détail par écrit avant qu’il commence, et gardez bien la facture.' },
        { q: 'Faut-il déclarer une petite fuite d’eau à son assurance ?', a: 'Seulement si l’eau a abîmé quelque chose : plafond du voisin, parquet, meuble. L’assurance couvre les dégâts causés par l’eau, pas la réparation du joint ou du tuyau qui fuyait. La déclaration se fait dans les cinq jours ouvrés. Notez aussi le nom de l’entreprise et son numéro SIRET : ils servent si un litige suit.' },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Avant d’appeler : coupez l’eau</h2>
<p>Le robinet d’arrêt le plus proche est sous l’évier ou derrière les WC : tournez-le dans le sens des aiguilles d’une montre. S’il n’y en a pas, ou s’il ne ferme plus, coupez le robinet général, souvent près du compteur, dans un placard technique ou dans la cave. Épongez, placez une bassine, prenez une photo de la fuite : elle servira pour le devis, et pour l’assurance si l’eau a coulé chez un voisin.</p>
<h2>Ce que le plombier fait, et ce qu’il ne devrait pas vous vendre</h2>
<p>Une fuite sur un raccord se règle en resserrant ou en changeant un joint ; une fuite sur un flexible, en changeant le flexible ; une fuite au pied des WC, en remplaçant le joint de la pipe d’évacuation. Ce sont des pièces de quelques euros. Méfiez-vous si on vous annonce d’emblée un mitigeur neuf, un siphon complet ou une réfection de tuyauterie : demandez ce qui est cassé, et que chaque pièce figure avec son prix sur le ${h.a('devis-plombier', 'devis écrit')}. Une chasse d’eau qui coule sans arrêt n’est pas une fuite à proprement parler : sa réparation coûte en général ${h.rng(e.ch.bas, e.ch.haut)} en journée.</p>
<h2>Fuite visible ou fuite cachée ?</h2>
<p>Si vous voyez l’eau sortir, c’est une réparation simple. Si vous ne voyez qu’une tache au plafond, un mur humide ou un compteur qui tourne robinets fermés, il faut d’abord trouver la fuite : c’est la ${h.a('recherche-fuite', 'recherche de fuite')}, en général ${h.rng(e.r.bas, e.r.haut)} en journée, souvent remboursée par l’assurance habitation.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>D’où vient ce prix</h2>
<p>Aucun barème officiel ne fixe le prix d’un plombier : les tarifs sont libres. Notre fourchette est le milieu des prix publiés par trois guides : ${h.src('mesdepanneurs')}, ${h.src('habitatpresto')} et ${h.src('abctravaux')}. Les deux premiers donnent une fourchette basse de 100 euros, Habitatpresto monte jusqu’à 450 euros pour une réparation plus lourde. Le montant à refuser part du prix publié le plus haut, plus 10 %. Le soir, la nuit et le week-end, nous ajoutons la même majoration au prix et au seuil. Le déplacement est compris : quand il est facturé à part, il représente souvent ${h.rng(e.d.min, e.d.max)} hors Paris et sa région.</p>
<h2>Locataire ou propriétaire</h2>
<p>D’après ${h.src('spReparations', 'Service-public.fr')}, le locataire doit remplacer les joints et les colliers des canalisations et entretenir la robinetterie. En revanche, si la vétusté des canalisations provoque la fuite, le locataire prévient le propriétaire, à qui reviennent les réparations. La page ${h.a('assurance-plombier', 'qui paie le plombier')} détaille ce partage et ce que couvre l’assurance habitation.</p>
<h2>Le devis, même pour un joint</h2>
<p>L’${h.src('arrete2017', 'arrêté du 24 janvier 2017')} oblige le plombier à annoncer ses prix avant de se déplacer et à remettre un devis écrit avant tout dépannage, quel que soit le montant. Un plombier qui refuse de chiffrer avant d’ouvrir sa caisse à outils est un signal d’alerte.</p>
</details>`;
    },
  },
  en: {
    slug: 'water-leak-plumber-price',
    nav: 'Leak: repair price',
    card: 'Leak under the sink, on a pipe or a fitting: the usual price and the amount to refuse.',
    title: 'Water leak repair in France 2026: plumber price by hour',
    description: 'Water leak under the sink or on a pipe in France: the usual plumber price in 2026, by day and in the evening, the amount to refuse, what to do before calling.',
    h1: 'Water leak in France: what a plumber costs in 2026',
    intro: (h) => { const e = ex(h); return `Leak under the sink, on a pipe or at the toilet base? By day, a repair usually costs ${h.rng(e.j.bas, e.j.haut)}. Turn the water off first.`; },
    resume: (h) => {
      const e = ex(h);
      return `A visible leak, the kind you can see dripping under a sink, from a fitting or at the base of the toilet, is usually fixed in one visit: a washer, a fitting or a flexible hose replaced. According to the French price guides we track, the repair usually costs ${h.rng(e.j.bas, e.j.haut)} by day on a weekday, total price including VAT and call-out, outside the Paris region. In the evening, at night or at weekends, expect ${h.rng(e.n.bas, e.n.haut)}. In Paris and its region, by day, ${h.rng(e.p.bas, e.p.haut)}. Above ${h.eur(e.j.alerte)} by day, or ${h.eur(e.n.alerte)} in the evening, at night or at weekends, no published price justifies it: ask for a written breakdown or say no. A leak you cannot see, given away by a stain or a meter that keeps turning, is a different and dearer job: leak detection. Either way, the plumber must state the price and hand over a written quote before starting.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'How much does a plumber charge for a leak under the sink in France?', a: `By day on a weekday, the usual price is ${h.rng(e.j.bas, e.j.haut)}, VAT and call-out included, when a washer, fitting or hose needs replacing. In the evening, at night or at weekends, expect ${h.rng(e.n.bas, e.n.haut)}. If the plumber wants to replace the whole trap or the mixer tap, ask for the part priced separately on the quote.` },
        { q: 'Can a water leak wait until the next day for the plumber?', a: `Often yes, once the water is off. The small valve under the sink or behind the toilet is enough, otherwise the main stopcock near the meter. A leak that is turned off does no more damage: waiting until morning avoids the evening rate, about ${h.eur(e.sup)} more on average for this repair.` },
        { q: 'Who pays for a leak repair when renting in France?', a: 'Replacing washers and pipe clamps is routine upkeep, so the tenant pays. A leak caused by a pipe worn out with age is the landlord’s cost. Tell the landlord in writing before having it repaired, with a photo. Pay by card or cheque rather than cash: a record of the payment protects you later.' },
        { q: 'Should a small water leak be reported to the home insurer?', a: 'Only if the water damaged something: the neighbour’s ceiling, flooring, furniture. Insurance covers the damage done by the water, not the repair of the washer or pipe that leaked. The claim must be made within five working days. If the amount worries you, France’s consumer watchdog advises comparing with a second professional.' },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Before calling: turn the water off</h2>
<p>The nearest stop valve is under the sink or behind the toilet: turn it clockwise. If there is none, or it no longer closes, shut the main stopcock, often near the meter, in a utility cupboard or the cellar. Mop up, put a bowl underneath, take a photo of the leak: it helps with the quote, and with the insurer if water reached a neighbour.</p>
<h2>What the plumber does, and what they should not sell you</h2>
<p>A leaking fitting is fixed by tightening it or changing a washer; a leaking hose, by changing the hose; a leak at the toilet base, by replacing the seal on the waste pipe. These are parts worth a few euros. Be wary if you are told straight away you need a new mixer tap, a whole trap or new pipework: ask what is broken, and have each part listed with its price on the ${h.a('devis-plombier', 'written quote')}. A toilet that keeps running is not strictly a leak: fixing it usually costs ${h.rng(e.ch.bas, e.ch.haut)} by day.</p>
<h2>Water leak repair: visible or hidden leak?</h2>
<p>If you can see water coming out, it is a simple repair. If all you see is a ceiling stain, a damp wall or a meter turning with every tap closed, the leak must be found first: that is ${h.a('recherche-fuite', 'leak detection')}, usually ${h.rng(e.r.bas, e.r.haut)} by day, often refunded by home insurance.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Where this price comes from</h2>
<p>No official scale sets plumber prices in France: rates are free. Our range is the middle of the prices published by three guides: ${h.src('mesdepanneurs')}, ${h.src('habitatpresto')} and ${h.src('abctravaux')}. Two give a low end of 100 euros; Habitatpresto goes up to 450 euros for a heavier repair. The amount to refuse starts from the highest published price plus 10%. In the evening, at night and at weekends, we add the same surcharge to the price and the threshold. The call-out is included: when charged separately, it is often ${h.rng(e.d.min, e.d.max)} outside the Paris region.</p>
<h2>Tenant or landlord</h2>
<p>According to ${h.src('spReparations', 'Service-public.fr')}, the French government information site, the tenant must replace pipe washers and clamps and look after the taps. But if worn-out pipes cause the leak, the tenant tells the landlord, who pays for the repair. The page on ${h.a('assurance-plombier', 'who pays the plumber')} explains the split and what home insurance covers.</p>
<h2>A quote, even for a washer</h2>
<p>The ${h.src('arrete2017', 'order of 24 January 2017')} requires the plumber to state prices before travelling and to hand over a written quote before any call-out, whatever the amount. A plumber who will not give a price before opening the toolbox is a warning sign.</p>
</details>`;
    },
  },
});
