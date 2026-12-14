import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ f: h.M.estimer('fuite'), w: h.M.estimer('wc'), d: h.M.deplacement('province') });

export default defineGuide({
  id: 'devis-plombier',
  group: 'droits',
  order: 2,
  tool: 'devis',
  outil: {},
  related: ['arnaque-plombier', 'plombier-urgence', 'fuite-eau', 'assurance-plombier'],
  sources: ['arrete2017', 'dgccrfFiche', 'incDevis', 'mesdepanneurs'],
  fr: {
    slug: 'devis-plombier-mentions',
    nav: 'Vérifier le devis (7 points)',
    card: 'Les 7 points à cocher sur le devis du plombier avant qu’il commence.',
    title: 'Devis plombier 2026 : les 7 points à vérifier avant travaux',
    description: 'Devis plombier obligatoire dès le premier euro depuis 2017 : les 7 mentions à vérifier avant le dépannage, le paiement le jour même, et que faire sans devis.',
    h1: 'Devis du plombier : les 7 points à vérifier',
    intro: 'Le plombier est chez vous ? Cochez ce qui est écrit sur son devis avant qu’il commence.',
    resume: (h) => `Depuis le 1er avril 2017, un plombier appelé pour un dépannage, une réparation ou un entretien doit faire deux choses avant de commencer. D’abord, annoncer ses prix : taux horaire ou forfait, frais de déplacement, majorations du soir ou du week-end. Ensuite, remettre un devis écrit et détaillé, quel que soit le montant. Le seuil de 150 euros, en dessous duquel le devis n’était pas dû, a disparu avec l’arrêté du 24 janvier 2017 : certains guides de prix l’écrivent encore, à tort. Le devis porte au moins ${h.num(h.P.devis.mentions.length)} mentions, que l’outil ci-dessus fait cocher une à une. Une fois signé, il fixe le prix des deux côtés : le plombier ne peut facturer davantage sans un nouvel accord écrit, sauf imprévu qu’il doit vous montrer et faire accepter avant de continuer. Sans devis, vous pouvez refuser l’intervention, et le professionnel s’expose à une amende administrative.`,
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Le devis d’un plombier pour une petite réparation est-il obligatoire ?', a: `Oui, même pour un joint. Depuis l’arrêté du 24 janvier 2017, le devis écrit est dû avant tout dépannage de plomberie, quel que soit le montant. Pour une fuite visible, en journée, le prix habituel va de ${h.rng(e.f.bas, e.f.haut)} : le devis doit le montrer avant que le plombier ouvre sa caisse.` },
        { q: 'Le plombier peut-il faire payer son devis ?', a: 'Oui, s’il le dit avant de l’établir : le caractère gratuit ou payant fait partie des mentions obligatoires. Un devis facturé sans avoir été annoncé se conteste. Payez par carte ou par chèque plutôt qu’en liquide : la trace du paiement vous protège ensuite.' },
        { q: 'Peut-on se rétracter après avoir signé le devis d’un plombier en urgence ?', a: 'Non. Le Code de la consommation (article L221-28) exclut le délai de rétractation de quatorze jours pour les travaux d’entretien ou de réparation réalisés en urgence à votre domicile et demandés par vous. Ce qui n’est pas urgent, un mitigeur de confort proposé en plus par exemple, reste soumis aux règles ordinaires.' },
        { q: 'Quand faut-il payer le plombier après le dépannage ?', a: 'À la fin de l’intervention, le jour même : c’est normal pour une réparation urgente que vous avez demandée. Payez le montant du devis, pas plus, par carte ou chèque, et gardez le devis et la facture. En cas de doute sur la somme, la répression des fraudes conseille de comparer avec un second professionnel.' },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Trois lignes à regarder en premier</h2>
<ol>
<li><strong>Le prix total, taxes comprises.</strong> Sans lui, ne signez pas.</li>
<li><strong>Le détail</strong> : main-d’œuvre, déplacement et chaque pièce, séparés. « Débouchage, 390 euros » en une ligne ne se compare pas et ne se conteste pas.</li>
<li><strong>Le déplacement</strong>, s’il est facturé à part. Hors Paris et sa région, il représente souvent ${h.rng(e.d.min, e.d.max)}.</li>
</ol>
<p>Pour des WC bouchés en journée, le prix habituel va de ${h.rng(e.w.bas, e.w.haut)} : un devis très au-dessus doit dire pourquoi.</p>
<h2>Le plombier refuse de faire un devis ?</h2>
<p>Ne le laissez pas commencer. Notez son nom, le numéro appelé et l’heure, et appelez quelqu’un d’autre. S’il a déjà commencé sans devis : payez par carte ou chèque, gardez la facture, et voyez ${h.a('arnaque-plombier', 'les recours en cas d’arnaque')}.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>Ce que dit l’arrêté de 2017</h2>
<p>L’${h.src('arrete2017', 'arrêté du 24 janvier 2017')} vise les prestations de dépannage, de réparation et d’entretien dans le bâtiment et l’équipement de la maison : plomberie, serrurerie, chauffage, électricité. Il oblige à afficher les prix (taux horaire, forfaits, déplacement) dans le local, sur le site et dans les publicités, à les annoncer avant de se déplacer, et à remettre un devis détaillé avant l’intervention. La ${h.src('dgccrfFiche', 'fiche du service de l’État contre les fraudes')} et la page de l’${h.src('incDevis', 'Institut national de la consommation (INC)')} résument les mentions.</p>
<h2>Le paiement et la rétractation</h2>
<p>Pour un contrat conclu chez vous, la règle générale interdit d’encaisser avant sept jours et laisse quatorze jours pour se rétracter. Les réparations urgentes que vous avez vous-même demandées à domicile font exception (articles L221-10 et L221-28 du Code de la consommation) : on paie le jour même, sans rétractation. L’exception s’arrête à ce que l’urgence exige.</p>
<h2>Une erreur fréquente dans les guides de prix</h2>
<p>Certains guides, comme une page de ${h.src('mesdepanneurs')}, écrivent encore que le devis n’est obligatoire qu’au-delà de 150 euros. C’était la règle avant 2017. Elle ne vaut plus pour le dépannage : le devis est dû dès le premier euro.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-quote-checklist',
    nav: 'Check the quote (7 points)',
    card: 'The 7 points to tick on the plumber’s quote before work starts.',
    title: 'Plumber quote in France 2026: 7 points to check first',
    description: 'A written plumber quote is compulsory in France from the first euro: the 7 items to check before the call-out, paying the same day, and what to do without one.',
    h1: 'The plumber’s quote in France: 7 points to check',
    intro: 'Is the plumber at your home? Tick what is written on their quote before they start.',
    resume: (h) => `Since 1 April 2017, a plumber called out in France for an emergency, a repair or maintenance must do two things before starting. First, state their prices: hourly rate or flat fee, call-out charge, evening or weekend surcharges. Second, hand over a detailed written quote, whatever the amount. The 150 euro threshold, below which no quote was needed, was scrapped by the order of 24 January 2017: some price guides still mention it, wrongly. The quote carries at least ${h.num(h.P.devis.mentions.length)} items, which the tool above lets you tick one by one. Once signed, it fixes the price for both sides: the plumber cannot charge more without a new written agreement, unless something unforeseen comes up that they must show you and have you accept before carrying on. With no quote you can refuse the job, and the business risks an administrative fine.`,
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Is a plumber’s quote compulsory for a small repair in France?', a: `Yes, even for a washer. Since the order of 24 January 2017, a written quote is due before any plumbing call-out, whatever the amount. For a visible leak by day, the usual price is ${h.rng(e.f.bas, e.f.haut)}: the quote must show it before the plumber opens the toolbox.` },
        { q: 'Can the plumber charge for the quote?', a: 'Yes, if they say so before drawing it up: whether it is free or charged is one of the required items. A quote billed without being announced can be disputed. Also note the company name and its SIRET number: you will need them if a dispute follows.' },
        { q: 'Can I cancel after signing an emergency plumber’s quote?', a: 'No. The French Consumer Code (article L221-28) excludes the fourteen-day cooling-off period for urgent maintenance or repair work done at your home at your request. Anything not urgent, a comfort mixer tap offered on top for instance, stays under the ordinary rules.' },
        { q: 'When do I pay the plumber after the call-out?', a: 'At the end of the job, the same day: that is normal for an urgent repair you asked for. Pay the amount on the quote, no more, by card or cheque, and keep the quote and the invoice. Pay by card or cheque rather than cash: a record of the payment protects you later.' },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Three lines to look at first</h2>
<ol>
<li><strong>The total price, VAT included.</strong> Without it, do not sign.</li>
<li><strong>The breakdown</strong>: labour, call-out and each part, listed separately. “Unblocking, 390 euros” on one line can be neither compared nor disputed.</li>
<li><strong>The call-out charge</strong>, if billed separately. Outside the Paris region it is often ${h.rng(e.d.min, e.d.max)}.</li>
</ol>
<p>For a blocked toilet by day, the usual price is ${h.rng(e.w.bas, e.w.haut)}: a quote far above must say why.</p>
<h2>The plumber refuses to give a quote?</h2>
<p>Do not let them start. Note their name, the number you called and the time, and call someone else. If they have already started without a quote: pay by card or cheque, keep the invoice, and see ${h.a('arnaque-plombier', 'the remedies for scams')}.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>What the 2017 order says</h2>
<p>The ${h.src('arrete2017', 'order of 24 January 2017')} covers call-out, repair and maintenance work in buildings and home equipment: plumbing, locksmithing, heating, electrics. It requires prices (hourly rate, flat fees, call-out) to be displayed on the premises, the website and adverts, stated before travelling, and a detailed quote handed over before the job. The ${h.src('dgccrfFiche', 'French anti-fraud office guidance')} and the ${h.src('incDevis', 'French National Consumer Institute (INC)')} sum up the items.</p>
<h2>Payment and cooling-off</h2>
<p>For a contract signed at home, the general rule bans taking payment for seven days and allows fourteen days to cancel. Urgent repairs you asked for at home are the exception (articles L221-10 and L221-28 of the Consumer Code): you pay the same day, with no cooling-off. The exception stops at what the emergency requires.</p>
<h2>A common mistake in price guides</h2>
<p>Some guides, such as a page by ${h.src('mesdepanneurs')}, still say a quote is only compulsory above 150 euros. That was the rule before 2017. It no longer applies to call-outs: the quote is due from the first euro.</p>
</details>`;
    },
  },
});
