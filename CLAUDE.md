@AGENTS.md

# AGS & Co. — Conventions projet

## Statut : refonte 2027, en production depuis le 1er janvier 2027 (`main`)

- Direction artistique « Flux » inchangée. Documentation dans `docs/` : positionnement, règles de contenu, marques, redirections, rapport de validation. Pages : `/`, `/accompagnements` et ses trois sous-pages, `/ateliers-ia`, `/expertises`, `/courtiers`, `/cas-usage`, `/ressources`, `/diag`, `/calculateur`, `/blog`, `/dispositifs-financements`, `/gouvernance`, `/a-propos`, `/contact`, deux pages locales, pages légales et `/rencontre` (cartes de visite, ne pas toucher).
- `/offres` n’existe plus : redirections dans `next.config.ts`, liste dans `docs/SEO_REDIRECTS.md`. Contrôle du site construit : `node scripts/verifier-refonte.mjs <adresse> [--production]`.
- Pages locales : même trame (`components/layout/LocalPage`, données dans `src/data/local.ts`), mais des textes réellement différents d’une page à l’autre, sinon Google les traite comme des pages satellites. Aucun client, chiffre ou témoignage local inventé. Dispositifs publics : seulement sur l’accueil et `/dispositifs-financements`, avec des faits lus sur les sites officiels ; AGS ne monte pas de dossier et ne promet aucune aide.
- Blog (`/blog`, `/blog/<slug>`) : un article court presque chaque jour (du lundi au vendredi, décision d’Evens du 18 décembre 2026), sans image. Un article = un fichier `src/data/articles/<slug>.ts` (blocs typés : `h2`, `p`, `list`, `callout`, `example`, `cta`, `image`, `video`, `signature`, `faq` ; `**gras**` dans le texte ; champs optionnels `category`, `readingMinutes`, `closing`, `landing`), ajouté en tête de `articles` dans `src/data/blog.ts` ; le sitemap et le balisage suivent seuls. Cycle : rédaction → prévisualisation Vercel → validation d'Evens → production → demande d'indexation. Bloc `example` toujours étiqueté « Exemple illustratif » ; faits réglementaires sourcés. Appel à l’action : `cta.project`, `cta.calculator` ou `cta.diag`, jamais « diagnostic gratuit de 45 minutes » ni `site.calendly`.
- Articles quotidiens (décision d’Evens, 18 décembre 2026) : le blog vise les PME de services de plusieurs métiers (BTP, comptabilité, assurance, immobilier, commercial). Rédaction par une tâche planifiée à partir du brief confidentiel `../redaction-blog/brief-pme-services.md` (hors dépôt, jamais copié ici ni en ligne), après une recherche d’actualité sourcée. Suivi : `../redaction-blog/suivi.md`. Contrôle : `node ../redaction-blog/verifier-article.mjs`. Prévisualisation et mise en production d’un seul article depuis une copie propre (sans les brouillons) : `bash ../redaction-blog/publier-article.sh apercu|production <slug>`. Rien en production sans l’accord d’Evens.
- Indexation : après validation d'Evens, publier avec `node scripts/publier.mjs` (lancé directement : via `npm run publier`, la commande reste bloquée sur ce poste ; mise en production, puis `scripts/indexnow.mjs` signale toutes les pages du sitemap à IndexNow : Bing et les moteurs associés ; la clé est le fichier `.txt` de `public/`). Google n'utilise pas IndexNow : il suit le sitemap, le flux `/blog/rss.xml` (généré depuis `articles`) et les liens « À lire aussi » entre articles ; pour chaque nouvelle page, demander en plus l'indexation dans Search Console (barre « Inspecter »).
- Mesure : `track()` (`src/lib/analytics.ts`) envoie à GA4 les intentions au clic (`project_click`, `workshop_interest`, `workshop_company`, `workshop_network`, `funding_interest`, `fractional_ai_direction`, `partner_interest`), `osez_ia_click` (section Osez l’IA de l’accueil, paramètre `cible` : `diag`, `dispositifs` ou `source`), `calculator_result`, `diag_result`, `video_open`, `video_play`, `video_youtube`, et `generate_lead` uniquement après un envoi réussi. Sujets du formulaire et intentions : `src/data/sujets.ts`. Provenance (UTM) : `src/lib/acquisition.ts`, en mémoire, conservée seulement après accord. Clarity ne se charge qu’après accord du visiteur pour le service `clarity` dans Axeptio.
- **Tests obligatoires (demande d’Evens, 1er janvier 2027)** : après chaque modification du site, même d’une ligne ou d’un article, lancer `node scripts/tester.mjs` (2 minutes environ : technique, SEO, fonctionnel, affichage, sécurité) et ne livrer que si les 7 contrôles réussissent. Donner le résultat réel à Evens, échecs et points non testés compris. Une nouvelle page, route ou un nouveau formulaire s’accompagne de son test dans `scripts/tests/`.
- Sécurité : toute route qui reçoit des données passe par `readGuarded` (`src/lib/garde.ts` : origine, taille, fréquence). En-têtes dans `next.config.ts`. Faille de dépendance signalée par les tests : mettre à jour avant de livrer. La CLI `vercel` s’installe sur le poste, jamais dans `package.json`.
- Ne pousse rien, ne déploie rien, ne merge rien sans validation explicite d'Evens.

