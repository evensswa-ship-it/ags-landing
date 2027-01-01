import type { IconName } from '@/components/ui/Icon'
import { workshopPricing } from './ateliers-config'
import { cta } from './site'
import { contactHref } from './sujets'

type TitleText = { lead: string; rest?: string }
type LinkText = { label: string; href: string }

/** Une étape de l’échelle (visuals/OfferLadder). */
export type LadderItem = {
  icon?: IconName
  id: string
  name: string
  /** Nom de l’accompagnement, affiché sous la situation (accueil). */
  offer?: string
  /** Ligne mise en avant : prix. */
  headline?: string
  unit?: string
  format?: string
  promise: string
  audience?: string
  includes?: string[]
  link: LinkText
  /** Mention d’accent (une seule par échelle). */
  highlight?: string
}

const paths = {
  conseil: '/accompagnements/conseil-strategie-ia',
  integration: '/accompagnements/integration-automatisation',
  direction: '/accompagnements/direction-ia-externalisee',
}

/** Section 2 de l’accueil : quatre situations, chacune mène à une page. */
export const maturite = {
  title: { lead: 'Où en êtes-vous', rest: 'avec l’intelligence artificielle ?' },
  listLabel: 'Quatre situations, de la découverte au pilotage',
  steps: [
    {
      id: 'decouvre',
      icon: 'atelier',
      name: 'Je découvre',
      offer: 'Ateliers IA',
      promise: 'Prenez les outils en main, sur vos propres sujets.',
      link: { label: 'Voir les ateliers', href: '/ateliers-ia' },
    },
    {
      id: 'structure',
      icon: 'strategie',
      name: 'Je structure',
      offer: 'Conseil et stratégie IA',
      promise: 'Sachez où investir, et dans quel ordre.',
      link: { label: 'Voir le conseil', href: paths.conseil },
    },
    {
      id: 'deploie',
      icon: 'connexion',
      name: 'Je déploie',
      offer: 'Intégration et automatisation',
      promise: 'Confiez le travail répétitif à des agents IA, dans vos outils.',
      link: { label: 'Voir l’intégration', href: paths.integration },
    },
    {
      id: 'pilote',
      icon: 'pilotage',
      name: 'Je pilote',
      offer: 'Direction IA externalisée',
      promise: 'Un interlocuteur dédié suit vos projets chaque mois.',
      link: { label: 'Voir la direction IA', href: paths.direction },
      highlight: 'Chaque mois',
    },
  ] satisfies LadderItem[],
}

/** Les quatre piliers : source unique des offres et des prix. */
export const piliers: LadderItem[] = [
  {
    id: 'ateliers',
    name: 'Ateliers et montée en compétences',
    headline: workshopPricing.label,
    unit: workshopPricing.unit,
    format: `${workshopPricing.duration} · en entreprise ou en réseau : sur devis`,
    promise: 'Repartez avec des usages que vous pouvez appliquer dès le lendemain.',
    audience: 'Dirigeants et équipes qui veulent comprendre avant d’investir.',
    includes: ['Les outils pris en main sur vos tâches', 'Les règles d’usage et de confidentialité', 'Vos trois premières actions'],
    link: { label: 'Voir les ateliers', href: '/ateliers-ia' },
  },
  {
    id: 'conseil',
    name: 'Conseil et stratégie IA',
    headline: 'Sur devis',
    format: 'Mission courte, périmètre fixé avec vous',
    promise: 'Sachez où l’IA rapporte, où elle ne rapporte pas, et par quoi commencer.',
    audience: 'Dirigeants qui ont des idées, des devis, et besoin de trancher.',
    includes: ['Le diagnostic de votre organisation', 'Les cas d’usage classés par gain', 'Une feuille de route chiffrée'],
    link: { label: 'Voir le conseil', href: paths.conseil },
  },
  {
    id: 'integration',
    name: 'Intégration et automatisation',
    headline: 'Sur devis',
    format: 'Projet, du premier test à la mise en service',
    promise: 'Le travail répétitif avance dans vos outils, une personne garde la décision.',
    audience: 'Entreprises dont le premier cas d’usage est identifié.',
    includes: ['La connexion à vos logiciels', 'Automatisations et agents IA', 'La prise en main par vos équipes'],
    link: { label: 'Voir l’intégration', href: paths.integration },
  },
  {
    id: 'direction',
    name: 'Direction IA externalisée',
    headline: 'Sur devis',
    format: 'Accompagnement mensuel',
    promise: 'Un responsable de vos sujets IA, présent chaque mois, à temps partagé.',
    audience: 'PME qui ont plusieurs projets IA et personne pour les piloter.',
    includes: ['La feuille de route tenue à jour', 'Vos prestataires coordonnés', 'Un comité de pilotage régulier'],
    link: { label: 'Voir la direction IA', href: paths.direction },
    highlight: 'Dans la durée',
  },
]

