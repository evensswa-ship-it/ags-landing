import type { Article } from '../blog'

export const trouverCgpPromoteur: Article = {
  slug: 'trouver-cgp-promoteur',
  meta: {
    title: 'Trouver des CGP : pourquoi LinkedIn ne suffit plus',
    description:
      'Des milliers de cabinets de CGP, une poignée qui vendent vraiment vos programmes. Pourquoi les soirées de recherche s’épuisent, et ce que change la preuve.',
  },
  category: 'Immobilier d’investissement',
  title: {
    lead: 'Trouver des CGP :',
    rest: 'pourquoi vos soirées sur LinkedIn ne suffisent plus',
  },
  lede:
    'Il est 22 heures. Un commercialisateur avec vingt-cinq ans de métier a encore quatre onglets ouverts : des profils LinkedIn, des sites de cabinets, une recherche qui tourne en rond. Il cherche quels conseillers vendent vraiment du Malraux ou du LMNP. Le lendemain matin, son nouveau commercial attend une seule chose : les bonnes personnes à appeler, tout de suite.',
  published: '2026-11-30',
  updated: '2026-12-13',
  blocks: [
    {
      type: 'image',
      src: '/blog/trouver-cgp-promoteur/en-tete.webp',
      width: 1280,
      height: 720,
      alt: 'Dessin au trait fin sur fond bleu nuit : une large grille de fiches ternes, dont quelques-unes seulement, éclairées en bleu clair, sont reliées par des lignes fines à une courte liste ; une coche dorée marque la validation.',
      caption: 'Des milliers de cabinets, une courte liste justifiée',
    },
    {
      type: 'callout',
      title: 'En bref',
      items: [
        'Il existe des milliers de cabinets de CGP en France ; une poignée seulement vendent réellement votre type de programme.',
        'Le temps perdu n’est pas au téléphone : il est dans la recherche, le soir, de qui appeler.',
        'Ce qui change tout, c’est la preuve avant l’appel : savoir pourquoi ce cabinet, avant de décrocher.',
      ],
    },
    { type: 'h2', text: 'Des milliers de cabinets, une poignée qui vendent vraiment votre programme' },
    {
      type: 'p',
      text: 'Sur le papier, le marché est immense. Des milliers de cabinets de conseil en gestion de patrimoine, partout en France. Dans les faits, ceux qui placent régulièrement du Malraux, du Denormandie ou du LMNP en résidence gérée sont beaucoup moins nombreux. Et ceux qui vendent exactement le type de programme que vous construisez, encore moins.',
    },
    {
      type: 'p',
      text: 'Toute la difficulté est là : un cabinet qui « fait de l’immobilier » n’est pas un cabinet qui vend votre dispositif. Le premier se trouve en cinq minutes. Le second demande de lire, de recouper, de vérifier. C’est ce travail qui mange les soirées.',
    },
    {
      type: 'p',
      text: 'Le calcul suivant ne décrit pas votre équipe. Il sert à mesurer l’écart entre ce que vous trouvez et ce que vos commerciaux doivent appeler.',
    },
    {
      type: 'example',
      title: 'Ce que vos commerciaux doivent appeler (à refaire avec vos propres chiffres)',
      rows: [
        { label: 'Soirées de recherche par semaine', value: '3' },
        { label: 'Durée d’une soirée', value: '2 h' },
        { label: 'Temps de recherche par mois', value: 'environ 26 h', strong: true },
        { label: 'Appels visés par jour pour l’équipe', value: '20' },
        { label: 'Appels à alimenter sur un mois de 20 jours', value: 'environ 400', strong: true },
        { label: 'Cabinets justifiés trouvés en une soirée', value: 'votre chiffre' },
      ],
      note: 'Hypothèses à remplacer par les vôtres : qui cherche, combien de temps, combien d’appels votre équipe vise, et combien de cabinets vraiment pertinents sortent d’une soirée de recherche.',
    },
    {
      type: 'p',
      text: 'Si une soirée produit cinq cabinets solides, il en faudrait des dizaines pour nourrir un mois d’appels. L’écart se comble rarement par plus de soirées. Il se comble en changeant qui fait la recherche.',
    },
    { type: 'h2', text: 'Ce que nous avons appris sur le terrain' },
    {
      type: 'p',
      text: '**Le goulot n’est pas le téléphone, c’est la liste.** Le commercialisateur de notre scène venait de recruter un commercial. Son objectif : vingt appels par jour pour l’équipe, et diviser par deux le temps de prospection en trois à six mois. Le nouveau venu savait appeler. Ce qui lui manquait, chaque matin, c’était une liste de cabinets qui valaient l’appel.',
    },
    {
      type: 'p',
      text: '**Les promoteurs eux-mêmes ont du mal à trouver les bons CGP.** Une plateforme qui fédère des promoteurs nous l’a dit franchement : la recherche de conseillers les intéressait moins pour eux-mêmes que pour les promoteurs qu’elle accompagne. Ce sont eux qui peinent à savoir quels cabinets correspondent à leurs programmes. C’est ce retour qui nous a convaincus d’en parler ici.',
    },
    {
      type: 'p',
      text: '**Un fichier large ne remplace pas une liste précise.** Le même commercialisateur a eu une idée que nous avons retenue : plutôt qu’une recherche généraliste, une recherche par dispositif. Une pour le Malraux, une pour le LMNP, une pour le Denormandie. Plus étroite, donc plus juste. Cinq cabinets dont on sait pourquoi ils sont là valent mieux que deux cents noms à trier.',
    },
    {
      type: 'p',
      text: '**Le ton ne se délègue pas.** Pour lui, la façon d’aborder un conseiller est sacrée : tutoiement ou vouvoiement, prénom ou nom, selon la relation. Une IA peut préparer un premier message. Elle ne décide jamais de la relation.',
    },
    { type: 'h2', text: 'À quoi ressemble votre matinée quand c’est réglé' },
    {
      type: 'p',
      text: 'Votre commercial arrive. Avant le café, la liste du jour est prête. **Le Chasseur de conseillers**, un collaborateur IA qui travaille pour votre équipe, a fait la recherche pendant la nuit, dispositif par dispositif.',
    },
    {
      type: 'p',
      text: 'Chaque cabinet arrive avec trois choses : **la preuve** qu’il vend ce que vous construisez, que l’on peut vérifier d’un clic ; le contact que le cabinet publie lui-même ; un premier message prêt à relire, dans votre ton. Les cabinets écartés sont là aussi, avec la raison. Personne ne se demande « pourquoi celui-là ? » : la réponse est écrite.',
    },
    {
      type: 'p',
      text: 'Votre commercial relit, corrige, écarte ce qui ne lui plaît pas, et **rien ne part sans son clic**. Puis il décroche. Les soirées redeviennent des soirées.',
    },
    {
      type: 'callout',
      title: 'Ce que votre équipe garde',
      items: [
        'Le choix des cabinets à contacter, et ceux à écarter.',
        'Le ton de chaque message et la relation avec chaque CGP.',
        'L’appel, le rendez-vous et la négociation.',
      ],
    },
    {
      type: 'p',
      text: 'Vous ne changez pas de logiciel. Vos données restent à vous, et l’IA utilisée, en version professionnelle, n’apprend pas avec elles. Chaque gain est mesuré : heures de recherche récupérées, cabinets proposés puis retenus par votre équipe, appels réellement passés.',
    },
    {
      type: 'p',
      text: 'Un point d’honnêteté : trouver de nouveaux CGP n’est pas toujours le premier chantier. Si votre réseau compte déjà des dizaines de conseillers qui ne vendent plus, les réveiller rapporte souvent plus vite. Si l’IA n’est pas la bonne réponse chez vous à ce moment-là, on vous le dit.',
    },
    {
      type: 'cta',
      text: 'Pour voir le Chasseur au travail, écran par écran, et l’ordre dans lequel un promoteur a choisi d’avancer :',
      link: { label: 'IA chez un promoteur : par quoi commencer', href: '/blog/ia-promoteur-par-ou-commencer' },
    },
    { type: 'h2', text: 'Les 3 questions à vous poser' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Combien d’heures par semaine, vous ou votre équipe, passez-vous à chercher qui appeler, plutôt qu’à appeler ?',
        'Sur les dix derniers cabinets contactés, combien vendaient vraiment votre type de programme, et le saviez-vous avant l’appel ?',
        'Si vous recrutiez un commercial demain, aurait-il une liste justifiée à appeler dès sa première matinée ?',
      ],
    },
    {
      type: 'p',
      text: 'Si la dernière réponse est « non », le temps de votre futur commercial partira d’abord en recherche, pas en rendez-vous.',
    },
    {
      type: 'signature',
      text: 'Evens Augustin, fondateur d’AGS & Co. AGS & Co installe des collaborateurs IA dans les cabinets de courtage en assurance et chez les acteurs de l’immobilier d’investissement, avec validation humaine et traçabilité à chaque étape. L’IA au travail. Sous contrôle.',
    },
  ],
  closing: {
    title: 'Avant de chercher plus, regardons comment vous cherchez',
    text: 'En 3 jours, l’Atelier d’idéation IA cartographie votre prospection, votre réseau de CGP et l’état de vos données, puis classe les cas qui rapportent le plus. Le livrable vous appartient, que vous travailliez avec nous ou non. Tout commence par un premier échange de 45 minutes.',
    label: 'Réserver un premier échange',
  },
}
