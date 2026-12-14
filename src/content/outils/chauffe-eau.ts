import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({
  j: h.M.estimer('eau_chaude'), n: h.M.estimer('eau_chaude', 'hors'), p: h.M.estimer('eau_chaude', 'jour', 'idf'),
  g: h.M.estimer('groupe_securite'), gn: h.M.estimer('groupe_securite', 'hors'),
});

export default defineGuide({
  id: 'chauffe-eau',
  group: 'pannes',
  order: 2,
  tool: 'prix',
  outil: { defaultIntervention: 'eau_chaude' },
  related: ['fuite-eau', 'assurance-plombier', 'plombier-urgence', 'devis-plombier'],
  sources: ['mesdepanneursResistance', 'mesdepanneursThermostat', 'mesdepanneursGroupe', 'thermor', 'spReparations'],
  fr: {
    slug: 'chauffe-eau-panne-prix',
    nav: 'Plus d’eau chaude, chauffe-eau qui goutte',
    card: 'Chauffe-eau électrique en panne ou qui goutte : prix d’une pièce changée et montant à refuser.',
    title: 'Chauffe-eau en panne : prix du dépannage en 2026, plombier',
    description: 'Plus d’eau chaude ou chauffe-eau qui goutte : prix d’un plombier en 2026 pour la résistance, le thermostat ou le groupe de sécurité, et le seuil à refuser.',
    h1: 'Chauffe-eau en panne : le prix du dépannage en 2026',
    intro: (h) => { const e = ex(h); return `Plus d’eau chaude ? En journée, changer la résistance ou le thermostat coûte en général ${h.rng(e.j.bas, e.j.haut)}. Le chauffe-eau goutte ? ${h.rng(e.g.bas, e.g.haut)}.`; },
    resume: (h) => {
      const e = ex(h);
      return `Un chauffe-eau électrique qui ne chauffe plus a presque toujours l’une de deux pannes : la résistance, qui chauffe l’eau, ou le thermostat, qui la commande. D’après les prix publiés, le remplacement de l’une ou l’autre, pièce, main-d’œuvre et déplacement compris, coûte en général ${h.rng(e.j.bas, e.j.haut)} en journée, en semaine, hors Paris et sa région, et ${h.rng(e.n.bas, e.n.haut)} le soir, la nuit ou le week-end. Un chauffe-eau qui goutte par le tuyau du bas a souvent un groupe de sécurité (la soupape sous le ballon) usé ou entartré : ${h.rng(e.g.bas, e.g.haut)} en journée. Au-delà de ${h.eur(e.j.alerte)} pour une résistance ou un thermostat en journée, ou de ${h.eur(e.g.alerte)} pour un groupe de sécurité en journée, demandez la raison par écrit. Le remplacement du ballon entier est un autre chantier : il se chiffre sur devis, et ne se décide pas dans l’urgence. Locataire ? Le chauffe-eau lui-même est à la charge du propriétaire.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Plus d’eau chaude : que vérifier avant d’appeler un plombier ?', a: 'Le disjoncteur du chauffe-eau au tableau électrique, d’abord : s’il a sauté, réarmez-le une fois. Puis l’heure : beaucoup de ballons chauffent seulement en heures creuses, la nuit ; après une grosse consommation, l’eau revient le lendemain matin. Si le disjoncteur saute à nouveau, ne le réarmez plus et appelez.' },
        { q: 'Un chauffe-eau qui goutte par le tuyau du bas est-il en panne ?', a: `Pas forcément. Quelques gouttes pendant la chauffe sont normales : l’eau se dilate et le groupe de sécurité évacue le surplus. Un filet continu, ou de l’eau qui coule chauffe-eau froid, indique un groupe de sécurité à remplacer, en général ${h.rng(e.g.bas, e.g.haut)} en journée et ${h.rng(e.gn.bas, e.gn.haut)} le soir, la nuit ou le week-end.` },
        { q: 'Le plombier dit qu’il faut changer tout le chauffe-eau : comment vérifier ?', a: 'Demandez-lui ce qu’il a mesuré : une résistance coupée ou un thermostat défectueux se testent et se remplacent. Une cuve percée, rouillée ou qui fuit par le corps du ballon, elle, ne se répare pas. Un ballon neuf se chiffre sur un devis séparé : rien ne vous oblige à l’accepter le jour même, surtout si vous êtes locataire.' },
        { q: 'Le changement de chauffe-eau est-il à la charge du locataire ?', a: 'Non. Le locataire entretient : il rince et nettoie la tuyauterie, il change les petites pièces d’usage courant. Le remplacement de l’appareil lui-même, et sa réparation quand il est usé par l’âge, reviennent au propriétaire. Prévenez-le avant de faire venir quelqu’un.' },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Chauffe-eau en panne : deux pannes, deux symptômes</h2>
<ul>
<li><strong>Plus d’eau chaude du tout</strong>, ou de l’eau tiède : la résistance ou le thermostat. Le plombier teste l’un et l’autre avec un appareil de mesure, puis change la pièce fautive. Prix habituel en journée : ${h.rng(e.j.bas, e.j.haut)}.</li>
<li><strong>Le chauffe-eau goutte</strong> par le tuyau sous le ballon : le groupe de sécurité. En journée, son remplacement coûte en général ${h.rng(e.g.bas, e.g.haut)}.</li>
</ul>
<p>Dans les deux cas, coupez le courant du chauffe-eau au tableau avant toute manipulation, et l’eau froide du ballon si l’eau coule en continu.</p>
<h2>Les questions à poser au téléphone</h2>
<p>« Quel est le prix total, pièce et déplacement compris ? » « Avez-vous la pièce dans le camion ? » Une résistance ou un thermostat d’un modèle courant se trouve facilement ; une deuxième visite pour la pièce ne devrait pas doubler le déplacement. Le soir, la nuit ou le week-end, l’eau chaude peut souvent attendre : sans fuite, il n’y a pas de dégât qui s’aggrave, et le tarif de jour est nettement plus bas.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>D’où viennent ces prix</h2>
<p>Pour la résistance et le thermostat, nous prenons le milieu des deux fourchettes publiées par ${h.src('mesdepanneursResistance')} : 150 à 350 euros pour une résistance, 100 à 300 euros pour un thermostat (${h.src('mesdepanneursThermostat', 'page thermostat')}), pièce et main-d’œuvre comprises. Pour le groupe de sécurité, un seul prix publié trouvé : 170 à 250 euros taxes et déplacement compris (${h.src('mesdepanneursGroupe', 'page groupe de sécurité')}). Avec une seule source, exigez surtout un devis détaillé. Pour comparer, le fabricant ${h.src('thermor', 'Thermor')} indique ${h.rng(h.P.references.groupe_piece.min, h.P.references.groupe_piece.max)} pour la pièce seule : le reste est la main-d’œuvre et le déplacement.</p>
<h2>Ballon à remplacer</h2>
<p>Un chauffe-eau dure en général une dizaine d’années, davantage avec une eau peu calcaire. Quand la cuve fuit, le remplacement est un projet : choix de la capacité, de la technologie (électrique, thermodynamique), éventuelles aides. Demandez deux devis ; un ${h.a('devis-plombier', 'devis écrit')} doit détailler l’appareil, la pose, l’évacuation de l’ancien ballon et le déplacement.</p>
<h2>Locataire ou propriétaire</h2>
<p>Selon ${h.src('spReparations', 'Service-public.fr')}, le locataire rince et nettoie les corps de chauffe et la tuyauterie. Le remplacement d’un équipement et les pannes dues à la vétusté restent au propriétaire. Voir ${h.a('assurance-plombier', 'qui paie quoi')}.</p>
</details>`;
    },
  },
  en: {
    slug: 'water-heater-repair-price',
    nav: 'No hot water, dripping water heater',
    card: 'Electric water heater broken or dripping: the price of a replaced part and the amount to refuse.',
    title: 'Water heater repair in France 2026: plumber price guide',
    description: 'No hot water or a dripping water heater in France: 2026 plumber price for the element, thermostat or safety valve, day or evening, and the amount to refuse.',
    h1: 'Water heater repair in France: the price in 2026',
    intro: (h) => { const e = ex(h); return `No hot water? By day, a water heater repair (new element or thermostat) usually costs ${h.rng(e.j.bas, e.j.haut)}. Water heater dripping? ${h.rng(e.g.bas, e.g.haut)}.`; },
    resume: (h) => {
      const e = ex(h);
      return `An electric water heater (a “ballon” or “cumulus” in France) that stops heating almost always has one of two faults: the element, which heats the water, or the thermostat, which controls it. According to published prices, replacing either, part, labour and call-out included, usually costs ${h.rng(e.j.bas, e.j.haut)} by day on a weekday outside the Paris region, and ${h.rng(e.n.bas, e.n.haut)} in the evening, at night or at weekends. A heater dripping from the pipe at the bottom often has a worn or scaled safety valve unit: ${h.rng(e.g.bas, e.g.haut)} by day. Above ${h.eur(e.j.alerte)} for an element or thermostat by day, or ${h.eur(e.g.alerte)} for a safety valve by day, ask for the reason in writing. Replacing the whole tank is a different job: it is priced on a quote and should not be decided in a rush. Renting? The water heater itself is the landlord’s responsibility.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'No hot water: what should I check before calling a plumber?', a: 'First the water heater’s breaker on the fuse board: if it has tripped, reset it once. Then the time: many tanks in France heat only during off-peak hours, at night; after heavy use, hot water returns the next morning. If the breaker trips again, leave it off and call.' },
        { q: 'Is a water heater dripping from the bottom pipe broken?', a: `Not necessarily. A few drops while heating are normal: water expands and the safety valve releases the excess. A steady trickle, or water running when the heater is cold, means the safety valve unit needs replacing, usually ${h.rng(e.g.bas, e.g.haut)} by day and ${h.rng(e.gn.bas, e.gn.haut)} in the evening, at night or at weekends.` },
        { q: 'The plumber says the whole water heater must go: how can I check?', a: 'Ask what they measured: a burnt-out element or faulty thermostat can be tested and replaced. A tank that is pierced, rusted or leaking from its body cannot be repaired. A new tank is priced on a separate quote: nothing obliges you to accept it the same day, especially if you rent.' },
        { q: 'Does a tenant in France pay to replace the water heater?', a: 'No. The tenant handles upkeep: rinsing and cleaning the pipework, changing small everyday parts. Replacing the appliance itself, and repairing it when worn out with age, falls to the landlord. Tell them before calling anyone. Also note the company name and its SIRET number: you will need them if a dispute follows.' },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<h2>Water heater repair: two faults, two symptoms</h2>
<ul>
<li><strong>No hot water at all</strong>, or lukewarm water: the element or the thermostat. The plumber tests both with a meter, then replaces the faulty part. Usual daytime price: ${h.rng(e.j.bas, e.j.haut)}.</li>
<li><strong>The heater is dripping</strong> from the pipe under the tank: the safety valve unit. By day, replacing it usually costs ${h.rng(e.g.bas, e.g.haut)}.</li>
</ul>
<p>Either way, switch off the heater at the fuse board before touching anything, and close the tank’s cold-water supply if water keeps running.</p>
<h2>Questions to ask on the phone</h2>
<p>“What is the total price, part and call-out included?” “Do you carry the part in the van?” A standard element or thermostat is easy to find; a second visit for the part should not double the call-out. In the evening, at night or at weekends, hot water can often wait: without a leak nothing gets worse, and the daytime rate is clearly lower.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Where these prices come from</h2>
<p>For the element and thermostat, we take the middle of the two ranges published by ${h.src('mesdepanneursResistance')}: 150 to 350 euros for an element, 100 to 300 euros for a thermostat (${h.src('mesdepanneursThermostat', 'thermostat page')}), part and labour included. For the safety valve unit we found a single published price: 170 to 250 euros including VAT and call-out (${h.src('mesdepanneursGroupe', 'safety valve page')}). With one source, above all insist on a detailed quote. For comparison, the manufacturer ${h.src('thermor', 'Thermor')} gives ${h.rng(h.P.references.groupe_piece.min, h.P.references.groupe_piece.max)} for the part alone: the rest is labour and call-out.</p>
<h2>A tank to replace</h2>
<p>A water heater usually lasts around ten years, longer where water is soft. When the tank leaks, replacement is a project: capacity, technology (electric, heat pump), possible grants. Get two quotes; a ${h.a('devis-plombier', 'written quote')} must list the appliance, fitting, removal of the old tank and the call-out.</p>
<h2>Tenant or landlord</h2>
<p>According to ${h.src('spReparations', 'Service-public.fr')}, the tenant rinses and cleans heating parts and pipework. Replacing equipment and faults due to age stay with the landlord. See ${h.a('assurance-plombier', 'who pays for what')}.</p>
</details>`;
    },
  },
});
