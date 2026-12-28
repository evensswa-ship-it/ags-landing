import type { Article } from '../blog'
import { site } from '../site'

export const devisBtpIa: Article = {
  slug: 'devis-btp-ia',
  meta: {
    title: 'Devis BTP avec l’IA : chiffrer sans y passer ses soirées',
    description:
      'Un agent IA lit la demande, reprend vos prix et prépare le devis de chantier. Vous chiffrez les points sensibles et validez. Diagnostic gratuit 45 min.',
  },
  category: 'BTP',
  title: {
    lead: 'Devis BTP avec l’IA :',
    rest: 'chiffrer vos chantiers sans y passer vos soirées',
  },
  lede:
    'Dimanche, 21 h. La semaine s’est passée sur les chantiers, et trois demandes attendent encore leur prix. Il faut relire les notes de visite, retrouver un chantier comparable, reprendre les tarifs. Préparer un devis BTP avec l’IA ne consiste pas à lui confier vos prix : c’est lui laisser la préparation, et garder la décision.',
  published: '2026-12-28',
  updated: '2026-12-28',
  readingMinutes: 5,
  blocks: [
    { type: 'h2', text: 'Ce que coûtent les devis faits le soir' },
    {
      type: 'p',
      text: 'Un devis de chantier demande de la précision. Pour une longue liste de travaux (maçonnerie, couverture, plomberie, électricité, peinture…), le site officiel de l’administration rappelle que le devis préalable est obligatoire et qu’il doit détailler chaque prestation, en quantité et en prix. Ce travail est nécessaire. Le faire à 21 h, après une journée de chantier, ne l’est pas.',
    },
    {
      type: 'p',
      text: 'Le contexte invite aussi à soigner chaque demande. Selon l’enquête de l’Insee publiée le 17 décembre 2026, les chefs d’entreprise du bâtiment jugent leurs carnets de commandes un peu mieux remplis qu’en novembre, mais toujours nettement moins qu’en moyenne sur longue période. Un devis parti trop tard peut laisser la place à un confrère.',
    },
    {
      type: 'example',
      title: 'Le temps passé à chiffrer (à refaire avec vos chiffres)',
      rows: [
        { label: 'Devis préparés par mois', value: '12' },
        { label: 'Temps moyen par devis, hors visite', value: '2 h 30' },
        { label: 'Temps de chiffrage par mois', value: '30 h', strong: true },
        { label: 'Part de recherche, de recopie et de mise en page', value: 'la moitié' },
        { label: 'Temps de préparation que vous pourriez confier', value: '15 h par mois', strong: true },
        { label: 'Devis signés par mois', value: '4' },
        { label: 'Temps de chiffrage pour un devis signé', value: '7 h 30' },
      ],
      note: 'Hypothèses à remplacer par les vôtres. Les 15 heures ne sont pas un gain promis : il faut en retirer le temps de relecture, que vous gardez.',
    },
    { type: 'h2', text: 'Comment un agent IA prépare un devis BTP' },
    {
      type: 'p',
      text: 'Un agent IA est un collaborateur formé à votre façon de chiffrer : vos ouvrages, vos prix, vos marges, vos formules. Pour chaque demande, il suit le même chemin.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Il reçoit** la demande : e-mail du client, notes de visite, photos, plans ou descriptif des travaux.',
        '**Il lit et vérifie** : nature des travaux, surfaces et quantités indiquées, adresse, délai souhaité. Il liste ce qui manque au lieu de l’inventer.',
        '**Il prépare** le devis à partir de votre bibliothèque de prix et de vos chantiers comparables. Il signale les lignes incertaines : accès difficile, support à reprendre, tarif fournisseur ancien.',
        '**Vous décidez** : vous corrigez les quantités, vous fixez le prix des points sensibles et la marge, puis vous validez.',
        '**Il exécute et trace** : il met le devis en forme, l’envoie après votre accord et le classe dans le dossier du client.',
      ],
    },
    {
      type: 'cta',
      text: 'Quel processus vous fait perdre le plus de temps ? Réservez votre diagnostic gratuit de 45 minutes, en visio et sans engagement. On repère ensemble le processus qui vous coûte le plus et on le chiffre. Vous repartez avec le chiffre, même si vous n’allez pas plus loin.',
      link: { label: 'Réserver mon diagnostic gratuit', href: site.calendly },
    },
    { type: 'h2', text: 'Les garde-fous : l’agent prépare, vous fixez le prix' },
    {
      type: 'p',
      text: '**Aucun devis ne part sans vous.** Un devis accepté engage votre entreprise. Il reste donc un brouillon tant que vous ne l’avez pas relu et validé.',
    },
    {
      type: 'p',
      text: '**Vos accès restent les vôtres.** L’agent travaille avec vos accès, dans votre session, sans stocker vos mots de passe.',
    },
    {
      type: 'p',
      text: '**Chaque ligne a une origine.** Vous voyez d’où vient un prix : votre bibliothèque, un ancien chantier ou une estimation à confirmer. Chaque action est tracée.',
    },
    {
      type: 'p',
      text: '**Le client garde son interlocuteur.** Il peut savoir que le devis a été préparé avec un agent IA. La visite, l’échange et l’engagement restent les vôtres.',
    },
    { type: 'h2', text: 'Par où commencer' },
    {
      type: 'p',
      text: 'Commencez par un seul type de chantier, celui que vous chiffrez le plus souvent et presque toujours de la même manière. Les chantiers atypiques viendront plus tard, ou resteront entre vos mains. Trois questions pour vous situer :',
    },
    {
      type: 'list',
      items: [
        'Combien de jours s’écoulent entre la visite et l’envoi du devis ?',
        'Vos prix sont-ils réunis et à jour quelque part, ou surtout dans votre tête ?',
        'Quelles lignes recopiez-vous d’un devis à l’autre, presque sans les modifier ?',
      ],
    },
    {
      type: 'p',
      text: 'Si vos prix sont dispersés, la première étape est de les rassembler. C’est utile avec ou sans agent. Ensuite, préparer un devis BTP avec l’IA devient un travail de relecture, plus une soirée de saisie.',
    },
    {
      type: 'callout',
      title: 'À retenir',
      items: [
        'Une bonne part du chiffrage est de la recherche et de la recopie : c’est elle que l’on peut confier.',
        'Un agent IA lit la demande, reprend vos prix, prépare le devis et signale ce qui manque.',
        '**L’agent prépare, vous décidez** : les quantités, les prix et la marge restent sous votre contrôle.',
      ],
    },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        {
          question: 'Nous avons déjà un logiciel de devis : faut-il en changer ?',
          answer:
            'Non, le but est de partir de l’existant. L’agent prépare ce que vous saisissez aujourd’hui à la main, avec les prix que vous utilisez déjà. Le diagnostic sert aussi à vérifier comment il peut travailler avec votre logiciel.',
        },
        {
          question: 'Et si l’agent se trompe dans une quantité ?',
          answer:
            'Cela peut arriver, comme lors d’une saisie tardive. C’est pourquoi il signale les données incertaines et que vous relisez chaque devis avant l’envoi. Il ne remplace ni la visite ni votre œil.',
        },
        {
          question: 'Chacun de nos chantiers est différent : est-ce fait pour nous ?',
          answer:
            'Les chantiers diffèrent, mais beaucoup de lignes reviennent : préparation, protection, dépose, main-d’œuvre, évacuation. L’agent s’occupe de ce qui se répète, vous gardez du temps pour ce qui est propre au chantier.',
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
