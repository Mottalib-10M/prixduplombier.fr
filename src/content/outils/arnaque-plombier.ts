import { defineGuide, type Helpers } from '../../lib/guide-types';

const ex = (h: Helpers) => ({ w: h.M.estimer('wc'), wn: h.M.estimer('wc', 'hors'), f: h.M.estimer('fuite'), fn: h.M.estimer('fuite', 'hors') });

export default defineGuide({
  id: 'arnaque-plombier',
  group: 'droits',
  order: 3,
  tool: 'prix',
  outil: { facture: true },
  related: ['devis-plombier', 'plombier-urgence', 'wc-bouches', 'assurance-plombier'],
  sources: ['dgccrfArnaques', 'dgccrfEnquete', 'signalConso', 'arrete2017'],
  fr: {
    slug: 'arnaque-plombier-recours',
    nav: 'Arnaque et recours',
    card: 'Les signes d’un prix abusif chez un plombier, et quoi faire avant et après la facture.',
    title: 'Arnaque plombier 2026 : repérer un prix abusif, recours',
    description: 'Arnaque au plombier : les signes d’un prix abusif avant le dépannage, ce que relève l’État, et les recours après une facture excessive, jusqu’au juge.',
    h1: 'Arnaque au plombier : repérer un prix abusif, et réagir',
    raccourcis: [{ label: 'Il est devant moi', href: '#outil' }, { label: 'J’ai déjà payé', href: '#recours' }],
    intro: 'Le plombier vous annonce un prix qui paraît énorme, ou vous avez déjà payé ? Tapez le montant : vous saurez s’il est normal. Puis les recours.',
    resume: (h) => {
      const e = ex(h);
      return `Des WC bouchés se débouchent couramment pour ${h.rng(e.w.bas, e.w.haut)} en journée et ${h.rng(e.wn.bas, e.wn.haut)} le soir, la nuit ou le week-end ; une fuite visible se répare pour ${h.rng(e.f.bas, e.f.haut)} en journée. Une facture de 600 ou 900 euros pour ces mêmes dépannages ne relève pas du tarif libre : c’est le schéma que le service de l’État contre les fraudes décrit depuis des années. Dans son enquête de 2019 sur le dépannage à domicile, elle a reçu ${h.num(h.P.devis.plaintes_plomberie_2019)} plaintes visant la plomberie. Dans une enquête plus récente, ${h.pct(h.P.devis.taux_anomalie_2023, 0)} des entreprises contrôlées étaient en anomalie. Le scénario revient : numéro trouvé en tête d’une recherche ou sur un prospectus, prix d’appel bas au téléphone, pas de devis, travaux « indispensables » découverts sur place, paiement immédiat exigé, parfois en liquide. Le prix seul n’est pas une infraction ; l’absence de devis, les pratiques trompeuses et l’abus de faiblesse, si.`;
    },
    faqs: (h) => [
      { q: 'Le plombier refuse de partir tant que je n’ai pas payé : que faire ?', a: 'Il peut réclamer le paiement du travail fait, pas vous retenir ni vous menacer. Payez par carte ou chèque, jamais plus que le devis signé s’il y en a un, gardez la facture, puis contestez. En cas de menaces, appelez le 17 : l’intimidation pour obtenir un paiement peut constituer une extorsion.' },
      { q: 'Peut-on faire opposition à la carte bancaire après une arnaque au plombier ?', a: 'Non. L’opposition est réservée à la perte, au vol ou à l’usage frauduleux de la carte, pas à un désaccord sur le prix d’un paiement que vous avez fait vous-même. Faire opposition dans ce cas vous expose. Le recours passe par la réclamation écrite, le conciliateur ou le juge.' },
      { q: 'J’ai déjà payé une facture de plombier abusive : comment récupérer l’argent ?', a: 'Rassemblez le devis s’il existe, la facture, la preuve de paiement et des photos. Envoyez une réclamation écrite en recommandé, en demandant le remboursement de l’écart avec le prix habituel. Sans réponse, signalez l’entreprise sur SignalConso et saisissez un conciliateur de justice, gratuit.' },
    ],
    body: (h) => `<h2>Les signes d’une arnaque au plombier, avant qu’il commence</h2>
<ul>
<li><strong>« On verra sur place. »</strong> Le prix doit être annoncé avant le déplacement : c’est une obligation.</li>
<li><strong>Pas de devis écrit</strong>, ou un devis à signer une fois le travail fait. Voir ${h.a('devis-plombier', 'les 7 points du devis')}.</li>
<li><strong>Des travaux qui grossissent</strong> : des WC bouchés deviennent une « canalisation à refaire », une fuite de joint un « réseau à changer ».</li>
<li><strong>Un prospectus « numéros utiles »</strong> qui imite une mairie ou un service public : le ${h.src('dgccrfArnaques', 'service de l’État contre les fraudes')} les signale depuis longtemps.</li>
<li><strong>Le liquide exigé</strong>, ou un virement « tout de suite ».</li>
</ul>
<h2 id="recours">Après une facture abusive : les recours</h2>
<ol>
<li><strong>Écrivez à l’entreprise</strong>, en recommandé : le devis, le prix habituel, le remboursement demandé.</li>
<li><strong>Signalez-la sur ${h.src('signalConso', 'SignalConso')}</strong>, le site de l’État pour signaler une entreprise.</li>
<li><strong>Saisissez un conciliateur de justice</strong> : gratuit, il aide à trouver un accord.</li>
</ol>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>Ce qu’a constaté la répression des fraudes</h2>
<p>Le ${h.src('dgccrfEnquete', 'service de l’État contre les fraudes')} contrôle régulièrement le dépannage à domicile. Elle y retrouve des prix non affichés, des devis absents ou incomplets, des majorations non annoncées, et des entreprises éloignées qui se présentent comme des artisans du quartier. En 2023, ses agents ont mené environ ${h.num(h.P.devis.controles_2023)} contrôles dans ce secteur et constaté que les pratiques frauduleuses persistent, surtout dans les grandes villes.</p>
<h2>Les étapes suivantes, si l’accord échoue</h2>
<p>Le médiateur de la consommation dont l’entreprise doit vous donner les coordonnées, puis le juge : pour un litige de moins de 5 000 euros, une requête au tribunal judiciaire suffit, après une tentative de conciliation. Si vous avez été menacé, ou si l’on a profité de votre âge ou de votre détresse pour vous faire signer, portez plainte : l’abus de faiblesse est un délit. Rappel : l’${h.src('arrete2017', 'arrêté du 24 janvier 2017')} rend le devis obligatoire avant tout dépannage, et son absence pèse en votre faveur.</p>
<h2>Prévenir</h2>
<p>Gardez dans votre téléphone le numéro d’un plombier proche, ou de l’assistance de votre assurance. Repérez dès aujourd’hui le robinet d’arrêt de votre logement : une fuite coupée laisse le temps de comparer. Et regardez le prix habituel avant d’accepter, surtout la nuit : voir la page ${h.a('plombier-urgence', 'plombier en urgence')}.</p>
</details>`,
  },
  en: {
    slug: 'plumber-scam-remedies',
    nav: 'Scams and remedies',
    card: 'The signs of an abusive plumber price, and what to do before and after the bill.',
    title: 'Plumber scam in France 2026: abusive prices and remedies',
    description: 'Plumber scams in France: signs of an abusive price before the call-out, what the consumer authority found, and remedies after an excessive bill, up to court.',
    h1: 'Plumber scams in France: spotting an abusive price, and acting',
    raccourcis: [{ label: 'They are here now', href: '#outil' }, { label: 'I have already paid', href: '#recours' }],
    intro: 'Afraid of a plumber scam? The price quoted seems huge, or you have already paid? Type the amount to see whether it is normal. Then the remedies.',
    resume: (h) => {
      const e = ex(h);
      return `A blocked toilet is usually cleared for ${h.rng(e.w.bas, e.w.haut)} by day and ${h.rng(e.wn.bas, e.wn.haut)} in the evening, at night or at weekends; a visible leak is fixed for ${h.rng(e.f.bas, e.f.haut)} by day. A bill of 600 or 900 euros for the same jobs is not a matter of free pricing: it is the pattern France’s anti-fraud office has described for years. In its 2019 survey of home call-outs, it received ${h.num(h.P.devis.plaintes_plomberie_2019)} complaints about plumbers. In a more recent survey, ${h.pct(h.P.devis.taux_anomalie_2023, 0)} of the businesses checked had irregularities. The script repeats: a number found at the top of a search or on a leaflet, a low price on the phone, no quote, “essential” work discovered on site, immediate payment demanded, sometimes in cash. Price alone is not an offence; a missing quote, misleading practices and abuse of vulnerability are.`;
    },
    faqs: (h) => [
      { q: 'The plumber will not leave until I pay: what should I do?', a: 'They can ask to be paid for work done, not hold you or threaten you. Pay by card or cheque, never more than the signed quote if there is one, keep the invoice, then dispute it. If threatened, call 17, the French police: intimidation to obtain payment can amount to extortion.' },
      { q: 'Can I stop a card payment after a plumber scam in France?', a: 'No. A card stop is for loss, theft or fraudulent use of the card, not for a disagreement over a payment you made yourself. Stopping it in that case exposes you. The remedy is a written complaint, a conciliator or the court.' },
      { q: 'I have already paid an abusive plumber’s bill: how do I get money back?', a: 'Gather the quote if there is one, the invoice, proof of payment and photos. Send a written complaint by recorded letter asking for the difference with the usual price to be refunded. With no answer, report the business on SignalConso and refer it to a court conciliator, free of charge.' },
    ],
    body: (h) => `<h2>Signs of a plumber scam, before they start</h2>
<ul>
<li><strong>“We’ll see when I get there.”</strong> The price must be stated before travelling: it is an obligation.</li>
<li><strong>No written quote</strong>, or a quote to sign once the work is done. See ${h.a('devis-plombier', 'the 7 quote points')}.</li>
<li><strong>Work that keeps growing</strong>: a blocked toilet becomes a “drain to redo”, a worn washer a “whole system to replace”.</li>
<li><strong>A “useful numbers” leaflet</strong> imitating the town hall or a public service: the ${h.src('dgccrfArnaques', 'French anti-fraud office')} has warned about them for years.</li>
<li><strong>Cash demanded</strong>, or a transfer “right now”.</li>
</ul>
<h2 id="recours">After an abusive bill: your remedies</h2>
<ol>
<li><strong>Write to the business</strong> by recorded letter: the quote, the usual price, the refund you ask for.</li>
<li><strong>Report it on ${h.src('signalConso', 'SignalConso')}</strong>, the government site for reporting a business.</li>
<li><strong>Refer it to a court conciliator</strong>: free, they help reach an agreement.</li>
</ol>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>What the consumer authority found</h2>
<p>The ${h.src('dgccrfEnquete', 'French anti-fraud office')} regularly checks home call-out businesses. It finds prices not displayed, missing or incomplete quotes, unannounced surcharges, and distant firms posing as local tradespeople. In 2023 its officers carried out around ${h.num(h.P.devis.controles_2023)} checks in the sector and found that fraudulent practices persist, especially in large cities.</p>
<h2>Next steps if no agreement is reached</h2>
<p>The consumer mediator whose details the business must give you, then the court: for a dispute under 5,000 euros, an application to the judicial court is enough, after an attempt at conciliation. If you were threatened, or someone took advantage of your age or distress to make you sign, file a police complaint: abuse of weakness is an offence in France. Remember: the ${h.src('arrete2017', 'order of 24 January 2017')} makes a quote compulsory before any call-out, and its absence counts in your favour.</p>
<h2>Prevention</h2>
<p>Keep the number of a nearby plumber, or your insurer’s assistance line, in your phone. Find your home’s stop valve today: a leak that is shut off gives you time to compare. And check the usual price before agreeing, especially at night: see the page on ${h.a('plombier-urgence', 'emergency plumbers')}.</p>
</details>`,
  },
});
