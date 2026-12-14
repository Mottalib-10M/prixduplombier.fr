import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({
  j: h.M.estimer('wc'), n: h.M.estimer('wc', 'hors'), p: h.M.estimer('wc', 'jour', 'idf'),
  ch: h.M.estimer('chasse'), chn: h.M.estimer('chasse', 'hors'), sup: h.M.supplementSoir('wc'),
});

export default defineGuide({
  id: 'wc-bouches',
  group: 'bouchons',
  order: 1,
  tool: 'prix',
  outil: { defaultIntervention: 'wc' },
  related: ['debouchage-canalisation', 'plombier-urgence', 'arnaque-plombier', 'assurance-plombier'],
  sources: ['mesdepanneursWc', 'mesdepanneurs', 'abctravaux', 'habitatpresto', 'spReparations'],
  fr: {
    slug: 'wc-bouches-prix-debouchage',
    nav: 'WC bouchés, chasse d’eau qui coule',
    card: 'WC bouchés ou chasse d’eau qui coule sans arrêt : le prix habituel et le montant à refuser.',
    title: 'WC bouchés : prix d’un débouchage par un plombier en 2026',
    description: 'WC bouchés : prix d’un débouchage par un plombier en 2026, de jour comme le soir ou le week-end, montant à refuser, sanibroyeur et chasse d’eau qui fuit.',
    h1: 'WC bouchés : le prix d’un débouchage en 2026',
    intro: (h) => { const e = ex(h); return `Les WC sont bouchés ? En journée, un plombier les débouche en général pour ${h.rng(e.j.bas, e.j.haut)}. Ne tirez plus la chasse.`; },
    resume: (h) => {
      const e = ex(h);
      return `Des WC bouchés se débouchent presque toujours sur place, à la ventouse, au furet manuel ou au furet électrique, en moins d’une heure. D’après trois guides de prix, l’intervention coûte en général ${h.rng(e.j.bas, e.j.haut)} en journée, en semaine, hors Paris et sa région, prix total taxes et déplacement compris. Le soir, la nuit ou le week-end, comptez ${h.rng(e.n.bas, e.n.haut)}. À Paris et dans sa région, en journée, ${h.rng(e.p.bas, e.p.haut)}. Au-delà de ${h.eur(e.j.alerte)} en journée, ou de ${h.eur(e.n.alerte)} le soir, la nuit ou le week-end, aucun prix publié ne le justifie pour des WC classiques. Un WC équipé d’un sanibroyeur, ou une canalisation bouchée plus loin, coûtent plus cher, et c’est au plombier de le constater et de l’écrire sur le devis avant de commencer. La chasse d’eau qui coule sans arrêt est une autre panne, sans urgence : ${h.rng(e.ch.bas, e.ch.haut)} en journée.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Comment déboucher des WC bouchés soi-même avant d’appeler ?', a: 'D’abord la ventouse, en appuyant puis en tirant franchement une dizaine de fois. Ensuite, un seau d’eau très chaude, pas bouillante, avec du liquide vaisselle, versé d’un coup, et vingt minutes d’attente. Évitez les déboucheurs chimiques sur un bouchon dur : ils attaquent les joints et ne dissolvent ni lingettes ni objets.' },
        { q: 'Combien coûte le débouchage de WC avec un sanibroyeur ?', a: `Davantage : ${h.src('mesdepanneursWc', 'MesDépanneurs')} publie ${h.rng(h.P.references.sanibroyeur.min, h.P.references.sanibroyeur.max)} pour des WC avec sanibroyeur, parce que l’appareil doit souvent être démonté. Pour des WC classiques, comptez ${h.rng(e.j.bas, e.j.haut)} en journée. Payez par carte ou par chèque plutôt qu’en liquide : la trace du paiement vous protège ensuite.` },
        { q: 'Des WC bouchés un dimanche : faut-il appeler tout de suite ?', a: `S’il y a d’autres toilettes ou si vous pouvez attendre, oui pour la question, non pour l’intervention : le week-end coûte en moyenne ${h.eur(e.sup)} de plus pour ce débouchage. Si ce sont les seules toilettes du logement, ou si l’eau remonte ailleurs, appelez.` },
        { q: 'Qui paie le débouchage des WC quand on est locataire ?', a: 'Le locataire, en règle générale : le dégorgement des canalisations fait partie des réparations locatives. Si la cause est un défaut de l’installation ou une colonne commune bouchée, ce n’est pas à lui de payer. En cas de doute sur la somme, la répression des fraudes conseille de comparer avec un second professionnel.' },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>WC bouchés : ce que le plombier doit faire, dans l’ordre</h2>
<ol>
<li>Ventouse ou pompe à piston.</li>
<li>Furet manuel, puis furet électrique si le bouchon est loin.</li>
<li>Seulement si rien ne passe : démontage de la cuvette ou intervention sur la canalisation, chiffrée à part sur le devis.</li>
</ol>
<p>Un plombier qui annonce dès l’arrivée un hydrocurage ou un changement de cuvette, sans avoir essayé le furet, doit l’expliquer par écrit. La page ${h.a('debouchage-canalisation', 'débouchage de canalisation')} donne le prix de l’eau sous pression.</p>
<h2>La chasse d’eau qui coule sans arrêt</h2>
<p>C’est un flotteur déréglé, un joint de clapet usé ou un mécanisme fatigué. Fermez le petit robinet derrière les WC : l’eau ne coule plus, rien ne presse. La réparation coûte en général ${h.rng(e.ch.bas, e.ch.haut)} en journée et ${h.rng(e.chn.bas, e.chn.haut)} le soir, la nuit ou le week-end : attendre la semaine est presque toujours le bon choix.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>D’où viennent ces prix</h2>
<p>Pour des WC sans sanibroyeur, trois sources : ${h.src('mesdepanneursWc')} publie 100 à 180 euros, sa page générale de prix (${h.src('mesdepanneurs', 'MesDépanneurs')}) 100 à 200 euros, ${h.src('abctravaux')} 100 à 200 euros. Notre fourchette prend le milieu des prix bas et des prix hauts. Pour la chasse d’eau, les mêmes guides et ${h.src('habitatpresto')} publient 100 à 150 euros, ABC Travaux jusqu’à 250 euros pour un remplacement complet. Le seuil à refuser part du prix publié le plus haut, plus 10 %, avec la même majoration le soir, la nuit et le week-end.</p>
<h2>Locataire : ce qui est à votre charge</h2>
<p>D’après ${h.src('spReparations', 'Service-public.fr')}, le locataire dégorge les canalisations et remplace les joints, les flotteurs et les joints cloche de la chasse d’eau. Le remplacement de la cuvette ou du mécanisme entier pour usure revient au propriétaire. Voir ${h.a('assurance-plombier', 'qui paie le plombier')}.</p>
</details>`;
    },
  },
  en: {
    slug: 'blocked-toilet-price',
    nav: 'Blocked toilet, running cistern',
    card: 'Blocked toilet or a cistern that keeps running: the usual price and the amount to refuse.',
    title: 'Blocked toilet in France 2026: plumber unblocking price',
    description: 'Blocked toilet in France: the plumber price to unblock it in 2026, by day, evening or weekend, the amount to refuse, macerator toilets and running cisterns.',
    h1: 'Blocked toilet in France: the unblocking price in 2026',
    intro: (h) => { const e = ex(h); return `Toilet blocked? By day, a plumber usually clears it for ${h.rng(e.j.bas, e.j.haut)}. Stop flushing.`; },
    resume: (h) => {
      const e = ex(h);
      return `A blocked toilet is almost always cleared on the spot, with a plunger, a hand auger or an electric auger, in under an hour. According to three French price guides, the job usually costs ${h.rng(e.j.bas, e.j.haut)} by day on a weekday outside the Paris region, total price including VAT and call-out. In the evening, at night or at weekends, expect ${h.rng(e.n.bas, e.n.haut)}. In Paris and its region, by day, ${h.rng(e.p.bas, e.p.haut)}. Above ${h.eur(e.j.alerte)} by day, or ${h.eur(e.n.alerte)} in the evening, at night or at weekends, no published price justifies it for a standard toilet. A toilet fitted with a macerator (“sanibroyeur”), or a blockage further down the pipe, costs more, and the plumber must find that out and write it on the quote before starting. A cistern that keeps running is a different, non-urgent fault: ${h.rng(e.ch.bas, e.ch.haut)} by day.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'How can I clear a blocked toilet myself before calling?', a: 'Plunger first, pushing then pulling firmly about ten times. Then a bucket of very hot, not boiling, water with washing-up liquid, poured in one go, and twenty minutes’ wait. Avoid chemical unblockers on a hard blockage: they attack seals and dissolve neither wipes nor objects.' },
        { q: 'How much does unblocking a macerator toilet cost?', a: `More: ${h.src('mesdepanneursWc', 'MesDépanneurs')} publishes ${h.rng(h.P.references.sanibroyeur.min, h.P.references.sanibroyeur.max)} for macerator toilets, because the unit often has to be taken apart. For a standard toilet, expect ${h.rng(e.j.bas, e.j.haut)} by day. If in doubt, ask for the breakdown in writing before work starts, and keep the invoice safe.` },
        { q: 'Blocked toilet on a Sunday: call straight away?', a: `If there is another toilet or you can wait, ask now but book for Monday: the weekend costs on average ${h.eur(e.sup)} more for this job. If it is the only toilet in the home, or water is backing up elsewhere, call.` },
        { q: 'Who pays to unblock the toilet when renting in France?', a: 'Usually the tenant: clearing drains is one of the tenant repairs. If the cause is a fault in the installation or a blocked shared stack, the tenant does not pay. Also note the company name and its SIRET number: you will need them if a dispute follows.' },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>What the plumber should do, in order</h2>
<ol>
<li>Plunger or piston pump.</li>
<li>Hand auger, then electric auger if the blockage is further down.</li>
<li>Only if nothing gets through: removing the bowl or working on the pipe, priced separately on the quote.</li>
</ol>
<p>A plumber who announces jetting or a new toilet bowl on arrival, without trying the auger, must explain it in writing. The page on ${h.a('debouchage-canalisation', 'blocked drains')} gives the price of high-pressure jetting.</p>
<h2>What blocks French toilets</h2>
<p>Wet wipes, cotton pads, sanitary products and cat litter are the usual culprits: none of them break down like toilet paper. In older buildings, scale narrows the pipe over the years and a blockage comes back regularly; tell the plumber, and the landlord if you rent, because the cure is then on the pipe, not the bowl.</p>
<h2>A cistern that keeps running</h2>
<p>It is a misadjusted float, a worn flap seal or a tired mechanism. Close the small valve behind the toilet: the water stops, nothing is urgent. The repair usually costs ${h.rng(e.ch.bas, e.ch.haut)} by day and ${h.rng(e.chn.bas, e.chn.haut)} in the evening, at night or at weekends: waiting for a weekday is almost always right.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Where these prices come from</h2>
<p>For toilets without a macerator, three sources: ${h.src('mesdepanneursWc')} publishes 100 to 180 euros, its general price page (${h.src('mesdepanneurs', 'MesDépanneurs')}) 100 to 200 euros, ${h.src('abctravaux')} 100 to 200 euros. Our range takes the middle of the low and high prices. For cisterns, the same guides and ${h.src('habitatpresto')} publish 100 to 150 euros, ABC Travaux up to 250 euros for a full replacement. The amount to refuse starts from the highest published price plus 10%, with the same evening, night and weekend surcharge.</p>
<h2>Renting: what you pay for</h2>
<p>According to ${h.src('spReparations', 'Service-public.fr')}, the tenant clears drains and replaces cistern seals, floats and bell seals. Replacing the bowl or the whole mechanism because of wear is the landlord’s cost. See ${h.a('assurance-plombier', 'who pays the plumber')}.</p>
</details>`;
    },
  },
});
