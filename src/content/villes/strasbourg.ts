import { defineGuide } from '../../lib/guide-types';
import { grilleVille, est } from '../../lib/ville';

export default defineGuide({
  id: 'strasbourg',
  group: 'villes',
  order: 7,
  tool: 'prix',
  outil: { defaultVille: 'strasbourg' },
  related: ['fuite-eau', 'chauffe-eau', 'plombier-urgence', 'lille'],
  sources: ['habitatpresto', 'mesdepanneurs', 'spDegatEaux', 'arrete2017'],
  fr: {
    slug: 'plombier-strasbourg-prix',
    nav: 'Strasbourg',
    card: 'Tuyau gelé, fuite après le dégel : les prix et les bons gestes.',
    title: 'Plombier Strasbourg : prix 2026, fuite et tuyau gelé l’hiver',
    description: 'Plombier à Strasbourg : prix 2026 d’une fuite, de WC bouchés ou d’un chauffe-eau en panne, de jour et le soir, et que faire quand un tuyau gèle en hiver.',
    h1: 'Plombier à Strasbourg : prix d’un dépannage en 2026',
    intro: (h) => { const j = est(h, 'fuite', 'province'); return `À Strasbourg, réparer une fuite visible coûte en général ${h.rng(j.bas, j.haut)} en journée, en semaine ; au-delà de ${h.eur(j.alerte)} en journée, refusez.`; },
    resume: (h) => {
      const j = est(h, 'fuite', 'province'), n = est(h, 'fuite', 'province', 'hors'), c = est(h, 'eau_chaude', 'province');
      return `À Strasbourg, notre calcul applique les prix nationaux : aucune source publique ne mesure un écart propre à l’Alsace pour la plomberie. Une fuite visible réparée coûte couramment ${h.rng(j.bas, j.haut)} en journée et ${h.rng(n.bas, n.haut)} le soir, la nuit ou le week-end. Ce qui distingue la ville, c’est le calendrier des pannes. Les hivers continentaux, plus froids qu’à l’ouest du pays, font geler les canalisations qui passent dans une cave, un garage ou un mur exposé au nord, et la fuite apparaît souvent au dégel, quand le tuyau fendu se remet sous pression. C’est aussi l’hiver que les chauffe-eau lâchent, au moment où l’on en a le plus besoin : remplacer une résistance ou un thermostat revient à ${h.rng(c.bas, c.haut)} en journée. Un prix au-delà de ces montants n’a rien d’alsacien : demandez qu’on vous l’explique par écrit avant que le travail commence.`;
    },
    faqs: (h) => {
      const j = est(h, 'fuite', 'province', 'hors');
      return [
        { q: 'Un tuyau a gelé à Strasbourg : faut-il appeler un plombier tout de suite ?', a: 'Pas forcément. Coupez l’eau au robinet d’arrêt général, puis réchauffez doucement le tuyau avec un sèche-cheveux, jamais avec une flamme. S’il est fendu, l’eau coulera au dégel : c’est là qu’il faut un plombier. Tant que l’eau est coupée, rien ne presse, et attendre le lundi évite la majoration du week-end.' },
        { q: 'Combien coûte un plombier le dimanche à Strasbourg pour une fuite ?', a: `D’après les prix publiés, ${h.rng(j.bas, j.haut)} le soir, la nuit ou le week-end, tarif majoré compris. Au-delà de ${h.eur(j.alerte)} sur ce créneau, aucun guide de prix ne le justifie : demandez le détail par écrit ou appelez quelqu’un d’autre.` },
        { q: 'À qui se plaindre d’un plombier abusif à Strasbourg ?', a: 'À la direction départementale de la protection des populations du Bas-Rhin, qui exerce les missions de la répression des fraudes dans le département. Le plus simple est de passer par SignalConso, qui transmet le signalement au bon service. Gardez le devis, la facture et la preuve de paiement.' },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'province'), w = est(h, 'wc', 'province'), d = h.M.deplacement('province');
      return `<h2>Prix d’un plombier à Strasbourg par problème</h2>
${grilleVille(h, 'Strasbourg', 'province')}
<h2>L’hiver alsacien : protéger les tuyaux avant la panne</h2>
<p>Les canalisations qui gèlent sont presque toujours les mêmes : arrivée d’eau dans une cave non chauffée, robinet extérieur de jardin, tuyau qui longe un mur froid dans un garage ou une maison à colombages mal isolée. Trois gestes évitent la plupart des appels d’urgence : purger le robinet extérieur avant les premières gelées, laisser un filet de chauffage dans les pièces où passent les tuyaux, et repérer à l’avance où se trouve le robinet d’arrêt général, souvent près du compteur.</p>
<p>Si l’eau ne coule plus un matin de grand froid, le tuyau est gelé mais pas forcément fendu. Coupez l’eau avant qu’il dégèle : vous saurez alors s’il fuit sans inonder la cave.</p>
<h2>Chauffe-eau et eau dure</h2>
<p>L’eau du réseau dépose du calcaire dans les ballons, plus ou moins selon le quartier. Avec les années, ce dépôt fatigue la résistance et fait goutter le groupe de sécurité, la petite pièce placée sous le ballon. Quelques gouttes pendant la chauffe sont normales ; un filet continu ne l’est pas. Le remplacement du groupe de sécurité est publié à ${h.rng(g.bas, g.haut)} en journée, pièce et déplacement compris.</p>
<h2>Les immeubles du centre et de la Neustadt</h2>
<p>Dans les grands immeubles anciens, les WC bouchés d’un appartement viennent parfois de la colonne commune. Avant de payer ${h.rng(w.bas, w.haut)} en journée pour un débouchage, demandez aux voisins du dessous si leur évacuation fonctionne : si tout l’immeuble est touché, c’est au syndic d’intervenir.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<p>Nos fourchettes sont des prix totaux, taxes et déplacement compris. Quand le déplacement est facturé à part, ${h.src('habitatpresto', 'Habitatpresto')} l’annonce à ${h.rng(d.min, d.max)} hors de l’Île-de-France ; ${h.src('mesdepanneurs', 'MesDépanneurs')} publie la plupart des fourchettes de dépannage que nous reprenons.</p>
<p>Après un dégât des eaux, la déclaration à l’assureur se fait dans les cinq jours ouvrés, selon ${h.src('spDegatEaux', 'Service-public.fr')}. Le devis écrit avant tout dépannage, quel que soit le montant, vient de l’${h.src('arrete2017', 'arrêté du 24 janvier 2017')}.</p>
</details>`;
    },
  },
  en: {
    slug: 'plumber-strasbourg-price',
    nav: 'Strasbourg',
    card: 'Frozen pipes and leaks after the thaw: prices and what to do.',
    title: 'Plumber in Strasbourg, France: 2026 prices and frozen pipes',
    description: 'Plumber in Strasbourg: 2026 price of a leak, a blocked toilet or a failed water heater, by day and in the evening, and what to do when a pipe freezes in winter.',
    h1: 'Plumber in Strasbourg: what a call-out costs in 2026',
    intro: (h) => { const j = est(h, 'fuite', 'province'); return `Plumber in Strasbourg, France: fixing a visible leak usually costs ${h.rng(j.bas, j.haut)} during weekday daytime; above ${h.eur(j.alerte)} in the daytime, refuse.`; },
    resume: (h) => {
      const j = est(h, 'fuite', 'province'), n = est(h, 'fuite', 'province', 'hors'), c = est(h, 'eau_chaude', 'province');
      return `For a plumber in Strasbourg the estimator uses national prices: no public source measures a gap specific to Alsace for plumbing. Repairing a visible leak typically costs ${h.rng(j.bas, j.haut)} by day and ${h.rng(n.bas, n.haut)} in the evening, at night or at the weekend. What sets the city apart is when things break. Continental winters, colder than in western France, freeze pipes running through cellars, garages or north-facing walls, and the leak often shows at the thaw, when a split pipe comes back under pressure. Winter is also when water heaters give up, just when you need them most: a new heating element or thermostat costs ${h.rng(c.bas, c.haut)} by day. A price above these amounts has nothing to do with Alsace: ask for the reason in writing before any work starts.`;
    },
    faqs: (h) => {
      const j = est(h, 'fuite', 'province', 'hors');
      return [
        { q: 'A pipe has frozen in Strasbourg: do I need a plumber straight away?', a: 'Not necessarily. Turn off the main stopcock, then warm the pipe gently with a hairdryer, never a flame. If it has split, water will run at the thaw, and that is when you need a plumber. While the water is off nothing is urgent, and waiting until Monday avoids the weekend surcharge.' },
        { q: 'What does a Sunday plumber cost in Strasbourg for a leak?', a: `Based on published prices, ${h.rng(j.bas, j.haut)} in the evening, at night or at the weekend, surcharge included. Above ${h.eur(j.alerte)} in that time slot no price guide supports it: ask for a written breakdown or call someone else. If the amount worries you, France’s consumer watchdog advises comparing with a second professional.` },
        { q: 'Where do I complain about an overcharging plumber in Strasbourg?', a: 'To the Bas-Rhin consumer protection office, which carries out the work of the French fraud authority in the département. The easiest route is SignalConso, the government reporting site, which forwards it to the right office. Keep the quote, the invoice and proof of payment.' },
      ];
    },
    body: (h) => {
      const g = est(h, 'groupe_securite', 'province'), w = est(h, 'wc', 'province'), d = h.M.deplacement('province');
      return `<h2>Plumber prices in Strasbourg by problem</h2>
${grilleVille(h, 'Strasbourg', 'province')}
<h2>Alsace winters: protect the pipes before they burst</h2>
<p>The pipes that freeze are nearly always the same ones: the supply in an unheated cellar, an outdoor garden tap, a pipe along a cold garage wall or in a poorly insulated half-timbered house. Three habits prevent most emergency calls: drain the outdoor tap before the first frost, keep a little heating on in rooms where pipes run, and find the main stopcock in advance, usually next to the meter.</p>
<p>If no water comes out on a bitterly cold morning, the pipe is frozen but not necessarily split. Turn the water off before it thaws: you will then see whether it leaks without flooding the cellar.</p>
<h2>Water heaters and hard water</h2>
<p>Mains water leaves limescale in hot-water tanks, more in some districts than others. Over the years it wears out the heating element and makes the safety valve under the tank drip. A few drops while heating are normal; a steady trickle is not. Replacing the safety valve unit is published at ${h.rng(g.bas, g.haut)} by day, part and call-out included.</p>
<h2>Old buildings in the centre and the Neustadt</h2>
<p>In large old blocks, a blocked toilet in one flat sometimes comes from the shared stack. Before paying ${h.rng(w.bas, w.haut)} by day for unblocking, ask the neighbours below whether their drains work: if the whole building is affected, the managing agent (syndic) should act.</p>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<p>Our ranges are total prices including VAT and call-out. When the call-out is billed separately, ${h.src('habitatpresto', 'Habitatpresto')} puts it at ${h.rng(d.min, d.max)} outside the Paris region; ${h.src('mesdepanneurs', 'MesDépanneurs')} publishes most of the repair ranges we use.</p>
<p>After water damage you must notify your insurer within five working days, according to ${h.src('spDegatEaux', 'Service-public.fr')}. The written quote before any call-out, whatever the amount, comes from the ${h.src('arrete2017', 'order of 24 January 2017')}.</p>
</details>`;
    },
  },
});
