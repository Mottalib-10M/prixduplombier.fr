import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ f: h.M.estimer('fuite'), r: h.M.estimer('recherche_fuite'), e: h.M.estimer('eau_chaude'), w: h.M.estimer('wc') });

const QUI = {
  fr: [
    ['Joints, colliers, flexibles des canalisations', 'Locataire', 'Liste des réparations du locataire'],
    ['Joints, clapets, presse-étoupe des robinets', 'Locataire', 'Liste des réparations du locataire'],
    ['Joints, flotteurs, joints cloche de la chasse d’eau', 'Locataire', 'Liste des réparations du locataire'],
    ['Évier, WC, canalisation du logement bouchés par l’usage', 'Locataire', 'Liste des réparations du locataire (dégorgement)'],
    ['Fuite due à un tuyau usé par l’âge (vétusté)', 'Propriétaire', 'Service-public.fr'],
    ['Chauffe-eau à remplacer, appareil hors d’usage', 'Propriétaire', 'Liste des réparations du locataire (remplacement de l’équipement exclu)'],
    ['Colonne commune d’immeuble bouchée ou qui fuit', 'Copropriété (syndic)', 'Partie commune'],
    ['Dégâts causés par l’eau (plafond, parquet, meubles)', 'Assurance habitation', 'Garantie dégâts des eaux'],
    ['Recherche de la fuite, après un dégât des eaux', 'Assurance habitation', 'Accord entre assureurs'],
    ['Réparation du tuyau ou de l’appareil qui a fui', 'Pas l’assurance : locataire ou propriétaire selon la cause', 'Service-public.fr'],
  ],
  en: [
    ['Washers, clamps, hoses on pipes', 'Tenant', 'Tenant repairs list'],
    ['Washers, valves, packing on taps', 'Tenant', 'Tenant repairs list'],
    ['Seals, floats, bell seals in the cistern', 'Tenant', 'Tenant repairs list'],
    ['Sink, toilet or home drain blocked through use', 'Tenant', 'Tenant repairs list (clearing)'],
    ['Leak from a pipe worn out with age', 'Landlord', 'Service-public.fr'],
    ['Water heater to replace, appliance beyond repair', 'Landlord', 'Tenant repairs list (replacing equipment excluded)'],
    ['Shared building stack blocked or leaking', 'Co-owners (managing agent)', 'Common part'],
    ['Damage done by water (ceiling, floor, furniture)', 'Home insurance', 'Water damage cover'],
    ['Finding the leak, after water damage', 'Home insurance', 'Agreement between insurers'],
    ['Repairing the pipe or appliance that leaked', 'Not insurance: tenant or landlord depending on cause', 'Service-public.fr'],
  ],
};

