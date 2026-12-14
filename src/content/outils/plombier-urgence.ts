import { defineGuide, type Helpers } from '../../lib/guide-types';
import { lignes, cellule, reglePlafond } from '../../lib/ville';
import type { InterventionId } from '../../lib/engine/prix';

const IDS: InterventionId[] = ['fuite', 'wc', 'evier', 'canalisation', 'eau_chaude', 'groupe_securite', 'chasse'];
const ex = (h: Helpers) => ({
  fj: h.M.estimer('fuite'), fn: h.M.estimer('fuite', 'hors'), wj: h.M.estimer('wc'), wn: h.M.estimer('wc', 'hors'),
  wni: h.M.estimer('wc', 'hors', 'idf'), sup: h.M.supplementSoir('fuite'), supw: h.M.supplementSoir('wc'),
});

export default defineGuide({
  id: 'plombier-urgence',
  group: 'pannes',
  order: 0,
  tool: 'prix',
  outil: { defaultHoraire: 'hors' },
  related: ['fuite-eau', 'wc-bouches', 'arnaque-plombier', 'devis-plombier'],
  sources: ['habitatpresto', 'mesdepanneurs', 'abctravaux', 'dgccrfFiche'],
  fr: {
    slug: 'plombier-urgence-nuit-week-end',
    nav: 'Urgence : soir, nuit, week-end',
    card: 'Le prix d’un plombier le soir, la nuit, le week-end ou un jour férié, et ce qui peut attendre.',
    title: 'Plombier urgence 2026 : prix le soir, la nuit, le week-end',
    description: 'Plombier en urgence le soir, la nuit, le week-end ou un jour férié : prix 2026 par problème, majoration, montant à refuser et ce qui peut attendre lundi.',
    h1: 'Plombier en urgence : le prix le soir, la nuit et le week-end',
    intro: (h) => { const e = ex(h); return `Plombier en urgence le soir, la nuit ou le week-end : une fuite réparée coûte en général ${h.rng(e.fn.bas, e.fn.haut)}. Beaucoup de pannes peuvent attendre le matin.`; },
    resume: (h) => {
      const e = ex(h);
      return `Le soir, la nuit, le week-end et les jours fériés, les plombiers majorent leurs prix. Les guides publient des écarts très larges, de +20 % à +100 % ou plus selon l’entreprise et l’heure. Nous retenons une majoration courante de ${h.pct(h.P.horaires.majoration_courante, 0)}, appliquée au prix habituel comme au montant à refuser. Pour une fuite visible, cela donne ${h.rng(e.fn.bas, e.fn.haut)} le soir, la nuit ou le week-end, contre ${h.rng(e.fj.bas, e.fj.haut)} en journée, soit environ ${h.eur(e.sup)} de plus. Pour des WC bouchés, ${h.rng(e.wn.bas, e.wn.haut)} le soir, la nuit ou le week-end. Au-delà de ${h.eur(e.fn.alerte)} pour une fuite, ou de ${h.eur(e.wn.alerte)} pour des WC, le soir, la nuit ou le week-end, aucun prix publié ne le justifie. Le vrai réflexe d’urgence est ailleurs : couper l’eau. Une fuite coupée ne fait plus de dégâts, et la réparation peut souvent attendre le tarif de jour. Le devis écrit reste obligatoire à toute heure.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Qu’est-ce qui justifie d’appeler un plombier en urgence la nuit ?', a: 'Une fuite qu’on ne parvient pas à couper, de l’eau qui touche l’électricité, des eaux usées qui débordent, les seules toilettes du logement bouchées. Une chasse d’eau qui coule, un robinet qui goutte ou plus d’eau chaude peuvent presque toujours attendre le lendemain.' },
        { q: 'Un plombier d’urgence peut-il facturer un forfait de déplacement de nuit ?', a: 'Oui, s’il l’annonce avant de se déplacer et l’écrit sur le devis : les prix sont libres, mais ils doivent être connus avant l’intervention. Un « forfait urgence » découvert sur la facture, jamais annoncé, se conteste. Payez par carte ou par chèque plutôt qu’en liquide : la trace du paiement vous protège ensuite.' },
        { q: 'Le dimanche, le tarif d’un plombier d’urgence est-il le même qu’un soir de semaine ?', a: `Les entreprises font souvent la différence ; nous ne la faisons pas, faute de prix publiés distincts et fiables. Notre fourchette du soir, de la nuit et du week-end vaut pour tous ces moments. À Paris et dans sa région, des WC bouchés coûtent en général ${h.rng(e.wni.bas, e.wni.haut)} le soir, la nuit ou le week-end.` },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Les prix le soir, la nuit et le week-end</h2>
${h.table(['Votre problème', 'En journée (semaine)', 'Soir, nuit, week-end'], lignes(h, IDS, (id) => [cellule(h, h.M.estimer(id, 'jour', 'province')), cellule(h, h.M.estimer(id, 'hors', 'province'))]), 'Plombier hors Paris et sa région, prix total taxes et déplacement compris, estimation 2026', ['l', 'r', 'r'])}
${reglePlafond(h)}
<h2>Ce qui peut attendre lundi</h2>
<ul>
<li><strong>Une fuite</strong>, une fois l’eau coupée au robinet d’arrêt. La réparation de jour coûte environ ${h.eur(e.sup)} de moins.</li>
<li><strong>La chasse d’eau qui coule</strong> : fermez le robinet derrière les WC.</li>
<li><strong>Plus d’eau chaude</strong>, sans fuite.</li>
<li><strong>Des WC bouchés</strong> s’il y en a d’autres : la différence de prix est d’environ ${h.eur(e.supw)}.</li>
</ul>
<p>Si vous appelez quand même, demandez au téléphone le prix total, majoration comprise, puis un ${h.a('devis-plombier', 'devis écrit')} sur place.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>D’où vient la majoration</h2>
<p>${h.src('habitatpresto')} publie +20 à +50 % le week-end, les jours fériés et la nuit ; ${h.src('mesdepanneurs')} +20 à +100 % selon les entreprises ; ${h.src('abctravaux')} +50 % en moyenne le soir et +100 % en moyenne la nuit et le week-end. Ces guides l’appliquent au taux horaire ; nous l’appliquons au prix entier, ce qui donne un seuil plutôt large. Aucun texte ne plafonne ces majorations : seule l’obligation d’annoncer les prix avant l’intervention protège le client, comme le rappelle la ${h.src('dgccrfFiche', 'fiche du service de l’État contre les fraudes')}.</p>
<h2>Les numéros d’urgence en tête des recherches</h2>
<p>La nuit, les premiers résultats d’un moteur de recherche sont souvent des annonces de plateformes nationales qui sous-traitent. Préférez une fiche avec une adresse réelle et des avis, ou l’assistance de votre assurance habitation, et voyez les signes d’une ${h.a('arnaque-plombier', 'arnaque au plombier')}.</p>
</details>`;
    },
  },
  en: {
    slug: 'emergency-plumber-night-weekend',
    nav: 'Emergency: evening, night, weekend',
    card: 'What a plumber costs in the evening, at night, at weekends or on bank holidays, and what can wait.',
    title: 'Emergency plumber in France 2026: night and weekend price',
    description: 'Emergency plumber in France in the evening, at night, at weekends or bank holidays: 2026 prices by problem, the surcharge, the amount to refuse, what can wait.',
    h1: 'Emergency plumber in France: evening, night and weekend prices',
    intro: (h) => { const e = ex(h); return `Emergency plumber in the evening, at night or at weekends: a leak repair usually costs ${h.rng(e.fn.bas, e.fn.haut)}. Many faults can wait until morning.`; },
    resume: (h) => {
      const e = ex(h);
      return `In the evening, at night, at weekends and on bank holidays, French plumbers charge more. Guides publish very wide surcharges, from +20% to +100% or more depending on the firm and the hour. We use a typical surcharge of ${h.pct(h.P.horaires.majoration_courante, 0)}, applied to the usual price and to the amount to refuse. For a visible leak, that gives ${h.rng(e.fn.bas, e.fn.haut)} in the evening, at night or at weekends, against ${h.rng(e.fj.bas, e.fj.haut)} by day, about ${h.eur(e.sup)} more. For a blocked toilet, ${h.rng(e.wn.bas, e.wn.haut)} in the evening, at night or at weekends. Above ${h.eur(e.fn.alerte)} for a leak, or ${h.eur(e.wn.alerte)} for a toilet, in the evening, at night or at weekends, no published price justifies it. The real emergency reflex is elsewhere: turn the water off. A leak that is shut off does no more damage, and the repair can often wait for the daytime rate. A written quote is compulsory at any hour.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'What justifies calling an emergency plumber at night?', a: 'A leak you cannot shut off, water reaching electrics, waste water overflowing, the home’s only toilet blocked. A running cistern, a dripping tap or no hot water can almost always wait until the next day. Pay by card or cheque rather than cash: a record of the payment protects you later.' },
        { q: 'Can an emergency plumber charge a night call-out fee?', a: 'Yes, if they say so before travelling and write it on the quote: prices are free in France, but they must be known before the job. An “emergency fee” first seen on the bill, never announced, can be disputed. If the amount worries you, France’s consumer watchdog advises comparing with a second professional.' },
        { q: 'Is an emergency plumber’s Sunday rate the same as a weekday evening?', a: `Firms often make a difference; we do not, for lack of separate, reliable published prices. Our evening, night and weekend range covers all those times. In Paris and its region, a blocked toilet usually costs ${h.rng(e.wni.bas, e.wni.haut)} in the evening, at night or at weekends.` },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Emergency plumber prices in the evening, at night and at weekends</h2>
${h.table(['Your problem', 'Daytime (weekday)', 'Evening, night, weekend'], lignes(h, IDS, (id) => [cellule(h, h.M.estimer(id, 'jour', 'province')), cellule(h, h.M.estimer(id, 'hors', 'province'))]), 'Plumber outside the Paris region, total price incl. VAT and call-out, 2026 estimate', ['l', 'r', 'r'])}
${reglePlafond(h)}
<h2>What can wait until Monday</h2>
<ul>
<li><strong>A leak</strong>, once the water is off at the stop valve. The daytime repair costs about ${h.eur(e.sup)} less.</li>
<li><strong>A running cistern</strong>: close the valve behind the toilet.</li>
<li><strong>No hot water</strong>, with no leak.</li>
<li><strong>A blocked toilet</strong> if there is another one: the price gap is about ${h.eur(e.supw)}.</li>
</ul>
<p>If you call anyway, ask on the phone for the total price, surcharge included, then a ${h.a('devis-plombier', 'written quote')} on site.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Where the surcharge comes from</h2>
<p>${h.src('habitatpresto')} publishes +20 to +50% at weekends, on bank holidays and at night; ${h.src('mesdepanneurs')} +20 to +100% depending on the firm; ${h.src('abctravaux')} +50% on average in the evening and +100% on average at night and at weekends. These guides apply it to the hourly rate; we apply it to the whole price, which gives a rather generous threshold. No rule caps these surcharges: only the duty to state prices before the job protects the customer, as the ${h.src('dgccrfFiche', 'French anti-fraud office guidance')} (the French consumer protection office) reminds.</p>
<h2>Emergency numbers at the top of search results</h2>
<p>At night, the first search results are often ads from national platforms that subcontract. Prefer a listing with a real address and reviews, or your home insurer’s assistance line, and see the signs of a ${h.a('arnaque-plombier', 'plumber scam')}.</p>
</details>`;
    },
  },
});
