import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'toulouse',
  group: 'villes',
  order: 4,
  tool: 'prix',
  outil: { defaultVille: 'toulouse' },
  related: ['debouchage-canalisation', 'wc-bouches', 'devis-plombier', 'montpellier', 'bordeaux'],
  sources: ['mesdepanneursWc', 'habitatpresto', 'abctravaux', 'incDevis', 'dgccrfArnaques'],
  fr: {
    slug: 'plombier-toulouse-prix',
    nav: 'Toulouse',
    card: 'Maisons de la périphérie, canalisations enterrées : débouchage et prix.',
    title: 'Plombier Toulouse : prix 2026 d’un débouchage ou d’une fuite',
    description: 'Plombier à Toulouse : prix 2026 d’une canalisation bouchée, d’un hydrocurage, de WC ou d’une fuite, de jour et le week-end, avec le seuil où refuser le prix.',
    h1: 'Plombier à Toulouse : prix d’un débouchage et d’une fuite en 2026',
    intro: (h) => { const c = est(h, 'canalisation', 'province'); return `À Toulouse, une canalisation bouchée se débouche en général pour ${h.rng(c.bas, c.haut)} en journée ; en journée, refusez au-delà de ${h.eur(c.alerte)}.`; },
    resume: (h) => {
      const c = est(h, 'canalisation', 'province'), hy = est(h, 'hydrocurage', 'province'), hyn = est(h, 'hydrocurage', 'province', 'hors');
      return `À Toulouse, l’agglomération s’est étendue par lotissements de maisons individuelles, de Colomiers à Balma et de Blagnac à Ramonville. Dans ces maisons, l’eau usée suit souvent une canalisation enterrée sous le jardin jusqu’au réseau public, et c’est là que se forment les bouchons les plus coûteux. Un débouchage au furet coûte couramment ${h.rng(c.bas, c.haut)} en journée. Quand il faut un hydrocurage, c’est-à-dire de l’eau projetée sous haute pression, comptez ${h.rng(hy.bas, hy.haut)} en journée et ${h.rng(hyn.bas, hyn.haut)} le soir, la nuit ou le week-end. Ces prix sont nationaux : nous n’avons aucune mesure publique d’un écart toulousain. Dans le centre, briques roses et immeubles anciens posent d’autres problèmes : évacuations étroites, colonnes communes, ballons d’eau chaude installés dans des cuisines minuscules. Dans tous les cas, le prix doit être écrit avant que le plombier commence.`;
    },
    faqs: (h) => {
      const w = est(h, 'wc', 'province', 'hors');
      return [
        { q: 'À Toulouse, faut-il accepter une inspection caméra pour une canalisation bouchée ?', a: 'Pas d’emblée. Un premier passage au furet ou à l’hydrocurage suffit le plus souvent. La caméra se justifie quand le bouchon revient, pour voir une racine, un tuyau cassé ou affaissé. Demandez son prix sur le devis, séparément du débouchage.' },
        { q: 'Combien coûtent des WC bouchés un dimanche à Toulouse ?', a: `Le soir, la nuit ou le week-end, comptez ${h.rng(w.bas, w.haut)} pour des WC sans sanibroyeur, et refusez au-delà de ${h.eur(w.alerte)} sur ce créneau. Une ventouse et de l’eau chaude règlent souvent le problème avant tout appel. Dans le doute, demandez le détail par écrit avant qu’il commence, et gardez bien la facture.` },
        { q: 'Dans un lotissement toulousain, qui paie la canalisation entre la maison et la rue ?', a: 'Jusqu’à la limite de votre terrain, la canalisation privée est à votre charge, ou à celle du propriétaire si vous louez et que le bouchon ne vient pas de votre usage. Au-delà, sous la voie publique, c’est le service d’assainissement qui intervient. Appelez-le si le regard de la rue déborde.' },
      ];
    },
    body: (h) => {
      const c = est(h, 'canalisation', 'province'), d = h.M.deplacement('province');
      return `<h2>Prix d’un plombier à Toulouse, problème par problème</h2>
${grilleVille(h, 'Toulouse', 'province')}
<h2>Le bouchon dans le jardin</h2>
<p>Une maison de lotissement a souvent un ou plusieurs regards, ces trappes carrées dans le jardin ou l’allée. Si l’eau ne s’évacue plus nulle part, ouvrez-les : un regard plein désigne un bouchon en aval, entre la maison et la rue. Le plombier commence en général au furet, pour ${h.rng(c.bas, c.haut)} en journée. S’il propose d’emblée l’hydrocurage, demandez pourquoi, et faites-le écrire sur le devis.</p>
<p>Les racines des arbres du jardin sont une cause fréquente : elles entrent par les joints des vieux tuyaux. Un débouchage les coupe, mais elles repoussent. Si le problème revient chaque année, demandez un devis de réparation de la canalisation, distinct du dépannage.</p>
<h2>Le centre ancien : petits volumes, gros délais</h2>
<p>Dans le centre, les rues étroites et le stationnement rallongent l’arrivée du plombier. Demandez une heure d’arrivée et vérifiez que le déplacement, souvent ${h.rng(d.min, d.max)} quand il est facturé à part, figure bien dans le prix annoncé.</p>
<h2>Les publicités dans la boîte aux lettres</h2>
<p>Des aimants et prospectus présentés comme des « numéros utiles » circulent dans toute la métropole. Ils renvoient parfois à des centrales d’appel qui envoient le premier intervenant libre, à des tarifs très au-dessus de ceux que nous publions. Gardez plutôt le numéro d’un plombier dont vous connaissez l’adresse.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>D’où viennent ces prix</h2>
<p>Le prix de l’hydrocurage d’une maison vient d’une seule source, ${h.src('mesdepanneursWc', 'la page débouchage de MesDépanneurs')}. Le débouchage au furet réunit cette page et ${h.src('habitatpresto', 'Habitatpresto')} ; la majoration du soir s’appuie aussi sur ${h.src('abctravaux', 'ABC Travaux')}.</p>
<h2>Le devis et les arnaques en Haute-Garonne</h2>
<p>La page de l’${h.src('incDevis', 'INC sur l’information des prix')} détaille les mentions d’un devis de dépannage. Le ${h.src('dgccrfArnaques', 'service de l’État contre les fraudes décrit les faux numéros d’urgence')} glissés dans les boîtes aux lettres. En Haute-Garonne, la direction départementale de la protection des populations reçoit les signalements faits sur SignalConso.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-toulouse-price',
    nav: 'Toulouse',
    card: 'Suburban houses, buried drains: unblocking and prices.',
    title: 'Plumber in Toulouse, France: 2026 prices for drains, leaks',
    description: 'Plumber in Toulouse: 2026 price for a blocked drain, high-pressure jetting, a toilet or a leak, by day and at weekends, and the amount at which to refuse.',
    h1: 'Plumber in Toulouse: drain and leak prices in 2026',
    intro: (h) => { const c = est(h, 'canalisation', 'province'); return `Plumber in Toulouse, France: a blocked drain is usually cleared for ${h.rng(c.bas, c.haut)} by day; by day, refuse above ${h.eur(c.alerte)}.`; },
    resume: (h) => {
      const c = est(h, 'canalisation', 'province'), hy = est(h, 'hydrocurage', 'province'), hyn = est(h, 'hydrocurage', 'province', 'hors');
      return `Toulouse has grown through estates of detached houses, from Colomiers to Balma and from Blagnac to Ramonville. In those houses waste water often follows a pipe buried under the garden to the public sewer, and that is where the most expensive blockages form. Clearing a drain with an auger usually costs ${h.rng(c.bas, c.haut)} by day. When high-pressure jetting is needed, expect ${h.rng(hy.bas, hy.haut)} by day and ${h.rng(hyn.bas, hyn.haut)} in the evening, at night or at weekends. These prices are national: we have no public measure of a Toulouse gap. In the centre, pink brick and old buildings bring other problems: narrow waste pipes, shared stacks, water heaters fitted into tiny kitchens. In every case, the price must be written down before the plumber starts.`;
    },
    faqs: (h) => {
      const w = est(h, 'wc', 'province', 'hors');
      return [
        { q: 'In Toulouse, should I accept a camera inspection for a blocked drain?', a: 'Not straight away. A first pass with an auger or jetting is usually enough. A camera is justified when the blockage keeps coming back, to spot a root, a broken or sagging pipe. Ask for its price on the quote, separately from the unblocking.' },
        { q: 'How much is a blocked toilet on a Sunday in Toulouse?', a: `In the evening, at night or at weekends, expect ${h.rng(w.bas, w.haut)} for a toilet without a macerator, and refuse above ${h.eur(w.alerte)} in that time slot. A plunger and hot water often solve it before any call. If in doubt, ask for the breakdown in writing before work starts, and keep the invoice safe.` },
        { q: 'On a Toulouse housing estate, who pays for the pipe between the house and the street?', a: 'Up to your property line, the private pipe is your cost, or the landlord’s if you rent and the blockage is not caused by your use. Beyond it, under the public road, the sewerage service steps in. Call it if the inspection chamber in the street overflows.' },
      ];
    },
    body: (h) => {
      const c = est(h, 'canalisation', 'province'), d = h.M.deplacement('province');
      return `<h2>Plumber prices in Toulouse, problem by problem</h2>
${grilleVille(h, 'Toulouse', 'province')}
<h2>The blockage in the garden</h2>
<p>An estate house often has one or more inspection chambers, the square covers in the garden or driveway. If water drains nowhere, lift them: a full chamber points to a blockage further down, between the house and the street. The plumber usually starts with an auger, for ${h.rng(c.bas, c.haut)} by day. If they propose jetting straight away, ask why, and have it written on the quote.</p>
<p>Tree roots from the garden are a frequent cause: they get in through the joints of old pipes. Unblocking cuts them, but they grow back. If the problem returns every year, ask for a separate quote to repair the pipe, distinct from the call-out.</p>
<h2>The old centre: tight spaces, longer waits</h2>
<p>In the centre, narrow streets and parking slow the plumber’s arrival. Ask for an arrival time and check that the call-out, often ${h.rng(d.min, d.max)} when billed separately, is included in the price quoted.</p>
<h2>Leaflets in the letterbox</h2>
<p>Magnets and leaflets dressed up as “useful numbers” circulate across the metropolitan area. They sometimes lead to call centres that dispatch whoever is free, at rates far above those we publish. Keep the number of a plumber whose address you know instead.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>Where these prices come from</h2>
<p>The price of jetting a house drain comes from a single source, ${h.src('mesdepanneursWc', 'MesDépanneurs’ unblocking page')}. Auger unblocking combines that page with ${h.src('habitatpresto', 'Habitatpresto')}; the evening surcharge also relies on ${h.src('abctravaux', 'ABC Travaux')}.</p>
<h2>Quotes and scams in the Haute-Garonne</h2>
<p>The ${h.src('incDevis', 'INC page on price information')} lists what a call-out quote must contain. The ${h.src('dgccrfArnaques', 'French anti-fraud office describes fake emergency numbers')} pushed through letterboxes. In the Haute-Garonne, the local consumer protection office receives reports made on SignalConso.</p>
</details>`;
    },
  },
});
