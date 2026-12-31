import { pickCases, type UseCase } from './cas-usage'
import { cta } from './site'

export type LocalPageData = {
  path: string
  breadcrumb: string
  meta: { title: string; description: string }
  /** Balisage Service : zone servie. */
  area: { '@type': string; name: string }[]
  serviceName: string
  hero: { eyebrow: string; title: { lead: string; rest: string }; intro: string }
  context: { title: { lead: string; rest: string }; paragraphs: string[]; link?: { label: string; href: string } }
  cases: UseCase[]
  faq: { question: string; answer: string }[]
}

/** Libellés communs aux deux pages locales. */
export const localLabels = {
  casesTitle: { lead: 'Trois exemples', rest: 'de ce que l’IA peut préparer pour vous.' },
  casesLink: cta.useCases,
  faqTitle: { lead: 'Questions', rest: 'fréquentes.' },
  closing: {
    title: { lead: 'Quel processus vous fait perdre du temps aujourd’hui ?' },
    text: 'Décrivez-le en quelques lignes. Nous vous répondons sous 24 h et nous nous déplaçons quand c’est utile.',
    primary: cta.project,
    secondary: cta.workshop,
  },
}

export const normandie: LocalPageData = {
  path: '/ia-entreprise-normandie',
  breadcrumb: 'IA en Normandie',
  meta: {
    title: 'Conseil et intégrateur IA pour PME en Normandie · AGS & Co',
    description:
      'Conseil, ateliers et intégration d’agents IA pour les PME de Normandie : Rouen, Caen, Le Havre, Évreux. Un cabinet basé à Rouen, qui vient dans vos locaux.',
  },
  area: [{ '@type': 'AdministrativeArea', name: 'Normandie' }],
  serviceName: 'Conseil et intégration IA pour les PME en Normandie',
  hero: {
    eyebrow: 'Rouen · Caen · Le Havre · Évreux',
    title: { lead: 'Conseil et intégration IA pour les PME normandes.', rest: 'Depuis Rouen, au plus près du terrain.' },
    intro:
      'AGS & Co est basé à Rouen. Nous aidons les dirigeants normands à choisir où utiliser l’IA, à préparer leurs équipes et à mettre en place des agents IA branchés sur leurs outils, sous le contrôle d’une personne.',
  },
  context: {
    title: { lead: 'Un cabinet normand,', rest: 'qui vient vous voir.' },
    paragraphs: [
      'Dans une PME, quelques personnes portent souvent les devis, les relances, la saisie et le reporting. C’est souvent là que l’IA fait gagner du temps, à condition de choisir le bon processus.',
      'Nous venons dans vos locaux, à Rouen, Caen, Le Havre ou Évreux, pour comprendre comment le travail se fait vraiment. Le suivi se fait ensuite sur place ou à distance, selon ce qui vous arrange.',
      'Evens a été PMO sur des projets pour des acteurs normands, puis a passé deux ans en mission au sein d’un grand acteur de l’assurance en Normandie. AGS & Co est membre de Normandie Numérique et de Rouen Business & Audace.',
    ],
  },
  cases: pickCases(['Prospection commerciale', 'Gestion administrative', 'Collecte de pièces']),
  faq: [
    {
      question: 'Vous déplacez-vous partout en Normandie ?',
      answer:
        'Oui. Nous sommes basés à Rouen et nous venons à Caen, au Havre, à Évreux et ailleurs en Normandie pour les rendez-vous qui gagnent à se faire sur place. Le reste se fait à distance.',
    },
    {
      question: 'Pouvez-vous animer un atelier dans nos locaux ?',
      answer: 'Oui. Un atelier en entreprise part de vos outils et de vos processus. Il est chiffré sur devis selon le nombre de participants.',
    },
    {
      question: 'Faut-il être une grande entreprise ?',
      answer:
        'Non. Nous travaillons avec des PME de toutes tailles. Ce qui compte, c’est un processus répétitif qui prend du temps à vos équipes, pas la taille de l’entreprise.',
    },
  ],
}

export const paris: LocalPageData = {
  path: '/ia-entreprise-paris',
  breadcrumb: 'IA à Paris',
  meta: {
    title: 'Conseil et intégrateur IA pour PME à Paris · AGS & Co',
    description:
      'Cabinet et agence IA à Paris pour les PME d’Île-de-France : conseil, ateliers, intégration d’agents IA et direction IA externalisée. Siège dans le 8e.',
  },
  area: [
    { '@type': 'City', name: 'Paris' },
    { '@type': 'AdministrativeArea', name: 'Île-de-France' },
  ],
  serviceName: 'Conseil et intégration IA pour les PME à Paris et en Île-de-France',
  hero: {
    eyebrow: 'Paris · Île-de-France',
    title: { lead: 'Conseil et intégration IA pour les PME parisiennes.', rest: 'Sur site quand il le faut, à distance le reste du temps.' },
    intro:
      'AGS & Co a son siège à Paris, dans le 8e arrondissement. Nous conseillons les PME d’Île-de-France sur leurs choix, nous coordonnons leurs prestataires et nous installons des agents IA dans les outils qu’elles utilisent.',
  },
  context: {
    title: { lead: 'Un format hybride,', rest: 'qui suit votre agenda.' },
    paragraphs: [
      'Les rendez-vous clés se font dans vos locaux, avec les personnes qui font le travail au quotidien. Le reste avance à distance, sans vous faire perdre de temps en déplacements.',
      'Dans une PME qui grandit, la question est souvent moins « est-ce possible ? » que « qui valide, qui voit quoi, comment c’est tracé ? ». C’est par là que nous commençons : chaque agent IA a ses droits, ses limites et son historique.',
      'Evens a été PMO sur des projets de migration cloud et de télécoms pour des acteurs normands et parisiens. AGS & Co est membre du Hub France IA.',
    ],
    link: cta.governance,
  },
  cases: pickCases(['Réponses aux appels d’offres', 'Analyse documentaire', 'Reporting de direction']),
  faq: [
    {
      question: 'Intervenez-vous dans toute l’Île-de-France ?',
      answer: 'Oui. Paris et l’Île-de-France : dans vos locaux pour les rendez-vous qui le demandent, à distance pour le reste.',
    },
    {
      question: 'Travaillez-vous avec nos équipes informatique et conformité ?',
      answer:
        'Oui, dès le départ. Vos équipes informatique, sécurité et conformité, et votre DPO, gardent la validation finale. AGS ne garantit pas la conformité : nous concevons et encadrons les agents IA avec vous.',
    },
    {
      question: 'Combien coûte un premier projet ?',
      answer:
        'L’atelier interentreprises coûte 500 € HT par participant. Le conseil, l’intégration et la direction IA externalisée sont chiffrés sur devis, avec un périmètre écrit avant de commencer.',
    },
  ],
}
