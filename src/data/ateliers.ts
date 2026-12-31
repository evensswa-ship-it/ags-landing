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
    title: { lead: 'L’IA expliquée aux dirigeants,', rest: 'et pratiquée sur vos sujets.' },
    intro: 'Une demi-journée pour savoir ce que l’IA peut faire dans votre entreprise, l’essayer vous-même et décider de la suite.',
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
        text: 'Pour vous faire votre propre avis et comparer vos questions à celles d’autres dirigeants.',
        link: { label: 'Être informé', href: '#prochaine-session', hint: 'de la prochaine session' },
        highlight: true,
      },
      {
        id: 'entreprise',
        name: 'Je l’organise dans mon entreprise',
        price: 'Sur devis',
        unit: '',
        format: 'Dans vos locaux ou à distance',
        text: 'Pour que toute l’équipe parte des mêmes bases, avec des exemples tirés de votre activité.',
        link: { label: 'Demander un devis', href: cta.workshopCompany.href, hint: 'pour un atelier dans mon entreprise' },
        highlight: false,
      },
      {
        id: 'reseau',
        name: 'Je l’organise pour mon réseau',
        price: 'Sur devis',
        unit: '',
        format: 'Clubs, associations, CGP, fédérations, prescripteurs',
        text: 'Pour proposer à vos membres une rencontre utile, adaptée à leur métier et à votre calendrier.',
        link: { label: 'Proposer un atelier', href: cta.workshopNetwork.href, hint: 'à mon réseau professionnel' },
        highlight: false,
      },
    ],
  },
  programme: {
    title: { lead: 'Le programme', rest: 'de la demi-journée.' },
    intro: 'Le fil est le même partout. Les exemples changent selon les participants.',
    items: [
      { title: 'Comprendre', text: 'Ce que l’IA sait faire, ce qu’elle fait mal et comment reconnaître une réponse fausse.' },
      { title: 'Pratiquer', text: 'Vous travaillez sur une tâche que vous avez apportée : un e-mail, un document, un tableau.' },
      { title: 'Encadrer', text: 'Les données à ne pas partager, les règles à fixer et les bases de l’AI Act.' },
      { title: 'Décider', text: 'Vous choisissez trois actions pour votre entreprise, avec un premier pas pour chacune.' },
    ],
  },
  audience: {
    title: { lead: 'Pour qui.' },
    items: ['Dirigeants et associés de PME', 'Responsables d’équipe ou de service', 'Indépendants et professions du conseil'],
    note: 'Aucune connaissance technique n’est demandée. Venez avec un ordinateur et une tâche qui vous prend du temps.',
  },
  outcomes: {
    title: { lead: 'En repartant,', rest: 'vous saurez :' },
    items: [
      'Choisir l’outil adapté à une tâche, et savoir quand s’en passer.',
      'Formuler une demande claire et vérifier la réponse obtenue.',
      'Fixer des règles d’usage simples pour votre équipe.',
      'Expliquer vos priorités IA à vos associés ou à vos salariés.',
    ],
  },
  tools: {
    title: { lead: 'Les outils abordés.' },
    text: 'Le choix dépend du groupe. Nous montrons plusieurs outils pour que vous puissiez comparer.',
    items: ['claude', 'chatgpt', 'gemini', 'mistral', 'copilot'] as const,
  },
  speaker: {
    title: { lead: 'Votre intervenant.' },
    name: 'Evens Augustin',
    role: 'Fondateur d’AGS & Co',
    text: 'Chef de projet, il a travaillé sur une migration cloud, des projets télécoms et pour un grand acteur de l’assurance. Il accompagne aujourd’hui des PME dans leur usage de l’IA et anime lui-même l’atelier.',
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
      answer: 'Vous repartez avec vos trois actions. Si vous voulez aller plus loin, nous pouvons vous accompagner, mais rien ne vous y oblige.',
    },
  ],
  closing: {
    title: { lead: 'Un atelier', rest: 'pour votre équipe ou vos membres ?' },
    text: 'Dites-nous combien de personnes sont concernées et ce qu’elles attendent.',
    primary: { label: 'Demander un devis', href: cta.workshopCompany.href },
    secondary: cta.workshopNetwork,
  },
}
