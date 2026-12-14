import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'nice',
  group: 'villes',
  order: 5,
  tool: 'prix',
  outil: { defaultVille: 'nice' },
  related: ['recherche-fuite', 'assurance-plombier', 'plombier-urgence', 'marseille', 'toulon'],
  sources: ['spDegatEaux', 'quechoisirIrsi', 'spReparations', 'mesdepanneurs', 'abctravaux'],
  fr: {
    slug: 'plombier-nice-prix',
    nav: 'Nice',
    card: 'Résidences secondaires, locations saisonnières, fuites en votre absence.',
    title: 'Plombier Nice : prix 2026 d’une fuite ou d’un dégât des eaux',
    description: 'Plombier à Nice : prix 2026 d’une fuite, d’une recherche de fuite ou de WC bouchés, en journée et le week-end, avec l’assurance d’un logement loué ou vide.',
    h1: 'Plombier à Nice : prix d’une fuite et d’un dépannage en 2026',
    intro: (h) => { const r = est(h, 'recherche_fuite', 'province'); return `À Nice, une recherche de fuite cachée coûte en général ${h.rng(r.bas, r.haut)} en journée ; en journée, refusez au-delà de ${h.eur(r.alerte)}.`; },
    resume: (h) => {
      const f = est(h, 'fuite', 'province'), fn = est(h, 'fuite', 'province', 'hors'), r = est(h, 'recherche_fuite', 'province');
      return `Nice compte beaucoup de résidences secondaires et de logements loués à la semaine. Pour la plomberie, cela change tout : une fuite peut couler des jours sans que personne la voie, et le dépannage tombe souvent un samedi, jour d’arrivée des locataires. Une fuite visible se répare couramment pour ${h.rng(f.bas, f.haut)} en journée et ${h.rng(fn.bas, fn.haut)} le soir, la nuit ou le week-end. Quand la fuite est cachée, avec une tache au plafond du voisin ou un compteur qui tourne, la recherche de fuite coûte ${h.rng(r.bas, r.haut)} en journée, et l’assurance habitation la rembourse souvent si un dégât des eaux s’est produit. Nice reçoit le prix national : aucune mesure publique ne chiffre un écart local. Si vous gérez un logement à distance, la règle d’or reste la même : faire écrire le prix avant que le plombier commence, même quand c’est un voisin ou un concierge qui lui ouvre la porte.`;
    },
    faqs: (h) => {
      const w = est(h, 'wc', 'province', 'hors');
      return [
        { q: 'Je loue mon appartement niçois en saisonnier : qui paie le plombier si les WC se bouchent ?', a: `Si le bouchon vient de l’usage du locataire de passage (lingettes, objets), vous pouvez lui en demander le coût, preuves à l’appui. Sinon, c’est à vous, propriétaire. Un samedi, comptez ${h.rng(w.bas, w.haut)} pour des WC bouchés et refusez au-delà de ${h.eur(w.alerte)} le soir, la nuit ou le week-end.` },
        { q: 'Ma résidence secondaire à Nice a fui en mon absence : que faire ?', a: 'Faites couper l’eau au compteur par un voisin, le syndic ou un concierge, puis déclarez le sinistre à votre assureur dans les cinq jours ouvrés suivant sa découverte. Prenez des photos avant tout nettoyage et gardez les factures du plombier. Vérifiez votre contrat : certains excluent les dégâts quand le logement est inoccupé longtemps sans eau coupée.' },
        { q: 'À Nice, peut-on refuser un plombier qui exige d’être payé en espèces ?', a: 'Oui. Vous pouvez payer par carte ou par chèque et demander une facture détaillée. Un professionnel qui n’accepte que le liquide prive le client de toute preuve : refusez de le laisser commencer et appelez quelqu’un d’autre. Notez aussi le nom de l’entreprise et son numéro SIRET : ils servent si un litige suit.' },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'province'), ch = est(h, 'chasse', 'province'), d = h.M.deplacement('province');
      return `<h2>Prix d’un plombier à Nice, problème par problème</h2>
${grilleVille(h, 'Nice', 'province')}
<h2>Logement vide, fuite silencieuse</h2>
<p>Un appartement fermé plusieurs mois n’a personne pour voir une chasse d’eau qui coule ou un groupe de sécurité qui goutte. Avant de partir, coupez l’eau au robinet d’arrêt général et, si possible, le chauffe-eau. À votre retour, une chasse d’eau qui coule sans arrêt se répare pour ${h.rng(ch.bas, ch.haut)} en journée ; un groupe de sécurité à changer coûte ${h.rng(g.bas, g.haut)} sur le même créneau.</p>
<h2>Le samedi des arrivées</h2>
<p>Dans les quartiers touristiques, du Vieux-Nice au port, la demande de plombiers grimpe les jours d’arrivée et de départ des vacanciers. Si vous louez, gardez le numéro d’un plombier dont vous connaissez l’entreprise et l’adresse, et convenez avec lui du prix d’un déplacement le week-end. Le déplacement pèse souvent ${h.rng(d.min, d.max)} quand il est facturé à part.</p>
<h2>Immeubles sur les collines et pression d’eau</h2>
<p>Sur les collines, certains immeubles disposent de surpresseurs ou de réducteurs de pression. Un réducteur mal réglé fatigue robinets et chasses d’eau. Si plusieurs appartements ont le même souci, signalez-le au syndic : la réparation de l’installation commune ne vous revient pas.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>Dégât des eaux et recherche de fuite</h2>
<p>La fiche ${h.src('spDegatEaux', 'Service-public.fr sur l’assurance dégâts des eaux')} fixe le délai de déclaration à cinq jours ouvrés et rappelle que la réparation de l’appareil à l’origine de la fuite reste en général à votre charge. ${h.src('quechoisirIrsi', 'Que Choisir')} résume la convention entre assureurs : sous ${h.eur(h.P.assurance.irsi_plafond_ht)} hors taxes, l’assureur de celui qui a lancé la recherche de fuite la rembourse, y compris la remise en état des dégâts qu’elle cause.</p>
<h2>Locataire à l’année</h2>
<p>Pour un bail classique, la page ${h.src('spReparations', 'Service-public.fr sur les réparations locatives')} liste ce qui revient au locataire : joints, clapets, flotteur de chasse d’eau.</p>
<h2>Prix et plainte dans les Alpes-Maritimes</h2>
<p>Nos fourchettes viennent notamment de ${h.src('mesdepanneurs', 'MesDépanneurs')} et d’${h.src('abctravaux', 'ABC Travaux')}. Une pratique abusive se signale sur SignalConso ; la direction départementale de la protection des populations des Alpes-Maritimes reçoit ces signalements.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-nice-price',
    nav: 'Nice',
    card: 'Second homes, holiday lets, leaks while you are away.',
    title: 'Plumber in Nice, France: 2026 prices for leaks, water damage',
    description: 'Plumber in Nice: 2026 price for a leak, leak detection or a blocked toilet, by day and at weekends, plus insurance for a holiday let or an empty home.',
    h1: 'Plumber in Nice: leak and call-out prices in 2026',
    intro: (h) => { const r = est(h, 'recherche_fuite', 'province'); return `Plumber in Nice, France: finding a hidden leak usually costs ${h.rng(r.bas, r.haut)} by day; by day, refuse above ${h.eur(r.alerte)}.`; },
    resume: (h) => {
      const f = est(h, 'fuite', 'province'), fn = est(h, 'fuite', 'province', 'hors'), r = est(h, 'recherche_fuite', 'province');
      return `Nice has many second homes and flats let by the week. For plumbing that changes everything: a leak can run for days with nobody seeing it, and the call-out often falls on a Saturday, changeover day. A visible leak is usually repaired for ${h.rng(f.bas, f.haut)} by day and ${h.rng(fn.bas, fn.haut)} in the evening, at night or at weekends. When the leak is hidden, with a stain on the neighbour’s ceiling or a meter that keeps turning, leak detection costs ${h.rng(r.bas, r.haut)} by day, and home insurance often refunds it if water damage occurred. Nice gets the national price: no public measure puts a figure on a local gap. If you manage a property from abroad, the golden rule stays the same: have the price written down before the plumber starts, even when a neighbour or concierge lets them in.`;
    },
    faqs: (h) => {
      const w = est(h, 'wc', 'province', 'hors');
      return [
        { q: 'I let my Nice flat to holidaymakers: who pays the plumber if the toilet blocks?', a: `If the blockage comes from the guests’ use (wipes, objects), you can ask them for the cost, with evidence. Otherwise it is yours as the owner. On a Saturday, expect ${h.rng(w.bas, w.haut)} for a blocked toilet and refuse above ${h.eur(w.alerte)} in the evening, at night or at weekends.` },
        { q: 'My second home in Nice leaked while I was away: what should I do?', a: 'Have a neighbour, the managing agent or a concierge turn off the water at the meter, then report the claim to your insurer within five working days of discovering it. Take photos before any clean-up and keep the plumber’s invoices. Check your policy: some exclude damage when a home is left empty for long without the water turned off.' },
        { q: 'In Nice, can I refuse a plumber who insists on cash?', a: 'Yes. You can pay by card or cheque and ask for an itemised invoice. A tradesman who only takes cash leaves the customer with no proof: do not let them start, and call someone else. If the amount worries you, France’s consumer watchdog advises comparing with a second professional.' },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'province'), ch = est(h, 'chasse', 'province'), d = h.M.deplacement('province');
      return `<h2>Plumber prices in Nice, problem by problem</h2>
${grilleVille(h, 'Nice', 'province')}
<h2>Empty home, silent leak</h2>
<p>A flat closed for months has nobody to notice a running cistern or a dripping safety valve. Before leaving, turn off the water at the main stopcock and, if you can, the water heater. When you return, a toilet that keeps running is repaired for ${h.rng(ch.bas, ch.haut)} by day; a safety valve to replace costs ${h.rng(g.bas, g.haut)} in the same time slot.</p>
<h2>Saturday changeover</h2>
<p>In the tourist districts, from the old town to the port, demand for plumbers peaks on arrival and departure days. If you let a property, keep the number of a plumber whose company and address you know, and agree with them in advance on a weekend call-out price. The call-out often comes to ${h.rng(d.min, d.max)} when billed separately.</p>
<h2>Hillside buildings and water pressure</h2>
<p>On the hills, some buildings have booster pumps or pressure reducers. A badly set reducer wears out taps and cisterns. If several flats have the same problem, tell the managing agent: repairing a shared installation is not your cost.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Water damage and leak detection</h2>
<p>The ${h.src('spDegatEaux', 'Service-public.fr page on water damage insurance')} sets the reporting deadline at five working days and points out that repairing the appliance that caused the leak usually stays your cost. ${h.src('quechoisirIrsi', 'Que Choisir')} sums up the insurers’ agreement: below ${h.eur(h.P.assurance.irsi_plafond_ht)} excluding VAT, the insurer of whoever started the leak search refunds it, including making good the damage the search causes.</p>
<h2>Year-round tenants</h2>
<p>For a standard lease, the ${h.src('spReparations', 'Service-public.fr page on tenant repairs')} lists what falls to the tenant: seals, tap valves, the cistern float.</p>
<h2>Prices and complaints in the Alpes-Maritimes</h2>
<p>Our ranges come in particular from ${h.src('mesdepanneurs', 'MesDépanneurs')} and ${h.src('abctravaux', 'ABC Travaux')}. An abusive practice can be reported on SignalConso; the Alpes-Maritimes consumer protection office receives those reports.</p>
</details>`;
    },
  },
});