export default defineGuide({
  id: 'assurance-plombier',
  group: 'droits',
  order: 4,
  tool: 'prix',
  outilEnBas: true,
  outil: {},
  related: ['recherche-fuite', 'fuite-eau', 'chauffe-eau', 'devis-plombier'],
  sources: ['spDegatEaux', 'quechoisirIrsi', 'decret87712', 'spReparations', 'maifAssistance'],
  fr: {
    slug: 'qui-paie-plombier-assurance-proprietaire',
    nav: 'Qui paie : assurance, propriétaire',
    card: 'Assurance habitation, propriétaire, locataire ou syndic : qui paie le plombier, et ce que couvre le dégât des eaux.',
    title: 'Qui paie le plombier ? Assurance, propriétaire, locataire',
    description: 'Qui paie le plombier : ce que couvre l’assurance habitation (dégât des eaux, recherche de fuite) et ce que paient locataire et propriétaire, décret de 1987.',
    h1: 'Qui paie le plombier : assurance, propriétaire ou locataire ?',
    intro: 'Qui paie le plombier : locataire, propriétaire, assureur ou syndic ? Selon la cause, la facture ne revient pas à la même personne. Voici le partage, texte à l’appui.',
    resume: (h) => {
      const e = ex(h);
      return `Trois règles suffisent presque toujours. Un : l’assurance habitation paie les dégâts causés par l’eau, plafond du voisin, parquet, meubles, et la recherche de la fuite quand il y a eu dégât ; elle ne paie jamais la réparation du tuyau, du joint ou de l’appareil qui a fui. Deux : entre locataire et propriétaire, le décret du 26 août 1987 met à la charge du locataire l’entretien courant et les menues réparations, joints, colliers, flotteurs, débouchage des canalisations de son logement ; le propriétaire paie ce qui vient de l’usure par l’âge, des défauts de l’installation, et le remplacement d’un équipement entier comme le chauffe-eau. Trois : en immeuble, une colonne commune bouchée ou qui fuit relève de la copropriété. Côté prix, une fuite visible se répare en général pour ${h.rng(e.f.bas, e.f.haut)} en journée, une recherche de fuite coûte ${h.rng(e.r.bas, e.r.haut)} en journée : déclarer le sinistre vaut surtout la peine quand l’eau a abîmé quelque chose.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'L’assurance habitation paie-t-elle le plombier pour réparer une fuite ?', a: `Non pour la réparation elle-même : changer le joint, le tuyau ou l’appareil qui a fui reste à la charge du locataire ou du propriétaire, selon la cause. Oui pour les dégâts que l’eau a causés et, après un dégât des eaux, pour la recherche de la fuite. Une fuite visible coûte en général ${h.rng(e.f.bas, e.f.haut)} en journée.` },
        { q: 'Dans quel délai déclarer un dégât des eaux à l’assurance habitation ?', a: `Dans les ${h.num(h.P.assurance.declaration_jours_ouvres)} jours ouvrés qui suivent sa découverte, sauf délai plus long prévu par votre contrat. Le constat amiable dégât des eaux n’est pas obligatoire, mais il accélère le dossier ; gardez photos et factures. En cas de doute sur la somme, la répression des fraudes conseille de comparer avec un second professionnel.` },
        { q: 'Le propriétaire doit-il payer le plombier quand le chauffe-eau du locataire tombe en panne ?', a: `Le remplacement du chauffe-eau et les pannes dues à son âge, oui. Le locataire paie l’entretien courant et les dégâts dus à un mauvais usage. Pour une résistance ou un thermostat, en général ${h.rng(e.e.bas, e.e.haut)} en journée, prévenez le propriétaire avant d’appeler : c’est lui qui décide de l’intervention.` },
        { q: 'Un locataire peut-il retenir la facture du plombier sur son loyer ?', a: 'Non, pas de lui-même : retenir le loyer expose à une procédure. Si le propriétaire ne fait pas une réparation qui lui revient, envoyez-lui une lettre recommandée, puis saisissez la commission départementale de conciliation ou le juge. Dans le doute, demandez le détail par écrit avant qu’il commence, et gardez bien la facture.' },
      ];
    },
    body: (h) => `<p><strong>Vous êtes propriétaire et habitez le logement ?</strong> Tout est pour vous, sauf les dégâts causés par l’eau et la recherche de fuite après un dégât (votre assurance habitation) et les parties communes de l’immeuble (le syndic).</p>
<h2>Qui paie quoi</h2>
${h.table(h.lang === 'fr' ? ['La dépense', 'Qui paie', 'Sur quelle base'] : ['The cost', 'Who pays', 'On what basis'], QUI[h.lang], h.lang === 'fr' ? 'Partage des frais de plomberie, logement loué ou assuré, 2026' : 'Who pays for plumbing, rented or insured home, 2026', ['l', 'l', 'l'])}
<h2>Les réflexes, dans l’ordre</h2>
<ol>
<li>Coupez l’eau, photographiez la fuite et les dégâts.</li>
<li>Locataire : prévenez le propriétaire par écrit. En immeuble, si l’eau vient d’en haut ou des parties communes, prévenez le voisin et le syndic.</li>
<li>Déclarez le dégât des eaux à votre assurance dans les ${h.num(h.P.assurance.declaration_jours_ouvres)} jours ouvrés.</li>
</ol>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>Ce que couvre l’assurance dégâts des eaux</h2>
<p>Selon ${h.src('spDegatEaux', 'Service-public.fr')}, la garantie dégâts des eaux indemnise les biens abîmés par l’eau. Le contrat peut exclure les frais de réparation des appareils, installations ou bâtiments à l’origine des dommages, ainsi que les infiltrations dues au manque d’entretien ou à la vétusté. Dans une maison, vous faites rechercher la fuite et l’assureur vous rembourse ; en copropriété, c’est l’assureur de l’occupant du local sinistré qui organise la recherche, et celui de l’immeuble pour les parties communes.</p>
<p>L’accord entre assureurs, résumée par ${h.src('quechoisirIrsi', 'Que Choisir')}, prévoit que les frais de recherche de fuite, destructive ou non, sont pris en charge par l’assureur de la personne qui l’a lancée, sous ${h.num(h.P.assurance.irsi_plafond_ht)} euros hors taxes, y compris la remise en état des dégâts causés par la recherche. Le coût de réparation de la cause est exclu. Voir aussi la page ${h.a('recherche-fuite', 'recherche de fuite')}.</p>
<h2>L’assistance dépannage de votre contrat</h2>
<p>À côté de la garantie dégâts des eaux, certains contrats d’assurance habitation comprennent une assistance dépannage. Un assureur explique qu’elle peut passer par un artisan de son réseau, payer le déplacement et la première heure de main-d’œuvre, ou rembourser un forfait, et que certaines garanties ne jouent que si vous l’appelez avant le plombier (${h.src('maifAssistance', 'guide d’un assureur')}). Le numéro figure sur vos conditions particulières ou sur la carte de l’assureur. Tous les contrats ne la prévoient pas : appelez, puis gardez l’attestation d’intervention et la facture.</p>
<h2>Ce que dit le décret de 1987</h2>
<p>Le ${h.src('decret87712', 'texte officiel sur les réparations du locataire')} définit les réparations locatives comme l’entretien courant et les menues réparations, y compris le remplacement d’éléments assimilables, liés à l’usage normal du logement. Son annexe cite, pour la plomberie, le dégorgement des canalisations et le remplacement des joints et colliers, des joints, clapets et presse-étoupe des robinets, des joints, flotteurs et joints cloche des chasses d’eau. Quand il cite la réparation d’un élément, il exclut le remplacement de l’équipement lui-même. ${h.src('spReparations', 'Service-public.fr')} précise que si la vétusté des canalisations provoque une fuite, le locataire avertit le propriétaire, à qui reviennent les réparations. Le locataire n’a pas à payer ce qui vient de la vétusté, d’un défaut de construction ou d’un cas de force majeure.</p>
</details>`,
  },
  en: {
    slug: 'who-pays-plumber-insurance-landlord',
    nav: 'Who pays: insurer, landlord',
    card: 'Home insurer, landlord, tenant or managing agent: who pays the plumber in France, and what water damage cover includes.',
    title: 'Who pays the plumber in France? Insurer, landlord, tenant',
    description: 'Who pays the plumber in France: what home insurance covers (water damage, leak detection) and what tenants and landlords pay under the tenant repairs rules.',
    h1: 'Who pays the plumber in France: insurer, landlord or tenant?',
    intro: 'Who pays the plumber: tenant, landlord, insurer or managing agent? It depends on the cause, and the bill goes to a different person each time. Here is the split, with the rules behind it.',
    resume: (h) => {
      const e = ex(h);
      return `Three rules settle almost every case. One: French home insurance pays for damage done by water, the neighbour’s ceiling, flooring, furniture, and for finding the leak when there was damage; it never pays to repair the pipe, washer or appliance that leaked. Two: between tenant and landlord, the decree of 26 August 1987 puts routine upkeep and small repairs on the tenant, washers, clamps, floats, clearing the home’s drains; the landlord pays for wear due to age, installation defects, and replacing a whole appliance such as the water heater. Three: in a block of flats, a blocked or leaking shared stack is the co-owners’ responsibility. On price, a visible leak is usually fixed for ${h.rng(e.f.bas, e.f.haut)} by day, and leak detection costs ${h.rng(e.r.bas, e.r.haut)} by day: making a claim is mostly worthwhile when water has damaged something.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Does French home insurance pay the plumber to fix a leak?', a: `Not the repair itself: replacing the washer, pipe or appliance that leaked stays with the tenant or landlord, depending on the cause. Yes for the damage the water caused and, after water damage, for finding the leak. A visible leak usually costs ${h.rng(e.f.bas, e.f.haut)} by day.` },
        { q: 'How quickly must water damage be reported to a French home insurer?', a: `Within ${h.num(h.P.assurance.declaration_jours_ouvres)} working days of finding it, unless your policy allows longer. The joint water-damage report (constat amiable) is not compulsory but speeds things up; keep photos and invoices. If in doubt, ask for the breakdown in writing before work starts, and keep the invoice safe.` },
        { q: 'Must the landlord pay the plumber when the tenant’s water heater breaks down?', a: `For replacing the water heater and faults due to its age, yes. The tenant pays routine upkeep and damage caused by misuse. For an element or thermostat, usually ${h.rng(e.e.bas, e.e.haut)} by day, tell the landlord before calling: they decide on the job.` },
        { q: 'Can a tenant deduct the plumber’s bill from the rent in France?', a: 'No, not on their own: withholding rent exposes you to legal action. If the landlord does not carry out a repair that is theirs, send a recorded letter, then refer it to the departmental conciliation commission or the court. Also note the company name and its SIRET number: you will need them if a dispute follows.' },
      ];
    },
    body: (h) => `<p><strong>Do you own and live in the home?</strong> Everything is yours to pay, except the damage done by water and finding the leak after water damage (your home insurance) and the building’s common parts (the managing agent).</p>
<h2>Who pays the plumber, for what</h2>
${h.table(h.lang === 'fr' ? ['La dépense', 'Qui paie', 'Sur quelle base'] : ['The cost', 'Who pays', 'On what basis'], QUI[h.lang], h.lang === 'fr' ? 'Partage des frais de plomberie, logement loué ou assuré, 2026' : 'Who pays for plumbing, rented or insured home, 2026', ['l', 'l', 'l'])}
<h2>What to do, in order</h2>
<ol>
<li>Turn off the water, photograph the leak and the damage.</li>
<li>Renting: tell the landlord in writing. In a block of flats, if water comes from above or the common parts, tell the neighbour and the managing agent.</li>
<li>Report the water damage to your insurer within ${h.num(h.P.assurance.declaration_jours_ouvres)} working days.</li>
</ol>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>What water damage cover includes</h2>
<p>According to ${h.src('spDegatEaux', 'Service-public.fr')}, the French government information site, water damage cover compensates for property damaged by water. The policy may exclude the cost of repairing the appliances, installations or buildings that caused the damage, as well as seepage due to lack of upkeep or age. In a house, you have the leak found and the insurer refunds you; in a block of flats, the insurer of the occupant of the damaged flat organises the search, and the building’s insurer does so for common parts.</p>
<p>The insurers’ agreement, summed up by ${h.src('quechoisirIrsi', 'Que Choisir')}, provides that leak detection costs, destructive or not, are paid by the insurer of whoever started it, below ${h.num(h.P.assurance.irsi_plafond_ht)} euros before VAT, including repairs to damage caused by the search. The cost of fixing the cause is excluded. See also the page on ${h.a('recherche-fuite', 'leak detection')}.</p>
<h2>The call-out assistance in your policy</h2>
<p>Alongside water damage cover, some French home insurance policies include call-out assistance. One insurer explains that it may send a tradesperson from its own network, pay the call-out and the first hour of labour, or refund a fixed amount, and that some cover only applies if you call the insurer before the plumber (${h.src('maifAssistance', 'an insurer’s guide')}). The number is on your policy schedule or the insurer’s card. Not every policy includes it: call first, then keep the job report and the invoice, which the insurer will ask for.</p>
<h2>What the 1987 decree says</h2>
<p>The ${h.src('decret87712', 'official French list of tenant repairs')} defines tenant repairs as routine upkeep and small repairs, including replacing parts that count as such, arising from normal use of the home. Its annex lists, for plumbing, clearing pipes and replacing washers and clamps, tap washers, valves and packing, and cistern seals, floats and bell seals. Where it names the repair of a part, it excludes replacing the appliance itself. ${h.src('spReparations', 'Service-public.fr')} adds that if worn-out pipes cause a leak, the tenant tells the landlord, who pays for the repair. The tenant does not pay for what results from age, a construction defect or force majeure.</p>
</details>`,
  },
});
