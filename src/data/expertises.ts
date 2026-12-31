import { cta } from './site'

export const expertises = {
  path: '/expertises',
  breadcrumb: 'Expertises métiers',
  meta: {
    title: 'Expertises métiers : l’IA selon votre activité · AGS & Co',
    description:
      'Courtage en assurance, gestion de patrimoine, promotion immobilière, fonctions commerciales, administratives et de direction : l’IA vue depuis votre métier.',
  },
  hero: {
    title: { lead: 'On part de votre métier,', rest: 'pas de l’outil.' },
    intro: 'Les mêmes technologies servent partout. Ce qui change, ce sont vos règles, vos documents et ce que vous devez valider vous-même.',
  },
  sectors: {
    title: { lead: 'Deux secteurs', rest: 'que nous suivons de près.' },
    items: [
      {
        name: 'Courtiers en assurance et CGP',
        text: 'Ressaisie sur les extranets, pièces manquantes, conformité après le rendez-vous : comment préparer les dossiers sans toucher au devoir de conseil.',
        link: { label: 'Voir la page courtiers et CGP', href: '/courtiers' },
      },
      {
        name: 'Promotion et commercialisation immobilières',
        text: 'Suivi des ventes, réseau de CGP, stock à jour : par où commencer quand l’équipe commerciale est réduite.',
        link: { label: 'Lire « Par où commencer »', href: '/blog/ia-promoteur-par-ou-commencer' },
      },
    ],
  },
  functions: {
    title: { lead: 'Et cinq fonctions', rest: 'présentes dans toutes les PME.' },
    text: 'Choisissez la vôtre pour voir des exemples.',
    link: cta.useCases,
  },
  approach: {
    title: { lead: 'Votre métier', rest: 'n’est pas cité ?' },
    text: 'C’est souvent le cas, et ce n’est pas un obstacle. Nous passons d’abord du temps avec les personnes qui font le travail. Si votre activité demande un expert que nous n’avons pas, nous vous le disons.',
  },
  closing: {
    title: { lead: 'Parlez-nous', rest: 'de votre métier.' },
    text: 'Quelques lignes suffisent. Nous vous répondons sous 24 h.',
    primary: cta.project,
    secondary: cta.useCases,
  },
}
