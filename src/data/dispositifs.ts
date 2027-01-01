import type { MarqueId } from './marques'
import { cta } from './site'

type Fact = { label: string; value: string }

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
    title: { lead: 'Les dispositifs publics pour l’IA,', rest: 'expliqués simplement.' },
    intro: 'Qui fait quoi, pour quelles entreprises, et comment préparer un projet qui tienne la route avec ou sans aide.',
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
          { label: 'Pour s’informer', value: 'Une plateforme de cas d’usage, « Accélérez avec l’IA », et un réseau d’Ambassadeurs IA.' },
          { label: 'Objectif pour 2030', value: '80 % des PME et ETI et 50 % des TPE utilisatrices de l’IA.' },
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
          { label: 'Coût', value: '10 000 € HT, dont 40 % pris en charge, soit 6 000 € HT à payer, sous réserve d’éligibilité.' },
          { label: 'Entreprises visées', value: 'De 10 à 2 000 salariés, avec un chiffre d’affaires supérieur à 1 million d’euros.' },
        ],
      },
      {
        id: 'france-num',
        kind: 'Le point de départ des petites entreprises',
        role: 'L’initiative publique pour la transformation numérique des TPE et PME.',
        facts: [{ label: 'À savoir', value: 'Un fonds de garantie France Num doit soutenir des prêts aux entreprises de moins de 250 salariés à partir du premier trimestre 2027.' }],
      },
    ] satisfies { id: MarqueId; kind: string; role: string; facts: Fact[] }[],
    checked: 'Informations relevées sur les sites officiels le 31 décembre 2026. Les conditions peuvent changer : seule la page officielle fait foi.',
    extraSource: {
      label: 'Source du fonds de garantie : communiqué du ministère de l’Économie, 2 décembre 2026',
      href: 'https://presse.economie.gouv.fr/plan-osez-lia-roland-lescure-et-anne-le-henanff-mobilisent-les-275-meur-du-fonds-de-garantie-francenum-afin-de-soutenir-plus-de-130-meur-de-prets-aux-entreprises/',
    },
  },
  role: {
    title: { lead: 'Ce que nous faisons', rest: 'avec vous.' },
    intro: 'Un dispositif aide un projet clair. Vous repartez avec un projet écrit (besoin, budget, étapes, indicateur) et la liste des dispositifs à vérifier.',
    steps: [
      { title: 'Identifier le besoin', text: 'Le processus concerné, les personnes, le résultat attendu.' },
      { title: 'Structurer le projet', text: 'Un périmètre, un budget, des étapes et un indicateur.' },
      { title: 'Repérer les dispositifs', text: 'Ceux qui semblent correspondre à votre taille et à votre calendrier.' },
      { title: 'Vous orienter', text: 'Vers l’organisme ou le spécialiste compétent quand c’est nécessaire.' },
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
      question: 'Mon entreprise peut-elle bénéficier du Diag Data IA ?',
      answer: 'Seul Bpifrance peut répondre. Sa page officielle propose un test d’éligibilité avec votre numéro SIREN. Les principaux critères affichés portent sur l’effectif et le chiffre d’affaires.',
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
