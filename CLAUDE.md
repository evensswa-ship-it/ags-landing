@AGENTS.md

# AGS & Co. — Conventions projet

## Statut : refonte complète en cours (branche `refonte-complete`)

- Design system « Flux » en place (voir plus bas). Architecture : Accueil (Hero, cas d’usage, bande « Nos offres », équipe, écosystème, appel final), Offres (`/offres`), Calculateur (`/calculateur`), Gouvernance, À propos, Contact, et deux pages locales (`/ia-entreprise-normandie`, `/ia-entreprise-paris`). Les cas d’usage sont une section de l’accueil (`/#cas-usage`), pas une page.
- `/offres` est courte : échelle des 4 offres visible en un écran, « Par où commencer ? », 3 temps, confiance, FAQ. `/methode` redirige vers `/offres` ; les anciennes URL pointent directement vers `/offres#diagnostic|atelier|setup|abonnement` (ancres à conserver).
- Pages locales : même trame (`components/layout/LocalPage`, données dans `src/data/local.ts`), mais des textes réellement différents d’une page à l’autre, sinon Google les traite comme des pages satellites. Aucun client, chiffre ou témoignage local inventé. AGS ne propose pas d’accompagnement au financement : n’en parler nulle part.
- Blog (`/blog`, `/blog/<slug>`) : un article par semaine. Un article = un fichier `src/data/articles/<slug>.ts` (blocs typés : `h2`, `p`, `list`, `callout`, `example`, `cta`, `image`, `signature`, `faq` ; `**gras**` dans le texte ; champs optionnels `category`, `readingMinutes`, `closing`, `landing`), ajouté en tête de `articles` dans `src/data/blog.ts` ; le sitemap et le balisage suivent seuls. Cycle : rédaction → prévisualisation Vercel → validation d'Evens → production → demande d'indexation. Bloc `example` toujours étiqueté « Exemple illustratif » ; faits réglementaires sourcés.
- Séries sectorielles du blog (décision d'Evens, novembre 2026) : deux séries ciblées, rédigées par des tâches planifiées à partir des briefs confidentiels de `../redaction-blog/` (hors dépôt, jamais copiés ici ni en ligne) : courtiers en assurance et CGP le lundi (`brief-courtiers.md`), promoteurs en immobilier d'investissement le vendredi (`brief-promoteurs.md`). Le suivi est dans `../redaction-blog/suivi.md`. Ces briefs priment sur les règles éditoriales ci-dessous pour leurs articles. Chaque tâche s'arrête à la prévisualisation : rien en production sans l'accord d'Evens.
- Indexation : après validation d'Evens, publier avec `node scripts/publier.mjs` (lancé directement : via `npm run publier`, la commande reste bloquée sur ce poste ; mise en production, puis `scripts/indexnow.mjs` signale toutes les pages du sitemap à IndexNow : Bing et les moteurs associés ; la clé est le fichier `.txt` de `public/`). Google n'utilise pas IndexNow : il suit le sitemap, le flux `/blog/rss.xml` (généré depuis `articles`) et les liens « À lire aussi » entre articles ; pour chaque nouvelle page, demander en plus l'indexation dans Search Console (barre « Inspecter »).
- Mesure : `track()` (`src/lib/analytics.ts`) envoie à GA4 `diagnostic_click`, `calculator_result`, `generate_lead`. Clarity ne se charge qu'après accord du visiteur pour le service `clarity` dans Axeptio.
- Ne pousse rien, ne déploie rien, ne merge rien sans validation explicite d'Evens.

## Positionnement (référence pour tout texte)

- AGS transforme des processus métier en opérations augmentées et automatisées par l'IA. On vend une capacité opérationnelle avec des résultats mesurables, pas un agent.
- Cibles : PME (plus de mention des ETI sur le site, décision d’Evens, 16 novembre 2026). Segmentation par secteur (décision d’Evens, 13 novembre 2026) : **nous segmentons uniquement pour deux secteurs, les courtiers en assurance (et CGP) et les promoteurs en immobilier d’investissement**. Ces deux secteurs peuvent avoir leurs pages, articles et messages dédiés (blog : voir « Séries sectorielles » ; page `/courtiers`, données `src/data/courtiers.ts` ; page `/rencontre` des cartes de visite). Aucun autre secteur n’est ciblé. Les pages transversales (accueil, offres, pages locales) restent sans secteur : on y segmente par situation, processus, capacité, résultat. Pages sectorielles : sans prix, sans nom d’assureur ni de comparateur, jamais le mot « outil » pour ce que vend AGS, AGS jamais présenté comme spécialiste d’un secteur.
- Message principal : « AGS & Co aide les entreprises à récupérer du temps et à augmenter leur capacité opérationnelle grâce à des collaborateurs IA. » On parle de temps gagné, de tâches manuelles réduites, de capacité, de rapidité, d’opportunités commerciales, de croissance sans hausse proportionnelle des charges.
- Offre, dans cet ordre (grille du 13 décembre 2026, face aux concurrents) : Diagnostic initial (gratuit, 45 min) → Atelier d’idéation IA (3 jours, 1 500 € HT soit 500 € HT par jour, réservé aux TPE et PME : idéation avec l’équipe, processus cartographiés, cas classés par gain ; il remplace l’ancien Audit AGS à 650 €) → Mise en place (sur devis) → AGS Care (250 € HT / mois, suivi à vie tant que l’agent tourne, sans engagement de durée : supervision, suivi des performances, évolutions, 4 revues par an, sensibilisation à la cybersécurité sous forme de bonnes pratiques ; les interventions d’experts cyber sont annoncées « à venir », pas comme existantes).
- Le diagnostic gratuit ne s’appelle jamais « audit » ni « atelier » : l’Atelier d’idéation IA est la prestation payante qui vient ensuite. Le mot « audit » n’est plus employé pour une offre.
- Géographie : « Rouen · Paris » partout. Siège au 59 rue de Ponthieu (Paris 8e), activité à Rouen. Cibles locales : Normandie (Rouen, Caen, Le Havre, Évreux) et Paris / Île-de-France ; rendez-vous sur site ou à distance.
- Réseaux dont AGS est membre (jamais « partenaire ») : Normandie Numérique, Hub France IA, Rouen Business & Audace (RBA, site rba.business, réintégré le 13 décembre 2026), Rouen Normandie Rugby.
- SEO : « agent IA » dans les titres et descriptions de page (environ 60 caractères, avec le lieu) ; « collaborateur IA » reste dans les textes commerciaux. Le sitemap porte des dates fixes : les mettre à jour quand une page change.
- Diagnostic initial : https://calendly.com/evens-agsandco/45min (lien unique, dans `src/data/site.ts`).
- Ne rien présenter comme déployé, mesuré ou obtenu chez un client si ce n’est pas le cas.

## Wording — règles éditoriales

**Ton** : premium · sobre · direct · business · concret. Chaque phrase dit au lecteur ce qu'il y gagne.

**Simplicité PME (règle prioritaire)** :
- Une section = un message. Titre court + 1 à 2 phrases. Listes de 3 à 5 éléments maximum.
- Deux niveaux de lecture : homepage et offres en langage de dirigeant ; vocabulaire technique réservé à la page Gouvernance / sécurité.
- Traductions au niveau 1 : human-in-the-loop → « une personne valide » ; orchestration → « vos outils travaillent ensemble » ; logs → « chaque action est tracée » ; data readiness → « vos données sont-elles prêtes ? ».

**Vocabulaire** :
- « Collaborateur IA » dans les textes commerciaux ; « agent IA » pour expliquer et pour le SEO. Jamais « copilote » ni « assistant ».
- Un collaborateur IA se présente comme un **expert métier augmenté**, jamais comme un chatbot : formé aux processus, aux règles et aux outils d’une fonction, il traite un travail de bout en bout (il vérifie, prépare, relance, met à jour) et passe la main à une personne pour les décisions. Éviter les formulations de conversation (« répond aux questions », « discute », « posez-lui une question »).
- Résultats dans cet ordre : volume traité, temps gagné, erreurs évitées, ventes récupérées, puis le coût.

**Interdits** :
- Promesses irréalistes (« 100 % sécurisé », « conformité garantie », « hébergement souverain total »).
- Formules creuses : révolutionner, réinventer, puissance de l'IA, entrez dans le futur, solution innovante, magique, 100 % automatisé.
- Le mot « problème » dans les textes affichés : dire « aujourd’hui », « la situation », « ce qui prend du temps ».
- Arguments de remplacement : « remplace N salariés », « moins cher qu'un salarié ».
- Chiffres, clients, logos clients ou témoignages inventés. Tout exemple chiffré est étiqueté « Exemple illustratif ».
- Logos d'outils ou de fournisseurs d'IA sur le site. AGS est agnostique technologiquement.
- Jargon juridique lourd. AGS ne garantit pas la conformité : il conçoit, gouverne et accompagne, en lien avec les équipes conformité et le DPO du client.

**À valoriser** :
- Pragmatisme, compréhension des processus avant la technologie.
- Contrôle humain, permissions, traçabilité, mesure des gains.
- Transparence sur les données (où elles sont traitées, ce qui est conservé) : sur la page Gouvernance / sécurité, sans logos. La trajectoire européenne s'y présente comme un objectif, pas comme une promesse.

## Conventions frontend

- **Textes** : 100 % dans `src/data/` (`site.ts` pour la navigation, le footer et les CTA ; un fichier par page). Aucun texte en dur dans les composants.
- **Server Components par défaut.** `'use client'` uniquement sur les composants qui en ont besoin (animation, état, interaction), et le plus bas possible dans l'arbre.
- **TypeScript strict** : `any` interdit.
- **Tailwind v4** : configuration uniquement via `@theme` dans `globals.css`, pas de `tailwind.config.ts`. Couleurs, typographies, espacements et rayons passent par des tokens `@theme` : pas de valeurs hexadécimales en dur dans les classes.
- **Animations** : CSS en priorité. Toujours respecter `prefers-reduced-motion`. Aucune animation ne doit dégrader les Core Web Vitals.
- **Accessibilité** : contraste AA, navigation clavier, focus visibles, hiérarchie de titres correcte.
- **Performance** : objectif Lighthouse mobile 90+ (performance, accessibilité, SEO). Images via `next/image`, polices via `next/font`.
- Toute URL supprimée reçoit une redirection 301.
- Pages légales : contenu inchangé.

## Design system « Flux »

Thème sombre uniquement. Le futurisme vient de la précision et du mouvement, jamais des effets.

### Tokens (`@theme` dans `src/app/globals.css`)

| Token | Valeur | Usage |
|---|---|---|
| `night` | `#050A18` | Fond principal |
| `deep` | `#081226` | Fond de section alternatif, fond des cartes |
| `glow` | `#12244D` | Halo du dégradé du hero (`.hero-bg`), nulle part ailleurs |
| `ink` | `#F1F4FA` | Texte principal, titres |
| `mist` | `#9DABC8` | Texte secondaire, seconde partie des titres |
| `line` | `#22325A` | Filets, lignes du flux, bordures de cartes (jamais du texte) |
| `signal` | `#7CC4FF` | Accent unique : flux, bouton principal, liens |
| `human` | `#F2C46D` | Un seul sens : « une personne valide » |

Classes Tailwind : `bg-night`, `text-mist`, `border-line`, `rounded-pill`, `rounded-card`, `max-w-page`. Aucune valeur hexadécimale dans les composants. Contours de champs et de boutons secondaires : `border-mist/40` (`line` est trop peu contrasté pour délimiter un contrôle).

### Typographie

| Usage | Police | Classe |
|---|---|---|
| H1 à H3, grands chiffres | Inter Tight 600-700, approche -0,02 à -0,035 em | `t-h1`, `t-h2`, `t-h3`, `font-display` |
| Texte courant, sous-titres | Inter 400, 17 à 19 px, interligne 1,5 | `t-lede` (défaut du `body` sinon) |
| Navigation, boutons, liens, labels | Inter 500-600, casse normale | `t-small` + `font-medium` |
| Chiffres, durées, étapes | Inter, chiffres tabulaires | `t-num` |

- Titres sur deux tons via `<Title lead rest />` : la promesse en `ink`, la suite en `mist`.
- Apostrophes typographiques (’) dans tous les textes affichés.
- Interdits : empattements, monospace, Montserrat, texte en light, labels en petites majuscules espacées.

### Composants

- `ui/Button` : pilule. `primary` (fond `signal`, texte `night`), `secondary` (contour), `link`. Un seul CTA principal sur le site : « Réserver un diagnostic ».
- `visuals/Ecosystem` : section « Notre écosystème » de l’accueil. Réseaux dont AGS est membre, logos officiels cliquables, pris sur le site de chaque réseau (sources dans `brand/ecosysteme/`, versions servies dans `public/ecosysteme/`). Ajouter un réseau = une ligne dans `ecosystem.members` (`src/data/home.ts`) et un fichier logo. Un logo sombre (texte foncé, comme le Hub France IA) reçoit `plate: true` : il est posé sur une plaque claire, jamais recoloré.
- `ui/Title`, `ui/Section` (fond `night` ou `deep`, sans dégradé), `ui/Tag` (« Exemple illustratif », obligatoire sur tout chiffre non issu d’un vrai cas).
- `visuals/Flow` : étapes numérotées reliées par une ligne ; l’étape marquée `human` est en couleur `human` avec halo. Horizontal dès 1024 px, vertical en dessous.
- `visuals/OfferLadder` : l’échelle des 4 offres (données `offers` dans `src/data/offres.ts`, source unique des prix), mêmes nœuds et même ligne que `Flow`, sans impulsion ; le Diagnostic est le point d’entrée (accent `signal`). Variante `full` sur `/offres` (ancres, pour qui, 3 puces max) ; variante `compact` sur l’accueil et les pages locales.
- `visuals/BeforeAfter`, `visuals/PersonCard`, `visuals/Results` (masqué par `results.enabled`).
- `layout/Nav` et `layout/Footer` sont rendus par `app/layout.tsx` : ne pas les répéter dans les pages.
- `visuals/AgentAvatar` : portrait rond d’un collaborateur IA, avec la mention « Collaborateur IA · métier ». Il identifie un collaborateur IA : ce n’est pas une icône décorative.
- Cartes rares : seulement pour un objet réel (fiche de collaborateur IA, offre, exemple). Pas de grille de cartes identiques, pas d’icône décorative.

### Avatars des collaborateurs IA

Seule exception aux interdits visuels ci-dessous : chaque collaborateur IA de la section Cas d’usage de l’accueil a un avatar à visage humain réaliste.

- Un avatar par fonction (Commercial, Service client, Administration & finance, Opérations, Direction). Même cadrage, même lumière, fond sombre proche de `night`.
- Toujours accompagné de la mention « Collaborateur IA · métier ». Jamais de prénom.
- Jamais présenté comme un salarié, un client ou un témoignage. Ne ressemble à aucune personne réelle.
- La mention « Visages générés par IA » est visible sur la page.
- Sources dans `brand/photos/agents/`, versions recadrées dans `public/agents/`.

### Motion

- Le contenu est visible au repos : jamais de contenu bloqué à `opacity: 0`. `lib/useInView` « arme » puis « allume » un bloc ; sans JavaScript ou avec `prefers-reduced-motion`, l’état final s’affiche directement.
- Tout est en CSS (`@keyframes flux-*`, transitions `.ba-*` dans `globals.css`). N’ajouter une librairie de motion que pour une séquence impossible en CSS, et le justifier.
- Une animation doit raconter quelque chose (un flux, une étape supprimée, un résultat). Pas d’apparition décorative sur chaque section.

### Logo

Logo : `/brand`, ne jamais le recréer en texte ou le redessiner. Navigation et footer utilisent `components/ui/Logo` (tracé de `brand/logo-dark.svg`) ; `brand/logo-light.svg` est réservé aux fonds clairs. Icônes et image de partage : fichiers `src/app/` (`favicon.ico`, `icon.*`, `apple-icon.png`, `opengraph-image.png`). Photos sources dans `brand/photos/`, versions recadrées dans `public/team/`.

### Interdits visuels

Robot, cerveau, main robotique, circuit, globe, particules, réseau neuronal décoratif, néons, photos stock, logos d’outils ou de fournisseurs d’IA, faux logos clients, faux témoignages. Trois exceptions seulement : les avatars des collaborateurs IA (voir « Avatars des collaborateurs IA »), les logos des réseaux dont AGS est membre, dans la section « Notre écosystème », et les illustrations d’articles du blog (1 ou 2 par article, générées par IA : dessin au trait fin sur fond `night`, couleurs du thème, sans personne, sans texte ni aucun des interdits ci-dessus ; sources dans `brand/blog/<slug>/`, WebP dans `public/blog/<slug>/`, mention « Image générée par IA » sous chaque image ; à la demande d’Evens, l’en-tête d’un article peut aussi être une photo réaliste générée par IA d’une personne fictive du métier visé, dans les tons sombres du site, sans texte ni logo, avec « personne fictive » dans la légende pour ne jamais laisser croire à un client ou un témoignage). Les articles peuvent aussi montrer des captures d’écran d’un espace client, toujours anonymisées (promoteur, cabinets, personnes et chiffres fictifs) : bloc `image` avec `kind: 'capture'`, mention « Capture anonymisée », coordonnées (e-mail, téléphone) floutées, sources dans `brand/blog/<slug>/`. Une capture par section, jamais deux à la suite. Ces logos ne sont ni recolorés, ni déformés, ni redessinés ; ces réseaux sont des adhésions, jamais des « partenaires », et rien ne doit laisser entendre qu’ils recommandent ou sponsorisent AGS.

## Stack technique

Next.js 16 (App Router · Turbopack) · Tailwind CSS v4 · TypeScript strict · ESLint (`npm run lint`)
Déploiement : Vercel · Domaine : OVH