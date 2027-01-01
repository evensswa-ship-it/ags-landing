# Rapport de validation, refonte 2027

Optimisation commerciale du 1er janvier 2027, branche `refonte-2027`. Tests en local sur les deux affichages : avec logos et avec noms en texte.

## Optimisation visuelle (1er janvier 2027)

| Mesure | Avant | Après |
|---|---|---|
| Accueil à 1440 px, section Osez l’IA comprise | 6 615 px | 6 851 px |
| Accueil à 390 px, section Osez l’IA comprise | 9 887 px | 10 572 px |
| Lighthouse mobile, accueil (trois mesures) | 84, 86, 90 | 90, 90, 90 avec les photos ; 87, 74, 90 avec la section Osez l’IA (mesures prises pendant d’autres tâches) |
| Lighthouse mobile, `/dispositifs-financements` | non mesuré | 85 |
| Lighthouse mobile, `/a-propos` (quatre mesures) | non mesuré | 67, 73, 85, 89 |
| Lighthouse mobile, `/ateliers-ia` | 88 | 89 |
| Décalage de mise en page | | 0 |

- `node scripts/tester.mjs` : 7 contrôles sur 7. Nouveau test : réseaux du footer, crédit photo, aucun appel à YouTube avant l’accord du visiteur.
- Lecteur vidéo testé avec des fiches temporaires, retirées ensuite. Aucune vidéo publiée : section masquée.
- Lecture par les titres, images, logos et boutons seuls : l’offre (ateliers, conseil, intégration, direction IA), le prix de l’atelier et la façon de commencer se comprennent. Relecture interne, pas un test avec de vrais dirigeants.
- Captures : `docs/captures/9` à `12`.

### Sources officielles relues le 1er janvier 2027

