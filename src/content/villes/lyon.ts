import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'lyon',
  group: 'villes',
  order: 3,
  tool: 'prix',
  outil: { defaultVille: 'lyon' },
  related: ['chauffe-eau', 'devis-plombier', 'assurance-plombier', 'paris', 'toulouse'],
  sources: ['mesdepanneursGroupe', 'mesdepanneursResistance', 'mesdepanneurs', 'decret87712', 'arrete2017'],
  fr: {
    slug: 'plombier-lyon-prix',
    nav: 'Lyon',
    card: 'Canuts, Presqu’île, chauffe-eau : les pannes lyonnaises et leurs prix.',
    title: 'Plombier Lyon : prix 2026 d’un chauffe-eau ou d’une fuite',
    description: 'Plombier à Lyon : prix 2026 d’un chauffe-eau en panne, d’une fuite ou d’un évier bouché, en journée et le soir, avec le partage locataire et propriétaire.',
    h1: 'Plombier à Lyon : le juste prix d’un dépannage en 2026',
    intro: (h) => { const c = est(h, 'eau_chaude', 'province'); return `À Lyon, rendre l’eau chaude à un ballon électrique coûte en général ${h.rng(c.bas, c.haut)} en journée ; en journée, refusez au-delà de ${h.eur(c.alerte)}.`; },
    resume: (h) => {
      const c = est(h, 'eau_chaude', 'province'), cn = est(h, 'eau_chaude', 'province', 'hors'), g = est(h, 'groupe_securite', 'province');
      return `À Lyon, quand le chauffe-eau électrique ne chauffe plus, le remplacement de la résistance ou du thermostat coûte couramment ${h.rng(c.bas, c.haut)} en journée et ${h.rng(cn.bas, cn.haut)} le soir, la nuit ou le week-end. Un groupe de sécurité qui coule se change pour ${h.rng(g.bas, g.haut)} en journée. Ces fourchettes sont nationales : Lyon reçoit le même prix que les autres villes de province, faute de mesure publique d’un écart. Dans les pentes de la Croix-Rousse, à Saint-Jean ou sur la Presqu’île, beaucoup d’appartements anciens ont des ballons installés dans des recoins, des tuyaux qui serpentent d’une pièce à l’autre et des évacuations peu pentues. Ces logements, souvent loués à des étudiants et à de jeunes actifs, posent toujours la même question : la réparation est-elle pour le locataire ou pour le propriétaire ? La réponse dépend de la pièce en cause, et elle est écrite dans le décret de 1987.`;
    },
    faqs: (h) => {
      const e = est(h, 'evier', 'province');
      return [
        { q: 'Étudiant à Lyon, mon ballon ne chauffe plus : dois-je payer le plombier ?', a: 'En général non. Le chauffe-eau et ses pièces usées par l’âge, comme la résistance ou le thermostat, relèvent du propriétaire. Prévenez-le par écrit, avec une photo, et laissez-le choisir le plombier. Si vous appelez vous-même sans son accord, il pourra contester le prix.' },
        { q: 'À Lyon, pourquoi l’évier d’un appartement ancien se bouche-t-il souvent ?', a: `Dans les immeubles anciens, l’évacuation de la cuisine parcourt parfois plusieurs mètres avec peu de pente : graisses et marc de café s’y déposent. Démontez d’abord le siphon. Si le plombier vient, comptez ${h.rng(e.bas, e.haut)} en journée.` },
        { q: 'Un plombier lyonnais peut-il me faire payer le devis ?', a: 'Oui, à condition de vous le dire avant de se déplacer : le devis doit indiquer s’il est gratuit ou payant. Un devis payant annoncé seulement une fois sur place n’est pas dû. Pour un dépannage, le devis écrit reste obligatoire quel que soit le montant.' },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'province'), gn = est(h, 'groupe_securite', 'province', 'hors'), d = h.M.deplacement('province');
      return `<h2>Prix d’un plombier à Lyon, problème par problème</h2>
${grilleVille(h, 'Lyon', 'province')}
<h2>Le chauffe-eau, panne lyonnaise numéro un</h2>
<p>Dans les petits logements du centre, le ballon électrique est souvent ancien et chauffe la nuit, aux heures creuses. Avant d’appeler, vérifiez deux choses : le disjoncteur du chauffe-eau au tableau électrique, et le contacteur qui le commande. Un ballon qui ne chauffe plus du tout a souvent une résistance ou un thermostat à changer ; un ballon qui fuit par la cuve, lui, est à remplacer, et ce n’est plus un dépannage mais un devis à part.</p>
<p>Le calcaire abîme résistance et groupe de sécurité. Si le tuyau sous le ballon laisse couler un filet continu, coupez l’arrivée d’eau froide du ballon : le remplacement du groupe coûte ${h.rng(g.bas, g.haut)} en journée, ${h.rng(gn.bas, gn.haut)} le soir, la nuit ou le week-end.</p>
<h2>Traboules, cours et accès difficiles</h2>
<p>Dans le Vieux-Lyon et sur les pentes, l’accès à un appartement passe parfois par une cour, un escalier étroit ou une traboule. Donnez au plombier l’adresse exacte, le code et l’étage. Un accès difficile peut justifier un supplément, mais seulement s’il est écrit sur le devis avant le travail. Le déplacement, souvent ${h.rng(d.min, d.max)} quand il est compté à part, est déjà dans nos totaux.</p>
<h2>Copropriétés et syndic</h2>
<p>Une fuite sur une canalisation commune, avant le robinet d’arrêt de votre logement, relève du syndic. Une fuite après ce robinet est la vôtre, ou celle de votre propriétaire si vous louez.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>Les prix du chauffe-eau, source par source</h2>
<p>Pour la résistance, ${h.src('mesdepanneursResistance', 'MesDépanneurs')} publie une fourchette posée et déplacement compris ; une autre de ses pages fait de même pour le thermostat. Pour le groupe de sécurité, une seule page publie un prix posé : ${h.src('mesdepanneursGroupe', 'celle du même réseau')}. Avec une seule source, exigez un devis détaillé. Les fuites et débouchages reprennent aussi les prix de ${h.src('mesdepanneurs', 'son guide général')}.</p>
<h2>Locataire ou propriétaire</h2>
<p>L’annexe du ${h.src('decret87712', 'texte officiel sur les réparations du locataire')} met à la charge du locataire les menues réparations : joints, clapets, flotteur de chasse d’eau, dégorgement des conduits. Le remplacement d’un équipement entier, comme le chauffe-eau, n’en fait pas partie.</p>
<h2>Le devis et le service des fraudes du Rhône</h2>
<p>L’${h.src('arrete2017', 'arrêté du 24 janvier 2017')} impose un devis détaillé avant tout dépannage. Une entreprise qui s’en passe peut être signalée sur SignalConso ; dans le Rhône, la direction départementale de la protection des populations reçoit ces signalements.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-lyon-price',
    nav: 'Lyon',
    card: 'Old flats, the Presqu’île, water heaters: Lyon’s breakdowns and their prices.',
    title: 'Plumber in Lyon, France: 2026 prices for water heater, leak',
    description: 'Plumber in Lyon: 2026 price for a broken water heater, a leak or a blocked sink, by day and in the evening, and how repairs split between tenant and landlord.',
    h1: 'Plumber in Lyon: the fair price of a call-out in 2026',
    intro: (h) => { const c = est(h, 'eau_chaude', 'province'); return `Plumber in Lyon, France: getting hot water back from an electric tank usually costs ${h.rng(c.bas, c.haut)} by day; by day, refuse above ${h.eur(c.alerte)}.`; },
    resume: (h) => {
      const c = est(h, 'eau_chaude', 'province'), cn = est(h, 'eau_chaude', 'province', 'hors'), g = est(h, 'groupe_securite', 'province');
      return `In Lyon, when an electric water heater stops heating, replacing the element or the thermostat usually costs ${h.rng(c.bas, c.haut)} by day and ${h.rng(cn.bas, cn.haut)} in the evening, at night or at weekends. A leaking safety valve is replaced for ${h.rng(g.bas, g.haut)} by day. These ranges are national: Lyon gets the same price as other cities outside Paris, for lack of any public measure of a gap. On the slopes of the Croix-Rousse, in Saint-Jean or on the Presqu’île, many older flats have tanks squeezed into corners, pipes winding from room to room and waste pipes with little fall. These homes, often let to students and young workers, always raise the same question: is the repair for the tenant or the landlord? The answer depends on the part involved, and it is written in a 1987 decree.`;
    },
    faqs: (h) => {
      const e = est(h, 'evier', 'province');
      return [
        { q: 'I am a student in Lyon and my tank no longer heats: must I pay the plumber?', a: 'Usually not. The water heater and parts worn out by age, such as the element or the thermostat, are the landlord’s responsibility. Tell them in writing, with a photo, and let them choose the plumber. If you call one yourself without their agreement, they may dispute the price.' },
        { q: 'In Lyon, why do sinks in older flats block so often?', a: `In old buildings the kitchen waste sometimes runs several metres with little fall, so grease and coffee grounds settle in it. Unscrew the trap first. If a plumber comes, expect ${h.rng(e.bas, e.haut)} by day. If the amount worries you, France’s consumer watchdog advises comparing with a second professional.` },
        { q: 'Can a Lyon plumber charge me for the quote?', a: 'Yes, provided they tell you before travelling: the quote must state whether it is free or paid for. A paid quote announced only once on site is not owed. For a call-out, a written quote is compulsory whatever the amount.' },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'province'), gn = est(h, 'groupe_securite', 'province', 'hors'), d = h.M.deplacement('province');
      return `<h2>Plumber prices in Lyon, problem by problem</h2>
${grilleVille(h, 'Lyon', 'province')}
<h2>The water heater, Lyon’s number-one breakdown</h2>
<p>In small central flats the electric tank is often old and heats at night, during off-peak hours. Before calling, check two things: the water heater’s breaker on the fuse board, and the switch that controls it. A tank that no longer heats at all often needs a new element or thermostat; a tank leaking from its body needs replacing, which is no longer a call-out but a separate quote.</p>
<p>Limescale wears out elements and safety valves. If the pipe under the tank lets out a steady trickle, close the tank’s cold-water supply: replacing the valve costs ${h.rng(g.bas, g.haut)} by day, ${h.rng(gn.bas, gn.haut)} in the evening, at night or at weekends.</p>
<h2>Traboules, courtyards and awkward access</h2>
<p>In Vieux-Lyon and on the slopes, getting to a flat sometimes means a courtyard, a narrow stair or a traboule, the city’s covered passageways. Give the plumber the exact address, code and floor. Difficult access can justify an extra, but only if it is written on the quote before work starts. The call-out, often ${h.rng(d.min, d.max)} when billed separately, is normally already in our totals.</p>
<h2>Shared buildings and the managing agent</h2>
<p>A leak on a shared pipe, before your flat’s shut-off valve, is for the managing agent (syndic). A leak after that valve is yours, or your landlord’s if you rent.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Water heater prices, source by source</h2>
<p>For the element, ${h.src('mesdepanneursResistance', 'MesDépanneurs')} publishes a fitted range with call-out included; another of its pages does the same for the thermostat. For the safety valve, a single page publishes a fitted price: ${h.src('mesdepanneursGroupe', 'one from the same network')}. With one source, insist on a detailed quote. Leaks and unblocking also use the prices in ${h.src('mesdepanneurs', 'its general guide')}.</p>
<h2>Tenant or landlord</h2>
<p>The annex to ${h.src('decret87712', 'official French list of tenant repairs')} makes the tenant pay for minor repairs: seals, tap valves, the cistern float, clearing waste pipes. Replacing a whole appliance, such as the water heater, is not among them.</p>
<h2>The quote and the Rhône consumer office</h2>
<p>The ${h.src('arrete2017', 'order of 24 January 2017')} requires a detailed quote before any call-out. A firm that skips it can be reported on SignalConso; in the Rhône, the local consumer protection office receives those reports.</p>
</details>`;
    },
  },
});