## Positionnement (référence pour tout texte)

- AGS & Co est un cabinet de conseil et d’accompagnement en transformation IA pour les dirigeants, les PME et les entreprises de services (décision d’Evens, 31 décembre 2026). Les agents IA sont une expertise parmi d’autres. Posture indépendante : AGS peut recommander un outil déjà en place, une solution du marché ou de ne pas investir.
- Dimension nationale (décision d’Evens, 1er janvier 2027) : l’accueil cite un seul objectif du plan Osez l’IA (80 % des PME et ETI d’ici 2030), les trois sont sur `/dispositifs-financements` (`src/data/dispositifs.ts`). Toujours « objectif 2030 », jamais un taux actuel, une obligation ou un financement. AGS reste indépendant : jamais partenaire de l’État, agréé, recommandé, Ambassadeur IA ou subventionné. Le Diag IA d’AGS n’est pas le Diag Data IA de Bpifrance. Mention des aides (`visuals/FundingNote`) jamais à côté du prix de l’atelier.
- Cibles : PME (plus de mention des ETI sur le site, décision d’Evens, 16 novembre 2026 ; seule exception, la formulation officielle « PME et ETI » de l’objectif national). Segmentation par secteur (décision d’Evens, 13 novembre 2026) : **pages et messages sectoriels réservés à deux secteurs, les courtiers en assurance (et CGP) et les promoteurs en immobilier d’investissement** ; le blog, lui, parle aux PME de services de plusieurs métiers (décision du 18 décembre 2026). Ces deux secteurs peuvent avoir leurs pages, articles et messages dédiés (page `/courtiers`, données `src/data/courtiers.ts` ; page `/rencontre` des cartes de visite). Aucun autre secteur n’a de page dédiée. Les pages transversales (accueil, offres, pages locales) restent sans secteur : on y segmente par situation, processus, capacité, résultat. Pages sectorielles : sans prix, sans nom d’assureur ni de comparateur, jamais le mot « outil » pour ce que vend AGS, AGS jamais présenté comme spécialiste d’un secteur.
- Message principal : « Par où commencer avec l’IA dans votre entreprise ? » (décision d’Evens, 1er janvier 2027).
- Quatre piliers : Ateliers et montée en compétences (500 € HT par participant, une demi-journée, seul prix affiché ; en entreprise ou en réseau sur devis) · Conseil et stratégie IA · Intégration et automatisation · Direction IA externalisée (sur devis). Sources uniques : `src/data/accompagnements.ts` et `src/data/ateliers-config.ts`.
- Plus aucun diagnostic humain gratuit. Le Diag IA automatisé et le calculateur restent gratuits. Ne pas employer « formation » pour une prestation d’AGS tant que la déclaration d’activité n’est pas confirmée.
- Géographie : « Rouen · Paris » partout. Siège au 59 rue de Ponthieu (Paris 8e), activité à Rouen. Cibles locales : Normandie (Rouen, Caen, Le Havre, Évreux) et Paris / Île-de-France ; rendez-vous sur site ou à distance.
- Réseaux dont AGS est membre (jamais « partenaire ») : Normandie Numérique, Hub France IA, Rouen Business & Audace (RBA, site rba.business, réintégré le 13 décembre 2026), Rouen Normandie Rugby.
- SEO : « agent IA » dans les titres et descriptions de page (environ 60 caractères, avec le lieu) ; « collaborateur IA » reste dans les textes commerciaux. Le sitemap porte des dates fixes : les mettre à jour quand une page change.
- Calendly (`site.calendly`) : uniquement sur `/rencontre`. Partout ailleurs, « Présenter mon projet » mène à `/contact`.
- Ne rien présenter comme déployé, mesuré ou obtenu chez un client si ce n’est pas le cas.

## Wording — règles éditoriales

**Ton** : premium · sobre · direct · business · concret. Chaque phrase dit au lecteur ce qu'il y gagne. Chaque page commerciale répond à quatre questions : quel besoin, comment nous intervenons, ce que reçoit le client, prochaine action.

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
- Logo d’outil ou d’organisme hors du registre `src/data/marques.ts`, ou modifié. Les dix logos du registre s’affichent en production sur décision d’Evens (1er janvier 2027), sans accord écrit : retirer un logo (`statut: 'texte'`) dès qu’une marque le demande. Un logo « à confirmer » ne s’affiche qu’en aperçu : ne jamais promouvoir un aperçu Vercel en production. AGS est agnostique technologiquement.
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

