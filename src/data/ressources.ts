import { cta } from './site'

export const ressources = {
  path: '/ressources',
  breadcrumb: 'Ressources',
  meta: {
    title: 'Ressources IA gratuites pour PME · AGS & Co',
    description:
      'Diag IA en 3 minutes, calculateur du coût d’un processus, blog, dispositifs publics et gouvernance : les ressources gratuites d’AGS & Co pour les PME.',
  },
  hero: {
    title: { lead: 'Des ressources gratuites', rest: 'pour avancer à votre rythme.' },
    intro: 'Deux outils à utiliser tout de suite, et de quoi lire avant de décider.',
  },
  reading: { lead: 'À lire', rest: 'avant de décider.' },
  items: [
    { name: 'Diag IA', meta: 'En ligne · 3 minutes', text: 'Votre maturité IA sur cinq axes et trois actions à lancer vous-même.', href: '/diag', featured: true },
    { name: 'Calculateur de rentabilité', meta: 'En ligne · 2 minutes', text: 'Ce que coûte vraiment un processus manuel, temps perdu et reprises compris.', href: '/calculateur', featured: true },
    { name: 'Blog et veille IA', meta: 'Nouveaux articles chaque semaine', text: 'Des méthodes et des exemples chiffrés, métier par métier.', href: '/blog', featured: true },
    { name: 'Dispositifs et financements', meta: 'Sources officielles', text: 'Osez l’IA, France 2030, Bpifrance, France Num : qui fait quoi.', href: '/dispositifs-financements', featured: false },
    { name: 'Gouvernance et sécurité', meta: 'Pour vos équipes informatique et conformité', text: 'Droits, données, validation humaine et traçabilité.', href: '/gouvernance', featured: false },
    { name: 'Cas d’usage', meta: 'Huit exemples', text: 'Des situations courantes, avec le rôle de chacun et l’indicateur à suivre.', href: '/cas-usage', featured: false },
  ],
  closing: {
    title: { lead: 'Une question', rest: 'après votre lecture ?' },
    text: 'Écrivez-nous. Nous vous répondons sous 24 h.',
    primary: cta.project,
    secondary: cta.workshop,
  },
}
