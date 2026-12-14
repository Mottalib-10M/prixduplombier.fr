import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({
  j: h.M.estimer('recherche_fuite'), n: h.M.estimer('recherche_fuite', 'hors'), p: h.M.estimer('recherche_fuite', 'jour', 'idf'),
  f: h.M.estimer('fuite'),
});

export default defineGuide({
  id: 'recherche-fuite',
  group: 'pannes',
  order: 3,
  tool: 'prix',
  outil: { defaultIntervention: 'recherche_fuite' },
  related: ['fuite-eau', 'assurance-plombier', 'devis-plombier', 'arnaque-plombier'],
  sources: ['spDegatEaux', 'quechoisirIrsi', 'mesdepanneurs', 'abctravaux'],
  fr: {
    slug: 'recherche-de-fuite-prix',
    nav: 'Fuite cachée : recherche de fuite',
    card: 'Tache au plafond, compteur qui tourne : le prix d’une recherche de fuite et qui la rembourse.',
    title: 'Recherche de fuite : prix 2026 et remboursement assurance',
    description: 'Recherche de fuite cachée (tache au plafond, compteur qui tourne) : prix en 2026, montant à refuser de jour comme le soir, et remboursement par l’assurance.',
    h1: 'Recherche de fuite : le prix en 2026, et qui rembourse',
    intro: (h) => { const e = ex(h); return `Une tache au plafond, un compteur qui tourne robinets fermés ? Une recherche de fuite coûte en général ${h.rng(e.j.bas, e.j.haut)} en journée. Votre assurance la rembourse souvent.`; },
    resume: (h) => {
      const e = ex(h);
      return `Une fuite cachée se trouve avant de se réparer. Le spécialiste écoute les canalisations, injecte un gaz traceur, passe une caméra thermique ou mesure l’humidité des murs, sans casser : c’est la recherche de fuite non destructive. D’après les prix publiés, elle coûte en général ${h.rng(e.j.bas, e.j.haut)} en journée, en semaine, hors Paris et sa région, taxes et déplacement compris, et ${h.rng(e.n.bas, e.n.haut)} le soir, la nuit ou le week-end. Au-delà de ${h.eur(e.j.alerte)} en journée, demandez le détail par écrit. La bonne nouvelle : lorsqu’un dégât des eaux est constaté, l’accord entre assureurs prévoit que l’assureur de la personne qui a lancé la recherche en rembourse les frais, sous un plafond de ${h.num(h.P.assurance.irsi_plafond_ht)} euros hors taxes. Gardez la facture. La réparation du tuyau trouvé, elle, n’est pas couverte : c’est une fuite à réparer, en général ${h.rng(e.f.bas, e.f.haut)} en journée.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Comment savoir s’il y a une fuite cachée avant de payer une recherche de fuite ?', a: 'Fermez tous les robinets, notez l’index du compteur d’eau, n’utilisez pas d’eau pendant deux heures, puis relisez-le. S’il a bougé, l’eau s’échappe quelque part. Une facture d’eau qui grimpe sans raison est un autre indice. Notez aussi le nom de l’entreprise et son numéro SIRET : ils servent si un litige suit.' },
        { q: 'L’assurance rembourse-t-elle la recherche de fuite ?', a: `Oui, quand la fuite a causé un dégât des eaux. Dans un logement, c’est l’assureur de l’occupant qui organise la recherche ; vous pouvez la lancer sans attendre son accord, puis lui envoyer la facture. Sous ${h.num(h.P.assurance.irsi_plafond_ht)} euros hors taxes, l’accord entre assureurs prévoit ce remboursement. Sans aucun dégât, l’assurance peut refuser.` },
        { q: 'Une recherche de fuite destructive est-elle plus chère ?', a: `Ouvrir un mur ou un sol coûte davantage, et il faut ensuite reboucher. Les frais de remise en état des dégâts causés par la recherche sont pris en charge par la convention entre assureurs. Exigez qu’on tente d’abord la méthode sans casse : en journée, elle coûte en général ${h.rng(e.j.bas, e.j.haut)}.` },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Les trois signes d’une fuite cachée</h2>
<ul>
<li>Une <strong>tache</strong> qui s’étend au plafond, en bas d’un mur ou autour d’une baignoire.</li>
<li>Un <strong>compteur qui tourne</strong> alors que tout est fermé.</li>
<li>Une <strong>facture d’eau</strong> anormalement élevée, ou une pression qui baisse.</li>
</ul>
<p>Avant d’appeler, prévenez votre assurance : la déclaration se fait dans les ${h.num(h.P.assurance.declaration_jours_ouvres)} jours ouvrés. Si la tache vient d’au-dessus, montez voir le voisin : la fuite est peut-être chez lui, et c’est alors à lui de faire la recherche.</p>
<h2>À Paris et dans sa région</h2>
<p>En journée, la recherche de fuite coûte en général ${h.rng(e.p.bas, e.p.haut)} ; refusez au-delà de ${h.eur(e.p.alerte)} en journée. Demandez au téléphone quelle méthode sera utilisée et si le rapport écrit est compris : l’assureur le demandera.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>Qui organise la recherche, qui paie</h2>
<p>Selon ${h.src('spDegatEaux', 'Service-public.fr')}, dans une maison, vous faites venir le professionnel, vous payez, puis l’assureur vous rembourse. En copropriété, c’est l’assureur de l’occupant du local sinistré qui organise la recherche ; pour une fuite dans les parties communes, c’est l’assureur de l’immeuble. Le constat amiable dégât des eaux n’est pas obligatoire mais accélère le dossier.</p>
<p>${h.src('quechoisirIrsi', 'Que Choisir')} résume l’accord entre assureurs, en vigueur depuis le 1er juin 2018 : les frais de recherche, destructive ou non, sont pris en charge par l’assureur de la personne qui l’a lancée, sous ${h.num(h.P.assurance.irsi_plafond_ht)} euros hors taxes, y compris la remise en état des dégâts causés par la recherche. Le coût de réparation de la cause de la fuite est exclu.</p>
<h2>D’où vient le prix</h2>
<p>Deux guides publient un prix : ${h.src('mesdepanneurs')} annonce 420 à 540 euros pour une recherche non destructive, ${h.src('abctravaux')} 150 à 400 euros. Les écarts sont grands : la méthode (gaz traceur, caméra thermique) et la taille du logement comptent beaucoup. Notre fourchette prend le milieu des deux. La page ${h.a('assurance-plombier', 'assurance et propriétaire')} détaille le reste du partage des frais.</p>
</details>`;
    },
  },
  en: {
    slug: 'leak-detection-price',
    nav: 'Hidden leak: leak detection',
    card: 'Ceiling stain, meter turning: the price of leak detection and who refunds it.',
    title: 'Leak detection in France 2026: price and insurance refund',
    description: 'Hidden water leak in France (ceiling stain, meter turning): the leak detection price in 2026, the amount to refuse by day and evening, and insurance refunds.',
    h1: 'Leak detection in France: the price, and who refunds it',
    intro: (h) => { const e = ex(h); return `A stain on the ceiling, a meter turning with every tap closed? Leak detection usually costs ${h.rng(e.j.bas, e.j.haut)} by day. Your insurer often refunds it.`; },
    resume: (h) => {
      const e = ex(h);
      return `A hidden leak has to be found before it can be fixed. The specialist listens to the pipes, injects a tracer gas, uses a thermal camera or measures the damp in the walls, without breaking anything: non-destructive leak detection. According to published French prices, it usually costs ${h.rng(e.j.bas, e.j.haut)} by day on a weekday outside the Paris region, VAT and call-out included, and ${h.rng(e.n.bas, e.n.haut)} in the evening, at night or at weekends. Above ${h.eur(e.j.alerte)} by day, ask for a written breakdown. The good news: once water damage is found, the insurers’ agreement provides that the insurer of whoever started the search refunds its cost, up to ${h.num(h.P.assurance.irsi_plafond_ht)} euros before VAT. Keep the invoice. Repairing the pipe that was found is not covered: it is a leak repair, usually ${h.rng(e.f.bas, e.f.haut)} by day.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'How can I tell there is a hidden leak before paying for leak detection?', a: 'Close every tap, note the water meter reading, use no water for two hours, then read it again. If it has moved, water is escaping somewhere. A water bill rising for no reason is another clue. If in doubt, ask for the breakdown in writing before work starts, and keep the invoice safe.' },
        { q: 'Does French home insurance refund leak detection?', a: `Yes, when the leak caused water damage. In a home, the occupant’s insurer organises the search; you may start it without waiting for approval, then send the invoice. Below ${h.num(h.P.assurance.irsi_plafond_ht)} euros before VAT, the insurers’ agreement provides for that refund. With no damage at all, the insurer may refuse.` },
        { q: 'Is destructive leak detection dearer?', a: `Opening a wall or floor costs more, and it then has to be made good. Repairing damage caused by the search itself is covered by the insurers’ agreement. Insist on the non-destructive method first: by day it usually costs ${h.rng(e.j.bas, e.j.haut)}.` },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Three signs of a hidden leak</h2>
<ul>
<li>A <strong>stain</strong> spreading on the ceiling, at the foot of a wall or around a bath.</li>
<li>A <strong>meter turning</strong> while everything is closed.</li>
<li>An unusually high <strong>water bill</strong>, or falling pressure.</li>
</ul>
<p>Before calling, tell your insurer: the claim must be made within ${h.num(h.P.assurance.declaration_jours_ouvres)} working days. If the stain comes from above, go and see the upstairs neighbour: the leak may be in their flat, and the search is then theirs to arrange.</p>
<h2>In Paris and its region</h2>
<p>By day, leak detection usually costs ${h.rng(e.p.bas, e.p.haut)}; refuse above ${h.eur(e.p.alerte)} by day. Ask on the phone which method will be used and whether the written report is included: the insurer will want it.</p>
<h2>After the leak is found</h2>
<p>The specialist marks the spot and writes a report. The repair itself is a separate job, often done by a plumber the same week; if the pipe is inside a wall or under a floor, the quote must include opening and closing it. Send the detection invoice and the report to your insurer, with photos of the damage.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Who organises the search, who pays</h2>
<p>According to ${h.src('spDegatEaux', 'Service-public.fr')}, in a house you call the professional, pay, then your insurer refunds you. In a block of flats, the insurer of the occupant of the damaged flat organises the search; for a leak in the common parts, it is the building’s insurer. The joint water-damage report (constat amiable) is not compulsory but speeds things up.</p>
<p>${h.src('quechoisirIrsi', 'Que Choisir')} sums up the insurers’ agreement, in force since 1 June 2018: search costs, destructive or not, are paid by the insurer of whoever started it, below ${h.num(h.P.assurance.irsi_plafond_ht)} euros before VAT, including repairs to damage caused by the search. The cost of fixing the cause of the leak is excluded.</p>
<h2>Where the leak detection price comes from</h2>
<p>Two guides publish a price: ${h.src('mesdepanneurs')} quotes 420 to 540 euros for non-destructive detection, ${h.src('abctravaux')} 150 to 400 euros. The gap is wide: the method (tracer gas, thermal camera) and the size of the home matter a lot. Our range takes the middle of both. The page on ${h.a('assurance-plombier', 'insurance and landlords')} covers the rest of the cost split.</p>
</details>`;
    },
  },
});
