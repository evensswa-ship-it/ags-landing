import type { PhotoData } from '@/components/visuals/Photo'
import { cta } from './site'

export const hero = {
  eyebrow: 'Cabinet de conseil en transformation IA · Rouen & Paris',
  title: { lead: 'Par où commencer avec l’IA', rest: 'dans votre entreprise ?' },
  subtitle:
    'Identifiez les usages rentables, accompagnez vos équipes et déployez les bonnes solutions avec un interlocuteur unique.',
  primary: cta.services,
  secondary: cta.workshop,
  /** Recadrée à gauche seulement. La signature du photographe, en bas à droite, ne doit jamais être coupée. */
  photo: {
    src: '/photos/evens-naomie-networking.webp',
    width: 1274,
    height: 1024,
    alt: 'Evens et Naomie, équipe d’AGS & Co, lors d’un événement professionnel.',
    credit: 'Photo : Johann Boulanger',
  } satisfies PhotoData,
}

/** Le cabinet, en version courte, avec les portraits professionnels. Version longue sur /a-propos. */
export const about = {
  title: { lead: 'À qui confiez-vous', rest: 'votre projet ?' },
  people: [
    {
      name: 'Evens Augustin',
      role: 'Fondateur · Conseil et transformation IA',
      bio: 'Chef de projet informatique, il fait le lien entre vos enjeux métiers et les équipes techniques. Il connaît les systèmes d’information et le secteur de l’assurance.',
      photo: { src: '/team/evens-augustin.jpg', alt: 'Portrait d’Evens Augustin' },
    },
    {
      name: 'Naomie',
      role: 'Développement commercial et stratégie de marque',
      bio: 'Entrepreneure, elle mène les premiers échanges et s’assure que votre besoin est bien compris avant de parler de solution.',
      photo: { src: '/team/naomie.jpg', alt: 'Portrait de Naomie' },
    },
  ],
  link: { label: 'Découvrir le cabinet', href: '/a-propos' },
}

/** Les ateliers, première offre de la page. Prix et durée : ateliers-config.ts. Livrables : ateliers.ts. */
export const workshops = {
  title: { lead: 'Une demi-journée pour prendre en main l’IA', rest: 'dans votre entreprise.' },
  text: 'Travaillez sur vos propres situations professionnelles et repartez avec des solutions applicables dès le lendemain.',
  audience: 'Dirigeants et responsables d’équipe',
  deliverablesLabel: 'Vous repartez avec',
  primary: { label: 'Découvrir les ateliers', href: '/ateliers-ia' },
  network: cta.workshopNetwork,
  company: cta.workshopCompany,
}

export const ecosystem = {
  /** Bandeau de l’accueil et footer. */
  label: 'AGS & Co est membre de',
  shortLabel: 'Membre de',
  title: { lead: 'Un cabinet ancré', rest: 'dans son territoire.' },
  text: 'Installés en Normandie, nous allons à la rencontre des dirigeants et des acteurs économiques du territoire. Ces échanges nourrissent notre compréhension des métiers, des contraintes et des priorités des entreprises.',
  photo: {
    src: '/photos/evens-rouen-normandie-rugby.webp',
    width: 1152,
    height: 1536,
    alt: 'Evens Augustin lors d’une rencontre du Rouen Normandie Rugby, à Rouen.',
    caption: 'Evens, lors d’une rencontre du Rouen Normandie Rugby.',
  } satisfies PhotoData,
  /**
   * Adhésions uniquement. Logos officiels (sources dans brand/ecosysteme). `plate` : logo sombre,
   * posé sur une plaque claire plutôt que recoloré.
   */
  members: [
    {
      name: 'Normandie Numérique',
      href: 'https://normandie-numerique.fr/',
      linkLabel: 'Normandie Numérique, site officiel (nouvel onglet)',
      logo: { src: '/ecosysteme/normandie-numerique.webp', width: 1065, height: 249, display: 44, compact: 34 },
    },
    {
      name: 'Hub France IA',
      href: 'https://www.hub-franceia.fr/',
      linkLabel: 'Hub France IA, site officiel (nouvel onglet)',
      logo: { src: '/ecosysteme/hub-france-ia.webp', width: 640, height: 263, display: 56, compact: 40 },
      plate: true,
    },
    {
      name: 'Rouen Business & Audace',
      href: 'https://rba.business/',
      linkLabel: 'Rouen Business & Audace, site officiel (nouvel onglet)',
      logo: { src: '/ecosysteme/rba-rouen-business-audace.webp', width: 265, height: 138, display: 60, compact: 46 },
      plate: true,
    },
    {
      name: 'Rouen Normandie Rugby',
      href: 'https://rouennormandierugby.fr/',
      linkLabel: 'Rouen Normandie Rugby, site officiel (nouvel onglet)',
      logo: { src: '/ecosysteme/rouen-normandie-rugby.webp', width: 259, height: 320, display: 120, compact: 78 },
    },
  ],
  note: 'Ce sont des adhésions, pas des partenariats commerciaux.',
}

/** Dispositifs publics, en version courte. Les faits sont dans dispositifs.ts. */
export const fundingTeaser = {
  title: { lead: 'Votre projet peut-il', rest: 'être accompagné ?' },
  text: 'Nous structurons votre projet et repérons avec vous les aides et les accompagnements qui lui correspondent.',
  primary: cta.funding,
  link: { label: 'Comprendre les dispositifs', href: '/dispositifs-financements' },
}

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
