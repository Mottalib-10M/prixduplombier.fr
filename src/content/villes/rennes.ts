import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'rennes',
  group: 'villes',
  order: 11,
  tool: 'prix',
  outil: { defaultVille: 'rennes' },
  related: ['chauffe-eau', 'assurance-plombier', 'wc-bouches', 'bordeaux'],
  sources: ['decret87712', 'mesdepanneursResistance', 'mesdepanneursThermostat', 'dgccrfEnquete'],
  fr: {
    slug: 'plombier-rennes-prix',
    nav: 'Rennes',
    card: 'Studio loué, plus d’eau chaude : qui paie, et combien.',
    title: 'Plombier Rennes : prix 2026, chauffe-eau, logement étudiant',
    description: 'Plombier à Rennes : prix 2026 d’un chauffe-eau en panne, d’une douche bouchée ou d’une fuite, de jour et le soir, et ce que paie locataire ou propriétaire.',
    h1: 'Plombier à Rennes : prix d’un dépannage en 2026',
    intro: (h) => { const c = est(h, 'eau_chaude', 'province'); return `À Rennes, faire réparer un chauffe-eau qui ne chauffe plus coûte en général ${h.rng(c.bas, c.haut)} en journée, en semaine ; au-delà de ${h.eur(c.alerte)} en journée, refusez.`; },
    resume: (h) => {
      const c = est(h, 'eau_chaude', 'province'), n = est(h, 'eau_chaude', 'province', 'hors'), e = est(h, 'evier', 'province');
      return `Rennes est l’une des grandes villes étudiantes de France, et une large part de ses logements sont des studios et des colocations loués meublés. Pour un dépannage de plomberie, la première question y est donc souvent : qui paie, le locataire ou le propriétaire ? Notre calcul, lui, applique les prix nationaux, faute de mesure propre à l’Ille-et-Vilaine. Un chauffe-eau électrique qui ne chauffe plus, réparé en changeant la résistance ou le thermostat, coûte couramment ${h.rng(c.bas, c.haut)} en journée et ${h.rng(n.bas, n.haut)} le soir, la nuit ou le week-end. Ce n’est presque jamais au locataire de payer : l’entretien du gros équipement revient au propriétaire. Une douche ou un lavabo bouché par l’usage, en revanche, est pour le locataire : ${h.rng(e.bas, e.haut)} en journée chez un plombier, souvent zéro avec une ventouse et un siphon démonté.`;
    },
    faqs: (h) => {
      const f = est(h, 'fuite', 'province', 'hors');
      return [
        { q: 'Étudiant à Rennes, je n’ai plus d’eau chaude : qui appelle le plombier ?', a: 'Prévenez le propriétaire ou l’agence par écrit, avec la date et une photo du ballon : c’est à lui d’organiser et de payer la réparation d’un chauffe-eau en panne, sauf faute de votre part. Si vous appelez vous-même un plombier sans son accord, le remboursement n’est pas garanti.' },
        { q: 'Une fuite un dimanche dans une colocation à Rennes : que faire ?', a: `Coupez l’eau au robinet d’arrêt, épongez, prévenez le propriétaire et le voisin du dessous. Si un plombier doit venir le dimanche, comptez ${h.rng(f.bas, f.haut)} le soir, la nuit ou le week-end d’après les prix publiés ; au-delà de ${h.eur(f.alerte)} sur ce créneau, refusez.` },
        { q: 'Le propriétaire de mon studio à Rennes peut-il retenir le débouchage sur la caution ?', a: 'Seulement si le bouchon vient de l’usage et que vous ne l’avez pas fait traiter, justificatif à l’appui. Un bouchon dû à une canalisation mal posée ou usée ne peut pas vous être imputé. Signalez tout écoulement lent dès l’entrée dans les lieux, sur l’état des lieux.' },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'province'), w = est(h, 'wc', 'province'), d = h.M.deplacement('province');
      return `<h2>Prix d’un plombier à Rennes par problème</h2>
${grilleVille(h, 'Rennes', 'province')}
<h2>Locataire ou propriétaire : le partage en pratique</h2>
<p>Le principe est simple : le locataire paie l’entretien courant et les menues réparations liées à l’usage, le propriétaire paie ce qui vient de l’âge de l’installation, d’un défaut ou d’une pose mal faite. Appliqué à un studio rennais :</p>
<ul>
<li><strong>Pour le locataire</strong> : déboucher un évier ou une douche, changer le joint d’un robinet qui goutte, le flotteur ou le joint d’une chasse d’eau qui coule.</li>
<li><strong>Pour le propriétaire</strong> : un chauffe-eau qui ne chauffe plus, un groupe de sécurité à remplacer (${h.rng(g.bas, g.haut)} en journée), une canalisation vétuste qui fuit.</li>
</ul>
<p>En cas de doute, écrivez au propriétaire avant d’appeler : un message daté vaut mieux qu’une discussion après la facture.</p>
<h2>Petits ballons, grosse demande</h2>
<p>Les studios sont souvent équipés de petits chauffe-eau, vite vidés par deux douches de suite. Avant de conclure à une panne, attendez quelques heures : si l’eau revient tiède puis chaude, le ballon est simplement trop petit pour l’usage, ce qui relève d’une discussion avec le propriétaire, pas d’un dépannage. Vérifiez aussi le disjoncteur du chauffe-eau au tableau électrique.</p>
<h2>WC bouchés en colocation</h2>
<p>Lingettes et protections jetées dans les WC sont la première cause de bouchon dans les logements partagés. Le débouchage est publié à ${h.rng(w.bas, w.haut)} en journée : une affiche sur la porte coûte moins cher.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<p>La liste des réparations à la charge du locataire est l’annexe du ${h.src('decret87712', 'texte officiel sur les réparations du locataire')}. Les prix du chauffe-eau viennent de ${h.src('mesdepanneursResistance', 'MesDépanneurs (résistance)')} et de ${h.src('mesdepanneursThermostat', 'MesDépanneurs (thermostat)')} ; nos fourchettes sont des estimations, taxes et déplacement compris (souvent ${h.rng(d.min, d.max)} de ce total quand il est détaillé).</p>
<p>Le ${h.src('dgccrfEnquete', 'service de l’État contre les fraudes')} a relevé des anomalies chez une majorité des entreprises de dépannage contrôlées. Une plainte se dépose auprès de la direction départementale de la protection des populations d’Ille-et-Vilaine, via SignalConso.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-rennes-price',
    nav: 'Rennes',
    card: 'Rented studio, no hot water: who pays, and how much.',
    title: 'Plumber in Rennes, France: 2026 prices for water heaters',
    description: 'Plumber in Rennes: 2026 price of a broken water heater, a blocked shower or a leak, by day and in the evening, and what the tenant or landlord pays in France.',
    h1: 'Plumber in Rennes: what a call-out costs in 2026',
    intro: (h) => { const c = est(h, 'eau_chaude', 'province'); return `Plumber in Rennes, France: getting a water heater that no longer heats repaired usually costs ${h.rng(c.bas, c.haut)} during weekday daytime; above ${h.eur(c.alerte)} in the daytime, refuse.`; },
    resume: (h) => {
      const c = est(h, 'eau_chaude', 'province'), n = est(h, 'eau_chaude', 'province', 'hors'), e = est(h, 'evier', 'province');
      return `Rennes is one of France’s big student cities, and many of its homes are studios and shared flats let furnished. For a plumbing call-out, the first question there is often who pays, tenant or landlord. The estimator itself applies national prices, as no source measures a gap for the Ille-et-Vilaine. An electric water heater that no longer heats, fixed by replacing the element or thermostat, typically costs ${h.rng(c.bas, c.haut)} by day and ${h.rng(n.bas, n.haut)} in the evening, at night or at the weekend. It is almost never the tenant’s bill: upkeep of major equipment falls to the landlord. A shower or basin clogged through use, on the other hand, is the tenant’s: ${h.rng(e.bas, e.haut)} by day from a plumber, often nothing with a plunger and an unscrewed trap.`;
    },
    faqs: (h) => {
      const f = est(h, 'fuite', 'province', 'hors');
      return [
        { q: 'I am a student in Rennes with no hot water: who calls the plumber?', a: 'Tell the landlord or letting agency in writing, with the date and a photo of the tank: it is up to them to arrange and pay for repairing a broken water heater, unless you caused the fault. If you call a plumber yourself without their agreement, reimbursement is not guaranteed.' },
        { q: 'A leak on a Sunday in a Rennes flatshare: what should we do?', a: `Turn off the stopcock, mop up, tell the landlord and the neighbour below. If a plumber must come on Sunday, allow ${h.rng(f.bas, f.haut)} in the evening, at night or at the weekend based on published prices; above ${h.eur(f.alerte)} in that time slot, refuse.` },
        { q: 'Can my Rennes landlord take the unblocking cost from my deposit?', a: 'Only if the blockage came from use and you did not have it dealt with, with proof. A blockage caused by a badly laid or worn pipe cannot be charged to you. Report any slow drain when you move in, on the check-in inventory.' },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'province'), w = est(h, 'wc', 'province'), d = h.M.deplacement('province');
      return `<h2>Plumber prices in Rennes by problem</h2>
${grilleVille(h, 'Rennes', 'province')}
<h2>Tenant or landlord: the split in practice</h2>
<p>The principle is simple: the tenant pays for routine upkeep and small repairs arising from use; the landlord pays for whatever comes from the age of the installation, a defect or poor fitting. Applied to a Rennes studio:</p>
<ul>
<li><strong>Tenant</strong>: clearing a sink or shower, replacing the washer of a dripping tap, the float or seal of a running cistern.</li>
<li><strong>Landlord</strong>: a water heater that no longer heats, a safety valve to replace (${h.rng(g.bas, g.haut)} by day), a worn pipe that leaks.</li>
</ul>
<p>If in doubt, write to the landlord before calling: a dated message beats an argument after the bill.</p>
<h2>Small tanks, heavy use</h2>
<p>Studios often have small water heaters, emptied by two showers in a row. Before concluding it has failed, wait a few hours: if the water comes back lukewarm then hot, the tank is simply too small for the use, which is a matter to raise with the landlord, not a call-out. Check the heater’s breaker on the fuse board too.</p>
<h2>Blocked toilets in shared flats</h2>
<p>Wipes and sanitary products flushed down the toilet are the first cause of blockages in shared homes. Unblocking is published at ${h.rng(w.bas, w.haut)} by day: a notice on the door costs less.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<p>The list of repairs payable by the tenant is the annex to ${h.src('decret87712', 'official French list of tenant repairs')}. Water heater prices come from ${h.src('mesdepanneursResistance', 'MesDépanneurs (element)')} and ${h.src('mesdepanneursThermostat', 'MesDépanneurs (thermostat)')}; our ranges are estimates including VAT and call-out (often ${h.rng(d.min, d.max)} of that total when itemised).</p>
<p>The ${h.src('dgccrfEnquete', 'French fraud authority')} found irregularities at most of the call-out firms it checked. Complaints go to the Ille-et-Vilaine consumer protection office, through SignalConso.</p>
</details>`;
    },
  },
});
