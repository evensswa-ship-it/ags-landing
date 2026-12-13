export const site = {
  name: 'AGS & Co',
  url: 'https://www.agsandco.fr',
  email: 'evens@agsandco.fr',
  linkedin: 'https://www.linkedin.com/company/agsandco/?viewAsMember=true',
  calendly: 'https://calendly.com/evens-agsandco/45min',
}

export const cta = {
  primary: { label: 'Réserver un diagnostic', href: site.calendly },
  savings: { label: "Voir où l’IA vous fait gagner du temps", href: '/#cas-usage' },
  useCases: { label: "Voir les cas d’usage", href: '/#cas-usage' },
  offers: { label: 'Voir les offres', href: '/offres' },
  calculator: { label: 'Combien coûte mon processus ?', href: '/calculateur' },
  diag: { label: 'Faire le Diag IA gratuit, en 3 minutes', href: '/diag' },
  governance: { label: 'Comment vos données sont protégées', href: '/gouvernance' },
  write: { label: 'Ou décrivez-le par écrit', href: '/contact' },
}

export const nav = {
  mainLabel: 'Navigation principale',
  homeLabel: "AGS & Co, retour à l’accueil",
  menuLabel: 'Menu',
  closeLabel: 'Fermer le menu',
  links: [
    { label: 'Offres', href: '/offres' },
    { label: 'Diag IA', href: '/diag' },
    { label: 'Calculateur', href: '/calculateur' },
    { label: 'Blog', href: '/blog' },
    { label: 'Gouvernance', href: '/gouvernance' },
    { label: 'À propos', href: '/a-propos' },
  ],
}

export const footer = {
  tagline: { lead: "L’IA au travail.", rest: 'Sous contrôle.' },
  place: 'Rouen · Paris',
  linkedinLabel: 'LinkedIn',
  pagesLabel: 'Pages',
  legalLabel: 'Informations légales',
  contactLabel: 'Contact',
  pages: [
    { label: 'Accueil', href: '/' },
    { label: 'Offres', href: '/offres' },
    { label: 'Diag IA', href: '/diag' },
    { label: 'Calculateur', href: '/calculateur' },
    { label: 'Blog', href: '/blog' },
    { label: 'Gouvernance', href: '/gouvernance' },
    { label: 'À propos', href: '/a-propos' },
    { label: 'Contact', href: '/contact' },
    { label: 'IA en Normandie', href: '/ia-entreprise-normandie' },
    { label: 'IA à Paris', href: '/ia-entreprise-paris' },
    { label: 'Courtiers et CGP', href: '/courtiers' },
  ],
  legal: [
    { label: 'Mentions légales', href: '/legal/mentions-legales' },
    { label: 'Confidentialité', href: '/legal/confidentialite' },
    { label: 'Données & RGPD', href: '/legal/rgpd' },
    { label: 'Cookies', href: '/legal/cookies' },
  ],
  partners: {
    text: 'Vous êtes ESN, cabinet, intégrateur ou expert métier ?',
    link: 'Parlons partenariat.',
    href: '/contact',
  },
  copyright: '© 2026 AGS & Co',
}

export const illustrativeTag = 'Exemple illustratif'

export const seo = {
  skipLabel: 'Aller au contenu',
  serviceType: "Intégration de l’IA et automatisation des processus",
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Normandie' },
    { '@type': 'AdministrativeArea', name: 'Île-de-France' },
  ],
  keywords: [
    'collaborateur IA',
    'intégration IA',
    'agents IA',
    'automatisation des processus',
    'IA PME',
    'gouvernance IA',
  ],
  home: {
    title: 'Agents IA pour PME · Normandie & Paris · AGS & Co',
    description:
      'AGS & Co aide les PME de Normandie et de Paris à récupérer du temps grâce à des collaborateurs IA (agents IA). Diagnostic initial gratuit de 45 min.',
  },
}
