import type { MarqueId } from './marques'
import { cta } from './site'

type Fact = { label: string; value: string }

const MINISTERE = {
  label: 'ministère de l’Économie, 18 juin 2026',
  href: 'https://www.economie.gouv.fr/actualites/entreprises-le-plan-national-osez-lia-renforce',
}
const BPIFRANCE = 'https://www.bpifrance.fr/catalogue-offres/diag-data-ia'

/**
 * Objectifs nationaux de diffusion de l’IA à horizon 2030 (plan Osez l’IA). Ce sont des objectifs futurs :
 * jamais des taux actuels, des obligations ni des taux de financement. Formulation officielle « PME et ETI » conservée.
 */
export const objectifs2030 = {
  label: 'Objectif 2030',
  source: { label: `Source : ${MINISTERE.label}`, href: MINISTERE.href },
  items: [
    { value: 100, who: 'Grandes entreprises' },
    { value: 80, who: 'PME et ETI' },
    { value: 50, who: 'TPE' },
  ],
}

/** Accueil : un seul chiffre. Les trois objectifs sont sur /dispositifs-financements. */
export const osezIa = {
  value: 80,
  legend: 'des PME et ETI françaises utilisant l’IA d’ici 2030.',
  text: 'C’est l’objectif du plan national Osez l’IA, porté par le Gouvernement.',
  title: { lead: 'Et votre entreprise,', rest: 'où en est-elle ?' },
  primary: { label: 'Évaluer ma maturité IA', href: '/diag' },
  secondary: { label: 'Découvrir les dispositifs', href: '/dispositifs-financements' },
  notice: 'Le Diag IA est un outil gratuit d’AGS & Co, cabinet indépendant. Ce n’est pas un diagnostic de l’État ni de Bpifrance.',
}

/** Mention courte des pages Accompagnements, Conseil et Intégration. Jamais à côté du prix de l’atelier. */
export const fundingNote = {
  text: 'Des dispositifs publics peuvent accompagner certaines étapes de votre projet IA, sous conditions d’éligibilité.',
  link: { label: 'Découvrir les dispositifs disponibles', href: '/dispositifs-financements' },
}

/**
 * Dispositifs publics. Uniquement des faits lus sur la page officielle liée, à la date indiquée.
 * À relire avant toute mise en ligne et au moins chaque trimestre. Aucune promesse d’éligibilité.
 */
