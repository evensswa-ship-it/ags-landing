import { cta } from './site'

export const hero = {
  eyebrow: 'Cabinet de conseil en transformation IA · Rouen & Paris',
  title: { lead: 'Par où commencer avec l’IA', rest: 'dans votre entreprise ?' },
  subtitle:
    'Identifiez les usages rentables, accompagnez vos équipes et déployez les bonnes solutions avec un interlocuteur unique.',
  primary: cta.services,
  secondary: cta.workshop,
}

/** Section 4 : le cabinet et ses réseaux, réunis. Version longue sur /a-propos. */
export const about = {
  title: { lead: 'À qui confiez-vous', rest: 'votre projet ?' },
  people: [
    {
      name: 'Evens Augustin',
      role: 'Fondateur · Conseil et transformation IA',
      bio: 'Chef de projet informatique, Evens accompagne les dirigeants dans leurs décisions et le pilotage de leurs projets IA. Son expérience des systèmes d’information et du secteur de l’assurance lui permet de faire le lien entre les enjeux métiers et les équipes techniques.',
      photo: { src: '/team/evens-augustin.jpg', alt: 'Portrait d’Evens Augustin' },
    },
    {
      name: 'Naomie',
      role: 'Développement commercial et stratégie de marque',
      bio: 'Entrepreneure, elle a dirigé DesignByNao, son agence de communication. Elle mène les premiers échanges et s’assure que votre besoin est bien compris avant de parler de solution.',
      photo: { src: '/team/naomie.jpg', alt: 'Portrait de Naomie' },
    },
  ],
  networksLabel: 'Membre de',
  link: { label: 'Découvrir le cabinet', href: '/a-propos' },
}

/** Section 5 : les ateliers, en version courte. Le détail est sur /ateliers-ia. */
export const workshops = {
  title: { lead: 'Une demi-journée pour pratiquer,', rest: 'sur vos propres sujets.' },
  text: 'Vous prenez les outils en main et vous repartez avec de quoi continuer seul dès le lendemain.',
  cardLabel: 'Atelier pour dirigeants',
  cardLink: { label: 'Voir le programme', href: '/ateliers-ia' },
  otherLabel: 'Aussi sur devis',
  other: [cta.workshopCompany, cta.workshopNetwork],
}

export const ecosystem = {
  title: { lead: 'Nos réseaux.' },
  paragraphs: [
    'AGS & Co est membre de réseaux économiques et numériques, en Normandie et autour de l’IA en France.',
    'Nous y échangeons avec des dirigeants et des spécialistes. Cela nous aide à confronter nos idées à d’autres métiers que le nôtre.',
  ],
  /**
   * Adhésions uniquement. Logos officiels (sources dans brand/ecosysteme). `plate` : logo sombre,
   * posé sur une plaque claire plutôt que recoloré.
   */
  members: [
    {
      name: 'Normandie Numérique',
      href: 'https://normandie-numerique.fr/',
      linkLabel: 'Normandie Numérique, site officiel (nouvel onglet)',
      logo: { src: '/ecosysteme/normandie-numerique.webp', width: 1065, height: 249, display: 44 },
    },
    {
      name: 'Hub France IA',
      href: 'https://www.hub-franceia.fr/',
      linkLabel: 'Hub France IA, site officiel (nouvel onglet)',
      logo: { src: '/ecosysteme/hub-france-ia.webp', width: 640, height: 263, display: 56 },
      plate: true,
    },
    {
      name: 'Rouen Business & Audace',
      href: 'https://rba.business/',
      linkLabel: 'Rouen Business & Audace, site officiel (nouvel onglet)',
      logo: { src: '/ecosysteme/rba-rouen-business-audace.webp', width: 265, height: 138, display: 60 },
      plate: true,
    },
    {
      name: 'Rouen Normandie Rugby',
      href: 'https://rouennormandierugby.fr/',
      linkLabel: 'Rouen Normandie Rugby, site officiel (nouvel onglet)',
      logo: { src: '/ecosysteme/rouen-normandie-rugby.webp', width: 259, height: 320, display: 120 },
    },
  ],
  note: 'Ce sont des adhésions, pas des partenariats commerciaux.',
}

/** Section 7 : dispositifs publics, en version courte. Les faits sont dans dispositifs.ts. */
export const fundingTeaser = {
  title: { lead: 'Votre projet peut-il', rest: 'être accompagné ?' },
  text: 'L’État et Bpifrance proposent des diagnostics, des ressources et des accompagnements. Nous structurons votre projet et repérons avec vous ceux qui lui correspondent.',
  primary: cta.funding,
  link: { label: 'Comprendre les dispositifs', href: '/dispositifs-financements' },
}

/** Section 8. */
export const resourcesTeaser = {
  title: { lead: 'Faites le point vous-même,', rest: 'gratuitement.' },
  link: { label: 'Toutes les ressources', href: '/ressources' },
}

export const finalCta = {
  title: { lead: 'Quel sujet souhaitez-vous', rest: 'faire avancer dans votre entreprise ?' },
  text: 'Décrivez-le en quelques lignes. Nous vous répondons sous 24 h.',
  primary: cta.project,
  secondary: cta.workshop,
}

/**
 * Résultats d’un vrai cas client. Masqué tant qu’il n’existe pas de cas livré et validé.
 * Ne jamais remplir avec des données inventées.
 */
export const results: {
  enabled: boolean
  title: { lead: string; rest: string }
  context: string
  metrics: { label: string; before: string; after: string }[]
} = {
  enabled: false,
  title: { lead: 'Des résultats mesurés,', rest: 'sur un vrai processus.' },
  context: '',
  metrics: [],
}
