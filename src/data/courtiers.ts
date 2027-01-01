import { cta } from './site'
import { contactHref } from './sujets'

/**
 * Page /courtiers : destination des articles de la série « courtage en assurance et CGP ».
 * Règles propres : aucun prix, aucun nom d’assureur ou de comparateur, aucune connexion présentée comme
 * acquise (compagnies, API, extranets), jamais le mot « outil »
 * pour ce que vend AGS, AGS n’est jamais présenté comme « spécialiste du courtage ».
 */
export const courtiers = {
  path: '/courtiers',
  breadcrumb: 'Courtiers et CGP',
  meta: {
    title: 'IA pour courtiers et CGP : conseil, ateliers, intégration · AGS & Co',
    description:
      'L’IA au service des cabinets de courtage et des CGP : ateliers, conseil, cadre d’usage, agents IA et automatisations. Moins d’administratif, vous validez tout.',
  },
  serviceName: 'Conseil, ateliers et intégration IA pour cabinets de courtage en assurance et conseillers en gestion de patrimoine',
  audience: 'Cabinets de courtage en assurance et conseillers en gestion de patrimoine',

  hero: {
    eyebrow: 'Courtiers en assurance · CGP',
    title: { lead: 'L’IA au service de votre cabinet', rest: 'de courtage et de conseil.' },
    intro:
      'Réduisez le temps consacré à l’administratif, accompagnez vos collaborateurs et identifiez les usages de l’IA adaptés aux exigences de votre métier.',
    primary: { label: 'Étudier un projet pour mon cabinet', href: contactHref('courtage') },
    secondary: { label: 'Découvrir les ateliers pour mon cabinet', href: '/ateliers-ia#participer' },
  },

  pains: {
    title: { lead: 'Votre semaine,', rest: 'hors du conseil.' },
    intro:
      'Dans les cabinets avec qui nous échangeons, le temps ne part pas dans le conseil. Il part autour.',
    items: [
      '**La ressaisie.** Le même permis, la même carte grise, le même relevé d’informations, saisis sur chaque extranet compagnie.',
      '**Les dossiers qui reviennent.** Une pièce manque, une date ne colle pas : le dossier repart, on recommence.',
      '**La boîte mail.** Devis, sinistres, échéances et réclamations arrivent mélangés, et tout se trie à la main.',
      '**Les relances.** Pièces KYC, justificatifs, documents manquants : on ne peut pas les oublier, et ils ne rapportent rien.',
      '**La conformité après le rendez-vous.** Compte-rendu, lettre de mission, rapport d’adéquation : tout doit être rédigé, signé et tracé.',
    ],
    note: 'Quand un dossier est vendu à prix fixe, chaque heure passée là fait baisser sa rentabilité. C’est le temps administratif qui plafonne votre chiffre d’affaires, pas le nombre de clients.',
    link: cta.calculator,
  },

  services: {
    title: { lead: 'Quatre façons', rest: 'de vous accompagner.' },
    intro: 'Commencez par celle qui répond à votre besoin. Chacune peut se suffire à elle-même.',
    receiveLabel: 'Vous recevez',
    items: [
      {
        title: 'Former et accompagner les collaborateurs',
        text: 'Messagerie, analyse de documents, préparation des rendez-vous, recherche d’informations : chacun gagne du temps sur son propre poste.',
        receive: 'des exercices tirés de votre métier, des prompts prêts à l’emploi et une fiche de bonnes pratiques.',
        link: { label: 'Voir les ateliers', href: '/ateliers-ia' },
      },
      {
        title: 'Identifier les opportunités',
        text: 'Nous regardons vos ressaisies, vos pièces manquantes, vos relances et la gestion des dossiers, puis nous chiffrons ce qu’elles coûtent.',
        receive: 'vos cas d’usage classés par gain, et une feuille de route.',
        link: { label: 'Voir le conseil', href: '/accompagnements/conseil-strategie-ia' },
      },
      {
        title: 'Encadrer les usages',
        text: 'Données clients, confidentialité, droits d’accès, validation humaine : les règles sont posées avant que les habitudes s’installent.',
        receive: 'un cadre d’usage écrit, que votre équipe peut appliquer.',
        link: cta.governance,
      },
      {
        title: 'Intégrer et automatiser',
        text: 'Agents IA, automatisations et gestion documentaire, reliés à vos logiciels lorsque c’est faisable et que l’accès est autorisé.',
        receive: 'un premier processus en service, avec vos validations et un suivi du temps gagné.',
        link: { label: 'Voir l’intégration', href: '/accompagnements/integration-automatisation' },
      },
    ],
    note: 'Chaque compagnie, chaque éditeur a ses propres règles d’accès. Nous vérifions la faisabilité et les autorisations de chaque connexion avant de lancer un projet.',
  },

  method: {
    flowLabel: 'Comment un agent IA traite un dossier dans votre cabinet',
    flow: [
      { label: 'Il reçoit' },
      { label: 'Il lit et vérifie' },
      { label: 'Il prépare' },
      { label: 'Vous décidez', human: true },
      { label: 'Il exécute et trace' },
    ],
  },

  agents: {
    title: { lead: 'L’agent IA prépare,', rest: 'vous décidez.' },
    intro: 'Rien ne part chez un client ou une compagnie sans votre validation. Quelques exemples de ce qu’un agent peut prendre en charge.',
    labels: { agent: 'L’agent', human: 'Vous gardez' },
    items: [
      {
        title: 'Devis express',
        agent:
          'Le client envoie ses pièces le soir, en photo ou en PDF. L’agent les lit, complète le dossier, signale les anomalies et prépare le comparatif.',
        human: 'Le choix des compagnies, la relecture du comparatif et la recommandation au client.',
      },
      {
        title: 'Tri des e-mails',
        agent:
          'Chaque message est lu, classé (devis, sinistre, échéance, réclamation), rattaché au bon client, avec un brouillon de réponse.',
        human: 'La réponse envoyée et tout ce qui demande un jugement.',
      },
      {
        title: '« Est-ce couvert ? »',
        agent: 'L’agent cherche dans les conditions générales de la compagnie et cite l’article et la page.',
        human: 'La lecture de la clause et la réponse donnée au client.',
      },
      {
        title: 'Rendez-vous et conformité (CGP)',
        agent:
          'Préparation du rendez-vous, compte-rendu, recueil d’informations, projets de lettre de mission et de rapport d’adéquation, relances des pièces KYC.',
        human: 'Le conseil, la relecture et la signature de chaque document.',
      },
      {
        title: 'Échéances et renouvellements',
        agent: 'Les échéances sont anticipées, le client est relancé, la comparaison est prête à temps.',
        human: 'La décision de renouveler, de renégocier ou de changer de contrat.',
      },
    ],
  },

  safeguards: {
    title: { lead: 'Les garde-fous,', rest: 'dès le premier jour.' },
    items: [
      { title: 'Votre devoir de conseil reste le vôtre', text: 'L’agent prépare, vous validez et signez. Il ne conseille pas le client.' },
      { title: 'Vos accès restent à vous', text: 'L’agent travaille avec vos accès autorisés, dans votre session, sans stocker vos mots de passe.' },
      { title: 'Chaque action est tracée', text: 'Qui a validé quoi, et quand : l’historique est consultable à tout moment.' },
      { title: 'Vos clients sont informés', text: 'Quand un client échange avec une IA, il le sait, et il peut toujours joindre une personne.' },
    ],
    link: cta.governance,
  },

  start: {
    title: { lead: 'Par où commencer ?', rest: 'Par vos vrais dossiers.' },
    steps: [
      {
        title: 'Un échange sur votre cabinet',
        text: 'Vous nous décrivez votre semaine et vos logiciels. Nous vous disons s’il y a un sujet, et par quel processus commencer.',
      },
      {
        title: 'Conseil et feuille de route',
        text: 'On regarde vos vrais dossiers et vos logiciels, on chiffre le temps passé et on classe les cas où un agent vous ferait gagner le plus de temps.',
      },
      {
        title: 'Intégration',
        text: 'Une fois les accès vérifiés, l’agent est relié aux logiciels que vous utilisez déjà. Le temps gagné est mesuré.',
      },
    ],
  },

  articles: {
    title: { lead: 'À lire', rest: 'sur le blog.' },
    categories: ['Courtage en assurance', 'Gestion de patrimoine'],
    link: { label: 'Tous les articles', href: '/blog' },
  },

  faqTitle: { lead: 'Questions', rest: 'fréquentes.' },
  faq: [
    {
      question: 'L’IA, est-ce vraiment pour un cabinet comme le nôtre ?',
      answer:
        'On le vérifie sur vos vrais dossiers avant de construire quoi que ce soit. Souvent, un atelier ou une meilleure organisation suffit pour commencer.',
    },
    {
      question: 'Nous avons déjà un comparateur et un logiciel de gestion.',
      answer: 'Nous partons de ce que vous avez déjà. Nous vérifions d’abord ce qui peut être relié, avec quel accès, puis nous vous disons ce qui vaut la peine d’être automatisé.',
    },
    {
      question: 'Et nos mots de passe d’extranet ?',
      answer:
        'L’agent travaille avec vos accès, dans votre session, sans stocker vos mots de passe. Tout est journalisé : qui a validé quoi, et quand.',
    },
    {
      question: 'Et le devoir de conseil ?',
      answer:
        'L’agent prépare, vous validez et signez. Rien ne part chez le client ou la compagnie sans votre validation.',
    },
    {
      question: 'Je n’ai pas le temps de mettre ça en place.',
      answer:
        'C’est pour ça qu’on commence par un seul processus, celui qui vous coûte le plus, et qu’on mesure le temps gagné avant d’aller plus loin.',
    },
  ],

  closing: {
    title: { lead: 'Quel processus vous fait perdre le plus de temps ?' },
    text: 'Décrivez-le en quelques lignes. Nous vous répondons sous 24 h.',
    primary: { label: 'Étudier un projet pour mon cabinet', href: contactHref('courtage') },
    secondary: { label: 'Découvrir les ateliers pour mon cabinet', href: '/ateliers-ia#participer' },
  },

  network: {
    text: 'Vous animez un réseau de courtiers ou de CGP ?',
    link: cta.workshopNetwork,
  },
}
