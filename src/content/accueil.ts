/**
 * Accueil des deux langues (page pilier, RECETTE §5) : titre, chapeau, bloc citable, FAQ et texte.
 * Tous les prix sont calculés par lib/engine/prix.ts à partir de params-2026.json, jamais écrits en dur ;
 * les seuls chiffres écrits sont ceux d'une source nommée (repères de params.references).
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { InterventionId } from '../lib/engine/prix';
import { cellule, lignes, reglePlafond } from '../lib/ville';
type Home = Omit<PageText, 'slug' | 'card' | 'nav'>;

/** Grille principale : chaque dépannage, de jour et le soir, la nuit ou le week-end, hors Paris puis à Paris et sa région. */
const grille = (h: Helpers) => lignes(h, h.M.INTERVENTIONS, (id: InterventionId) => {
  const c = (hr: 'jour' | 'hors', z: 'idf' | 'province') => cellule(h, h.M.estimer(id, hr, z));
  return [c('jour', 'province'), c('hors', 'province'), c('jour', 'idf'), c('hors', 'idf')];
});
/** Ce que chaque guide de prix publie, dépannage par dépannage : l'actif de données, montré tel quel. */
const releves = (h: Helpers) => h.M.INTERVENTIONS.flatMap((id: InterventionId) =>
  h.M.publies(id).map((p) => [h.P.interventions[id].court[h.lang], h.src(p.src as keyof typeof h.P.sources, h.P.sources[p.src as keyof typeof h.P.sources].label[h.lang].split(' — ')[0]), h.rng(p.min, p.max)]));

const ex = (h: Helpers) => ({
  f: h.M.estimer('fuite'), fn: h.M.estimer('fuite', 'hors'), fi: h.M.estimer('fuite', 'jour', 'idf'),
  wc: h.M.estimer('wc'), wcn: h.M.estimer('wc', 'hors'), ev: h.M.estimer('evier'), ca: h.M.estimer('canalisation'), hy: h.M.estimer('hydrocurage'),
  ec: h.M.estimer('eau_chaude'), gs: h.M.estimer('groupe_securite'), ch: h.M.estimer('chasse'), rf: h.M.estimer('recherche_fuite'),
  sup: h.M.supplementSoir('wc'), dp: h.M.deplacement('province'), di: h.M.deplacement('idf'), R: h.P.references,
});