| Information | Source | Lecture |
|---|---|---|
| Objectifs 2030 : 100 %, 80 %, 50 % ; 615 Ambassadeurs ; plus de 75 cas d’usage | [Ministère de l’Économie, 18 juin 2026](https://www.economie.gouv.fr/actualites/entreprises-le-plan-national-osez-lia-renforce) | Lue |
| Diag Data IA : 10 000 € HT au maximum, 40 %, reste 6 000 € HT, critères | [Bpifrance, catalogue](https://www.bpifrance.fr/catalogue-offres/diag-data-ia) | Lue |
| Accélérateurs IA : critères | [Direction générale des entreprises, 7 décembre 2026](https://entreprises.gouv.fr/priorites-et-actions/transition-numerique/accompagner-les-entreprises-dans-leur-transition/le-plan) | Lue |
| Fonds de garantie France Num | [Communiqué du 2 décembre 2026](https://presse.economie.gouv.fr/plan-osez-lia-roland-lescure-et-anne-le-henanff-mobilisent-les-275-meur-du-fonds-de-garantie-francenum-afin-de-soutenir-plus-de-130-meur-de-prets-aux-entreprises/) | Lue |
| France 2030 : 54 milliards d’euros | [info.gouv.fr](https://www.info.gouv.fr/grand-dossier/france-2030) | Lue |
| Page du Diag Data IA | `diag.bpifrance.fr/diag-data-ia` | En panne (erreur 503) : lien remplacé par le catalogue |
| Site de France Num | `francenum.gouv.fr` | Illisible automatiquement, à relire |

Mesure : `osez_ia_click` (`cible`) pour la section de l’accueil, vue de page pour `/dispositifs-financements`, `funding_interest` puis `generate_lead[dispositifs]` pour les demandes. Un clic ne produit qu’un événement.

## Longueur de l’accueil (première optimisation)

| Largeur | Avant | Après | Réduction |
|---|---|---|---|
| 1440 px | 10 418 px | 6 615 px | 36,5 % |
| 1024 px | 9 642 px | 6 194 px | 35,8 % |
| 390 px | 15 168 px | 9 887 px | 34,8 % |

Mesure identique en aperçu et en production. Tailles de texte et marges du design system inchangées.

## Contrôles techniques

| Contrôle | Résultat |
|---|---|
| TypeScript, ESLint, build | Aucune erreur |
| `node scripts/verifier-refonte.mjs --production` | 36 pages, 87 liens internes, 9 redirections : conforme |
| Logos dans la version production | Les dix logos affichés, aucun logo non retenu |
| Débordements à 375, 390, 768, 1024, 1440 et 1920 px | Aucun sur 19 pages |
| Erreurs de console (services tiers bloqués pour le test) | Aucune |
| Calculateur, exemple de référence | 15 688 € |
| Diag IA | Résultat affiché, avec la synthèse de secours |

## Sécurité (1er janvier 2027)

Batterie complète : `node scripts/tester.mjs`, 7 contrôles sur 7.

- Next.js 16.2.6 présentait des failles critiques publiées : passage à 16.5.3, React à 19.2.9. De 52 vulnérabilités signalées à 0 ; 47 venaient de la CLI `vercel`, inutile dans le projet, retirée.
- Formulaires serveur (Diag IA, `/rencontre`) : refus des autres sites, des envois trop lourds et des rafales ; quatre envois par heure au plus vers une même adresse e-mail.
- En-têtes ajoutés : `object-src`, `base-uri`, `form-action`, `frame-ancestors`. Bandeau Axeptio et Google Analytics vérifiés avec ces en-têtes.
- Aucun secret dans le dépôt ni dans le code envoyé au navigateur, aucun fichier interne accessible.

Limites : le compteur d’envois vit en mémoire sur chaque instance Vercel, une règle du pare-feu Vercel le compléterait contre une attaque répartie. Les formulaires Contact et Calculateur vont directement chez Formspree, qui applique ses propres filtres. Ce contrôle ne remplace pas un test d’intrusion par un spécialiste.

## Lighthouse mobile (en local, version production)

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Accueil | 84, 86 et 90 sur trois mesures | 100 | 96 | 100 |
| Ateliers IA | 88 | 100 | 96 | 100 |
| Courtiers | 88 | 100 | 96 | 100 |

L’objectif de 90 en performance n’est pas tenu à chaque mesure. Les 96 viennent de deux scripts Vercel absents en local. À remesurer après la mise en ligne.

## Six profils (mobile 390 px, envoi intercepté)

| Profil | Chemin | Clics | Sujet prérempli | Intention mesurée |
|---|---|---|---|---|
| Dirigeant qui découvre l’IA | Accueil → Ateliers → prochaine session | 2 | Inscription, consentement exigé | `workshop_interest` |
| Dirigeant qui veut investir | Accueil → Intégration → formulaire | 2 | Intégration et automatisation | `project_click` |
| Courtier | Expertises → Courtiers → formulaire | 2 | Projet pour un cabinet de courtage ou de CGP | `project_click` |
| Responsable de réseau | Accueil → formulaire | 1 | Atelier pour mon réseau | `workshop_network` |
| Accompagnement récurrent | Accueil → Direction IA → formulaire | 2 | Direction IA externalisée | `fractional_ai_direction` |
| PME et dispositif public | Accueil → formulaire | 1 | Dispositifs et financements | `funding_interest` |

Depuis l’accueil, compter un clic de plus par le menu pour le courtier. `generate_lead` ne part qu’après un envoi réussi. Aussi vérifiés : courtier vers atelier, réseau de courtiers, partenariat, conseil.

## Quatre questions par page commerciale

| Page | Quel besoin | Comment nous intervenons | Ce que reçoit le client | Prochaine action |
|---|---|---|---|---|
| Accueil | H1 et description | Quatre parcours | Ateliers : ce que vous emportez | Découvrir, participer, présenter |
| Accompagnements | Où en êtes-vous | Déroulement d’une mission | Trois puces par offre | Présenter mon projet |
| Conseil et stratégie IA | Situations | Interventions | « Ce que vous gardez à la fin » | Présenter mon projet |
| Intégration et automatisation | « Le bon moment » | Ce que nous prenons en charge | « Ce que vous recevez à la mise en service » | Présenter mon projet |
| Direction IA externalisée | « Utile dans ces quatre cas » | Neuf interventions, mois type | « Ce que vous recevez au fil des mois » | Échanger sur la direction IA |
| Ateliers IA | Accroche | Exercices et programme | « Ce que vous emportez », quatre livrables | Être informé, organiser |
| Courtiers et CGP | « Votre semaine » | Quatre accompagnements | « Vous recevez », sur chacun | Ateliers, projet |
| Dispositifs | Qui fait quoi | Cinq étapes | Projet écrit, liste à vérifier | Étudier les possibilités |
| Normandie, Paris | Contexte local | Trois exemples, quatre offres | Texte des offres | Présenter mon projet |
| Expertises métiers | Secteurs et fonctions | Approche par le métier | Page d’orientation : renvoie vers les pages ci-dessus | Présenter mon projet |

## Comparaisons visuelles (`docs/captures/`)

Depuis la décision du 1er janvier 2027, les logos s’affichent aussi en production : la colonne « Production » des images 2, 3 et 4 montre l’affichage de repli, celui d’un logo retiré.

Accueil avant et après (1), logos aperçu et production sur ordinateur, mobile et catalogue (2, 3, 4), courtiers (5), ateliers (6), direction IA (7), dispositifs (8).

## Bandeau de cookies (à faire dans Axeptio)

Le réglage se fait dans admin.axeptio.eu et s’applique aussi au site en ligne : rien n’a été modifié. Proposition : fond `#081226`, texte `#F1F4FA`, texte secondaire `#9DABC8`, bouton `#7CC4FF` avec texte `#050A18`, format réduit en bas à gauche si l’offre le permet. Refuser doit rester aussi visible et aussi simple qu’accepter. À vérifier sur mobile avant d’enregistrer.

## Non testé

- iPhone, Safari et lecteur d’écran réels.
- Réception réelle des formulaires dans Formspree, arrivée des événements dans GA4, IA et e-mail réels du Diag IA.

## À confirmer avant publication

- Photos : accord de Johann Boulanger, recadrage sans signature compris, auteur de la photo au Rouen Normandie Rugby (`docs/PHOTOS.md`).
- Vidéo retenue : lien YouTube (`docs/VIDEOS.md`), puis ajout de YouTube à la page Cookies.
- Atelier : lieu, nombre de places, dates, relecture du programme.
- Mots « former » et « formation » pour une prestation vendue : déclaration d’activité.
- Textes « Ce que vous recevez » des pages intégration et direction IA : ils engagent AGS & Co.
- AGS Signal et démonstrateurs Dust : textes et vraies captures (`src/data/realisations.ts`, masqués).
- Présentation de France Num : sa page officielle n’a pas pu être lue automatiquement.
- Suivi des clients AGS Care éventuels à 250 € par mois.
- Politique de confidentialité : texte proposé ci-dessous, non publié.

> Si vous demandez à être informé d’une session d’atelier, nous utilisons votre prénom, votre e-mail et le nom de votre entreprise pour cet envoi uniquement, sur la base de votre consentement. Vous pouvez le retirer à tout moment en écrivant à evens@agsandco.fr. Quand vous envoyez un formulaire, nous recevons aussi l’origine de votre visite (site ou campagne d’où vous venez, page d’arrivée). Cette information n’est conservée sur votre appareil que si vous acceptez la mesure d’audience.
