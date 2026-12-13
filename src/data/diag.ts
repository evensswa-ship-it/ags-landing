import { cta } from './site'
import { contact } from './contact'

/**
 * Diag IA — diagnostic général de maturité IA, pensé pour les dirigeants (acculturation,
 * formation, accompagnement). Inspiré des autodiagnostics publics (Bpifrance, France Num) :
 * cinq axes, un radar, un niveau, et trois pistes que le dirigeant peut lancer seul.
 * Tout le rapport est visible sans email ; l'email débloque le plan sur 30 jours et le PDF.
 * Règle de fond : aucune piste « collaborateur IA » tant que les données et les processus
 * ne sont pas assez solides (voir `agentReady` dans src/lib/diag.ts).
 */

export type DiagAxisId = 'vision' | 'usages' | 'competences' | 'donnees' | 'processus'

export type DiagOption = { label: string; points: number }

export type DiagQuestion = {
  id: string
  /** Axe noté ; absent pour la question d'objectif, qui oriente sans compter. */
  axis?: DiagAxisId
  label: string
  note?: string
  options: DiagOption[]
}

export type DiagPiste = {
  id: string
  axis: DiagAxisId | 'agent'
  title: string
  why: string
  steps: string[]
  effort: string
}

export const diag = {
  path: '/diag',
  breadcrumb: 'Diag IA',
  meta: {
    title: 'Diag IA gratuit : où placer un agent IA · Rouen · Paris',
    description:
      '3 minutes pour situer la maturité IA de votre PME sur cinq axes et repartir avec trois premières actions à lancer vous-même. Gratuit, sans engagement.',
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
    title: { lead: 'Où en est votre entreprise', rest: 'avec l’IA ?' },
    text: 'Onze questions pour situer votre entreprise sur cinq axes : vision, usages, compétences, données et processus. Vous repartez tout de suite avec votre niveau, votre radar et trois premières actions à lancer vous-même, sans outil ni prestataire.',
    note: 'Gratuit · 3 minutes · résultats immédiats, sans email',
    axesTitle: 'Les cinq axes',
    networkMention: 'Proposé par AGS & Co, membre du réseau',
    start: 'Commencer le diagnostic',
    homeLabel: 'agsandco.fr, retour à l’accueil',
  },

  quiz: {
    legend: 'Question',
    of: 'sur',
    prev: 'Retour',
    next: 'Continuer',
    finish: 'Voir mes résultats',
    building: 'Préparation de vos résultats…',
    progressLabel: 'Progression du diagnostic',
  },

  /** Les cinq axes : nom court et lecture par niveau (bas < 34, moyen < 67, haut). */
  axes: {
    vision: {
      name: 'Vision',
      long: 'Vision et opportunités',
      reading: [
        'L’IA n’a pas encore de place dans vos priorités : c’est normal, et c’est par là qu’on commence.',
        'Le sujet vous intéresse ; il lui manque un objectif clair pour devenir un chantier.',
        'Vous savez où l’IA compte pour vous et ce qu’elle peut rapporter : c’est le meilleur point de départ.',
      ],
    },
    usages: {
      name: 'Usages',
      long: 'Usages et règles',
      reading: [
        'Peu d’usages, ou des usages invisibles : vous ne savez pas encore ce qui se fait.',
        'L’IA est utilisée, chacun à sa façon. Sans règles communes, les risques restent ouverts.',
        'Des usages partagés et encadrés : votre équipe peut aller plus loin en confiance.',
      ],
    },
    competences: {
      name: 'Compétences',
      long: 'Compétences et culture',
      reading: [
        'L’IA reste floue pour vous et vos équipes : la compréhension est le premier gain.',
        'Des bases existent, souvent apprises seul. Une sensibilisation commune ferait la différence.',
        'Vous et vos équipes savez ce que l’IA fait bien, et ce qu’elle fait mal.',
      ],
    },
    donnees: {
      name: 'Données',
      long: 'Données',
      reading: [
        'Vos informations sont éparpillées ou peu fiables. Aucune IA ne fera mieux que les données qu’on lui donne : c’est le chantier prioritaire.',
        'Vos données tiennent en partie. Les fiabiliser est la condition pour qu’un collaborateur IA rapporte du temps.',
        'Vos données sont centralisées et fiables : le socle est prêt.',
      ],
    },
    processus: {
      name: 'Processus',
      long: 'Processus et outils',
      reading: [
        'Vos activités passent surtout par les têtes, le papier et les mails. Les décrire est la première étape, avec ou sans IA.',
        'Une partie de vos activités est outillée. Mesurer les tâches répétitives dira où l’IA compte.',
        'Activités outillées et tâches mesurées : vous savez où regarder.',
      ],
    },
  } as Record<DiagAxisId, { name: string; long: string; reading: [string, string, string] }>,

  /** Une question d'objectif (non notée), puis deux questions par axe. */
  questions: [
    {
      id: 'objectif',
      label: 'Qu’attendez-vous d’abord de l’IA ?',
      note: 'Cette question ne compte pas dans le score : elle oriente vos pistes.',
      options: [
        { label: 'Comprendre ce qu’elle peut faire, concrètement, pour mon entreprise', points: 0 },
        { label: 'Encadrer des usages qui existent déjà dans mes équipes', points: 1 },
        { label: 'Faire gagner du temps à mes équipes sur les tâches répétitives', points: 2 },
        { label: 'Mieux servir mes clients et développer mon activité', points: 3 },
      ],
    },
    {
      id: 'vision-priorite',
      axis: 'vision',
      label: 'Quelle place l’IA a-t-elle aujourd’hui dans vos priorités de dirigeant ?',
      options: [
        { label: 'Je n’ai pas encore pris le temps de m’y intéresser', points: 0 },
        { label: 'Le sujet m’intéresse, mais il reste au stade de la curiosité', points: 1 },
        { label: 'J’ai repéré quelques usages possibles, sans plan précis', points: 2 },
        { label: 'C’est un chantier prioritaire, porté par une personne, avec des objectifs', points: 3 },
      ],
    },
    {
      id: 'vision-attentes',
      axis: 'vision',
      label: 'Voyez-vous ce que l’IA changerait concrètement dans votre entreprise ?',
      options: [
        { label: 'Pas vraiment : c’est encore flou', points: 0 },
        { label: 'J’en ai une idée générale, entendue ici et là', points: 1 },
        { label: 'Je vois deux ou trois tâches où elle ferait gagner du temps', points: 2 },
        { label: 'Nous avons listé ces usages et estimé ce que chacun nous ferait gagner', points: 3 },
      ],
    },
    {
      id: 'usages-equipes',
      axis: 'usages',
      label: 'Vos équipes utilisent-elles déjà l’IA (rédaction, recherche, synthèse) ?',
      options: [
        { label: 'Non, ou je ne le sais pas', points: 0 },
        { label: 'Quelques personnes, chacune de leur côté', points: 1 },
        { label: 'Une bonne partie de l’équipe, sans cadre commun', points: 2 },
        { label: 'Oui, avec des usages partagés et des règles communes', points: 3 },
      ],
    },
    {
      id: 'usages-regles',
      axis: 'usages',
      label: 'Avez-vous fixé ce qu’on peut confier ou non à une IA (données clients ou sensibles, documents internes) ?',
      options: [
        { label: 'Non, le sujet n’a pas été abordé', points: 0 },
        { label: 'On en a parlé, rien n’est écrit', points: 1 },
        { label: 'Quelques consignes existent, inégalement connues', points: 2 },
        { label: 'Une charte d’usage est écrite et appliquée, données sensibles comprises', points: 3 },
      ],
    },
    {
      id: 'competences-dirigeant',
      axis: 'competences',
      label: 'Comment jugez-vous votre propre compréhension de l’IA ?',
      options: [
        { label: 'Je ne sais pas bien ce qu’elle fait ni ce qu’elle sait faire', points: 0 },
        { label: 'Je l’ai testée, sans savoir en tirer parti', points: 1 },
        { label: 'Je l’utilise régulièrement dans mon propre travail', points: 2 },
        { label: 'Je sais ce qu’elle fait bien, ce qu’elle fait mal, et où sont les risques', points: 3 },
      ],
    },
    {
      id: 'competences-equipes',
      axis: 'competences',
      label: 'Vos équipes ont-elles été sensibilisées ou formées à l’IA ?',
      options: [
        { label: 'Non', points: 0 },
        { label: 'Quelques personnes se sont formées seules', points: 1 },
        { label: 'Une sensibilisation a eu lieu, sans suite', points: 2 },
        { label: 'Oui, avec un accompagnement dans la durée', points: 3 },
      ],
    },
    {
      id: 'donnees-lieu',
      axis: 'donnees',
      label: 'Où se trouvent vos informations clients, vos documents et vos chiffres ?',
      options: [
        { label: 'Un peu partout : boîtes mail, fichiers personnels, papier', points: 0 },
        { label: 'Dans plusieurs fichiers partagés, sans règle commune', points: 1 },
        { label: 'Dans un ou deux outils principaux, avec quelques doublons', points: 2 },
        { label: 'Dans des outils centralisés, accessibles aux bonnes personnes', points: 3 },
      ],
    },
    {
      id: 'donnees-fiabilite',
      axis: 'donnees',
      label: 'Pouvez-vous vous fier à ces informations sans les revérifier ?',
      options: [
        { label: 'Rarement : il faut souvent recouper', points: 0 },
        { label: 'Pour une partie seulement', points: 1 },
        { label: 'La plupart du temps', points: 2 },
        { label: 'Oui : elles sont à jour et quelqu’un en est responsable', points: 3 },
      ],
    },
    {
      id: 'processus-ecrits',
      axis: 'processus',
      label: 'Au quotidien, par où passent vos activités : devis, suivi client, facturation ?',
      options: [
        { label: 'Surtout par les têtes, le papier et les mails', points: 0 },
        { label: 'Par des tableurs, chacun avec sa méthode', points: 1 },
        { label: 'Par des outils métier (CRM, logiciel de gestion) pour une partie', points: 2 },
        { label: 'Par des outils qui couvrent l’essentiel, avec des étapes décrites et un suivi chiffré', points: 3 },
      ],
    },
    {
      id: 'processus-repetitif',
      axis: 'processus',
      label: 'Savez-vous quelles tâches répétitives prennent le plus de temps à vos équipes ?',
      options: [
        { label: 'Pas précisément', points: 0 },
        { label: 'J’en ai une intuition', points: 1 },
        { label: 'Nous les avons repérées, sans les mesurer', points: 2 },
        { label: 'Nous les avons repérées et mesurées : volume, temps passé', points: 3 },
      ],
    },
  ] as DiagQuestion[],

  /** Niveaux globaux, du score 0–100. */
  levels: [
    {
      max: 25,
      label: 'Découverte',
      text: 'L’IA est encore extérieure à votre entreprise. Le premier gain vient de la compréhension : savoir ce qu’elle fait, pour qui, et avec quelles règles.',
    },
    {
      max: 50,
      label: 'Exploration',
      text: 'Des usages existent, souvent dispersés. L’enjeu : les encadrer et choisir où l’IA compte vraiment pour vous.',
    },
    {
      max: 75,
      label: 'Structuration',
      text: 'Les bases sont là. Il reste à consolider le socle et à choisir un premier processus où mesurer le gain.',
    },
    {
      max: 100,
      label: 'Déploiement',
      text: 'Votre entreprise peut intégrer des collaborateurs IA dans ses processus, avec une personne qui valide et des gains mesurés.',
    },
  ],

  /**
   * Pistes à lancer seul. Deux par axe : la première pour un axe bas (< 50), la seconde
   * pour un axe moyen. La piste « agent » n'apparaît que si données et processus sont prêts.
   */
  pistes: [
    {
      id: 'vision-une-page',
      axis: 'vision',
      title: 'Écrire en une page ce que vous attendez de l’IA',
      why: 'Sans objectif, l’IA reste un gadget. Une page suffit pour savoir où regarder.',
      steps: [
        'Listez les trois tâches qui vous agacent le plus chaque semaine, chez vous ou dans l’équipe.',
        'Pour chacune, estimez le temps qu’elle prend par semaine.',
        'Choisissez celle qui compte le plus : c’est votre premier terrain d’observation.',
      ],
      effort: '1 heure',
    },
    {
      id: 'vision-prioriser',
      axis: 'vision',
      title: 'Classer vos usages : valeur et facilité',
      why: 'Vous avez des idées ; les classer évite de commencer par le plus compliqué.',
      steps: [
        'Listez les usages de l’IA que vous avez repérés.',
        'Notez chacun de 1 à 3 sur deux critères : ce qu’il rapporte, et sa facilité.',
        'Gardez les deux mieux classés : ce sont vos deux premiers chantiers.',
      ],
      effort: '1 heure',
    },
    {
      id: 'usages-inventaire',
      axis: 'usages',
      title: 'Faire l’inventaire des usages qui existent déjà',
      why: 'Vos équipes utilisent probablement l’IA sans le dire. Mieux vaut le savoir.',
      steps: [
        'Demandez à chacun, sans jugement : quel outil d’IA utilisez-vous, et pour quoi faire ?',
        'Repérez les usages qui font vraiment gagner du temps.',
        'Partagez les trois meilleurs en réunion d’équipe.',
      ],
      effort: 'une semaine, 15 minutes par personne',
    },
    {
      id: 'usages-charte',
      axis: 'usages',
      title: 'Rédiger votre charte d’usage de l’IA',
      why: 'Des règles simples protègent vos clients et libèrent les usages utiles.',
      steps: [
        'Écrivez ce qu’on ne confie jamais à une IA : données clients nominatives, contrats, chiffres sensibles.',
        'Précisez quels outils sont autorisés, et avec quel compte.',
        'Désignez la personne à contacter en cas de doute, et présentez la charte à l’équipe.',
      ],
      effort: 'une demi-journée',
    },
    {
      id: 'competences-semaine',
      axis: 'competences',
      title: 'Tester l’IA sur votre propre travail pendant une semaine',
      why: 'On ne pilote bien que ce qu’on a pratiqué. Cinq essais suffisent pour se faire un avis.',
      steps: [
        'Chaque jour, confiez-lui une tâche réelle : résumer un document, préparer un email, structurer une réunion.',
        'Notez ce qui marche du premier coup et ce que vous avez dû corriger.',
        'N’y mettez aucune donnée sensible : vous verrez vite où sont les limites.',
      ],
      effort: '15 minutes par jour',
    },
    {
      id: 'competences-sensibilisation',
      axis: 'competences',
      title: 'Organiser une première sensibilisation d’équipe',
      why: 'Une culture commune évite les usages risqués et fait émerger les bonnes idées.',
      steps: [
        'Réunissez l’équipe une heure : ce que l’IA fait bien, ce qu’elle fait mal, les règles.',
        'Demandez à chacun de tester un cas réel de son travail pendant la séance.',
        'Recueillez les idées d’usage : elles alimenteront vos priorités.',
      ],
      effort: '1 heure, plus la préparation',
    },
    {
      id: 'donnees-reference',
      axis: 'donnees',
      title: 'Choisir où vivent vos informations clients',
      why: 'Une IA cherche là où on lui dit de chercher. Un endroit unique, c’est le socle.',
      steps: [
        'Listez tous les endroits où se trouvent aujourd’hui vos informations clients.',
        'Désignez un outil de référence : c’est là que l’information fait foi.',
        'Décidez qui le tient à jour, et à quel rythme.',
      ],
      effort: 'une demi-journée',
    },
    {
      id: 'donnees-fiabiliser',
      axis: 'donnees',
      title: 'Fiabiliser une base prioritaire',
      why: 'Des données à moitié justes donnent des réponses à moitié justes.',
      steps: [
        'Choisissez la base qui compte le plus : clients, devis, stocks ou dossiers.',
        'Sur un échantillon de cinquante lignes, corrigez doublons et champs vides.',
        'Nommez un responsable et fixez une vérification mensuelle.',
      ],
      effort: 'une journée, puis 30 minutes par mois',
    },
    {
      id: 'processus-ecrire',
      axis: 'processus',
      title: 'Décrire un processus clé en cinq étapes',
      why: 'Ce qui n’est pas écrit ne peut être ni délégué, ni amélioré, ni confié à une IA.',
      steps: [
        'Choisissez un processus qui revient chaque semaine.',
        'Écrivez-le en cinq étapes : qui fait quoi, avec quel outil.',
        'Repérez l’étape où une personne doit valider : elle le restera.',
      ],
      effort: '1 heure',
    },
    {
      id: 'processus-mesurer',
      axis: 'processus',
      title: 'Mesurer une tâche répétitive pendant une semaine',
      why: 'Un chiffre réel vaut mieux qu’une intuition pour décider où commencer.',
      steps: [
        'Choisissez la tâche répétitive qui semble prendre le plus de temps.',
        'Pendant une semaine, notez le volume et le temps passé.',
        'Notez aussi les reprises et les erreurs : c’est souvent là que se cache le temps perdu.',
      ],
      effort: '5 minutes par jour',
    },
    {
      id: 'agent-premier',
      axis: 'agent',
      title: 'Définir le premier travail à confier à un collaborateur IA',
      why: 'Vos données et vos processus sont prêts : un collaborateur IA peut prendre en charge une tâche de bout en bout.',
      steps: [
        'Partez de la tâche répétitive la mieux mesurée.',
        'Écrivez ce que le collaborateur IA prépare, et ce qu’une personne valide.',
        'Fixez l’indicateur de réussite : volume traité, délai, erreurs évitées.',
      ],
      effort: '2 heures',
    },
  ] as DiagPiste[],

  results: {
    title: { lead: 'Votre maturité IA,', rest: 'en cinq axes.' },
    globalLabel: 'Score global',
    radarLabel: 'Radar de maturité IA sur cinq axes',
    axesTitle: 'Axe par axe',
    syntheseTitle: 'Notre lecture',
    pistesTitle: { lead: 'Trois actions', rest: 'à lancer vous-même.' },
    pistesIntro: 'Sans outil ni prestataire. Commencez par la première : chacune prépare la suivante.',
    dataGate:
      'Pas de collaborateur IA à ce stade : vos données et vos processus doivent d’abord tenir. C’est le chemin le plus court vers un gain réel.',
    labels: { why: 'Pourquoi', steps: 'Comment', effort: 'Temps à prévoir' },
    aiNotice:
      'Synthèse rédigée avec l’IA à partir de vos réponses ; nous la reprenons avec vous lors du diagnostic initial.',
    accompany: {
      title: { lead: 'Aller plus vite,', rest: 'avec un regard extérieur.' },
      text: 'En 45 minutes, on relit vos résultats avec vous, on ajuste les priorités et on voit ce qui mérite un accompagnement : acculturation, formation ou premier collaborateur IA.',
    },
    restart: 'Refaire le diagnostic',
  },

  /** Plan sur 30 jours (débloqué par email) : une semaine par piste, puis le bilan. */
  plan: {
    title: { lead: 'Votre plan', rest: 'sur 30 jours.' },
    week: 'Semaine',
    review: {
      title: 'Faire le bilan',
      text: 'Refaites ce diagnostic : vos axes ont-ils bougé ? Notez ce qui a marché, ce qui bloque, et la prochaine étape.',
    },
    casUsage: cta.useCases,
  },

  /** En-tête et pied de page du PDF (visibles à l'impression seulement). */
  pdf: {
    logo: { src: '/brand/logo-light.svg', alt: 'AGS & Co', width: 7228, height: 1850 },
    title: { lead: 'Rapport de maturité IA,', rest: 'en cinq axes.' },
    preparedFor: 'Préparé pour',
    footer: 'AGS & Co · Rouen · Paris · agsandco.fr',
    book: 'Réserver le diagnostic initial de 45 minutes :',
    bookHref: cta.primary.href,
    /** Rapport PDF généré côté serveur et envoyé par email (src/lib/diag-pdf.tsx). */
    fileName: 'Diag-IA-AGS-and-Co.pdf',
    documentTitle: 'Diag IA · Rapport de maturité IA · AGS & Co',
    networkMention: 'Proposé par AGS & Co, membre du réseau',
    planIntro: 'Une action par semaine, dans cet ordre. La quatrième semaine, vous mesurez le chemin parcouru.',
    cta: 'Réserver un diagnostic',
    page: 'Page',
  },

  /** Tout le rapport est visible ; l'email débloque le plan sur 30 jours et le PDF. */
  lead: {
    title: 'Votre plan sur 30 jours',
    text: 'Vos trois actions organisées semaine par semaine, et ce rapport complet en PDF, envoyé tout de suite dans votre boîte.',
    fields: {
      firstName: 'Prénom',
      email: 'Email professionnel',
      company: 'Entreprise',
    },
    rgpd: contact.form.rgpd,
    submit: 'Recevoir mon plan',
    sending: 'Envoi en cours…',
    success: 'C’est parti : votre rapport PDF arrive dans votre boîte d’ici quelques minutes. Pensez à vérifier les indésirables.',
    error: contact.form.error,
  },

  footer: {
    place: 'Rouen · Paris',
    legal: 'Mentions légales',
    legalHref: '/legal/mentions-legales',
    governance: 'Comment vos données sont protégées',
    governanceHref: '/gouvernance',
  },

  error: {
    api: 'La synthèse personnalisée n’est pas disponible pour l’instant : vos résultats et vos actions restent complets.',
  },
}