export const HOME: Record<'fr' | 'en', Home> = {
  fr: {
    title: 'Prix plombier 2026 : fuite, WC bouchés, chauffe-eau, nuit',
    description: 'Prix d’un plombier en 2026 : fuite, WC bouchés, chauffe-eau, canalisation, de jour ou de nuit, par ville. Fourchette sourcée, seuil pour refuser, devis vérifié.',
    h1: 'Prix d’un plombier en 2026 : le juste prix avant d’appeler',
    intro: 'Dites-nous ce qui vous arrive : vous voyez le prix habituel d’un plombier et le montant au-delà duquel refuser.',
    resume: (h) => {
      const e = ex(h);
      return `Aucun barème ne fixe le prix d’un plombier : en France, ses tarifs sont libres. Les prix que publient plusieurs guides permettent pourtant de dire ce qui est courant. En journée, hors Paris, des WC bouchés se débouchent d’habitude pour ${h.rng(e.wc.bas, e.wc.haut)}, et une fuite visible, sous l’évier ou sur un tuyau, se répare pour ${h.rng(e.f.bas, e.f.haut)}, prix total taxes et déplacement compris. Le soir, la nuit ou le week-end, comptez environ +${h.eur(e.sup)} pour les WC : ${h.rng(e.wcn.bas, e.wcn.haut)}. Plus d’eau chaude à cause d’une résistance ou d’un thermostat : ${h.rng(e.ec.bas, e.ec.haut)} en journée. À Paris et dans sa région, où l’Insee mesure des prix supérieurs de 7 %, la même fuite coûte ${h.rng(e.fi.bas, e.fi.haut)} en journée. Ces montants sont des estimations tirées de prix publiés, pas un tarif officiel. Depuis le 1er avril 2017, le plombier doit remettre un devis écrit avant tout dépannage, quel que soit le montant.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'Combien coûte un plombier de l’heure ?', a: `Un site de devis travaux publie un taux horaire de ${h.rng(e.R.taux_horaire_province.min, e.R.taux_horaire_province.max)} hors taxes en province et de ${h.rng(e.R.taux_horaire_idf.min, e.R.taux_horaire_idf.max)} hors taxes en Île-de-France. Pour un dépannage, le taux horaire compte peu : la plupart des plombiers annoncent un forfait par intervention. Comparez donc le prix total, déplacement et pièces compris, plutôt que le prix d’une heure.` },
        { q: 'À partir de quel prix faut-il refuser un plombier ?', a: `Au-delà du montant « refusez au-delà de » que donne notre calcul pour votre problème et votre heure : aucun des guides de prix relevés ne va aussi haut. Pour une fuite visible, c’est ${h.eur(e.f.alerte)} en journée et ${h.eur(e.fn.alerte)} le soir, la nuit ou le week-end, hors Paris. Un prix plus élevé n’est pas interdit, les prix étant libres, mais il doit être justifié par écrit sur le devis.` },
        { q: 'Le plombier peut-il exiger d’être payé tout de suite ?', a: 'Pour une réparation urgente que vous avez demandée chez vous, payer à la fin de l’intervention, le jour même, est normal. Vous ne devez cependant que le prix écrit sur le devis que vous avez signé. Une ligne ajoutée sur la facture sans votre accord écrit n’est pas due. Payez par carte ou chèque pour garder une trace.' },
        { q: 'Existe-t-il un prix officiel du plombier ?', a: 'Non. Aucun texte ne fixe le prix d’un dépannage de plomberie : chaque plombier fixe le sien. La loi impose seulement d’afficher ses prix et de remettre un devis détaillé avant de commencer. Les fourchettes du site sont des estimations tirées de prix publiés ; seul le devis engage le professionnel.' },
        { q: 'Pourquoi les prix d’un plombier varient-ils autant selon les sites ?', a: 'Parce que chaque guide construit ses prix à sa façon : tarifs de son propre réseau, moyennes de rédaction, hors taxes ou taxes comprises, journée et urgence mêlées. Pour une même fuite, les fourchettes publiées vont de 100 à 450 euros. Notre calcul prend le milieu de ces prix et dit combien de sources il utilise.' },
        { q: 'Le déplacement du plombier est-il facturé en plus ?', a: `Souvent il est compris dans le forfait annoncé ; sinon, les guides le situent à ${h.rng(e.dp.min, e.dp.max)} en province et ${h.rng(e.di.min, e.di.max)} en Île-de-France. Nos fourchettes sont des prix totaux, déplacement compris. Demandez-le au téléphone : un déplacement découvert sur la facture, sans avoir été annoncé ni écrit sur le devis, se conteste.` },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<ul class="not-prose my-4 space-y-2 text-base font-semibold text-navy-900"><li>⚠ Coupez l’eau avant d’appeler : le robinet sous l’appareil, sinon celui près du compteur.</li><li>⚠ Devis écrit avant qu’il commence, même pour une petite somme.</li><li>⚠ Par carte ou chèque, jamais en liquide.</li></ul>
<h2>Trois questions à poser au téléphone</h2>
<ol>
<li><strong>Quel est le prix total ?</strong> Taxes, déplacement et pièces compris. Un plombier honnête peut donner une fourchette pour un problème courant ; « on verra sur place » sans aucun chiffre est un mauvais signe.</li>
<li><strong>Quelle entreprise vient, d’où ?</strong> Son nom et son numéro SIRET (le numéro officiel de l’entreprise). Un artisan installé près de chez vous facture moins de trajet qu’un dépanneur envoyé de l’autre bout du département.</li>
<li><strong>Y a-t-il un supplément de soir ou de week-end ?</strong> Demandez combien, en euros. Pour des WC bouchés le soir, la nuit ou le week-end, hors Paris, refusez au-delà de ${h.eur(e.wcn.alerte)}.</li>
</ol>
<h2>Les signes d’un plombier à éviter</h2>
<ul>
<li><strong>Un prix d’appel</strong> très bas affiché en ligne, sans rien de précis : il ne couvre pas un dépannage réel et sert à entrer chez vous.</li>
<li><strong>Le diagnostic qui s’aggrave</strong> une fois sur place : un simple bouchon devient « canalisation à remplacer », un joint qui fuit devient « robinetterie à changer entièrement ».</li>
<li><strong>Le devis présenté après le travail</strong>, ou pas de devis du tout.</li>
<li><strong>Un produit miracle</strong> vendu très cher pour « protéger » les canalisations, ou un contrat d’entretien signé dans l’urgence.</li>
<li><strong>La pression</strong> pour payer en espèces, tout de suite, sans facture détaillée.</li>
</ul>
<p>Si la facture dépasse ce qui était convenu, le guide ${h.a('arnaque-plombier', 'arnaque au plombier')} explique quoi faire, jusqu’au signalement sur ${h.src('signalConso', 'SignalConso')} (le site de l’État pour signaler une entreprise). Avant de signer, vérifiez le papier avec notre ${h.a('devis-plombier', 'contrôle du devis')}.</p>
<h2>Les dépannages les plus demandés</h2>
<h3>« Ça fuit »</h3>
<p>La fuite visible vient le plus souvent d’un joint fatigué, d’un raccord desserré ou d’un siphon fendu. La réparation prend rarement plus d’une heure : ${h.rng(e.f.bas, e.f.haut)} en journée hors Paris, ${h.rng(e.fn.bas, e.fn.haut)} le soir, la nuit ou le week-end. Le détail, cas par cas, est sur la page ${h.a('fuite-eau', 'fuite d’eau')}.</p>
<h3>« WC bouchés », « Évier ou douche bouché »</h3>
<p>Une ventouse, un furet manuel ou électrique viennent à bout de presque tous les bouchons domestiques. Prix habituel en journée : ${h.rng(e.wc.bas, e.wc.haut)} pour des WC, ${h.rng(e.ev.bas, e.ev.haut)} pour un évier, un lavabo ou une douche. Des WC avec broyeur (sanibroyeur) coûtent plus : un grand site de dépannage publie ${h.rng(e.R.sanibroyeur.min, e.R.sanibroyeur.max)}. Voir ${h.a('wc-bouches', 'WC bouchés')}.</p>
<h3>« L’eau remonte ailleurs »</h3>
<p>Quand plusieurs évacuations débordent en même temps, le bouchon est plus loin, dans la canalisation. Au furet ou à la machine : ${h.rng(e.ca.bas, e.ca.haut)} en journée. S’il faut l’eau sous haute pression (hydrocurage) : ${h.rng(e.hy.bas, e.hy.haut)}. En immeuble, la colonne commune relève du syndic : un grand site de dépannage publie ${h.rng(e.R.colonne.min, e.R.colonne.max)} pour la déboucher au camion. Voir ${h.a('debouchage-canalisation', 'débouchage de canalisation')}.</p>
<h3>« Plus d’eau chaude », « Le chauffe-eau goutte »</h3>
<p>Sur un chauffe-eau électrique, la panne la plus courante est la résistance ou le thermostat : ${h.rng(e.ec.bas, e.ec.haut)} en journée, pièce comprise. Un filet d’eau continu sous le ballon vient en général du groupe de sécurité, la pièce qui protège la cuve contre la surpression : ${h.rng(e.gs.bas, e.gs.haut)} pour le changer, alors que la pièce seule vaut ${h.rng(e.R.groupe_piece.min, e.R.groupe_piece.max)} d’après un fabricant de chauffe-eau. Quelques gouttes pendant la chauffe sont normales. Voir ${h.a('chauffe-eau', 'chauffe-eau en panne')}.</p>
<h3>« La chasse d’eau coule sans arrêt », « Fuite cachée »</h3>
<p>Une chasse d’eau qui coule se règle en changeant le mécanisme, le flotteur ou un joint : ${h.rng(e.ch.bas, e.ch.haut)} en journée. Rien ne presse : fermez le petit robinet derrière les WC et appelez en semaine. Une tache au plafond ou un compteur qui tourne alors que tout est fermé demande une recherche de fuite sans casse, ${h.rng(e.rf.bas, e.rf.haut)} en journée, souvent remboursée par l’assurance. Voir ${h.a('recherche-fuite', 'recherche de fuite')}.</p>
<h2>Prix d’un plombier : la grille 2026</h2>
<p>Le tableau reprend chaque dépannage, en journée puis le soir, la nuit et le week-end, hors de Paris et sa région, puis à Paris et dans sa région. Sous chaque prix habituel figure le montant au-delà duquel refuser, pour le même moment et le même lieu. Ce sont des prix totaux, taxes et déplacement compris, arrondis aux 5 euros : une estimation tirée des prix publiés, relus le ${h.date(h.P.retrieved_at)}.</p>
<details class="my-4"><summary class="cursor-pointer font-medium text-accent-700 underline">Voir tous les prix ▾</summary>
${h.table(['Dépannage', 'Journée', 'Soir, nuit, week-end', 'Paris et sa région, journée', 'Paris et sa région, soir, nuit, week-end'], grille(h), 'Prix habituel d’un plombier en 2026, taxes comprises (estimation)', ['l', 'r', 'r', 'r', 'r'])}
${reglePlafond(h)}
<p><strong>À retenir :</strong> le soir, la nuit et le week-end coûtent environ ${h.eur(e.sup)} de plus pour des WC bouchés. Si le problème peut attendre le lendemain, attendez : l’eau coupée, une fuite ne fait plus de dégâts. Pour ce qui ne peut pas attendre, voir ${h.a('plombier-urgence', 'plombier en urgence')}.</p>
</details>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">En savoir plus ▾</summary>
<h2>Le devis est obligatoire, avant tout travail</h2>
<p>Depuis le 1er avril 2017, l’${h.src('arrete2017', 'arrêté du 24 janvier 2017')} oblige les professionnels du dépannage, de la réparation et de l’entretien dans la maison, plombiers compris, à informer le client de leurs prix avant d’intervenir, puis à lui remettre un devis détaillé, quel que soit le montant. Le seuil de 150 euros qu’on lit encore sur certains sites a disparu. Le devis précise chaque prestation et chaque pièce avec son prix, les frais de déplacement et le total taxes comprises. La ${h.src('dgccrfFiche', 'fiche du service de l’État contre les fraudes sur le dépannage à domicile')} et la page de l’${h.src('incDevis', 'INC')} en donnent la liste complète.</p>
<p>Ces règles répondent à des abus anciens. Dans son enquête de 2019 sur le dépannage à domicile, le service de l’État contre les fraudes a recensé ${h.num(h.P.devis.plaintes_plomberie_2019)} plaintes visant la plomberie. Elle a encore contrôlé près de ${h.num(h.P.devis.controles_2023)} professionnels du secteur en 2023 ; dans une ${h.src('dgccrfEnquete', 'autre de ses enquêtes')}, ${h.pct(h.P.devis.taux_anomalie_2023, 0)} des entreprises contrôlées présentaient une anomalie, le plus souvent un défaut d’information sur les prix. Ses conseils sont résumés dans la page ${h.src('dgccrfArnaques', 'Dépannage à domicile : gare aux arnaques')}.</p>
<h2>D’où viennent ces prix</h2>
<p>Aucun texte ne fixe le prix d’un débouchage ou d’une réparation de fuite. Plutôt que d’en inventer un, nous avons relevé ce que publient trois sites de prix, chacun avec sa méthode : tarifs d’un réseau de dépanneurs, moyennes de rédaction, prix hors taxes pour certains. Leurs écarts montrent qu’un chiffre seul ne suffit pas : pour une fuite visible, les fourchettes publiées vont de 100 à 450 euros.</p>
<details class="my-4"><summary class="cursor-pointer font-medium text-accent-700 underline">Voir les prix publiés, site par site ▾</summary>
${h.table(['Dépannage', 'Site de prix', 'Prix publié (journée)'], releves(h), 'Prix publiés relevés pour chaque dépannage', ['l', 'l', 'r'])}
</details>
<p>Notre calcul prend le milieu des prix bas et le milieu des prix hauts : un site extrême ne déplace pas le résultat. Le montant « refusez au-delà de » part du prix publié le plus haut, plus 10 %. Chaque étape est détaillée sur la ${h.a('method', 'page méthode')}.</p>
<h2>Pourquoi un même dépannage peut coûter du simple au triple</h2>
<h3>Le moment</h3>
<p>Le soir, la nuit, le week-end et les jours fériés, les plombiers appliquent une majoration. Les guides la chiffrent très différemment : de +20 à +50 % pour l’un, jusqu’à +100 % pour un autre. Nous retenons +${h.pct(h.P.horaires.majoration_courante, 0)}, appliqués au prix habituel comme au montant à refuser.</p>
<h3>La ville</h3>
<p>L’${h.src('inseePrix', 'Insee')} a mesuré en 2022 des prix à la consommation supérieurs de 7 % à Paris et dans sa région par rapport à la province, l’écart venant surtout des services. Notre calcul compte donc 7 % de plus à Paris et dans sa région, rien ailleurs. Certains guides annoncent beaucoup plus pour Paris, sans mesure à l’appui.</p>
<h3>Le déplacement</h3>
<p>Il est souvent compris dans les forfaits publiés. Facturé à part, il va de ${h.rng(e.dp.min, e.dp.max)} en province à ${h.rng(e.di.min, e.di.max)} en Île-de-France d’après un site de devis travaux. Un plombier venu de loin le facture plus cher : c’est une raison de chercher un artisan proche.</p>
<h3>L’entreprise et l’installation</h3>
<p>Un artisan seul, un réseau franchisé et une plateforme d’intervention n’ont pas les mêmes coûts, et un tuyau encastré dans un mur ou un accès difficile allongent le travail. C’est la part de l’écart qu’aucun calcul ne prévoit, et la raison pour laquelle nous donnons une fourchette.</p>
<h2>Assurance habitation et propriétaire : qui paie ?</h2>
<p>La facture du plombier ne revient pas toujours à celui qui l’appelle. Trois règles décident, détaillées sur la page ${h.a('assurance-plombier', 'qui paie le plombier')}.</p>
<h3>Le dégât des eaux</h3>
<p>Si l’eau a abîmé votre logement ou celui d’un voisin, la garantie dégât des eaux de votre assurance habitation indemnise les dommages. Il faut déclarer le sinistre dans les ${h.num(h.P.assurance.declaration_jours_ouvres)} jours ouvrés, rappelle ${h.src('spDegatEaux', 'Service-public.fr')}. En revanche, la réparation du tuyau ou de l’appareil à l’origine de la fuite n’est en général pas couverte : la facture du plombier pour la réparation elle-même reste à votre charge ou à celle du propriétaire.</p>
<h3>La recherche de fuite</h3>
<p>Quand la fuite est cachée, sa recherche coûte cher. Entre assureurs, un accord prévoit que l’assureur de la personne qui a lancé la recherche la rembourse, tant que les frais restent sous ${h.eur(h.P.assurance.irsi_plafond_ht)} hors taxes, remise en état des dégâts causés par la recherche comprise ; la réparation de la cause est exclue (${h.src('quechoisirIrsi', 'Que Choisir')}). Gardez la facture.</p>
<h3>Locataire ou propriétaire</h3>
<p>Le ${h.src('decret87712', 'texte officiel sur les réparations du locataire')} met à la charge du locataire les menues réparations : remplacer les joints et colliers des canalisations et les déboucher (le « dégorgement »), changer les joints et clapets des robinets, les joints et flotteurs de la chasse d’eau. La fuite due à des canalisations usées par le temps relève au contraire du propriétaire, que le locataire doit prévenir, comme le rappelle ${h.src('spReparations', 'Service-public.fr')}. Le remplacement d’un équipement entier, un chauffe-eau par exemple, n’est jamais une réparation locative.</p>
<h2>Trouver un plombier fiable avant d’en avoir besoin</h2>
<p>Le pire moment pour choisir un plombier, c’est quand l’eau coule. Les premiers résultats d’un moteur de recherche sont souvent des annonces payées par des plateformes qui revendent l’appel au dépanneur disponible, parfois loin de chez vous. Mieux vaut noter dès aujourd’hui le numéro d’un artisan recommandé par un voisin, le syndic ou l’agence, et vérifier son nom et son numéro SIRET sur l’annuaire officiel des entreprises.</p>
<p>Le jour de la panne, quelques gestes limitent la facture. Repérez le robinet d’arrêt général, en général près du compteur d’eau, et sachez le fermer. Photographiez la fuite ou le bouchon avant l’arrivée du plombier : la photo sert à l’assurance et, en cas de litige, à montrer ce qui a été réparé. Demandez à garder les pièces remplacées, que vous pourrez montrer à un autre professionnel. Et si on vous propose sur place des travaux qui ne sont pas urgents, un ballon neuf ou une canalisation refaite, demandez un devis séparé et prenez le temps de le comparer : l’urgence ne vaut que pour ce qui arrête l’eau.</p>
<p>Enfin, gardez toutes les factures de plomberie du logement. Elles prouvent l’entretien en cas de sinistre, et un locataire y trouve la preuve qu’il a fait ses menues réparations à son départ.</p>
<h2>Ce que fait notre calcul, et ce qu’il ne fait pas</h2>
<p>Il calcule, sans rien vous demander, une fourchette de prix habituel, le montant au-delà duquel refuser et un verdict sur le prix qu’on vous annonce. Il ne vous met en relation avec aucun plombier et ne touche aucune commission. Il ne voit pas votre installation et ne remplace pas le devis, seul engagement du professionnel.</p>
</details>`;
    },
  },
  en: {
    title: 'Plumber prices in France 2026: leaks, toilets, water heaters',
    description: 'What a plumber costs in France in 2026: leaks, blocked toilets, water heaters and drains, by day or night and by city. A sourced range and a price to refuse.',
    h1: 'Plumber prices in France 2026: the fair price before you call',
    intro: 'Tell us what happened: you see the usual plumber price in France and the amount above which to say no.',
    resume: (h) => {
      const e = ex(h);
      return `No official scale sets what a plumber may charge in France: prices are free, and each business sets its own. What several French price guides publish still shows what is usual. On a weekday, outside Paris, unblocking a toilet usually costs ${h.rng(e.wc.bas, e.wc.haut)}, and fixing a visible leak under the sink or on a pipe ${h.rng(e.f.bas, e.f.haut)}, as a total including VAT and the call-out. In the evening, at night or at weekends, add about ${h.eur(e.sup)} for the toilet: ${h.rng(e.wcn.bas, e.wcn.haut)}. No hot water because of a failed element or thermostat: ${h.rng(e.ec.bas, e.ec.haut)} by day. In Paris and its region, where Insee measures prices 7% higher, the same leak costs ${h.rng(e.fi.bas, e.fi.haut)} by day. These amounts are estimates drawn from published prices, not an official rate. Since 1 April 2017 a plumber must hand over a written quote before any call-out work, whatever the amount.`;
    },
    faqs: (h) => {
      const e = ex(h);
      return [
        { q: 'What is a plumber’s hourly rate in France?', a: `A building-quote website publishes ${h.rng(e.R.taux_horaire_province.min, e.R.taux_horaire_province.max)} an hour excluding VAT outside Paris, and ${h.rng(e.R.taux_horaire_idf.min, e.R.taux_horaire_idf.max)} excluding VAT in Île-de-France. For a call-out the hourly rate matters little: most plumbers quote a fixed price per job. Compare the total price, call-out and parts included, rather than the price of an hour.` },
        { q: 'At what price should I refuse a plumber?', a: `Above the “refuse above” amount the estimator gives for your problem and your time of day: none of the price guides we collected goes that high. For a visible leak outside Paris it is ${h.eur(e.f.alerte)} by day and ${h.eur(e.fn.alerte)} in the evening, at night or at weekends. A higher price is not illegal, as prices are free, but it must be justified in writing on the quote.` },
        { q: 'Can a plumber in France demand payment on the spot?', a: 'For an urgent repair you asked for at home, paying at the end of the job, the same day, is normal. You only owe the price written on the quote you signed, though. A line added to the bill without your written agreement is not due. Pay by card or cheque so that you keep a record.' },
        { q: 'Is there an official plumber rate in France?', a: 'No. No rule sets the price of a plumbing call-out: each plumber sets their own. The law only requires prices to be displayed and an itemised quote to be handed over before work starts. The ranges on this site are estimates drawn from published prices; only the quote binds the plumber.' },
        { q: 'Why do plumber prices vary so much between websites?', a: 'Because each guide builds its prices its own way: its network’s rates, editorial averages, with or without VAT, daytime and emergency mixed. For the same leak, published ranges run from 100 to 450 euros. The estimator takes the middle of those prices and tells you how many sources it uses.' },
        { q: 'Is the plumber’s call-out charge extra?', a: `It is often included in the fixed price; when it is not, guides put it at ${h.rng(e.dp.min, e.dp.max)} outside Paris and ${h.rng(e.di.min, e.di.max)} in Île-de-France. Our ranges are totals, call-out included. Ask about it on the phone: a call-out charge that appears on the bill without being announced or written on the quote can be disputed.` },
      ];
    },
    body: (h) => {
      const e = ex(h);
      return `<ul class="not-prose my-4 space-y-2 text-base font-semibold text-navy-900"><li>⚠ Turn the water off before you call: the valve under the fixture, otherwise the one by the meter.</li><li>⚠ A written quote before work starts, even for a small sum.</li><li>⚠ By card or cheque, never in cash.</li></ul>
<h2>Three questions to ask on the phone</h2>
<ol>
<li><strong>What is the total price?</strong> VAT, call-out and parts included. An honest plumber can give a range for a common problem; “we’ll see when I get there” with no figure at all is a bad sign.</li>
<li><strong>Which business is coming, and from where?</strong> Its name and SIRET number (the company’s official registration number). A tradesman based near you bills less travel than a call-out firm sent from the other end of the département.</li>
<li><strong>Is there an evening or weekend surcharge?</strong> Ask how much, in euros. For a blocked toilet in the evening, at night or at weekends, outside Paris, refuse above ${h.eur(e.wcn.alerte)}.</li>
</ol>
<h2>Signs of a plumber to avoid</h2>
<ul>
<li><strong>A teaser price</strong> shown online, very low and vague: it does not cover a real repair and only gets the plumber through your door.</li>
<li><strong>A diagnosis that grows</strong> once on site: a simple blockage becomes “the pipe must be replaced”, a leaking washer becomes “all the taps need changing”.</li>
<li><strong>A quote produced after the work</strong>, or no quote at all.</li>
<li><strong>A miracle product</strong> sold at a high price to “protect” your pipes, or a maintenance contract signed in a hurry.</li>
<li><strong>Pressure</strong> to pay cash, right away, without an itemised invoice.</li>
</ul>
<p>If the bill goes beyond what was agreed, the guide to ${h.a('arnaque-plombier', 'plumber scams')} explains what to do, up to reporting the business on ${h.src('signalConso', 'SignalConso')}, the French government’s complaints site. Before signing, go through the paper with our ${h.a('devis-plombier', 'quote checklist')}.</p>
<h2>The call-outs people need most</h2>
<h3>“Something is leaking”</h3>
<p>A visible leak usually comes from a worn washer, a loose fitting or a cracked trap. The repair rarely takes more than an hour: ${h.rng(e.f.bas, e.f.haut)} by day outside Paris, ${h.rng(e.fn.bas, e.fn.haut)} in the evening, at night or at weekends. Case-by-case details are on the ${h.a('fuite-eau', 'water leak')} page.</p>
<h3>“Blocked toilet”, “Blocked sink or shower”</h3>
<p>A plunger, or a hand or electric auger, clears almost every household blockage. Usual daytime price: ${h.rng(e.wc.bas, e.wc.haut)} for a toilet, ${h.rng(e.ev.bas, e.ev.haut)} for a sink, basin or shower. A toilet with a macerator (the pump-and-grinder unit often fitted in added bathrooms) costs more: a large call-out website publishes ${h.rng(e.R.sanibroyeur.min, e.R.sanibroyeur.max)}. See ${h.a('wc-bouches', 'blocked toilet')}.</p>
<h3>“Water comes up elsewhere”</h3>
<p>When several drains overflow at once, the blockage is further down the pipe. With an auger or a machine: ${h.rng(e.ca.bas, e.ca.haut)} by day. If high-pressure water jetting is needed: ${h.rng(e.hy.bas, e.hy.haut)}. In a block of flats the shared stack is the managing agent’s business: a large call-out website publishes ${h.rng(e.R.colonne.min, e.R.colonne.max)} for clearing it with a jetting truck. See ${h.a('debouchage-canalisation', 'blocked drain')}.</p>
<h3>“No hot water”, “Water heater dripping”</h3>
<p>On an electric water heater, the most common fault is the heating element or the thermostat: ${h.rng(e.ec.bas, e.ec.haut)} by day, part included. A steady trickle under the tank usually comes from the safety valve unit, which protects the tank against excess pressure: ${h.rng(e.gs.bas, e.gs.haut)} to replace it, while a water-heater maker prices the part alone at ${h.rng(e.R.groupe_piece.min, e.R.groupe_piece.max)}. A few drops while it heats are normal. See ${h.a('chauffe-eau', 'water heater breakdown')}.</p>
<h3>“Toilet keeps running”, “Hidden leak”</h3>
<p>A running cistern is fixed by replacing the flush mechanism, the float or a seal: ${h.rng(e.ch.bas, e.ch.haut)} by day. Nothing is urgent: close the small valve behind the toilet and call on a weekday. A stain on the ceiling, or a meter that turns while every tap is shut, calls for non-destructive leak detection, ${h.rng(e.rf.bas, e.rf.haut)} by day, often repaid by insurance. See ${h.a('recherche-fuite', 'leak detection')}.</p>
<h2>Plumber prices in France: the 2026 grid</h2>
<p>The table lists each call-out by day, then in the evening, at night and at weekends, outside the Paris region and inside it. Under each usual price is the amount above which to refuse, for the same time and place. These are totals including VAT and the call-out, rounded to 5 euros: an estimate drawn from published prices, reread on ${h.date(h.P.retrieved_at)}.</p>
<details class="my-4"><summary class="cursor-pointer font-medium text-accent-700 underline">See all prices ▾</summary>
${h.table(['Call-out', 'Daytime', 'Evening, night, weekend', 'Paris region, daytime', 'Paris region, evening, night, weekend'], grille(h), 'Usual plumber prices in France in 2026, estimate incl. VAT', ['l', 'r', 'r', 'r', 'r'])}
${reglePlafond(h)}
<p><strong>Remember:</strong> evenings, nights and weekends cost about ${h.eur(e.sup)} more for a blocked toilet. If the problem can wait until the next day, wait: once the water is off, a leak does no more damage. For what cannot wait, see ${h.a('plombier-urgence', 'emergency plumber')}.</p>
</details>
<details class="my-6"><summary class="cursor-pointer text-lg font-semibold text-accent-700 underline">Find out more ▾</summary>
<h2>A quote is compulsory, before any work</h2>
<p>Since 1 April 2017 the ${h.src('arrete2017', 'order of 24 January 2017')} has required call-out, repair and maintenance businesses in the home, plumbers included, to tell customers their prices before starting and then to hand over an itemised quote, whatever the amount. The 150-euro threshold some websites still mention is gone. The quote lists each task and each part with its price, the call-out charge and the total including VAT. The ${h.src('dgccrfFiche', 'consumer protection authority’s guide to home call-outs')} and the ${h.src('incDevis', 'INC')}, the national consumer institute, give the full list.</p>
<p>These rules answer long-standing abuses. In its 2019 survey of home call-outs the French anti-fraud office counted ${h.num(h.P.devis.plaintes_plomberie_2019)} complaints about plumbing. It still checked close to ${h.num(h.P.devis.controles_2023)} businesses in the sector in 2023; in ${h.src('dgccrfEnquete', 'another of its surveys')}, ${h.pct(h.P.devis.taux_anomalie_2023, 0)} of the businesses checked had irregularities, most often missing price information. Its advice is summed up on the page ${h.src('dgccrfArnaques', 'Dépannage à domicile : gare aux arnaques')} (in French).</p>
<h2>Where these prices come from</h2>
<p>No French rule sets the price of unblocking a drain or fixing a leak. Rather than invent one, we collected what three price sites publish, each with its own method: a call-out network’s rates, editorial averages, prices excluding VAT for some. The gaps between them show that one figure is not enough: for a visible leak, published ranges run from 100 to 450 euros.</p>
<details class="my-4"><summary class="cursor-pointer font-medium text-accent-700 underline">See the published prices, site by site ▾</summary>
${h.table(['Call-out', 'Price site', 'Published price (daytime)'], releves(h), 'Published prices collected for each call-out', ['l', 'l', 'r'])}
</details>
<p>The estimator takes the middle of the low prices and the middle of the high prices, so one extreme site does not move the result. The “refuse above” amount starts from the highest published price plus 10%. Every step is set out on the ${h.a('method', 'method page')}.</p>
<h2>Why the same call-out can cost one, two or three times as much</h2>
<h3>The time of day</h3>
<p>In the evening, at night, at weekends and on bank holidays, plumbers add a surcharge. Guides put it very differently: +20 to +50% for one, up to +100% for another. We use +${h.pct(h.P.horaires.majoration_courante, 0)}, applied to the usual price and to the amount to refuse.</p>
<h3>The city</h3>
<p>${h.src('inseePrix', 'Insee')}, the national statistics office, measured consumer prices 7% higher in Paris and its region than in the rest of France in 2022, the gap coming mostly from services. The estimator therefore adds 7% in the Paris region and nothing elsewhere. Some guides claim much more for Paris, with no measurement behind it.</p>
<h3>The call-out charge</h3>
<p>It is often included in published fixed prices. Charged separately, it runs from ${h.rng(e.dp.min, e.dp.max)} outside Paris to ${h.rng(e.di.min, e.di.max)} in Île-de-France according to a building-quote website. A plumber coming from far away charges more for it: one more reason to look for a local tradesman.</p>
<h3>The business and your plumbing</h3>
<p>A self-employed plumber, a franchise network and a call-out platform do not have the same costs, and a pipe inside a wall or difficult access makes the job longer. That is the part of the gap no calculation predicts, and the reason we give a range.</p>
<h2>Home insurance and landlord: who pays?</h2>
<p>The plumber’s bill does not always fall on whoever made the call. Three rules decide, set out on the page ${h.a('assurance-plombier', 'who pays the plumber')}.</p>
<h3>Water damage</h3>
<p>If water has damaged your home or a neighbour’s, the water damage cover in your home insurance pays for the damage. The claim must be made within ${h.num(h.P.assurance.declaration_jours_ouvres)} working days, as ${h.src('spDegatEaux', 'Service-public.fr')} reminds readers. Repairing the pipe or appliance that caused the leak, however, is generally not covered: the plumber’s bill for the repair itself stays with you or with the landlord.</p>
<h3>Leak detection</h3>
<p>When the leak is hidden, finding it is expensive. Between French insurers, an agreement provides that the insurer of the person who started the search repays it, as long as the costs stay below ${h.eur(h.P.assurance.irsi_plafond_ht)} excluding VAT, including making good the damage the search caused; repairing the cause is excluded (${h.src('quechoisirIrsi', 'Que Choisir')}). Keep the invoice.</p>
<h3>Tenant or landlord</h3>
<p>The ${h.src('decret87712', 'official French list of tenant repairs')} makes the tenant pay for minor repairs: replacing pipe washers and clamps and clearing blocked pipes, changing tap washers and valves, and the seals and float of the toilet cistern. A leak caused by pipes worn out by age is the landlord’s cost, and the tenant must tell them, as ${h.src('spReparations', 'Service-public.fr')} explains. Replacing a whole appliance, such as a water heater, is never a tenant repair.</p>
<h2>Find a reliable plumber before you need one</h2>
<p>The worst moment to choose a plumber is while water is pouring out. The top search results are often adverts paid for by platforms that sell your call on to whichever call-out firm is free, sometimes far from you. It is better to note today the number of a tradesman recommended by a neighbour, the managing agent or the letting agency, and to check their name and SIRET number on the official French business register.</p>
<p>On the day of the breakdown, a few steps keep the bill down. Find the main stopcock, usually near the water meter, and learn how to close it. Take photos of the leak or blockage before the plumber arrives: the pictures help with the insurer and, in a dispute, show what was repaired. Ask to keep any parts replaced, so you can show them to another professional. And if work that is not urgent is suggested on the spot, a new tank or a re-laid pipe, ask for a separate quote and take time to compare: urgency only covers what stops the water.</p>
<p>Finally, keep every plumbing invoice for the home. They prove upkeep if you ever make a claim, and a tenant can use them to show the minor repairs were done when moving out.</p>
<h2>What the estimator does and does not do</h2>
<p>It works out, without asking you for anything, a usual price range, the amount above which to refuse and a verdict on the price you are quoted. It puts you in touch with no plumber and takes no commission. It cannot see your plumbing and does not replace the quote, which alone binds the plumber.</p>
</details>`;
    },
  },
};
