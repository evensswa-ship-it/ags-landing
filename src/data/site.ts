import { contactHref } from './sujets'

export const site = {
  name: 'AGS & Co',
  url: 'https://www.agsandco.fr',
  email: 'evens@agsandco.fr',
  linkedin: 'https://www.linkedin.com/company/agsandco/?viewAsMember=true',
  calendly: 'https://calendly.com/evens-agsandco/45min',
}

export const cta = {
  /** Appel principal du site. Calendly n’est utilisé que sur /rencontre (cartes de visite). */
  project: { label: 'Présenter mon projet', href: contactHref('projet') },
  services: { label: 'Découvrir nos accompagnements', href: '/accompagnements' },
  workshop: { label: 'Participer à un atelier', href: '/ateliers-ia#participer' },
  workshopCompany: { label: 'Organiser un atelier dans mon entreprise', href: contactHref('atelier-entreprise') },
  workshopNetwork: { label: 'Organiser un atelier pour mon réseau', href: contactHref('atelier-reseau') },
  direction: { label: 'Échanger sur la direction IA externalisée', href: contactHref('direction-ia') },
  funding: { label: 'Étudier les possibilités d’accompagnement de mon projet', href: contactHref('dispositifs') },
  partner: { label: 'Échanger sur un partenariat', href: contactHref('partenariat') },
  useCases: { label: 'Voir les huit cas d’usage', href: '/cas-usage' },
  calculator: { label: 'Combien coûte mon processus ?', href: '/calculateur' },
  diag: { label: 'Faire le Diag IA gratuit, en 3 minutes', href: '/diag' },
  governance: { label: 'Comment vos données sont protégées', href: '/gouvernance' },
}

export const nav = {
  mainLabel: 'Navigation principale',
  homeLabel: "AGS & Co, retour à l’accueil",
  menuLabel: 'Menu',
  closeLabel: 'Fermer le menu',
  links: [
    { label: 'Accompagnements', href: '/accompagnements' },
    { label: 'Ateliers IA', href: '/ateliers-ia' },
    { label: 'Expertises métiers', href: '/expertises' },
    { label: 'Ressources', href: '/ressources' },
    { label: 'Le cabinet', href: '/a-propos' },
  ],
}

export const footer = {
  tagline: { lead: "L’IA au travail.", rest: 'Sous contrôle.' },
  place: 'Rouen · Paris',
  linkedinLabel: 'LinkedIn',
  legalLabel: 'Informations légales',
  contactLabel: 'Contact',
  groups: [
    {
      label: 'Le cabinet',
      links: [
        { label: 'Accompagnements', href: '/accompagnements' },
        { label: 'Conseil et stratégie IA', href: '/accompagnements/conseil-strategie-ia' },
        { label: 'Intégration et automatisation', href: '/accompagnements/integration-automatisation' },
        { label: 'Direction IA externalisée', href: '/accompagnements/direction-ia-externalisee' },
        { label: 'Ateliers IA', href: '/ateliers-ia' },
        { label: 'À propos', href: '/a-propos' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      label: 'Expertises et ressources',
      links: [
        { label: 'Expertises métiers', href: '/expertises' },
        { label: 'Courtiers et CGP', href: '/courtiers' },
        { label: 'Cas d’usage', href: '/cas-usage' },
        { label: 'Diag IA', href: '/diag' },
        { label: 'Calculateur', href: '/calculateur' },
        { label: 'Blog et veille IA', href: '/blog' },
        { label: 'Dispositifs et financements', href: '/dispositifs-financements' },
        { label: 'Gouvernance et sécurité', href: '/gouvernance' },
        { label: 'IA en Normandie', href: '/ia-entreprise-normandie' },
        { label: 'IA à Paris', href: '/ia-entreprise-paris' },
      ],
    },
  ],
  legal: [
    { label: 'Mentions légales', href: '/legal/mentions-legales' },
    { label: 'Confidentialité', href: '/legal/confidentialite' },
    { label: 'Données & RGPD', href: '/legal/rgpd' },
    { label: 'Cookies', href: '/legal/cookies' },
  ],
  partners: {
    text: 'Vous êtes un réseau, un cabinet, une ESN ou un expert métier ?',
    link: 'Échangeons sur un partenariat.',
    href: contactHref('partenariat'),
  },
  copyright: '© 2027 AGS & Co',
}

export const illustrativeTag = 'Exemple illustratif'

export const seo = {
  skipLabel: 'Aller au contenu',
  serviceType: "Conseil, intégration et accompagnement en transformation IA",
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Normandie' },
    { '@type': 'AdministrativeArea', name: 'Île-de-France' },
  ],
  keywords: [
    'conseil IA PME',
    'transformation IA',
    'intégration IA',
    'agents IA',
    'atelier IA dirigeants',
    'direction IA externalisée',
    'gouvernance IA',
  ],
  home: {
    title: 'Conseil et intégration IA pour PME · Rouen & Paris · AGS & Co',
    description:
      'Cabinet de conseil en transformation IA pour dirigeants et PME : ateliers, stratégie, intégration d’agents IA et direction IA externalisée. À Rouen et à Paris.',
  },
}
