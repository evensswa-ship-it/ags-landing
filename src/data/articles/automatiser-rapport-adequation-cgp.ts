import type { Article } from '../blog'
import { site } from '../site'

export const automatiserRapportAdequationCgp: Article = {
  slug: 'automatiser-rapport-adequation-cgp',
  meta: {
    title: 'Automatiser le rapport d’adéquation du CGP avec l’IA',
    description:
      'Compte-rendu, lettre de mission, rapport d’adéquation : un agent IA les prépare après le rendez-vous, vous validez et signez. Diagnostic gratuit 45 min.',
  },
  category: 'Gestion de patrimoine',
  title: {
    lead: 'CGP : une heure de rendez-vous, deux heures de documents.',
    rest: 'Automatiser le rapport d’adéquation sans lâcher le conseil',
  },
  lede:
    'Jeudi, 18 h. Le rendez-vous avec votre client s’est bien passé : objectifs clarifiés, profil de risque discuté, recommandation formulée. Il vous reste le compte-rendu, le recueil d’informations à compléter, la lettre de mission et le rapport d’adéquation. Automatiser le rapport d’adéquation d’un CGP ne veut pas dire confier le conseil à une machine : cela veut dire ne plus passer sa soirée à mettre en forme ce que vous avez déjà dit.',
  published: '2026-12-10',
  updated: '2026-12-10',
  readingMinutes: 6,
  blocks: [
    {
      type: 'image',
      src: '/blog/automatiser-rapport-adequation-cgp/en-tete.webp',
      width: 1280,
      height: 720,
      alt: 'Dessin au trait fin sur fond sombre : une fenêtre de notes de rendez-vous d’où partent des lignes fines vers trois documents, dont le dernier porte une coche dorée.',
      caption: 'Des notes du rendez-vous aux documents à valider',
    },
    { type: 'h2', text: 'Ce que coûte l’après-rendez-vous' },
    {
      type: 'p',
      text: 'Chaque rendez-vous client déclenche la même chaîne de documents. Le compte-rendu, pour garder la trace de ce qui a été dit. Le recueil d’informations, à compléter avec la situation familiale, patrimoniale, les objectifs et l’horizon de placement. La lettre de mission, qui fixe le cadre. Le rapport d’adéquation, qui explique pourquoi votre recommandation correspond au profil du client.',
    },
    {
      type: 'p',
      text: 'Aucun de ces documents n’est facultatif. Ils doivent être rédigés, signés, classés, et retrouvables en cas de contrôle. Chacun reprend en grande partie ce que vous avez déjà dit ou noté pendant l’entretien.',
    },
    {
      type: 'example',
      title: 'Le temps passé sur les documents (à refaire avec vos chiffres)',
      rows: [
        { label: 'Rendez-vous clients par mois', value: '12' },
        { label: 'Temps de documents après chaque rendez-vous', value: '2 h' },
        { label: 'Temps passé par mois', value: '24 h', strong: true },
        { label: 'Mois travaillés par an', value: '11' },
        { label: 'Temps passé par an', value: '264 h', strong: true },
        { label: 'En semaines de 35 heures', value: 'plus de 7 semaines', strong: true },
      ],
      note: 'Hypothèses à remplacer par les vôtres : nombre de rendez-vous par mois, temps réel de rédaction (compte-rendu, recueil, lettre de mission, rapport d’adéquation), relances comprises ou non.',
    },
    {
      type: 'p',
      text: 'Plus de sept semaines par an passées à reformuler ce qui a déjà été dit. Et quand l’honoraire ou la rémunération d’un dossier ne bouge pas, chaque heure de rédaction fait baisser sa rentabilité. Ce n’est pas le nombre de clients qui plafonne votre activité : c’est le temps administratif autour de chacun d’eux.',
    },
    { type: 'h2', text: 'Pourquoi les modèles et les notes ne suffisent pas' },
    {
      type: 'p',
      text: '**Les modèles de documents.** Ils donnent la structure, pas le contenu. Il faut toujours relire ses notes, retrouver les chiffres, adapter chaque paragraphe au client. Le modèle fait gagner dix minutes sur deux heures.',
    },
    {
      type: 'p',
      text: '**Les notes prises à la main.** Elles sont fidèles sur le moment, moins trois jours plus tard. Un objectif mentionné en fin d’entretien, une contrainte de liquidité évoquée en passant : c’est souvent ce qui manque au rapport, et c’est justement ce qu’on vous demandera de justifier.',
    },
    {
      type: 'p',
      text: '**Remettre au lendemain.** Les documents s’accumulent, le rendez-vous suivant arrive, et la lettre de mission part avec une semaine de retard. Les pièces du client, elles, ne sont toujours pas arrivées.',
    },
    { type: 'h2', text: 'Rapport d’adéquation : comment un agent IA prend l’après-rendez-vous en charge' },
    {
      type: 'p',
      text: 'Un agent IA n’est pas un générateur de texte de plus. C’est un collaborateur formé à votre cabinet : vos modèles, votre façon de rédiger, les pièces que vous demandez, vos logiciels. Il suit toujours le même chemin.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Il reçoit** le dossier du client, préparé dès l’avant-veille du rendez-vous, puis les notes de l’entretien, prises avec l’accord du client.',
        '**Il lit et vérifie** : il compare ce qui a été dit au recueil d’informations et signale ce qui manque ou ne concorde pas (un horizon de placement absent, un objectif qui contredit le profil de risque, une pièce d’identité expirée). Il ne comble pas les trous : il vous les montre.',
        '**Il prépare** le compte-rendu, le recueil mis à jour, les projets de lettre de mission et de rapport d’adéquation dans vos modèles, et la liste des pièces à réclamer au client.',
        '**Vous décidez** : vous relisez, vous corrigez, vous complétez. La recommandation est la vôtre ; l’agent met en forme le raisonnement que vous avez tenu, il n’en invente pas un autre.',
        '**Il exécute et trace** : une fois les documents validés, il les envoie au client pour signature, les classe dans votre logiciel de gestion, relance les pièces manquantes et vous rappelle la revue annuelle le moment venu.',
      ],
    },
    {
      type: 'p',
      text: 'Reprenons le jeudi à 18 h. Le rendez-vous se termine. Le lendemain matin, vous trouvez les quatre documents prêts à relire, avec deux points signalés : l’horizon de placement n’a pas été précisé, et le justificatif de domicile date de plus de trois mois. Vous corrigez, vous validez. Le client reçoit ses documents à signer avant midi.',
    },
    {
      type: 'callout',
      title: 'Ce que le CGP garde, toujours',
      items: [
        'L’analyse de la situation et la recommandation.',
        'La relecture et la signature de chaque document.',
        'La relation avec le client, en rendez-vous comme au téléphone.',
      ],
    },
    {
      type: 'cta',
      text: 'Quel processus vous fait perdre le plus de temps ? Réservez votre diagnostic gratuit de 45 minutes, en visio et sans engagement. On repère ensemble le processus qui vous coûte le plus et on le chiffre. Vous repartez avec le chiffre, même si vous n’allez pas plus loin.',
      link: { label: 'Réserver mon diagnostic gratuit', href: site.calendly },
    },
    { type: 'h2', text: 'Les garde-fous : l’agent prépare, le CGP décide' },
    {
      type: 'p',
      text: '**Rien ne part sans votre validation.** Un projet de rapport d’adéquation reste un projet tant que vous ne l’avez pas relu et signé. Comme nous l’expliquions dans notre article sur l’IA et le devoir de conseil, c’est cette règle qui protège le conseiller : l’agent prépare, le CGP décide.',
    },
    {
      type: 'p',
      text: '**Le client est informé.** La prise de notes pendant le rendez-vous se fait avec son accord, et il sait qu’un système d’IA participe à la préparation des documents, comme l’exige le règlement européen sur l’intelligence artificielle (AI Act). Il échange toujours avec vous.',
    },
    {
      type: 'p',
      text: '**Vos accès restent les vôtres.** L’agent travaille avec vos accès, dans votre session, sans stocker vos mots de passe.',
    },
    {
      type: 'p',
      text: '**Chaque étape est tracée.** Quel document a été préparé, à partir de quelles notes, ce que vous avez corrigé, quand vous l’avez validé, quand le client l’a signé. En cas de contrôle, vous retrouvez l’historique complet du dossier au lieu de le reconstituer.',
    },
    { type: 'h2', text: 'Par où commencer' },
    {
      type: 'p',
      text: 'Des CGP avec qui nous échangeons ont fait le même choix : commencer petit. Un seul agent, sur le processus le plus fréquent du cabinet, le rendez-vous client et ses documents, mesuré avant et après. Trois questions pour savoir si c’est votre bon point de départ :',
    },
    {
      type: 'list',
      items: [
        'Combien de rendez-vous clients tenez-vous par mois, et combien de temps passez-vous ensuite sur les documents ?',
        'Combien de jours s’écoulent, en moyenne, entre le rendez-vous et l’envoi de la lettre de mission ?',
        'Combien de dossiers attendent encore une pièce du client en ce moment ?',
      ],
    },
    {
      type: 'p',
      text: 'Si les réponses vous font grimacer, automatiser le rapport d’adéquation et les autres documents de votre cabinet de CGP est un bon premier chantier. Si ce sont plutôt les relances de pièces ou la boîte mail qui pèsent, on commencera par là : le bon point de départ dépend de votre semaine, pas d’une solution toute faite.',
    },
    {
      type: 'callout',
      title: 'À retenir',
      items: [
        'Compte-rendu, recueil, lettre de mission, rapport d’adéquation : l’après-rendez-vous peut coûter plusieurs semaines par an. Faites le calcul avec vos chiffres.',
        'Un agent IA prépare les documents à partir de vos notes et de vos modèles, signale ce qui manque et relance les pièces.',
        '**L’agent prépare, le CGP décide** : la recommandation, la relecture et la signature restent les vôtres, et tout est tracé.',
      ],
    },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        {
          question: 'Nous avons déjà un logiciel de gestion et nos modèles : faut-il en changer ?',
          answer:
            'Non. L’agent rédige dans vos modèles et classe les documents dans le logiciel que vous utilisez déjà. Il se branche sur ce que vous avez, il ne le remplace pas.',
        },
        {
          question: 'Qui est responsable du rapport d’adéquation si l’agent l’a préparé ?',
          answer:
            'Vous. L’agent prépare un projet à partir de votre recommandation ; vous le relisez, le corrigez et le signez. Rien ne part chez le client sans votre validation, et chaque étape est tracée.',
        },
        {
          question: 'Mon client saura-t-il qu’une IA intervient ?',
          answer:
            'Oui. La prise de notes se fait avec son accord et il est informé qu’un système d’IA participe à la préparation des documents. Ses échanges, eux, se font toujours avec vous.',
        },
      ],
    },
    {
      type: 'signature',
      text: 'Evens Augustin, fondateur d’AGS & Co. AGS & Co intègre des collaborateurs IA dans les PME, avec validation humaine et traçabilité à chaque étape. L’IA au travail. Sous contrôle.',
    },
  ],
  landing: { label: 'Agents IA pour courtiers et CGP', href: '/courtiers' },
  closing: {
    title: 'Quel processus vous fait perdre le plus de temps ?',
    text: 'Réservez votre diagnostic gratuit de 45 minutes, en visio et sans engagement. On repère ensemble le processus qui vous coûte le plus et on le chiffre. Vous repartez avec le chiffre, même si vous n’allez pas plus loin.',
    label: 'Réserver mon diagnostic gratuit',
  },
}
