import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'marseille',
  group: 'villes',
  order: 2,
  tool: 'prix',
  outil: { defaultVille: 'marseille' },
  related: ['fuite-eau', 'plombier-urgence', 'arnaque-plombier', 'toulon', 'nice'],
  sources: ['mesdepanneurs', 'abctravaux', 'habitatpresto', 'signalConso', 'spReparations'],
  fr: {
    slug: 'plombier-marseille-prix',
    nav: 'Marseille',
    card: 'Grands ensembles, maisons de quartier, été chargé : les bons réflexes.',
    title: 'Plombier Marseille : prix 2026 d’une fuite ou de WC bouchés',
    description: 'Plombier à Marseille : prix 2026 d’une fuite, d’un évier bouché ou d’un chauffe-eau, en journée et le week-end, seuil de refus et recours contre un abus.',
    h1: 'Plombier à Marseille : combien coûte un dépannage en 2026',
    intro: (h) => { const f = est(h, 'fuite', 'province'); return `À Marseille, une fuite visible réparée coûte en général ${h.rng(f.bas, f.haut)} en journée ; en journée, refusez au-delà de ${h.eur(f.alerte)}.`; },
    resume: (h) => {
      const e = est(h, 'evier', 'province'), en = est(h, 'evier', 'province', 'hors'), w = est(h, 'wc', 'province', 'hors');
      return `À Marseille, un évier ou une douche bouchée se débouche couramment pour ${h.rng(e.bas, e.haut)} en journée et ${h.rng(en.bas, en.haut)} le soir, la nuit ou le week-end. Pour des WC bouchés un dimanche, comptez ${h.rng(w.bas, w.haut)}, et refusez au-delà de ${h.eur(w.alerte)} sur ce même créneau. Marseille reçoit le prix national : aucune mesure publique ne montre des prix plus élevés qu’ailleurs en province. La ville mêle des immeubles anciens du centre, de grandes résidences des années soixante et soixante-dix, et des maisons de quartier avec jardin vers l’est et le sud. Chaque type a ses pannes : colonnes communes fatiguées dans les grandes résidences, évacuations qui descendent loin jusqu’au réseau dans les maisons. Ce qui ne change pas, c’est la règle : prix annoncé au téléphone, devis écrit avant de commencer, paiement par carte.`;
    },
    faqs: (h) => {
      const r = est(h, 'recherche_fuite', 'province');
      return [
        { q: 'À Marseille, comment savoir si un plombier trouvé sur internet est vraiment local ?', a: 'Demandez au téléphone le nom de l’entreprise, son adresse et son numéro SIRET, puis vérifiez-les sur l’annuaire des entreprises de l’État. Un numéro local ne prouve rien : certaines plateformes en affichent un par ville et envoient un intervenant venu de loin, qui facture son trajet.' },
        { q: 'Mon appartement marseillais en location n’a plus d’eau chaude : qui paie ?', a: 'Le remplacement du chauffe-eau, ou d’une pièce usée par l’âge, revient au propriétaire. Le locataire assure l’entretien courant, comme le détartrage ou le joint qui fuit. Prévenez le propriétaire par écrit avant de faire venir un plombier, sauf urgence. En cas de doute sur la somme, la répression des fraudes conseille de comparer avec un second professionnel.' },
        { q: 'Combien coûte une recherche de fuite à Marseille ?', a: `En journée, ${h.rng(r.bas, r.haut)} pour une recherche non destructive, et refusez au-delà de ${h.eur(r.alerte)} sur ce créneau. Si la fuite a causé un dégât des eaux, votre assurance habitation rembourse le plus souvent cette recherche : déclarez le sinistre avant de payer.` },
      ];
    },
    body: (h) => {
      const c = est(h, 'canalisation', 'province'), hy = est(h, 'hydrocurage', 'province'), d = h.M.deplacement('province');
      return `<h2>Prix d’un plombier à Marseille, problème par problème</h2>
${grilleVille(h, 'Marseille', 'province')}
<h2>Grandes résidences : la colonne avant tout</h2>
<p>Dans les grandes copropriétés des quartiers nord ou de l’est de la ville, l’eau usée de dizaines de logements passe par les mêmes colonnes. Quand l’eau remonte dans votre évier alors que vous n’avez rien fait couler, interrogez d’abord vos voisins et le syndic : si plusieurs appartements sont touchés, le bouchon est commun et ce n’est pas à vous de commander le plombier.</p>
<h2>Maisons et jardins : l’évacuation qui part loin</h2>
<p>Dans une maison, l’évacuation descend parfois sur de longues distances avant de rejoindre le réseau, avec des regards dans le jardin. Racines, sable et graisses s’y accumulent. Un débouchage au furet coûte couramment ${h.rng(c.bas, c.haut)} en journée ; si le plombier propose l’eau sous pression (hydrocurage), comptez plutôt ${h.rng(hy.bas, hy.haut)} sur le même créneau. Demandez pourquoi le furet ne suffit pas avant d’accepter.</p>
<h2>L’été, les locations et les dépannages pressés</h2>
<p>En été, les logements loués aux vacanciers et les maisons pleines de monde sollicitent beaucoup les WC et les ballons d’eau chaude. C’est aussi la saison où l’on cherche un plombier dans l’urgence, sans le connaître. Prenez cinq minutes : prix total au téléphone, déplacement compris, souvent ${h.rng(d.min, d.max)} quand il est compté à part.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>D’où viennent ces prix</h2>
<p>Ils sont tirés des prix publiés par ${h.src('mesdepanneurs', 'MesDépanneurs')}, ${h.src('abctravaux', 'ABC Travaux')} et ${h.src('habitatpresto', 'Habitatpresto')}, réunis par médiane. Aucun ne publie de prix propre à Marseille : la fourchette est nationale, hors Île-de-France.</p>
<h2>Locataire : ce qui est à votre charge</h2>
<p>La page ${h.src('spReparations', 'Service-public.fr sur les réparations locatives')} liste ce que paie le locataire : joints et colliers des canalisations, joints et clapets des robinets, flotteur et joints de la chasse d’eau. Une fuite due à l’usure des canalisations revient au propriétaire.</p>
<h2>Un litige avec un dépanneur dans les Bouches-du-Rhône</h2>
<p>La direction départementale de la protection des populations des Bouches-du-Rhône contrôle les professionnels du département. Un signalement sur ${h.src('signalConso', 'SignalConso')} lui parvient et peut déclencher un contrôle ; il permet aussi de demander une solution à l’entreprise.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-marseille-price',
    nav: 'Marseille',
    card: 'Large estates, town houses, busy summers: the right reflexes.',
    title: 'Plumber in Marseille, France: 2026 prices for leaks, drains',
    description: 'Plumber in Marseille, France: 2026 price for a leak, a blocked sink or a water heater, by day and at weekends, the amount to refuse and how to complain.',
    h1: 'Plumber in Marseille: what a call-out costs in 2026',
    intro: (h) => { const f = est(h, 'fuite', 'province'); return `Plumber in Marseille, France: repairing a visible leak usually costs ${h.rng(f.bas, f.haut)} by day; by day, refuse above ${h.eur(f.alerte)}.`; },
    resume: (h) => {
      const e = est(h, 'evier', 'province'), en = est(h, 'evier', 'province', 'hors'), w = est(h, 'wc', 'province', 'hors');
      return `In Marseille, a blocked sink or shower is usually cleared for ${h.rng(e.bas, e.haut)} by day and ${h.rng(en.bas, en.haut)} in the evening, at night or at weekends. For a blocked toilet on a Sunday, expect ${h.rng(w.bas, w.haut)}, and refuse above ${h.eur(w.alerte)} in that same time slot. Marseille gets the national price: no public measure shows prices higher than elsewhere outside Paris. The city mixes old buildings in the centre, large 1960s and 1970s residential estates, and neighbourhood houses with gardens to the east and south. Each has its own failures: tired shared stacks in the big estates, long waste runs down to the public sewer in the houses. What does not change is the rule: price given on the phone, written quote before work starts, payment by card.`;
    },
    faqs: (h) => {
      const r = est(h, 'recherche_fuite', 'province');
      return [
        { q: 'In Marseille, how can I tell whether a plumber found online is really local?', a: 'Ask on the phone for the company name, address and SIRET number, then check them in the French government business directory. A local number proves nothing: some platforms show one per city and send someone from far away, who bills the journey.' },
        { q: 'My rented flat in Marseille has no hot water: who pays?', a: 'Replacing the water heater, or a part worn out by age, is the landlord’s cost. The tenant handles routine upkeep, such as descaling or a leaking seal. Tell the landlord in writing before calling a plumber, unless it is an emergency.' },
        { q: 'How much does leak detection cost in Marseille?', a: `By day, ${h.rng(r.bas, r.haut)} for a non-destructive search, and refuse above ${h.eur(r.alerte)} in that time slot. If the leak caused water damage, your home insurance usually reimburses the search: report the claim before paying. If in doubt, ask for the breakdown in writing before work starts, and keep the invoice safe.` },
      ];
    },
    body: (h) => {
      const c = est(h, 'canalisation', 'province'), hy = est(h, 'hydrocurage', 'province'), d = h.M.deplacement('province');
      return `<h2>Plumber prices in Marseille, problem by problem</h2>
${grilleVille(h, 'Marseille', 'province')}
<h2>Large estates: check the stack first</h2>
<p>In the big residential blocks of the northern and eastern districts, waste water from dozens of flats runs through the same stacks. If water backs up into your sink when nothing is running, ask the neighbours and the managing agent first: if several flats are affected, the blockage is shared and it is not for you to call the plumber.</p>
<h2>Houses and gardens: the long waste run</h2>
<p>In a house, the waste pipe sometimes runs a long way before reaching the public sewer, with inspection chambers in the garden. Roots, sand and grease build up there. Clearing it with an auger usually costs ${h.rng(c.bas, c.haut)} by day; if the plumber suggests high-pressure jetting, expect ${h.rng(hy.bas, hy.haut)} in the same time slot. Ask why the auger is not enough before agreeing.</p>
<h2>Summer, holiday lets and rushed call-outs</h2>
<p>In summer, holiday lets and full houses put toilets and hot-water tanks under strain. It is also the season when people look for a plumber in a hurry, without knowing one. Take five minutes: total price on the phone, call-out included, often ${h.rng(d.min, d.max)} when it is charged separately.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Where these prices come from</h2>
<p>They are drawn from prices published by ${h.src('mesdepanneurs', 'MesDépanneurs')}, ${h.src('abctravaux', 'ABC Travaux')} and ${h.src('habitatpresto', 'Habitatpresto')}, combined by median. None publishes a Marseille-specific price: the range is national, outside Île-de-France.</p>
<h2>Tenants: what is yours to pay</h2>
<p>The ${h.src('spReparations', 'Service-public.fr page on tenant repairs')} lists what the tenant pays: seals and clamps on pipes, washers and valves in taps, the float and seals of the toilet cistern. A leak caused by worn-out pipes is the landlord’s cost.</p>
<h2>A dispute with a call-out firm in the Bouches-du-Rhône</h2>
<p>The Bouches-du-Rhône consumer protection office checks businesses in the département. A report on ${h.src('signalConso', 'SignalConso')} reaches it and may trigger an inspection; it also lets you ask the firm for a settlement.</p>
</details>`;
    },
  },
});
