import type { IconName } from '@/components/ui/Icon'
import { workshopPricing } from './ateliers-config'
import { contact } from './contact'
import { cta } from './site'

export const ateliers = {
  path: '/ateliers-ia',
  breadcrumb: 'Ateliers IA',
  meta: {
    title: 'Atelier IA pour dirigeants de PME · Rouen & Paris · AGS & Co',
    description:
      'Une demi-journée pour comprendre l’IA et la pratiquer sur vos sujets : 500 € HT par participant. Aussi en entreprise ou pour votre réseau, sur devis.',
  },
  serviceName: 'Ateliers IA pour dirigeants',
  hero: {
    eyebrow: 'Ateliers et montée en compétences',
    title: { lead: 'Une demi-journée pour intégrer l’IA', rest: 'dans votre quotidien de dirigeant.' },
    intro:
      'Travaillez sur vos propres situations professionnelles, prenez en main les outils et identifiez les premières actions à mettre en œuvre dans votre entreprise.',
    primary: { label: 'Choisir mon format', href: '#participer' },
  },
  formats: {
    title: { lead: 'Trois façons', rest: 'de participer.' },
    items: [
      {
        id: 'interentreprises',
        name: 'Je participe à un atelier',
        price: workshopPricing.label,
        unit: workshopPricing.unit,
        format: `${workshopPricing.duration}, avec des dirigeants d’autres entreprises`,
        text: 'Vous avancez sur vos sujets et vous profitez des questions et des idées d’autres dirigeants.',
        link: { label: 'Être informé', href: '#prochaine-session', hint: 'de la prochaine session' },
        highlight: true,
      },
      {
        id: 'entreprise',
        name: 'Je l’organise dans mon entreprise',
        price: 'Sur devis',
        unit: '',
        format: 'Dans vos locaux ou à distance',
        text: 'Toute l’équipe part des mêmes bases, avec des exercices tirés de votre activité.',
        link: { label: 'Demander un devis', href: cta.workshopCompany.href, hint: 'pour un atelier dans mon entreprise' },
        highlight: false,
      },
      {
        id: 'reseau',
        name: 'Je l’organise pour mon réseau',
        price: 'Sur devis',
        unit: '',
        format: 'Clubs, associations, CGP, fédérations, prescripteurs',
        text: 'Vos membres repartent avec du concret, sur des exemples choisis pour leur métier.',
        link: { label: 'Proposer un atelier', href: cta.workshopNetwork.href, hint: 'à mon réseau professionnel' },
        highlight: false,
      },
    ],
  },
  exercises: {
    title: { lead: 'Ce que vous allez réaliser', rest: 'pendant l’atelier.' },
    items: [
      { title: 'Exploiter votre messagerie', text: 'Résumer des échanges, repérer les priorités, préparer les réponses.' },
      { title: 'Préparer un rendez-vous commercial', text: 'Réunir l’essentiel sur un client et les bonnes questions à poser.' },
      { title: 'Analyser un document professionnel', text: 'Trouver l’information dans un contrat ou un rapport, et la vérifier.' },
      { title: 'Structurer votre prospection', text: 'Définir vos cibles, vos messages et le rythme de vos relances.' },
      { title: 'Répondre à un appel d’offres', text: 'Lister les exigences et construire le plan d’une première réponse.' },
      { title: 'Configurer un premier assistant métier', text: 'Lui donner votre contexte, vos consignes et ses limites.' },
    ],
    note: 'Les exercices sont sélectionnés en fonction de votre activité et des priorités du groupe, afin de privilégier les situations les plus utiles à votre quotidien.',
  },
  /** Livrables validés par Evens le 1er janvier 2027. */
  deliverables: {
    title: { lead: 'Ce que vous', rest: 'emportez.' },
    items: [
      { icon: 'prompts', title: 'Bibliothèque de prompts professionnels', text: 'Des demandes prêtes à adapter pour vos e-mails, vos rendez-vous et vos documents.' },
      { icon: 'confidentialite', title: 'Fiche de bonnes pratiques et de confidentialité', text: 'Ce que vous pouvez confier à une IA, ce qu’il faut anonymiser, ce qu’il faut vérifier.' },
      { icon: 'personnalise', title: 'Premier cas d’usage personnalisé', text: 'Une tâche de votre quotidien, travaillée pendant l’atelier.' },
      { icon: 'calendrier', title: 'Feuille de route sur 30 jours', text: 'Vos premières actions, dans l’ordre, avec un premier pas pour chacune.' },
    ] satisfies { icon: IconName; title: string; text: string }[],
  },
  programme: {
    title: { lead: 'Le programme', rest: 'de la demi-journée.' },
    items: [
      { title: 'Comprendre', text: 'Ce que l’IA sait faire, ce qu’elle fait mal et comment reconnaître une réponse fausse.' },
      { title: 'Pratiquer', text: 'Vous travaillez sur une tâche que vous avez apportée, guidé pas à pas.' },
      { title: 'Encadrer', text: 'Les données à ne pas partager, les règles à fixer et les bases de l’AI Act.' },
      { title: 'Décider', text: 'Vous choisissez vos trois premières actions et vous les placez sur 30 jours.' },
    ],
  },
  audience: {
    title: { lead: 'Pour qui.' },
    items: ['Dirigeants et associés de PME', 'Responsables d’équipe ou de service', 'Indépendants et professions du conseil'],
    note: 'Venez avec un ordinateur et une tâche qui vous prend du temps. Aucune connaissance technique n’est demandée.',
  },
  tools: {
    title: { lead: 'Les outils abordés.' },
    text: 'Vous en comparez plusieurs, selon ce que vous utilisez déjà.',
    items: ['claude', 'chatgpt', 'gemini', 'mistral', 'copilot'] as const,
  },
  speaker: {
    title: { lead: 'Votre intervenant.' },
    name: 'Evens Augustin',
    role: 'Fondateur d’AGS & Co',
    text: 'Chef de projet informatique, il connaît les systèmes d’information comme les contraintes d’un métier, notamment dans l’assurance. Il anime lui-même l’atelier et part de vos situations, pas d’un cours.',
    badges: 'Badges Claude Academy (Anthropic), vérifiables en ligne :',
    photo: { src: '/team/evens-augustin.jpg', alt: 'Portrait d’Evens Augustin' },
    link: { label: 'Découvrir son parcours', href: '/a-propos' },
  },
  sessions: {
    title: { lead: 'La prochaine session', rest: 'interentreprises.' },
    empty: 'Aucune date n’est ouverte pour le moment. Laissez votre e-mail : nous vous écrivons dès qu’une session est fixée.',
    open: 'Prochaines dates. Indiquez vos coordonnées, nous vous confirmons les modalités par e-mail.',
    form: {
      endpoint: contact.form.endpoint,
      subject: 'Atelier interentreprises : être informé de la prochaine session',
      fields: { firstName: 'Prénom', email: 'E-mail professionnel', company: 'Entreprise (facultatif)' },
      consent:
        'J’accepte de recevoir un e-mail d’AGS & Co quand une session d’atelier est programmée. Je peux retirer mon accord à tout moment en écrivant à evens@agsandco.fr.',
      submit: 'Me prévenir de la prochaine session',
      sending: 'Envoi en cours…',
      success: 'C’est noté. Nous vous écrivons dès qu’une date est fixée.',
      error: 'L’envoi n’a pas abouti. Réessayez, ou écrivez-nous à evens@agsandco.fr.',
    },
  },
  faq: [
    {
      question: 'Combien coûte l’atelier ?',
      answer: '500 € HT par participant pour une demi-journée en interentreprises. En entreprise ou pour un réseau, le prix est fixé sur devis selon le nombre de participants et la préparation.',
    },
    {
      question: 'Faut-il déjà utiliser l’IA ?',
      answer: 'Non. L’atelier convient aux débutants comme à ceux qui utilisent un outil sans être sûrs de bien s’y prendre.',
    },
    {
      question: 'Que devient ce que je montre pendant l’atelier ?',
      answer: 'Venez avec un document sans donnée confidentielle. Pendant l’atelier, nous vous montrons comment anonymiser un contenu avant de le confier à une IA.',
    },
    {
      question: 'Et après l’atelier ?',
      answer: 'Vous suivez votre feuille de route sur 30 jours. Si vous voulez aller plus loin, nous pouvons prendre le relais avec une mission de conseil ou un atelier pour vos équipes.',
    },
  ],
  closing: {
    title: { lead: 'Un atelier', rest: 'pour votre équipe ou vos membres ?' },
    text: 'Dites-nous combien de personnes sont concernées et ce qu’elles attendent.',
    primary: { label: 'Demander un devis', href: cta.workshopCompany.href },
    secondary: cta.workshopNetwork,
  },
}