- `ui/Button` : pilule. `primary` (fond `signal`, texte `night`), `secondary` (contour), `link`. CTA principal du site : « Présenter mon projet ».
- `visuals/Ecosystem` : ancrage territorial sur `/a-propos` (photo et texte court) ; les logos seuls (`MemberLogos`) dans le bandeau sous le hero de l’accueil et dans le footer. Réseaux dont AGS est membre, logos officiels cliquables, pris sur le site de chaque réseau (sources dans `brand/ecosysteme/`, versions servies dans `public/ecosysteme/`). Ajouter un réseau = une ligne dans `ecosystem.members` (`src/data/home.ts`) et un fichier logo. Un logo sombre (texte foncé, comme le Hub France IA) reçoit `plate: true` : il est posé sur une plaque claire, jamais recoloré.
- `ui/Title`, `ui/Section` (fond `night` ou `deep`, sans dégradé), `ui/Tag` (« Exemple illustratif », obligatoire sur tout chiffre non issu d’un vrai cas).
- `visuals/Flow` : étapes numérotées reliées par une ligne ; l’étape marquée `human` est en couleur `human` avec halo. Horizontal dès 1024 px, vertical en dessous.
- `visuals/OfferLadder` : échelle d’étapes génériques (`LadderItem`), mêmes nœuds et même ligne que `Flow`. `full` sur `/accompagnements` (prix, pour qui, 3 puces) ; `compact` sur l’accueil et les pages locales. `highlight` : une seule étape accentuée.
- `ui/BrandLogo` : symbole officiel sur plaque claire, nom à côté. Catalogue complet (`visuals/TechStack`) seulement sur la page intégration, huit marques au plus sur l’accueil.
- `visuals/RealisationCard` et `src/data/realisations.ts` : outils développés par AGS & Co, sur `/ressources`. Une fiche sans vraie capture reste masquée ; jamais présentée comme un cas client.
- `visuals/BeforeAfter`, `visuals/PersonCard`, `visuals/Results` (masqué par `results.enabled`).
- `layout/Nav` et `layout/Footer` sont rendus par `app/layout.tsx` : ne pas les répéter dans les pages.
- `visuals/AgentAvatar` : portrait rond d’un collaborateur IA, avec la mention « Collaborateur IA · métier ». Il identifie un collaborateur IA : ce n’est pas une icône décorative.
- `ui/Icon` : icônes au trait fin, couleur `signal`, toujours à côté d’un texte. Seulement pour les quatre accompagnements et les livrables de l’atelier (demande d’Evens, 1er janvier 2027).
- `visuals/Photo` : vraies photos, sans filtre ni texte posé dessus, crédit visible. Règles et photo d’atelier à venir : `docs/PHOTOS.md`.
- `VideoPlayer` et `src/data/videos.ts` : vidéos choisies une par une par Evens, aucun appel à YouTube avant l’accord du visiteur. Mode d’emploi : `docs/VIDEOS.md`.
- Cartes rares : seulement pour un objet réel (fiche de collaborateur IA, offre, exemple). Pas de grille de cartes identiques.

### Avatars des collaborateurs IA

Seule exception aux interdits visuels ci-dessous : chaque fonction de la page `/cas-usage` a un avatar à visage humain réaliste.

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

Robot, cerveau, main robotique, circuit, globe, particules, réseau neuronal décoratif, néons, photos stock, logos hors du registre des marques, faux logos clients, faux témoignages. Exceptions : les avatars des collaborateurs IA (voir « Avatars des collaborateurs IA »), les logos des réseaux dont AGS est membre, dans la section « Notre écosystème », et les illustrations d’articles du blog (1 ou 2 par article, générées par IA : dessin au trait fin sur fond `night`, couleurs du thème, sans personne, sans texte ni aucun des interdits ci-dessus ; sources dans `brand/blog/<slug>/`, WebP dans `public/blog/<slug>/`, mention « Image générée par IA » sous chaque image ; à la demande d’Evens, l’en-tête d’un article peut aussi être une photo réaliste générée par IA d’une personne fictive du métier visé, dans les tons sombres du site, sans texte ni logo, avec « personne fictive » dans la légende pour ne jamais laisser croire à un client ou un témoignage). Les articles peuvent aussi montrer des captures d’écran d’un espace client, toujours anonymisées (promoteur, cabinets, personnes et chiffres fictifs) : bloc `image` avec `kind: 'capture'`, mention « Capture anonymisée », coordonnées (e-mail, téléphone) floutées, sources dans `brand/blog/<slug>/`. Une capture par section, jamais deux à la suite. Ces logos ne sont ni recolorés, ni déformés, ni redessinés ; ces réseaux sont des adhésions, jamais des « partenaires », et rien ne doit laisser entendre qu’ils recommandent ou sponsorisent AGS.

## Stack technique

Next.js 16 (App Router · Turbopack) · Tailwind CSS v4 · TypeScript strict · ESLint (`npm run lint`)
Déploiement : Vercel · Domaine : OVH