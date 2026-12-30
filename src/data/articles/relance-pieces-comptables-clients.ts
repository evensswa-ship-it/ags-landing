import type { Article } from '../blog'
import { site } from '../site'

export const relancePiecesComptablesClients: Article = {
  slug: 'relance-pieces-comptables-clients',
  meta: {
    title: 'Relance des pièces comptables clients avec un agent IA',
    description:
      'Un agent IA liste les pièces manquantes, prépare les relances et range ce qui arrive. Votre équipe garde la main. Diagnostic gratuit 45 min.',
  },
  category: 'Comptabilité',
  title: {
    lead: 'Relance des pièces comptables clients :',
    rest: 'arrêter de courir après les justificatifs chaque mois',
  },
  lede:
    'Le 12 du mois, le dossier est presque prêt. Il manque trois factures et un relevé. Votre collaborateur écrit au client, attend, réécrit, puis reçoit une photo floue sans explication. La relance des pièces comptables auprès des clients n’est pas compliquée. Elle revient simplement tous les mois, dossier après dossier.',
  published: '2026-12-30',
  updated: '2026-12-30',
  readingMinutes: 5,
  blocks: [
    { type: 'h2', text: 'Ce que coûte la chasse aux justificatifs' },
    {
      type: 'p',
      text: 'Une relance paraît courte. Mais il faut repérer ce qui manque, retrouver le dernier échange, écrire un message clair, ouvrir la réponse, vérifier la pièce et la ranger. Puis recommencer avec le client suivant.',
    },
    {
      type: 'example',
      title: 'Le temps passé à relancer (à refaire avec vos chiffres)',
      rows: [
        { label: 'Dossiers suivis chaque mois', value: '40' },
        { label: 'Dossiers auxquels il manque au moins une pièce', value: '24' },
        { label: 'Relances par dossier incomplet', value: '2' },
        { label: 'Temps par relance, du repérage au classement', value: '10 min' },
        { label: 'Temps de relance par mois', value: '8 h', strong: true },
        { label: 'Temps de relance par an', value: '96 h', strong: true },
      ],
      note: 'Hypothèses à remplacer par les vôtres. Ces heures ne sont pas un gain promis : il faut en retirer le temps de validation et les appels que vous gardez.',
    },
    { type: 'h2', text: 'La facturation électronique ne règle pas tout, tout de suite' },
    {
      type: 'p',
      text: 'Depuis le 1er septembre 2026, les entreprises concernées par la réforme doivent pouvoir recevoir des factures électroniques. Pour les PME, TPE et micro-entreprises, l’obligation d’en émettre s’applique à compter du 1er septembre 2027, rappelle le guide de l’administration fiscale actualisé en décembre 2026.',
    },
    {
      type: 'p',
      text: 'D’ici là, vos clients reçoivent donc des factures par plusieurs chemins. Le même guide précise qu’une facture arrivée par e-mail, en PDF ou sur papier ne doit pas être écartée pour ce seul motif. Il faut toujours la récupérer, la contrôler et la ranger. Et un contrat ou un tableau d’emprunt restera une pièce à demander.',
    },
    { type: 'h2', text: 'Comment un agent IA prépare la relance des pièces comptables' },
    {
      type: 'p',
      text: 'Un agent IA est un collaborateur formé à vos règles : les pièces attendues par type de dossier, vos échéances, le ton que vous employez avec chaque client.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Il reçoit** les pièces envoyées par e-mail ou déposées dans votre espace client, ainsi que la liste des opérations sans justificatif.',
        '**Il lit et vérifie** : bon client, bonne période, montant cohérent, document lisible. Il repère les doublons et ce qui manque.',
        '**Il prépare** un seul message par client, avec la liste précise : date, fournisseur, montant. Fini le « il me manque des factures ».',
        '**Vous décidez** : votre collaborateur valide l’envoi, adapte le ton ou choisit d’appeler.',
        '**Il exécute et trace** : il envoie le message validé, rattache les pièces reçues au bon dossier et met à jour la liste.',
      ],
    },
    {
      type: 'cta',
      text: 'Quel processus vous fait perdre le plus de temps ? Réservez votre diagnostic gratuit de 45 minutes, en visio et sans engagement. On repère ensemble le processus qui vous coûte le plus et on le chiffre. Vous repartez avec le chiffre, même si vous n’allez pas plus loin.',
      link: { label: 'Réserver mon diagnostic gratuit', href: site.calendly },
    },
    { type: 'h2', text: 'Les garde-fous : l’agent prépare, le cabinet décide' },
    {
      type: 'p',
      text: '**Aucune relance ne part sans accord.** Un client en difficulté ou déjà relancé la veille mérite un appel, pas un message de plus. Ce choix reste humain.',
    },
    {
      type: 'p',
      text: '**L’agent ne traite pas la comptabilité à votre place.** Une pièce douteuse est signalée, jamais corrigée ni inventée. L’analyse et l’imputation restent à votre équipe.',
    },
    {
      type: 'p',
      text: '**Vos accès restent les vôtres.** L’agent travaille dans votre session, sans stocker vos mots de passe. Les données qu’il peut lire sont définies avec vous, dans le respect de votre secret professionnel.',
    },
    {
      type: 'p',
      text: '**Chaque action est tracée.** Vous savez quelle pièce a été demandée, quand, et qui a validé. Vos clients peuvent savoir qu’un agent IA prépare ces messages.',
    },
    { type: 'h2', text: 'Par où commencer' },
    {
      type: 'p',
      text: 'Choisissez une dizaine de dossiers, ceux qui sont incomplets presque chaque mois. Trois questions pour vous situer :',
    },
    {
      type: 'list',
      items: [
        'La liste des pièces attendues est-elle écrite pour chaque dossier, ou connue d’une seule personne ?',
        'Par combien de chemins vos clients envoient-ils leurs documents ?',
        'Combien de relances faut-il, en moyenne, avant qu’un dossier soit complet ?',
      ],
    },
    {
      type: 'p',
      text: 'Si la liste n’existe pas, commencez par l’écrire : elle servira avec ou sans agent. La relance des pièces comptables de vos clients devient alors une validation de quelques minutes, et votre équipe garde du temps pour le conseil.',
    },
    {
      type: 'callout',
      title: 'À retenir',
      items: [
        'Une relance prend quelques minutes. C’est sa répétition, chaque mois et sur chaque dossier, qui coûte cher.',
        'Un agent IA repère ce qui manque, prépare un message précis et range les pièces reçues.',
        '**L’agent prépare, une personne décide** : l’envoi, le ton et le traitement comptable restent au cabinet.',
      ],
    },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        {
          question: 'Notre logiciel envoie déjà des relances automatiques : quelle différence ?',
          answer:
            'Si elles suffisent, gardez-les. Un agent IA est utile quand il faut lire ce que le client a répondu, vérifier la pièce reçue et adapter le message suivant. Il vient compléter votre logiciel, pas le remplacer.',
        },
        {
          question: 'Que deviennent les données de nos clients ?',
          answer:
            'C’est un point à fixer avant de commencer : quels documents l’agent peut lire, où ils sont traités et ce qui est conservé. Nous le définissons avec vous, dossier par dossier si nécessaire.',
        },
        {
          question: 'Nous sommes une PME, pas un cabinet : est-ce fait pour nous ?',
          answer:
            'Oui, la méthode est la même. Un service comptable court aussi après les notes de frais, les bons de livraison et les factures fournisseurs. Seuls changent les destinataires des relances.',
        },
      ],
    },
    {
      type: 'signature',
      text: 'Evens Augustin, fondateur d’AGS & Co. AGS & Co intègre des collaborateurs IA dans les PME, avec validation humaine et traçabilité à chaque étape. L’IA au travail. Sous contrôle.',
    },
  ],
  closing: {
    title: 'Quel processus vous fait perdre le plus de temps ?',
    text: 'Réservez votre diagnostic gratuit de 45 minutes, en visio et sans engagement. On repère ensemble le processus qui vous coûte le plus et on le chiffre. Vous repartez avec le chiffre, même si vous n’allez pas plus loin.',
    label: 'Réserver mon diagnostic gratuit',
  },
}