export const ladderLabels = { list: 'Nos quatre accompagnements', audience: 'Pour qui' }

/** Bande courte des pages locales. */
export const pillarsTeaser = {
  title: { lead: 'Quatre façons', rest: 'de travailler avec nous.' },
  text: 'Vous commencez là où vous en êtes. À chaque étape, vous gardez du concret : une feuille de route, des règles écrites, un processus en service ou un suivi régulier.',
  link: { label: 'Comparer les accompagnements', href: '/accompagnements' },
}

export const accompagnements = {
  path: '/accompagnements',
  breadcrumb: 'Accompagnements',
  meta: {
    title: 'Accompagnement IA pour PME : nos quatre offres · AGS & Co',
    description:
      'Ateliers pour dirigeants, conseil et stratégie, intégration d’agents IA, direction IA externalisée : quatre accompagnements pour la transformation IA des PME.',
  },
  hero: {
    title: { lead: 'Nos accompagnements.', rest: 'Commencez là où vous en êtes.' },
    text: 'Quatre offres distinctes. Vous pouvez en prendre une seule, ou avancer de l’une à l’autre.',
    primary: cta.project,
    place: 'Rouen · Paris · à distance',
  },
  start: {
    title: { lead: 'Par où commencer ?' },
    label: 'Regardez',
    items: [
      { situation: '« Mes équipes utilisent déjà ChatGPT, chacune à sa façon. »', link: { label: 'Atelier en entreprise', href: '/ateliers-ia' } },
      { situation: '« On me propose des solutions IA et je ne sais pas laquelle choisir. »', link: { label: 'Conseil et stratégie', href: paths.conseil } },
      { situation: '« Je sais quel processus améliorer, il me faut quelqu’un pour le faire. »', link: { label: 'Intégration', href: paths.integration } },
      { situation: '« J’ai trois prestataires, deux projets en cours et aucune vue d’ensemble. »', link: { label: 'Direction IA externalisée', href: paths.direction } },
    ],
  },
  /** Déroulement d’une mission (déplacé de l’accueil). */
  mission: {
    title: { lead: 'Comment se déroule', rest: 'une mission ?' },
    text: 'Un interlocuteur unique, du premier échange à la mesure des résultats.',
    label: 'Comment se déroule une mission',
    steps: [
      { label: 'Votre besoin, vu sur le terrain' },
      { label: 'Les options comparées et chiffrées' },
      { label: 'Vous décidez', human: true },
      { label: 'On met en œuvre et on mesure' },
    ],
  },
  advice: {
    title: { lead: 'Un avis indépendant,', rest: 'y compris pour dire non.' },
    text: 'Nous ne vendons pas de logiciel. Selon ce que nous constatons, notre recommandation peut être :',
    items: [
      { title: 'Mieux utiliser l’existant', text: 'L’outil que vous payez déjà fait souvent plus que ce que vous en faites.' },
      { title: 'Changer l’organisation', text: 'Parfois une étape en trop coûte plus cher que l’absence d’IA.' },
      { title: 'Choisir une solution du marché', text: 'Quand elle existe et qu’elle convient, vous gagnez du temps et du budget.' },
      { title: 'Automatiser ou développer', text: 'Quand le gain justifie un travail sur mesure.' },
      { title: 'Ne pas investir', text: 'Un projet qui ne se rentabilise pas libère un budget pour un autre.' },
    ],
  },
  faq: {
    title: { lead: 'Questions', rest: 'fréquentes.' },
    items: [
      {
        question: 'Pourquoi la plupart des prix sont-ils sur devis ?',
        answer:
          'Parce que le travail dépend de vos outils, de vos données et du nombre de personnes concernées. Vous recevez un périmètre et un prix écrits avant de vous engager. Seul l’atelier interentreprises a un prix fixe.',
      },
      {
        question: 'Faut-il suivre les quatre étapes dans l’ordre ?',
        answer: 'Non. Si votre cas d’usage est déjà clair, on commence par l’intégration. Si vous voulez seulement un atelier, on s’arrête là.',
      },
      {
        question: 'Travaillez-vous avec nos prestataires actuels ?',
        answer: 'Oui. Nous pouvons cadrer le projet, comparer les propositions et suivre la réalisation avec les équipes que vous avez choisies.',
      },
      {
        question: 'Intervenez-vous en Normandie et à Paris ?',
        answer: 'Oui. AGS & Co est à Rouen et à Paris. Les rendez-vous se font dans vos locaux ou à distance, selon ce qui vous arrange.',
      },
    ],
  },
  closing: {
    title: { lead: 'Quel sujet souhaitez-vous', rest: 'faire avancer ?' },
    text: 'Décrivez-le en quelques lignes. Nous vous répondons sous 24 h.',
    primary: cta.project,
    secondary: cta.diag,
  },
}

