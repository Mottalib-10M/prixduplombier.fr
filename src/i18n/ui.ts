import type { Locale } from './routes';
const fr = {
  updatedOn: 'Mis à jour le', editorialPolicy: 'Charte éditoriale', contactLabel: 'Contact', reviewedBy: 'Vérifié par',
  skipToContent: 'Aller au contenu', mainNav: 'Navigation principale', breadcrumbLabel: 'Fil d’Ariane', breadcrumbHome: 'Accueil', menuOpen: 'Ouvrir le menu',
  faqTitle: 'Questions fréquentes', relatedCalculators: 'Pages et calculs associés', sourcesTitle: 'Sources', writtenBy: 'Rédigé par',
  asOf: 'Prix relevés', lastUpdated: 'prix relus le', footerValidated: 'Sources : arrêté du 24 janvier 2017 et décret n° 87-712 (Légifrance), Service-public.fr, fiches de la répression des fraudes (DGCCRF) et de l’INC, Insee Première n° 1959, prix publiés par des guides de prix cités sur chaque page', footerBrowser: 'Sans compte · aucun e-mail ni numéro demandé · résultat immédiat · gratuit',
  footerDisclaimer: 'Site indépendant édité par Radif Partners. Ce n’est pas un site de l’administration ni un plombier : il ne vend aucune intervention, ne transmet aucun contact et ne touche aucune commission. Les prix affichés sont des estimations tirées de prix publiés : les tarifs des plombiers sont libres, seul le devis écrit remis avant l’intervention vous engage.', footerPopular: '', notFound: 'Cette page n’existe pas.',
  readMore: 'Lire la suite',
};
const en: typeof fr = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculations', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Prices collected', lastUpdated: 'prices reread on', footerValidated: 'Sources: French order of 24 January 2017 and decree 87-712 (Légifrance), Service-public.fr, DGCCRF and INC guidance, Insee Première no. 1959, prices published by the price guides cited on each page', footerBrowser: 'No account · no email or phone number asked · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. It is not a government site and not a plumber: it sells no call-out, passes on no contact details and takes no commission. Prices shown are estimates only, drawn from published prices, and not legal advice: plumber rates are free in France, and only the written quote given before the work binds you.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : fr; }
