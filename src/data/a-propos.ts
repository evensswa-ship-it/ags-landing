import { cta } from './site'

export const aPropos = {
  path: '/a-propos',
  breadcrumb: 'Le cabinet',
  meta: {
    title: 'AGS & Co : cabinet de conseil IA à Rouen et à Paris',
    description:
      'Cabinet de conseil en transformation IA fondé par Evens Augustin : parcours, badges vérifiables, façon de travailler et partenariats. Rouen, Normandie et Paris.',
  },
  title: { lead: 'Comprendre votre terrain', rest: 'avant de parler technologie.' },
  intro: 'AGS & Co est un cabinet de conseil en transformation IA. Nous conseillons les dirigeants de PME, nous sélectionnons les solutions avec eux et nous suivons leur mise en place.',
  people: [
    {
      name: 'Evens Augustin',
      role: 'Fondateur · Conseil IA et pilotage de projets',
      photo: { src: '/team/evens-augustin.jpg', alt: 'Portrait d’Evens Augustin' },
      paragraphs: [
        "Evens conseille les dirigeants et pilote leurs projets IA avec une double expertise : la gestion de projet et la technique.",
        "Chef de projet depuis plusieurs années, il a été PMO sur une migration cloud et sur des projets télécoms pour des acteurs normands et parisiens, puis a passé deux ans en mission au sein d’un grand acteur de l’assurance en Normandie. Cette expérience lui a montré ce qui fait réussir un projet dans une organisation exigeante : comprendre le terrain, préparer les données, prévoir les validations, accompagner les équipes.",
        "Chez AGS & Co, il anime les ateliers, mène les missions de conseil, conçoit les intégrations avec vos équipes et assure la direction IA externalisée.",
        "Son approche est simple : comprendre un processus avant d’y mettre de l’IA, mesurer ce que l’on gagne, et savoir dire non quand le projet ne vaut pas son prix.",
      ],
    },
    {
      name: 'Naomie',
      role: 'Développement commercial et stratégie de marque',
      photo: { src: '/team/naomie.jpg', alt: 'Portrait de Naomie' },
      paragraphs: [
        "Naomie accompagne le développement commercial d’AGS & Co avec une double expertise : la communication et l’entrepreneuriat.",
        "Après avoir dirigé DesignByNao, son agence de communication, elle développe aujourd’hui une activité dans le secteur de la beauté, soutenue par une communauté engagée. Cette expérience lui donne une compréhension très concrète des enjeux des entrepreneurs et des dirigeants : attirer des clients, développer une marque, créer une relation de confiance et faire grandir une activité.",
        "Chez AGS & Co, elle intervient dans la relation commerciale, l’identification des besoins et les premiers échanges avec les entreprises.",
        'Son approche est simple : comprendre le terrain, les objectifs et les irritants avant de parler de solution, avec un regard à la fois commercial, marketing et opérationnel.',
      ],
    },
  ],
  principles: {
    title: { lead: 'Notre façon', rest: 'de travailler.' },
    items: [
      { title: 'Indépendants', text: 'Nous ne revendons aucun logiciel. Notre conseil ne dépend pas de l’outil choisi.' },
      { title: 'Concrets', text: 'Nous partons d’un travail réel, avec les personnes qui le font.' },
      { title: 'Mesurés', text: 'Un indicateur est fixé avant de commencer. Il décide de la suite.' },
    ],
  },
  partners: {
    id: 'partenaires',
    title: { lead: 'Partenaires et prescripteurs :', rest: 'travaillons ensemble.' },
    intro:
      'Une PME qui adopte l’IA a besoin de plusieurs métiers. Si vos clients ou vos membres se posent ces questions, nous pouvons y répondre à vos côtés.',
    audienceLabel: 'Avec qui nous souhaitons échanger',
    audience: [
      { title: 'Réseaux de dirigeants', text: 'Un atelier ou une intervention pour vos membres.' },
      { title: 'Cabinets de conseil', text: 'Un regard IA dans vos missions, sous votre marque ou à vos côtés.' },
      { title: 'Experts métiers', text: 'Votre connaissance du terrain, notre pratique de l’IA.' },
      { title: 'ESN et intégrateurs', text: 'Le cadrage chez nous, le développement ou la maintenance chez vous.' },
      { title: 'Professionnels du financement', text: 'Des projets mieux préparés avant de vous être présentés.' },
      { title: 'Organismes de formation', text: 'Des ateliers IA conçus avec vos équipes pédagogiques.' },
    ],
    itemsLabel: 'Trois façons de procéder',
    items: [
      { title: 'Mise en relation', text: 'Vous nous présentez une entreprise, nous menons la mission.' },
      { title: 'Co-intervention', text: 'Nous intervenons ensemble, chacun sur son métier.' },
      { title: 'Sous-traitance', text: 'Nous réalisons la partie IA de votre mission, pour votre compte.' },
    ],
    link: cta.partner,
  },
}