/** Trame commune des trois pages d’accompagnement (layout/ServicePage). Les blocs absents ne s’affichent pas. */
export type ServicePageData = {
  path: string
  breadcrumb: string
  meta: { title: string; description: string }
  serviceName: string
  hero: { eyebrow: string; title: TitleText; intro: string; primary: LinkText; secondary?: LinkText; points?: string[] }
  situations: { title: TitleText; items: string[] }
  flow?: { title: TitleText; intro: string; label: string; steps: { label: string; human?: boolean }[] }
  blocks: { title: TitleText; intro?: string; groups: { name: string; items: { title: string; text: string }[] }[] }
  month?: { title: TitleText; intro: string; weeks: { when: string; title: string; text: string }[]; note: string }
  deliverables?: { title: TitleText; items: string[]; note: string }
  technologies?: boolean
  pricing: { title: TitleText; text: string; link: LinkText }
  faq: { question: string; answer: string }[]
  /** Affiche la mention des dispositifs publics sous les questions fréquentes. */
  fundingNote?: boolean
  closing: { title: TitleText; text: string; primary: LinkText; secondary?: LinkText }
}

export const faqTitle = { lead: 'Questions', rest: 'fréquentes.' }

export const conseil: ServicePageData = {
  path: paths.conseil,
  fundingNote: true,
  breadcrumb: 'Conseil et stratégie IA',
  meta: {
    title: 'Conseil IA pour PME : diagnostic et feuille de route · AGS & Co',
    description:
      'Conseil en stratégie IA pour dirigeants de PME : diagnostic de l’organisation, cas d’usage classés par gain, choix des outils et feuille de route chiffrée.',
  },
  serviceName: 'Conseil et stratégie IA pour PME',
  hero: {
    eyebrow: 'Conseil et stratégie IA',
    title: { lead: 'Décidez où investir dans l’IA.', rest: 'Et où ne pas le faire.' },
    intro: 'Nous étudions votre façon de travailler, nous chiffrons les pistes et vous repartez avec une feuille de route que vous pouvez défendre.',
    primary: { label: 'Présenter mon projet', href: contactHref('conseil') },
    secondary: { label: 'Faire d’abord le Diag IA gratuit', href: '/diag' },
  },
  situations: {
    title: { lead: 'Vous êtes', rest: 'dans l’un de ces cas.' },
    items: [
      'Les idées ne manquent pas, mais personne ne sait laquelle lancer en premier.',
      'Plusieurs éditeurs vous ont envoyé des devis difficiles à comparer.',
      'Un premier essai n’a rien donné et vous voulez comprendre pourquoi.',
      'Vos équipes utilisent l’IA sans règle commune et cela vous inquiète.',
    ],
  },
  flow: {
    title: { lead: 'Du terrain', rest: 'à la décision.' },
    intro: 'Nous rencontrons les personnes qui font le travail avant de parler d’outils.',
    label: 'Déroulement d’une mission de conseil',
    steps: [
      { label: 'Observer le travail réel' },
      { label: 'Repérer les cas d’usage' },
      { label: 'Chiffrer gains et coûts' },
      { label: 'Vous arbitrez', human: true },
      { label: 'Feuille de route' },
    ],
  },
  blocks: {
    title: { lead: 'Ce que nous regardons', rest: 'avec vous.' },
    groups: [
      {
        name: 'Votre organisation',
        items: [
          { title: 'Diagnostic organisationnel', text: 'Qui fait quoi, où le temps se perd, où l’information circule mal.' },
          { title: 'État des données', text: 'Ce qui existe, où, dans quel état, et qui peut y accéder.' },
        ],
      },
      {
        name: 'Vos choix',
        items: [
          { title: 'Analyse de rentabilité', text: 'Le coût actuel, le gain plausible et le délai pour rentrer dans vos frais.' },
          { title: 'Sélection des technologies', text: 'Les options comparées selon vos outils, votre budget et vos contraintes.' },
          { title: 'Gouvernance', text: 'Qui a le droit de faire quoi avec l’IA, et avec quelles données.' },
        ],
      },
    ],
  },
  deliverables: {
    title: { lead: 'Ce que vous gardez', rest: 'à la fin.' },
    items: [
      'La carte de vos processus, avec le temps passé à chaque étape.',
      'Les cas d’usage classés par gain, coût et faisabilité.',
      'Une feuille de route avec un ordre, un budget et un responsable par sujet.',
      'La liste de ce que nous vous déconseillons de lancer, avec les raisons.',
    ],
    note: 'Ces documents vous appartiennent. Vous pouvez les confier au prestataire de votre choix.',
  },
  pricing: {
    title: { lead: 'Sur devis.' },
    text: 'Le prix dépend du nombre de processus et de personnes à rencontrer. Vous connaissez le périmètre, la durée et le montant avant de commencer.',
    link: { label: 'Estimer d’abord le coût d’un processus', href: '/calculateur' },
  },
  faq: [
    {
      question: 'Quelle différence avec le Diag IA gratuit ?',
      answer: 'Le Diag IA est un questionnaire automatisé de 3 minutes : il situe votre maturité sur cinq axes. La mission de conseil part de vos vrais processus, avec vos équipes, et débouche sur des décisions chiffrées.',
    },
    {
      question: 'Êtes-vous liés à un éditeur ?',
      answer: 'Non. Nous ne revendons aucun logiciel. Nous comparons les solutions selon vos besoins et nous vous disons quand l’outil que vous avez déjà suffit.',
    },
    {
      question: 'Devons-nous vous confier la suite ?',
      answer: 'Non. La feuille de route est écrite pour être utilisable avec ou sans nous.',
    },
  ],
  closing: {
    title: { lead: 'Une décision à prendre', rest: 'sur l’IA ?' },
    text: 'Dites-nous où vous hésitez. Nous vous répondons sous 24 h.',
    primary: { label: 'Présenter mon projet', href: contactHref('conseil') },
    secondary: { label: 'Voir les dispositifs publics', href: '/dispositifs-financements' },
  },
}

