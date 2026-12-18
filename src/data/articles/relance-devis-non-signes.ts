import type { Article } from '../blog'
import { site } from '../site'

export const relanceDevisNonSignes: Article = {
  slug: 'relance-devis-non-signes',
  meta: {
    title: 'Relance des devis non signés : la méthode avec un agent IA',
    description:
      'Vos devis sans réponse dorment dans la boîte d’envoi. Un agent IA les suit et prépare chaque relance, vous validez. Diagnostic gratuit 45 min.',
  },
  category: 'Commercial',
  title: {
    lead: 'Relance des devis non signés :',
    rest: 'le chiffre d’affaires qui dort dans votre boîte d’envoi',
  },
  lede:
    'Vendredi, 17 h. Vous avez envoyé huit devis cette semaine. Deux sont signés, les autres attendent une réponse qui ne viendra peut-être jamais, faute de relance. La relance des devis non signés est rarement oubliée par négligence : elle passe simplement après l’urgence du jour.',
  published: '2026-12-18',
  updated: '2026-12-18',
  readingMinutes: 4,
  blocks: [
    { type: 'h2', text: 'Ce que coûte un devis jamais relancé' },
    {
      type: 'p',
      text: 'Un devis sans réponse n’est pas un refus. Souvent, le client hésite, compare, attend un feu vert en interne ou a tout simplement oublié. Sans relance, le devis s’éteint de lui-même, et le travail de chiffrage avec lui.',
    },
    {
      type: 'p',
      text: 'Le contexte rend chaque devis plus précieux. Selon la Banque de France, le nombre de défaillances d’entreprises reste élevé : 71 153 sur douze mois à fin octobre 2026, un niveau qu’elle explique notamment par une conjoncture dégradée. Quand les nouvelles demandes se font plus rares, celles qui sont déjà sur la table comptent double.',
    },
    {
      type: 'example',
      title: 'Le chiffre d’affaires en attente (à refaire avec vos chiffres)',
      rows: [
        { label: 'Devis envoyés par mois', value: '20' },
        { label: 'Devis restés sans réponse après 15 jours', value: '10' },
        { label: 'Montant moyen d’un devis', value: '4 000 €' },
        { label: 'Montant en attente chaque mois', value: '40 000 €', strong: true },
        { label: 'Si une relance fait signer 1 de ces 10 devis', value: '4 000 € par mois', strong: true },
        { label: 'Temps pour 2 relances par devis, à la main (10 min chacune)', value: 'un peu plus de 3 h par mois' },
      ],
      note: 'Hypothèses à remplacer par les vôtres : nombre de devis, montant moyen, part des devis sans réponse. Le calcul ne promet aucun taux de signature : il montre ce qui reste sur la table quand personne ne relance.',
    },
    {
      type: 'p',
      text: 'Le temps de relance n’est pas énorme. Ce qui manque, c’est la régularité : savoir chaque matin quels devis relancer, quand, et avec quel message.',
    },
    { type: 'h2', text: 'Comment un agent IA prend la relance des devis en charge' },
    {
      type: 'p',
      text: 'Un agent IA n’est pas un rappel de plus dans votre agenda. C’est un collaborateur formé à votre façon de vendre : vos délais, vos formules, vos clients. Il suit toujours le même chemin.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Il reçoit** chaque devis envoyé, depuis votre messagerie ou le logiciel où vous les éditez.',
        '**Il lit et vérifie** : montant, date d’envoi, date de validité, interlocuteur, échanges déjà passés. Il repère les devis sans réponse et ceux dont la validité approche.',
        '**Il prépare** la relance au bon moment, avec un message adapté au client et au devis, et une proposition d’appel quand le montant le justifie.',
        '**Vous décidez** : chaque matin, vous relisez les relances du jour, vous corrigez, vous validez ou vous écartez un dossier.',
        '**Il exécute et trace** : il envoie les relances validées, note les réponses et tient à jour la liste des devis signés, perdus ou en attente.',
      ],
    },
    {
      type: 'cta',
      text: 'Quel processus vous fait perdre le plus de temps ? Réservez votre diagnostic gratuit de 45 minutes, en visio et sans engagement. On repère ensemble le processus qui vous coûte le plus et on le chiffre. Vous repartez avec le chiffre, même si vous n’allez pas plus loin.',
      link: { label: 'Réserver mon diagnostic gratuit', href: site.calendly },
    },
    { type: 'h2', text: 'Les garde-fous : l’agent prépare, vous décidez' },
    {
      type: 'p',
      text: '**Aucun envoi sans votre accord.** Une relance reste un brouillon tant que vous ne l’avez pas validée. La relation client reste la vôtre.',
    },
    {
      type: 'p',
      text: '**Vos accès restent les vôtres.** L’agent travaille avec vos accès, dans votre session, sans stocker vos mots de passe.',
    },
    {
      type: 'p',
      text: '**Chaque action est tracée.** Quel devis a été relancé, quand, avec quel message, qui l’a validé et ce que le client a répondu.',
    },
    {
      type: 'p',
      text: '**Le client sait à qui il a affaire.** Quand un message est préparé par l’agent, le client peut en être informé, et il échange toujours avec vous.',
    },
    { type: 'h2', text: 'Par où commencer' },
    {
      type: 'p',
      text: 'Pas par tout votre portefeuille de devis. Par les devis du mois, et par une règle simple que vous fixez : première relance à J+7, seconde à J+15, puis un appel. Trois questions pour savoir si c’est le bon point de départ :',
    },
    {
      type: 'list',
      items: [
        'Combien de devis envoyés le mois dernier attendent encore une réponse ?',
        'Qui, dans l’entreprise, est chargé de les relancer, et à quel moment ?',
        'Savez-vous dire aujourd’hui, sans chercher, quels devis expirent ce mois-ci ?',
      ],
    },
    {
      type: 'p',
      text: 'Si ces questions vous mettent mal à l’aise, la relance des devis non signés est un bon premier chantier : c’est du chiffre d’affaires déjà chiffré, qui n’attend qu’un message.',
    },
    {
      type: 'callout',
      title: 'À retenir',
      items: [
        'Un devis sans réponse n’est pas un refus : sans relance, il s’éteint avec le travail de chiffrage.',
        'Un agent IA suit chaque devis, prépare la relance au bon moment et tient la liste à jour.',
        '**L’agent prépare, vous décidez** : rien ne part sans votre validation, et tout est tracé.',
      ],
    },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        {
          question: 'Nous éditons nos devis dans un logiciel : faut-il en changer ?',
          answer:
            'Non. L’agent se branche sur le logiciel et la messagerie que vous utilisez déjà. Il ne remplace rien, il suit ce qui en sort.',
        },
        {
          question: 'Les relances ne risquent-elles pas d’agacer nos clients ?',
          answer:
            'C’est vous qui fixez le rythme et le ton, et vous validez chaque message. L’agent peut aussi écarter un devis dès que le client a répondu, même par téléphone, si vous l’indiquez.',
        },
        {
          question: 'Je n’ai pas le temps de mettre ça en place.',
          answer:
            'C’est l’objet du diagnostic gratuit : 45 minutes pour chiffrer ce que vos devis sans réponse représentent et voir si un agent vaut la peine. Si ce n’est pas le cas, nous vous le disons.',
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