export const dispositifs = {
  path: '/dispositifs-financements',
  breadcrumb: 'Dispositifs et financements',
  meta: {
    title: 'Aides et dispositifs IA pour PME : Osez l’IA, Bpifrance · AGS & Co',
    description:
      'Osez l’IA, France 2030, Diag Data IA de Bpifrance, France Num : à quoi sert chaque dispositif public, pour qui, et comment préparer votre projet IA.',
  },
  hero: {
    title: { lead: 'L’intelligence artificielle,', rest: 'un enjeu national de compétitivité.' },
    intro:
      'La France s’est fixé des objectifs ambitieux pour accélérer l’adoption de l’intelligence artificielle. Découvrez les dispositifs existants et les premières étapes pour structurer votre projet.',
  },
  goals: {
    title: { lead: 'Trois objectifs nationaux', rest: 'à l’horizon 2030.' },
    text: 'Part des entreprises qui utiliseront l’IA, selon le plan Osez l’IA. Ce sont des objectifs, pas des chiffres actuels ni des obligations.',
  },
  list: {
    title: { lead: 'Quatre noms', rest: 'à ne pas confondre.' },
    roleLabel: 'Son rôle',
    linkLabel: 'Page officielle',
    items: [
      {
        id: 'osez-ia',
        kind: 'Le plan national',
        role: 'Lancé en juillet 2025 pour diffuser l’IA dans les entreprises. Il réunit des actions de sensibilisation, de formation et d’accompagnement.',
        facts: [
          { label: 'Pour s’informer', value: 'La plateforme « Accélérez avec l’IA » de Bpifrance : plus de 75 exemples d’entreprises.' },
          { label: 'Pour échanger', value: '615 Ambassadeurs IA, dans 20 régions et collectivités et 13 secteurs.' },
        ],
      },
      {
        id: 'france-2030',
        kind: 'Le financeur',
        role: 'Le plan d’investissement de l’État dans l’innovation. Il finance une partie de certains dispositifs, dont le Diag Data IA.',
        facts: [{ label: 'Budget annoncé', value: '54 milliards d’euros d’ici à 2030, tous secteurs confondus.' }],
      },
      {
        id: 'bpifrance',
        kind: 'L’opérateur',
        role: 'Il propose le Diag Data IA : un expert agréé par Bpifrance étudie vos données, repère des cas d’usage et construit un plan d’action.',
        facts: [
          { label: 'Durée', value: '8 jours d’intervention, sur 3 mois au maximum.' },
          { label: 'Coût', value: '10 000 € HT au maximum, dont 40 % pris en charge par France 2030, soit 6 000 € HT à payer, sous réserve d’éligibilité.' },
          { label: 'Entreprises visées', value: 'De 10 à 2 000 salariés, au moins 1 million d’euros de chiffre d’affaires et plus d’un an d’existence.' },
          { label: 'Pour aller plus loin', value: 'Les Accélérateurs IA, sur 18 mois : plus de 50 salariés, plus de 8 millions d’euros de chiffre d’affaires, au moins 3 ans d’existence.' },
        ],
      },
      {
        id: 'france-num',
        kind: 'Le point de départ des petites entreprises',
        role: 'L’initiative publique pour la transformation numérique des TPE et PME.',
        facts: [{ label: 'À savoir', value: 'Un fonds de garantie France Num doit soutenir des prêts aux entreprises de moins de 250 salariés à partir du premier trimestre 2027.' }],
      },
    ] satisfies { id: MarqueId; kind: string; role: string; facts: Fact[] }[],
    checked: 'Informations relevées sur les sites officiels le 1er janvier 2027. Les conditions peuvent changer : seule la page officielle fait foi.',
    sourcesLabel: 'Sources officielles',
    sources: [
      { label: `Plan Osez l’IA et objectifs 2030 : ${MINISTERE.label}`, href: MINISTERE.href },
      { label: 'Ambassadeurs et Accélérateurs IA : Direction générale des entreprises, 7 décembre 2026', href: 'https://entreprises.gouv.fr/priorites-et-actions/transition-numerique/accompagner-les-entreprises-dans-leur-transition/le-plan' },
      { label: 'Diag Data IA : Bpifrance, catalogue des offres', href: BPIFRANCE },
      { label: 'Fonds de garantie France Num : ministère de l’Économie, 2 décembre 2026', href: 'https://presse.economie.gouv.fr/plan-osez-lia-roland-lescure-et-anne-le-henanff-mobilisent-les-275-meur-du-fonds-de-garantie-francenum-afin-de-soutenir-plus-de-130-meur-de-prets-aux-entreprises/' },
    ],
  },
  role: {
    title: { lead: 'Ce que nous faisons', rest: 'avec vous.' },
    intro: 'Un dispositif aide un projet clair. Vous repartez avec un projet écrit (besoin, budget, étapes, indicateur) et la liste des dispositifs à vérifier.',
    steps: [
      { title: 'Identifier les besoins opérationnels', text: 'Le processus concerné, les personnes, le résultat attendu.' },
      { title: 'Structurer le projet et son budget', text: 'Un périmètre, un budget, des étapes et un indicateur.' },
      { title: 'Repérer les dispositifs pertinents', text: 'Ceux qui semblent correspondre à votre taille et à votre calendrier.' },
      { title: 'Orienter vers les spécialistes', text: 'Vers l’organisme ou le spécialiste compétent quand c’est nécessaire.' },
      { title: 'Piloter la réalisation', text: 'Délais, prestataires, mesure du gain, avec ou sans aide publique.' },
    ],
    cta: cta.funding,
  },
  support: {
    title: { lead: 'Un accompagnement', rest: 'adapté à votre projet.' },
    text: 'Nous vous aidons à structurer votre démarche et à identifier les dispositifs pertinents. Lorsque votre projet nécessite une expertise spécifique en financement, nous pouvons vous orienter vers les interlocuteurs compétents.',
    notice:
      'À savoir : chaque organisme décide seul de l’éligibilité, du montant et des délais. AGS & Co n’est ni habilité ni mandaté par les organismes cités, ne monte pas les dossiers de financement et ne garantit pas l’obtention d’une aide.',
  },
  faq: [
    {
      question: 'Existe-t-il des aides pour intégrer l’IA dans mon entreprise ?',
      answer:
        'Plusieurs dispositifs publics accompagnent les entreprises dans l’identification et la mise en œuvre de projets liés à l’intelligence artificielle. Certains proposent un cofinancement, notamment pour des missions de diagnostic.\n\nLes conditions dépendent de votre entreprise, de votre projet, du dispositif et du prestataire retenu.\n\nAGS & Co peut vous aider à structurer votre démarche et à identifier les interlocuteurs pertinents.',
      links: [
        { label: 'Le plan Osez l’IA, ministère de l’Économie', href: MINISTERE.href },
        { label: 'Le Diag Data IA, Bpifrance', href: BPIFRANCE },
      ],
    },
    {
      question: 'Le Diag IA d’AGS & Co est-il le Diag Data IA de Bpifrance ?',
      answer:
        'Non. Le Diag IA est un questionnaire gratuit en ligne, créé par AGS & Co : trois minutes pour situer votre entreprise. Le Diag Data IA est une mission de 8 jours, menée par un expert agréé par Bpifrance.',
    },
    {
      question: 'Mon entreprise peut-elle bénéficier du Diag Data IA ?',
      answer: 'Seul Bpifrance peut répondre. Sa page officielle présente les critères : effectif, chiffre d’affaires, ancienneté et situation financière.',
    },
    {
      question: 'AGS & Co peut-il réaliser un Diag Data IA ?',
      answer: 'Non. Il est réalisé par des experts agréés et sélectionnés par Bpifrance. Nous pouvons vous aider à préparer votre projet avant, ou à le mettre en œuvre après.',
    },
    {
      question: 'Vaut-il mieux attendre une aide pour se lancer ?',
      answer: 'Un premier essai limité peut démarrer sans attendre, et il aide à préciser votre projet. Celui-ci doit rester rentable, même sans aide.',
    },
  ],
  closing: {
    title: { lead: 'Un projet IA', rest: 'à structurer ?' },
    text: 'Décrivez-le avec la taille de votre entreprise et votre calendrier.',
    primary: cta.funding,
    secondary: cta.diag,
  },
}
