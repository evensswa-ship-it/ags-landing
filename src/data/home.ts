import { cta } from './site'

export const hero = {
  eyebrow: 'Cabinet de conseil en transformation IA · Rouen & Paris',
  title: { lead: 'Faites de l’intelligence artificielle un levier de croissance', rest: 'pour votre entreprise.' },
  subtitle:
    'Nous accompagnons les dirigeants et leurs équipes dans l’adoption de l’IA, de la maîtrise des outils au déploiement de solutions métiers.',
  primary: cta.services,
  secondary: cta.workshop,
  /** Déroulement d’une mission : à ne pas confondre avec les quatre situations de la section suivante. */
  flowLabel: 'Comment se déroule une mission',
  flow: [
    { label: 'Votre besoin, vu sur le terrain' },
    { label: 'Les options comparées et chiffrées' },
    { label: 'Vous décidez', human: true },
    { label: 'On met en œuvre et on mesure' },
  ],
}

/** Section 3 : les ateliers, en version courte. Le détail est sur /ateliers-ia. */
export const workshops = {
  title: { lead: 'Une demi-journée pour y voir clair,', rest: 'entre dirigeants.' },
  text: 'Vous pratiquez sur vos propres sujets, avec les outils du moment, et vous repartez avec trois actions à lancer.',
  cardLabel: 'Atelier interentreprises',
  cardLink: { label: 'Voir le programme', href: '/ateliers-ia' },
  other: {
    label: 'Deux autres formats, sur devis',
    items: [
      { title: 'Dans votre entreprise', text: 'Le contenu part de vos outils et de vos processus.', link: cta.workshopCompany },
      { title: 'Pour votre réseau', text: 'Clubs de dirigeants, associations, fédérations, prescripteurs.', link: cta.workshopNetwork },
    ],
  },
}

export const about = {
  title: { lead: 'Qui vous accompagne.' } as { lead: string; rest?: string },
  people: [
    {
      name: 'Evens Augustin',
      role: 'Fondateur · Conseil IA et pilotage de projets',
      bio: 'Chef de projet, il a suivi une migration cloud et des projets télécoms pour des acteurs normands et parisiens, puis a passé deux ans en mission chez un grand acteur de l’assurance.',
      photo: { src: '/team/evens-augustin.jpg', alt: 'Portrait d’Evens Augustin' },
    },
    {
      name: 'Naomie',
      role: 'Développement commercial et stratégie de marque',
      bio: 'Ancienne dirigeante de l’agence de communication DesignByNao, elle mène les premiers échanges avec les entreprises et les réseaux.',
      photo: { src: '/team/naomie.jpg', alt: 'Portrait de Naomie' },
    },
  ],
  strengthsLabel: 'Ce que cette expérience vous apporte',
  strengths: [
    { title: 'Un projet tenu', text: 'Des étapes, des responsables et des risques suivis, comme dans une grande organisation.' },
    { title: 'Un langage commun', text: 'Nous parlons à vos équipes métier et à vos informaticiens, et nous faisons le lien.' },
    { title: 'Des intervenants coordonnés', text: 'Éditeurs, prestataires, équipes internes : quelqu’un veille à l’ensemble.' },
  ],
  link: { label: 'Découvrir le cabinet', href: '/a-propos' },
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

/** Section 6 : dispositifs publics, en version courte. Les faits sont dans dispositifs.ts. */
export const fundingTeaser = {
  title: { lead: 'Des dispositifs existent', rest: 'pour accompagner votre transformation IA.' },
  text: 'L’État et Bpifrance proposent des diagnostics, des ressources et des accompagnements. Nous vous aidons à repérer ceux qui correspondent à votre projet.',
  link: { label: 'Comprendre les dispositifs', href: '/dispositifs-financements' },
}

/** Section 9. */
export const resourcesTeaser = {
  title: { lead: 'Commencez seul,', rest: 'gratuitement.' },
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
