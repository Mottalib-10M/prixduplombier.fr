import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({
  j: h.M.estimer('canalisation'), n: h.M.estimer('canalisation', 'hors'), p: h.M.estimer('canalisation', 'jour', 'idf'),
  hy: h.M.estimer('hydrocurage'), hyn: h.M.estimer('hydrocurage', 'hors'), ev: h.M.estimer('evier'), evn: h.M.estimer('evier', 'hors'),
});

export default defineGuide({
  id: 'debouchage-canalisation',
  group: 'bouchons',
  order: 2,
  tool: 'prix',
  outil: { defaultIntervention: 'canalisation' },
  related: ['wc-bouches', 'assurance-plombier', 'plombier-urgence', 'devis-plombier'],
  sources: ['mesdepanneursWc', 'habitatpresto', 'mesdepanneurs', 'abctravaux', 'spReparations'],
  fr: {
    slug: 'debouchage-canalisation-prix',
    nav: 'Évier ou canalisation bouchés',
    card: 'Évier, douche ou canalisation bouchés : furet, hydrocurage, colonne d’immeuble, les prix et qui paie.',
    title: 'Débouchage canalisation : prix 2026, évier et hydrocurage',
    description: 'Débouchage de canalisation, d’évier ou de douche : prix 2026 au furet ou à l’hydrocurage, de jour comme le soir, montant à refuser, et qui paie la colonne.',
    h1: 'Débouchage de canalisation : les prix en 2026',
    intro: (h) => { const e = ex(h); return `L’eau remonte ou s’évacue mal partout ? En journée, un débouchage au furet coûte en général ${h.rng(e.j.bas, e.j.haut)}. Un évier seul : ${h.rng(e.ev.bas, e.ev.haut)}.`; },
    resume: (h) => {
      const e = ex(h);
      return `Trois situations, trois prix. Un évier, un lavabo ou une douche qui s’écoule mal : le bouchon est presque toujours dans le siphon ou juste après, et le débouchage coûte en général ${h.rng(e.ev.bas, e.ev.haut)} en journée, en semaine, hors Paris et sa région. Une canalisation bouchée plus loin, quand l’eau remonte dans plusieurs appareils : le plombier passe un furet électrique, en général ${h.rng(e.j.bas, e.j.haut)} en journée. Si le furet ne suffit pas, l’hydrocurage, un jet d’eau à très haute pression, nettoie toute la canalisation d’une maison : ${h.rng(e.hy.bas, e.hy.haut)} en journée. Le soir, la nuit ou le week-end, comptez ${h.rng(e.n.bas, e.n.haut)} pour le furet et ${h.rng(e.hyn.bas, e.hyn.haut)} pour l’hydrocurage. Au-delà de ${h.eur(e.j.alerte)} pour un débouchage au furet en journée, demandez la raison par écrit. En immeuble, si la colonne commune est bouchée, c’est le syndic qui fait intervenir et la copropriété qui paie.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Comment déboucher un évier bouché avant d’appeler un plombier ?', a: 'Placez une bassine sous le siphon, le coude sous l’évier, dévissez-le à la main et videz-le : graisse, cheveux et restes s’y accumulent. Revissez en vérifiant le joint. Si l’eau ne passe toujours pas, le bouchon est plus loin et le furet devient utile.' },
        { q: 'Un hydrocurage de canalisation est-il vraiment nécessaire ?', a: `Pas pour un évier ou une douche isolés. Il se justifie quand le furet a échoué, quand une canalisation de maison se rebouche souvent, ou pour les racines et le tartre. Demandez au plombier de l’écrire sur le devis avec son prix, en général ${h.rng(e.hy.bas, e.hy.haut)} en journée, avant de commencer.` },
        { q: 'Qui paie le débouchage de la colonne commune d’un immeuble ?', a: `La copropriété : la colonne d’évacuation est une partie commune. Prévenez le syndic, qui fait intervenir l’entreprise. ${h.src('mesdepanneursWc', 'MesDépanneurs')} publie ${h.rng(h.P.references.colonne.min, h.P.references.colonne.max)} pour une colonne au camion hydrocureur, ${h.src('habitatpresto', 'Habitatpresto')} ${h.rng(h.P.references.colonne_hp.min, h.P.references.colonne_hp.max)} : ne payez pas cette facture vous-même sans l’accord du syndic.` },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Débouchage de canalisation : où est le bouchon ?</h2>
<ul>
<li><strong>Un seul appareil s’écoule mal</strong> (évier, lavabo, douche) : le bouchon est près de lui. Démontez le siphon. Si c’est un plombier, en journée : ${h.rng(e.ev.bas, e.ev.haut)} ; le soir, la nuit ou le week-end : ${h.rng(e.evn.bas, e.evn.haut)}.</li>
<li><strong>Plusieurs appareils remontent</strong>, ou les WC débordent quand la machine se vide : la canalisation commune du logement. Furet électrique : ${h.rng(e.j.bas, e.j.haut)} en journée.</li>
<li><strong>En immeuble, les voisins ont le même problème</strong> : c’est la colonne. Appelez le syndic, pas un plombier.</li>
</ul>
<p>En attendant, n’utilisez plus l’eau : ni machine, ni lave-vaisselle, ni douche. Les WC bouchés seuls ont leur page : ${h.a('wc-bouches', 'WC bouchés')}.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>D’où viennent ces prix</h2>
<p>Débouchage au furet ou à la machine : ${h.src('mesdepanneursWc')} publie 100 à 250 euros pour un débouchage mécanique, ${h.src('habitatpresto')} 100 à 180 euros pour une canalisation. Évier, lavabo ou douche : ${h.src('mesdepanneurs', 'MesDépanneurs')} 100 à 200 euros, Habitatpresto 100 à 250 euros, ${h.src('abctravaux')} 80 à 150 euros. Hydrocurage d’une maison individuelle : une seule source, MesDépanneurs, 275 à 400 euros ; avec une seule source, exigez surtout un devis détaillé. Pour chaque cas, notre fourchette est le milieu des prix bas et des prix hauts publiés ; le seuil à refuser part du plus haut, plus 10 %.</p>
<h2>Locataire ou propriétaire</h2>
<p>Selon ${h.src('spReparations', 'Service-public.fr')}, le locataire doit dégorger les canalisations d’eau de son logement : un évier bouché par l’usage est à sa charge. Une canalisation mal conçue, trop peu pentue ou abîmée par l’âge relève du propriétaire ; une colonne commune, de la copropriété. Voir ${h.a('assurance-plombier', 'qui paie le plombier')}.</p>
</details>`;
    },
  },
  en: {
    slug: 'blocked-drain-price',
    nav: 'Blocked sink or drain',
    card: 'Blocked sink, shower or drain: auger, jetting, building stack, the prices and who pays.',
    title: 'Blocked drain in France 2026: price to unblock and jetting',
    description: 'Blocked drain, sink or shower in France: the 2026 price with an auger or high-pressure jetting, by day or in the evening, the amount to refuse, and who pays.',
    h1: 'Blocked drain in France: the prices in 2026',
    intro: (h) => { const e = ex(h); return `Blocked drain, water backing up or draining slowly everywhere? By day, clearing it with an auger usually costs ${h.rng(e.j.bas, e.j.haut)}. A sink alone: ${h.rng(e.ev.bas, e.ev.haut)}.`; },
    resume: (h) => {
      const e = ex(h);
      return `Three situations, three prices. A sink, basin or shower draining slowly: the blockage is almost always in the trap or just after it, and clearing it usually costs ${h.rng(e.ev.bas, e.ev.haut)} by day on a weekday outside the Paris region. A drain blocked further down, when water backs up into several fittings: the plumber runs an electric auger, usually ${h.rng(e.j.bas, e.j.haut)} by day. If the auger is not enough, high-pressure jetting cleans a house’s whole drain: ${h.rng(e.hy.bas, e.hy.haut)} by day. In the evening, at night or at weekends, expect ${h.rng(e.n.bas, e.n.haut)} for the auger and ${h.rng(e.hyn.bas, e.hyn.haut)} for jetting. Above ${h.eur(e.j.alerte)} for an auger job by day, ask for the reason in writing. In a block of flats, if the shared stack is blocked, the managing agent (syndic) calls the contractor and the co-owners pay.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'How do I clear a blocked sink before calling a plumber?', a: 'Put a bowl under the trap, the bend under the sink, unscrew it by hand and empty it: grease, hair and scraps build up there. Screw it back, checking the seal. If water still does not drain, the blockage is further down and an auger becomes useful.' },
        { q: 'Is high-pressure drain jetting really necessary?', a: `Not for a single sink or shower. It is justified when the auger has failed, when a house drain keeps blocking, or for roots and scale. Ask the plumber to write it on the quote with its price, usually ${h.rng(e.hy.bas, e.hy.haut)} by day, before starting.` },
        { q: 'Who pays to unblock the shared stack in a French apartment building?', a: `The co-owners: the waste stack is a common part. Tell the managing agent, who calls the contractor. ${h.src('mesdepanneursWc', 'MesDépanneurs')} publishes ${h.rng(h.P.references.colonne.min, h.P.references.colonne.max)} for a stack cleared by a jetting truck, ${h.src('habitatpresto', 'Habitatpresto')} ${h.rng(h.P.references.colonne_hp.min, h.P.references.colonne_hp.max)}: do not pay that bill yourself without the agent’s agreement.` },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Blocked drain in France: where is the blockage?</h2>
<ul>
<li><strong>One fitting drains slowly</strong> (sink, basin, shower): the blockage is close to it. Take the trap off. If a plumber does it, by day: ${h.rng(e.ev.bas, e.ev.haut)}; in the evening, at night or at weekends: ${h.rng(e.evn.bas, e.evn.haut)}.</li>
<li><strong>Several fittings back up</strong>, or the toilet overflows when the washing machine empties: the home’s main drain. Electric auger: ${h.rng(e.j.bas, e.j.haut)} by day.</li>
<li><strong>In a block of flats, the neighbours have the same problem</strong>: it is the stack. Call the managing agent, not a plumber.</li>
</ul>
<p>Meanwhile, stop using water: no washing machine, no dishwasher, no shower. A blocked toilet alone has its own page: ${h.a('wc-bouches', 'blocked toilet')}.</p>
<h2>Avoiding the next blockage</h2>
<p>Most kitchen blockages come from cooking fat poured down the sink: it sets in the pipe and traps everything else. Wipe greasy pans with kitchen paper before washing them, fit a strainer in the plughole, and run hot water for a minute after each wash. In the bathroom, a hair catcher on the shower drain costs a few euros and saves a call-out. Never flush wipes, even those sold as “flushable”.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Where these prices come from</h2>
<p>Auger or machine unblocking: ${h.src('mesdepanneursWc')} publishes 100 to 250 euros for mechanical unblocking, ${h.src('habitatpresto')} 100 to 180 euros for a drain. Sink, basin or shower: ${h.src('mesdepanneurs', 'MesDépanneurs')} 100 to 200 euros, Habitatpresto 100 to 250 euros, ${h.src('abctravaux')} 80 to 150 euros. Jetting a detached house: a single source, MesDépanneurs, 275 to 400 euros; with one source, above all insist on a detailed quote. For each case our range is the middle of the published low and high prices; the amount to refuse starts from the highest, plus 10%.</p>
<h2>Tenant or landlord</h2>
<p>According to ${h.src('spReparations', 'Service-public.fr')}, the tenant must clear the home’s water pipes: a sink blocked through use is theirs to pay. A badly designed drain, too flat or damaged by age, is the landlord’s; a shared stack, the co-owners’. See ${h.a('assurance-plombier', 'who pays the plumber')}.</p>
</details>`;
    },
  },
});