export const integration: ServicePageData = {
  path: paths.integration,
  fundingNote: true,
  breadcrumb: 'Intégration et automatisation',
  meta: {
    title: 'Agents IA pour PME : intégration et automatisation · AGS & Co',
    description:
      'Intégrateur IA pour PME : agents IA et automatisations branchés sur vos outils, avec validation humaine, traçabilité et gains mesurés. Rouen, Paris, à distance.',
  },
  serviceName: 'Intégration d’agents IA et automatisation pour PME',
  hero: {
    eyebrow: 'Intégration et automatisation',
    title: { lead: 'L’IA branchée sur vos outils.', rest: 'Vos équipes gardent la main.' },
    intro: 'Automatisation simple ou agent IA : nous installons ce qui suffit, dans les logiciels que vous utilisez, et nous mesurons ce que cela change.',
    primary: { label: 'Présenter mon projet', href: contactHref('integration') },
    secondary: cta.useCases,
  },
  situations: {
    title: { lead: 'Le bon moment,', rest: 'c’est quand :' },
    items: [
      'La même information est saisie deux ou trois fois dans des logiciels différents.',
      'Un travail répétitif suit des règles que vous savez expliquer.',
      'Le volume augmente et l’équipe ne suit plus.',
      'Vous savez quel résultat vous voulez mesurer.',
    ],
  },
  flow: {
    title: { lead: 'Un agent IA prépare,', rest: 'une personne décide.' },
    intro: 'Un agent IA est un programme qui enchaîne plusieurs étapes d’un travail : lire, vérifier, préparer, mettre à jour. Les décisions restent aux personnes.',
    label: 'Exemple : traitement d’une demande client par un agent IA',
    steps: [
      { label: 'La demande arrive' },
      { label: 'L’agent la lit et vérifie' },
      { label: 'Il prépare la réponse' },
      { label: 'Vous validez', human: true },
      { label: 'C’est envoyé et tracé' },
    ],
  },
  blocks: {
    title: { lead: 'Ce que nous prenons', rest: 'en charge.' },
    groups: [
      {
        name: 'Construire',
        items: [
          { title: 'Test sur un cas réel', text: 'Un périmètre réduit, vos vraies données, un résultat à comparer.' },
          { title: 'Connexion à vos logiciels', text: 'Faisabilité, sécurité et accès vérifiés avant de construire.' },
          { title: 'Automatisation ou agent IA', text: 'La solution la plus simple qui fait le travail.' },
        ],
      },
      {
        name: 'Faire adopter',
        items: [
          { title: 'Règles et droits', text: 'Ce que l’IA fait seule, ce qui attend une validation, ce qui lui est interdit.' },
          { title: 'Prise en main par profil', text: 'Chacun sait ce que l’outil fait, ce qu’il ne fait pas et quand reprendre la main.' },
          { title: 'Suivi du démarrage', text: 'Les réglages se font avec vous pendant les premières semaines.' },
        ],
      },
    ],
  },
  deliverables: {
    title: { lead: 'Ce que vous recevez', rest: 'à la mise en service.' },
    items: [
      'Un premier cas d’usage en service dans vos logiciels.',
      'Les règles écrites : ce que l’IA fait seule, ce qui attend une validation.',
      'Une équipe qui sait s’en servir et reprendre la main.',
      'Une mesure avant et après, pour décider de la suite.',
    ],
    note: 'Le périmètre exact est écrit dans le devis.',
  },
  technologies: true,
  pricing: {
    title: { lead: 'Sur devis,', rest: 'après étude de vos outils.' },
    text: 'Le devis sépare la mise en place, les abonnements aux outils et le suivi, pour que vous sachiez ce que vous payez et à qui.',
    link: { label: 'Voir comment nous encadrons les agents IA', href: '/gouvernance' },
  },
  faq: [
    {
      question: 'Faut-il changer nos logiciels ?',
      answer: 'Non, dans la grande majorité des cas. Nous partons de vos outils. Si une connexion est impossible, vous le savez dès l’étude.',
    },
    {
      question: 'Quelle différence entre une automatisation et un agent IA ?',
      answer: 'Une automatisation suit toujours les mêmes étapes. Un agent IA sait aussi lire un texte, un document ou un e-mail et adapter la suite. Il demande plus d’encadrement : nous le réservons aux cas où il apporte un vrai gain.',
    },
    {
      question: 'Que se passe-t-il si l’IA se trompe ?',
      answer: 'Les actions sensibles attendent la validation d’une personne, et chaque action est enregistrée. Une erreur se voit, se corrige et sert à ajuster les règles.',
    },
    {
      question: 'Qui s’occupe du suivi ensuite ?',
      answer: 'Votre équipe, votre prestataire ou nous, au choix. Le suivi peut entrer dans une direction IA externalisée.',
    },
  ],
  closing: {
    title: { lead: 'Quel travail répétitif', rest: 'pèse sur vos équipes ?' },
    text: 'Décrivez le processus et les outils utilisés. Nous vous répondons sous 24 h.',
    primary: { label: 'Présenter mon projet', href: contactHref('integration') },
    secondary: cta.calculator,
  },
}

