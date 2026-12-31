import type { MarqueId } from './marques'
import { cta } from './site'

export type UseCase = {
  title: string
  today: string
  solution: string
  /** Technologies citées à titre d’exemple (registre marques.ts). */
  tools: MarqueId[]
  benefit: string
  human: string
  metric: string
}

export type UseCaseGroup = { id: string; name: string; avatar: { src: string; alt: string }; cases: UseCase[] }

const groups: UseCaseGroup[] = [
  {
    id: 'commercial',
    name: 'Commercial',
    avatar: { src: '/agents/commercial.webp', alt: 'Avatar du collaborateur IA Commercial' },
    cases: [
      {
        title: 'Prospection commerciale',
        today: 'La recherche de prospects et les relances passent après les urgences.',
        solution: 'Une liste ciblée et des messages préparés à partir de vos critères, avec un rappel pour chaque relance.',
        tools: ['hubspot', 'claude', 'dust'],
        benefit: 'Des relances régulières, sans soirée consacrée à la saisie.',
        human: 'Vous choisissez les cibles et validez chaque message.',
        metric: 'Relances faites, rendez-vous obtenus',
      },
      {
        title: 'Préparation de rendez-vous',
        today: 'Les informations sur le client sont dispersées entre la messagerie, le CRM et les dossiers.',
        solution: 'Une fiche d’une page avant chaque rendez-vous : historique, points ouverts, questions à poser.',
        tools: ['hubspot', 'google-workspace', 'mistral'],
        benefit: 'Vous arrivez préparé, même quand l’agenda est serré.',
        human: 'Vous relisez la fiche et menez l’échange.',
        metric: 'Temps de préparation par rendez-vous',
      },
      {
        title: 'Réponses aux appels d’offres',
        today: 'Chaque réponse repart d’une page blanche ou d’un ancien dossier mal adapté.',
        solution: 'Le cahier des charges est analysé, les exigences listées, et un premier jet reprend vos réponses passées.',
        tools: ['claude', 'notion', 'microsoft-365'],
        benefit: 'Plus de temps pour le prix et la stratégie, moins pour la mise en forme.',
        human: 'Vous décidez de répondre ou non, et validez chaque engagement.',
        metric: 'Heures par dossier, taux de réponses retenues',
      },
    ],
  },
  {
    id: 'relation-client',
    name: 'Relation client',
    avatar: { src: '/agents/service-client.webp', alt: 'Avatar du collaborateur IA Relation client' },
    cases: [
      {
        title: 'Gestion de la messagerie',
        today: 'Demandes urgentes, devis et questions courantes arrivent au même endroit.',
        solution: 'Les messages sont classés, résumés et accompagnés d’un brouillon de réponse.',
        tools: ['microsoft-365', 'google-workspace', 'n8n'],
        benefit: 'Les demandes importantes ne se perdent plus au milieu des autres.',
        human: 'Aucune réponse sensible ne part sans relecture.',
        metric: 'Délai de première réponse',
      },
    ],
  },
  {
    id: 'administration',
    name: 'Administration et finance',
    avatar: { src: '/agents/administration-finance.webp', alt: 'Avatar du collaborateur IA Administration et finance' },
    cases: [
      {
        title: 'Gestion administrative',
        today: 'Factures, bons de commande et relances sont ressaisis d’un logiciel à l’autre.',
        solution: 'Les documents sont lus, rapprochés et préparés dans votre logiciel de gestion.',
        tools: ['pennylane', 'tiime', 'n8n'],
        benefit: 'Moins de ressaisie, et des écarts repérés plus tôt.',
        human: 'Vous contrôlez les écarts et validez les paiements.',
        metric: 'Documents traités, erreurs corrigées',
      },
      {
        title: 'Analyse documentaire',
        today: 'Une information se cache dans un contrat ou un rapport que personne n’a le temps de relire.',
        solution: 'L’outil retrouve le passage, le résume et indique la page source.',
        tools: ['claude', 'mistral', 'notion'],
        benefit: 'Une réponse en quelques minutes, que l’on peut vérifier.',
        human: 'Vous ouvrez la source avant toute décision importante.',
        metric: 'Temps de recherche par question',
      },
    ],
  },
  {
    id: 'operations',
    name: 'Opérations',
    avatar: { src: '/agents/operations.webp', alt: 'Avatar du collaborateur IA Opérations' },
    cases: [
      {
        title: 'Collecte de pièces',
        today: 'Un dossier attend parce qu’il manque une pièce, et personne ne l’a vu.',
        solution: 'Chaque dossier est contrôlé à l’arrivée, les pièces manquantes sont listées et la demande est préparée.',
        tools: ['n8n', 'google-workspace', 'slack'],
        benefit: 'Des dossiers complets plus vite, avec moins d’allers-retours.',
        human: 'Vous validez les demandes et décidez des exceptions.',
        metric: 'Dossiers complets du premier coup',
      },
    ],
  },
  {
    id: 'direction',
    name: 'Direction',
    avatar: { src: '/agents/direction.webp', alt: 'Avatar du collaborateur IA Direction' },
    cases: [
      {
        title: 'Reporting de direction',
        today: 'Chaque mois, quelqu’un assemble des chiffres venus de plusieurs outils.',
        solution: 'Les données sont réunies, le tableau est mis à jour et les écarts sont commentés en brouillon.',
        tools: ['google-workspace', 'hubspot', 'pennylane'],
        benefit: 'Un point fiable à date fixe, et du temps pour l’analyser.',
        human: 'Vous vérifiez les chiffres et rédigez les conclusions.',
        metric: 'Temps de préparation, date de livraison',
      },
    ],
  },
]

