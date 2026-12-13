import { cta } from './site'
import { contact } from './contact'
import { casUsage } from './cas-usage'

/**
 * Diag IA — porte d'entrée diagnostique du site, conçue pour être diffusée par les
 * réseaux dont AGS est membre (lien direct, iframe ou widget intégré).
 * Le parcours : quiz court (6 questions) → score de maturité par fonction →
 * deux questions de creusage sur les points faibles → rapport (2-3 pages imprimables)
 * débloqué contre un email.
 */
export const diag = {
  path: '/diag',
  breadcrumb: 'Diag IA',
  meta: {
    title: 'Diag IA gratuit : où placer un agent IA · Rouen · Paris',
    description:
      '3 minutes pour situer la maturité IA de votre PME, fonction par fonction, et repérer où un agent IA vous ferait gagner du temps. Gratuit, sans engagement.',
  },

  /** Réseaux diffusant le diag : co-branding sur l'écran d'accueil. */
  networks: {
    rnr: {
      name: 'Rouen Normandie Rugby',
      logo: { src: '/ecosysteme/rouen-normandie-rugby.webp', width: 259, height: 320, display: 44 },
      plate: false,
    },
    rba: {
      name: 'Rouen Business & Audace',
      logo: { src: '/ecosysteme/rba-rouen-business-audace.webp', width: 265, height: 138, display: 40 },
      plate: true,
    },
  } as Record<string, { name: string; logo: { src: string; width: number; height: number; display: number }; plate: boolean } | undefined>,

  intro: {
    title: { lead: 'Où l’IA vous ferait', rest: 'vraiment gagner du temps ?' },
    text: 'La plupart des PME utilisent déjà l’IA, ici et là. Ce diagnostic ne mesure pas vos outils : il repère, dans vos cinq fonctions, les processus qu’un collaborateur IA rendrait plus rapides dès maintenant — et ceux qu’il faut d’abord poser.',
    note: 'Gratuit · 3 minutes · sans engagement · 6 questions puis 2 questions ciblées',
    networkMention: 'Proposé par AGS & Co, membre du réseau',
    start: 'Commencer le diagnostic',
    homeLabel: 'agsandco.fr, retour à l’accueil',
  },

  quiz: {
    legend: 'Question',
    of: 'sur',
    prev: 'Retour',
    next: 'Continuer',
    finish: 'Voir mon score',
    progressLabel: 'Progression du diagnostic',
  },

  /** Une question par fonction : où en êtes-vous, en langage de dirigeant. */
  questions: [
    {
      id: 'commercial',
      fn: 'Commercial',
      label: 'Vos devis et vos prospects sont-ils relancés au bon moment ?',
      options: [
        { label: 'Nous n’avons pas de suivi : les relances dépendent de la mémoire de chacun', points: 0 },
        { label: 'Quand quelqu’un y pense, entre deux urgences', points: 1 },
        { label: 'Un tableau ou un CRM existe, mais tout est saisi et relancé à la main', points: 2 },
        { label: 'Les relances sont déjà suivies ou automatisées dans un outil', points: 3 },
      ],
    },
    {
      id: 'service-client',
      fn: 'Service client',
      label: 'Comment arrivent les demandes de vos clients ?',
      options: [
        { label: 'De partout : emails, téléphone, messages… rien n’est centralisé', points: 0 },
        { label: 'Une boîte principale, mais le tri se fait à la main et les urgentes attendent', points: 1 },
        { label: 'Les demandes sont classées régulièrement, mais manuellement', points: 2 },
        { label: 'Les demandes sont déjà orientées automatiquement vers la bonne personne', points: 3 },
      ],
    },
    {
      id: 'admin-finance',
      fn: 'Administration & finance',
      label: 'Comment sont traitées vos factures et vos documents ?',
      options: [
        { label: 'Tout est papier ou PDF, saisi à la main quand il y a le temps', points: 0 },
        { label: 'Une personne y consacre des demi-journées régulières', points: 1 },
        { label: 'Organisé, mais chaque document est relu et ressaisi', points: 2 },
        { label: 'La lecture et la saisie des documents sont déjà automatisées', points: 3 },
      ],
    },
    {
      id: 'operations',
      fn: 'Opérations',
      label: 'Retrouvez-vous facilement vos documents et vos informations internes ?',
      options: [
        { label: 'Chacun ses documents : la réponse existe, mais personne ne la retrouve', points: 0 },
        { label: 'Quelques dossiers partagés, sans règle commune', points: 1 },
        { label: 'Des dossiers partagés organisés ; la recherche reste manuelle', points: 2 },
        { label: 'Une recherche interne existe déjà et trouve les sources', points: 3 },
      ],
    },
    {
      id: 'direction',
      fn: 'Direction',
      label: 'Combien de temps faut-il pour savoir où vous en êtes ?',
      options: [
        { label: 'Pas de vue d’ensemble : il faut aller chercher l’information outil par outil', points: 0 },
        { label: 'Un point se prépare à la main, plusieurs heures, quand c’est nécessaire', points: 1 },
        { label: 'Un reporting existe, mais il est assemblé à la main chaque mois', points: 2 },
        { label: 'Les chiffres remontent seuls : le point du matin est prêt', points: 3 },
      ],
    },
    {
      id: 'donnees',
      fn: 'Vos données',
      label: 'Vos données clients et vos documents sont-ils regroupés ?',
      note: 'Cette question ne compte pas dans le score : elle conditionne ce qu’un collaborateur IA pourra faire chez vous.',
      options: [
        { label: 'Éparpillés : emails, papier, fichiers de chacun', points: 0 },
        { label: 'En partie : quelques outils, beaucoup d’exceptions', points: 1 },
        { label: 'Oui : un ou deux outils principaux, utilisés par l’équipe', points: 2 },
        { label: 'Oui, et ils sont à jour : quelqu’un les entretient chaque semaine', points: 3 },
      ],
    },
  ],

  score: {
    title: { lead: 'Votre maturité IA,', rest: 'fonction par fonction.' },
    globalLabel: 'Score de maturité',
    next: 'Continuer',
    readinessTitle: 'Le socle : vos données',
    readiness: {
      0: 'Vos données sont éparpillées. C’est le premier chantier : un collaborateur IA a besoin d’un endroit unique où chercher. Aucun outil n’y changera rien tant que ce socle n’est pas posé.',
      1: 'Votre socle est partiel. Regrouper clients et documents dans un ou deux outils principaux est la condition pour que l’IA rapporte du temps.',
      2: 'Votre socle tient : un ou deux outils principaux. Un collaborateur IA peut s’y appuyer rapidement.',
      3: 'Votre socle est solide et entretenu. C’est le meilleur terrain pour des collaborateurs IA qui travaillent dans vos outils.',
    } as Record<number, string>,
    functionsTitle: 'Par fonction',
    creusageTitle: { lead: 'L’IA creuse', rest: 'vos deux points faibles.' },
    creusageText:
      'Deux fonctions ressortent. Pour chacune, une question de volume : c’est ce qui transforme un constat en gain chiffré.',
    levels: [
      {
        max: 34,
        label: 'À structurer',
        text: 'Les processus ne sont pas encore posés : l’IA n’y rapporterait rien aujourd’hui. Le gain viendra d’abord de la structuration, pas d’un outil.',
      },
      {
        max: 64,
        label: 'Prêt par endroits',
        text: 'Deux ou trois processus sont mûrs pour un collaborateur IA. Les autres doivent d’abord être posés — c’est exactement ce que le rapport détaille.',
      },
      {
        max: 84,
        label: 'Bon terrain',
        text: 'Vos processus tiennent debout : des collaborateurs IA peuvent s’intégrer rapidement, avec une personne pour valider chaque décision.',
      },
      {
        max: 100,
        label: 'Déjà augmenté',
        text: 'L’essentiel est en place. La suite, c’est la mesure des gains et l’élargissement, fonction par fonction.',
      },
    ],
  },

  /** Creusage : une question de volume par fonction faible, pour chiffrer le gain. */
  followups: {
    'commercial': {
      volume: 'Combien de devis ou de relances partez-vous chaque semaine ?',
      volumeUnit: 'par semaine',
      weeklyFactor: 4.33,
      minutes: 'Combien de minutes demande chacun, préparation ou relance ?',
    },
    'service-client': {
      volume: 'Combien de demandes clients recevez-vous par jour, à la louche ?',
      volumeUnit: 'par jour',
      weeklyFactor: 21.65,
      minutes: 'Combien de minutes de tri et de prise en charge chacune ?',
    },
    'admin-finance': {
      volume: 'Combien de factures ou de documents traitez-vous par mois ?',
      volumeUnit: 'par mois',
      weeklyFactor: 0.23,
      minutes: 'Combien de minutes de saisie chacun ?',
    },
    'operations': {
      volume: 'Combien de recherches d’information par jour, à la louche ?',
      volumeUnit: 'par jour',
      weeklyFactor: 21.65,
      minutes: 'Combien de minutes de recherche en moyenne ?',
    },
    'direction': {
      volume: 'Combien de minutes par semaine pour préparer points et reporting ?',
      volumeUnit: 'min / semaine',
      weeklyFactor: 4.33,
      minutes: null,
    },
  } as Record<string, { volume: string; volumeUnit: string; weeklyFactor: number; minutes: string | null }>,

  creusage: {
    title: { lead: 'Deux questions,', rest: 'et votre rapport est prêt.' },
    submit: 'Voir mon rapport',
    building: 'Préparation de votre rapport…',
  },

  freefield: {
    label: 'En une phrase : quel point vous coûte le plus cher aujourd’hui ? (facultatif)',
    placeholder: 'Ex. : les devis attendent trois jours avant de partir',
    note: 'Il sert à personnaliser votre rapport.',
  },

  report: {
    tag: 'Rapport de maturité IA',
    opportunitiesTitle: { lead: 'Vos trois premières', rest: 'opportunités.' },
    opportunitiesIntro:
      'On commence là où le temps perdu est le plus visible. Chaque fiche rappelle ce que vous gardez : une personne valide, le collaborateur IA prépare.',
    labels: {
      agent: 'Ce que fait le collaborateur IA',
      human: 'Ce que vous gardez',
      metric: 'On mesure',
      gain: 'Gain estimé',
    },
    planTitle: { lead: 'Vos 30 prochains jours,', rest: 'trois étapes.' },
    plan: [
      {
        title: 'Mesurez le processus en tête de liste',
        text: 'Une semaine, un tableau : volume, minutes par dossier, dossiers repris. Ce sont ces chiffres qui décident, pas l’outil.',
      },
      {
        title: 'Chiffrez ce qu’il coûte',
        text: 'Le calculateur AGS donne le coût réel d’un processus manuel : temps, temps perdu autour, reprises.',
        href: cta.calculator.href,
        link: cta.calculator.label,
      },
      {
        title: 'Parlez-en en 45 minutes',
        text: 'Le diagnostic initial AGS regarde ce qui est vraiment récupérable et ce qu’un collaborateur IA prendrait en charge, sans engagement.',
        href: cta.primary.href,
        link: cta.primary.label,
      },
    ],
    aiNotice:
      'Rapport préparé à partir de vos réponses. La synthèse peut être rédigée avec l’IA ; elle est toujours relue par une personne avant tout usage.',
    disclaimer:
      'Les gains affichés sont des estimations à partir de vos réponses et d’hypothèses prudentes (40 % du temps récupérable). Ce ne sont pas des engagements : le diagnostic initial sert à les vérifier sur votre terrain.',
    print: 'Enregistrer en PDF',
    casUsage: cta.useCases,
  },

  /** En-tête et pied de page du PDF (visibles à l'impression seulement). */
  pdf: {
    logo: { src: '/brand/logo-light.svg', alt: 'AGS & Co', width: 7228, height: 1850 },
    title: { lead: 'Rapport de maturité IA,', rest: 'fonction par fonction.' },
    preparedFor: 'Préparé pour',
    footer: 'AGS & Co · Rouen · Paris · agsandco.fr',
    book: 'Réserver le diagnostic initial de 45 minutes :',
    bookHref: cta.primary.href,
  },

  /** Le rapport complet (plan + impression) se débloque contre un email. */
  lead: {
    title: 'Votre rapport complet',
    text: 'Plan des 30 jours et version imprimable : indiquez votre email pour les débloquer. On vous envoie aussi le rapport PDF sous 24 h.',
    fields: {
      firstName: 'Prénom',
      email: 'Email professionnel',
      company: 'Entreprise',
    },
    rgpd: contact.form.rgpd,
    submit: 'Débloquer mon rapport',
    sending: 'Envoi en cours…',
    success: 'Merci. Le rapport PDF vous sera envoyé sous 24 h.',
    error: contact.form.error,
    endpoint: contact.form.endpoint,
    subject: 'Diag IA — rapport de maturité',
  },

  footer: {
    place: 'Rouen · Paris',
    legal: 'Mentions légales',
    legalHref: '/legal/mentions-legales',
    governance: 'Comment vos données sont protégées',
    governanceHref: '/gouvernance',
  },

  error: {
    api: 'La synthèse personnalisée n’est pas disponible pour l’instant : le rapport continue avec vos résultats chiffrés.',
  },
}

/** Opportunités du rapport : reprises de la page cas d'usage, source unique du wording. */
export const diagOpportunities = {
  commercial: [0, 1],
  'service-client': [0, 1],
  'admin-finance': [0, 1],
  operations: [0, 1],
  direction: [0, 1],
} as Record<string, number[]>