export const direction: ServicePageData = {
  path: paths.direction,
  breadcrumb: 'Direction IA externalisée',
  meta: {
    title: 'Direction IA externalisée pour PME · AGS & Co',
    description:
      'Un directeur IA à temps partagé pour votre PME : feuille de route, gouvernance, prestataires, choix des outils et comité de pilotage chaque mois. Sur devis.',
  },
  serviceName: 'Direction IA externalisée pour PME',
  hero: {
    eyebrow: 'Direction IA externalisée',
    title: { lead: 'Une direction IA pour votre entreprise,', rest: 'sans recrutement à temps plein.' },
    intro: 'Vos projets, vos prestataires et vos dépenses IA sont suivis chaque mois. Vous décidez, avec les bons éléments sous les yeux.',
    primary: cta.direction,
    secondary: { label: 'Voir un mois type', href: '#mois-type' },
    points: [
      'Un interlocuteur dédié',
      'Une feuille de route suivie',
      'Des investissements maîtrisés',
      'Des prestataires coordonnés',
      'Des équipes accompagnées',
      'Des résultats pilotés régulièrement',
    ],
  },
  situations: {
    title: { lead: 'Ce format est utile', rest: 'dans ces quatre cas.' },
    items: [
      'L’IA est devenue un sujet de direction, mais personne n’en est responsable.',
      'Vous suivez plusieurs projets ou prestataires en plus de votre métier.',
      'Les abonnements IA s’accumulent sans que vous sachiez lesquels servent.',
      'Vous voulez avancer régulièrement plutôt que par à-coups.',
    ],
  },
  blocks: {
    title: { lead: 'Ce que couvre', rest: 'l’accompagnement.' },
    intro: 'Neuf interventions possibles. Nous choisissons avec vous celles qui comptent ce trimestre.',
    groups: [
      {
        name: 'Décider',
        items: [
          { title: 'Feuille de route IA', text: 'Les priorités, leur ordre et leur budget, revus à mesure que vous avancez.' },
          { title: 'Veille personnalisée', text: 'Ce qui change et concerne votre métier. Le reste, nous le filtrons.' },
          { title: 'Sélection des outils', text: 'Garder, remplacer ou arrêter : un avis argumenté pour chaque outil.' },
        ],
      },
      {
        name: 'Piloter',
        items: [
          { title: 'Pilotage des projets', text: 'Délais, risques et décisions en attente, suivis au même endroit.' },
          { title: 'Coordination des prestataires', text: 'Un seul interlocuteur entre vous, vos éditeurs et vos intégrateurs.' },
          { title: 'Suivi des investissements', text: 'Ce que chaque projet coûte, ce qu’il rapporte, et quand l’arrêter.' },
        ],
      },
      {
        name: 'Faire progresser',
        items: [
          { title: 'Gouvernance des usages', text: 'Des règles simples sur les données, les droits et les validations.' },
          { title: 'Accompagnement des collaborateurs', text: 'Réponses aux questions, points par équipe, bonnes pratiques partagées.' },
          { title: 'Comité de pilotage', text: 'Un rendez-vous régulier avec vous pour trancher et fixer la suite.' },
        ],
      },
    ],
  },
  month: {
    title: { lead: 'Un mois type,', rest: 'semaine par semaine.' },
    intro: 'Le rythme et le contenu s’adaptent à vos projets. Voici à quoi un mois peut ressembler.',
    weeks: [
      { when: 'Semaine 1', title: 'Point avec les équipes', text: 'Ce qui avance, ce qui bloque, les questions à traiter.' },
      { when: 'Semaine 2', title: 'Suivi des prestataires', text: 'Livraisons vérifiées, écarts signalés, propositions relues.' },
      { when: 'Semaine 3', title: 'Mesure et veille', text: 'Usage, coûts et gains relevés. Les nouveautés utiles sont résumées.' },
      { when: 'Semaine 4', title: 'Comité de pilotage', text: 'Une synthèse courte, vos décisions, le plan du mois suivant.' },
    ],
    note: 'À adapter à la taille de votre entreprise et à vos projets.',
  },
  deliverables: {
    title: { lead: 'Ce que vous recevez', rest: 'au fil des mois.' },
    items: [
      'Une feuille de route à jour : priorités, budget et responsable par sujet.',
      'Une synthèse courte avant chaque comité de pilotage.',
      'Le suivi de ce que coûtent et rapportent vos projets et vos abonnements IA.',
      'Un avis écrit sur chaque outil ou devis important.',
    ],
    note: 'Ces documents vous appartiennent et restent utilisables par vos équipes.',
  },
  pricing: {
    title: { lead: 'Sur devis,', rest: 'selon le temps à y consacrer.' },
    text: 'Le montant mensuel dépend du nombre de projets et de la fréquence des rendez-vous. Le périmètre est écrit, et nous le revoyons ensemble quand vos besoins changent.',
    link: { label: 'Commencer par une feuille de route', href: paths.conseil },
  },
  faq: [
    {
      question: 'Faut-il déjà avoir des projets IA ?',
      answer: 'C’est préférable. Si vous partez de zéro, une mission de conseil est plus utile : elle fixe la feuille de route que la direction IA fera ensuite avancer.',
    },
    {
      question: 'Prenez-vous les décisions à notre place ?',
      answer: 'Non. Nous préparons, comparons et recommandons. Les décisions, les budgets et les contrats restent les vôtres.',
    },
    {
      question: 'Pouvez-vous piloter un prestataire que nous avons déjà choisi ?',
      answer: 'Oui. Nous suivons ses livraisons avec le même niveau d’exigence que les nôtres.',
    },
  ],
  closing: {
    title: { lead: 'Qui pilote l’IA', rest: 'dans votre entreprise ?' },
    text: 'Dites-nous quels projets sont en cours. Nous vous répondons sous 24 h.',
    primary: cta.direction,
    secondary: { label: 'Comparer les accompagnements', href: '/accompagnements' },
  },
}