export const casUsage = {
  path: '/cas-usage',
  breadcrumb: 'Cas d’usage',
  meta: {
    title: 'Cas d’usage de l’IA en PME : 8 exemples concrets · AGS & Co',
    description:
      'Prospection, messagerie, appels d’offres, documents, reporting : huit cas d’usage de l’IA en PME, avec la solution, le rôle humain et l’indicateur à suivre.',
  },
  title: { lead: 'Huit situations', rest: 'où l’IA peut aider une PME.' },
  intro:
    'Pour chacune : ce qui se passe aujourd’hui, une solution possible, ce que vous gardez et ce qu’il faut mesurer. Ce sont des exemples, pas des résultats de clients.',
  labels: {
    today: 'Aujourd’hui',
    solution: 'Une solution possible',
    benefit: 'Le bénéfice attendu',
    human: 'Ce que vous validez',
    tools: 'Avec, par exemple',
    metric: 'L’indicateur à suivre',
    agentKind: 'Collaborateur IA',
    aiNotice: 'Visages générés par IA : ces portraits représentent des collaborateurs IA, pas des personnes réelles.',
  },
  groups,
  /** Sélection de l’accueil. */
  home: {
    title: { lead: 'Des situations', rest: 'que vous connaissez.' },
    text: 'Quatre exemples parmi ceux que nous étudions avec les PME.',
    cases: ['Gestion de la messagerie', 'Préparation de rendez-vous', 'Collecte de pièces', 'Reporting de direction'],
    link: cta.useCases,
  },
  closing: {
    title: { lead: 'Votre situation', rest: 'n’est pas dans la liste ?' },
    text: 'Décrivez-la. Nous vous dirons si l’IA est une bonne réponse, ou s’il y a plus simple.',
    primary: cta.project,
    secondary: cta.calculator,
  },
}

/** Cas repris ailleurs (accueil, pages locales), par titre : un seul texte à maintenir. */
export function pickCases(titles: string[]): UseCase[] {
  const all = groups.flatMap((group) => group.cases)
  return titles.map((title) => {
    const found = all.find((item) => item.title === title)
    if (!found) throw new Error(`Cas d’usage introuvable : ${title}`)
    return found
  })
}
