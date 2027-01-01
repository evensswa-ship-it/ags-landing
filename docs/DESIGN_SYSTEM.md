# Design system

La direction artistique « Flux » n’a pas changé avec la refonte 2027. La référence reste la section « Design system » de `CLAUDE.md` et les tokens `@theme` de `src/app/globals.css`.

## Composants ajoutés, avec les styles existants

| Composant | Rôle |
|---|---|
| `ui/BrandLogo` | Nom d’une marque du registre, avec son symbole officiel sur une plaque claire de 40 px si son usage est permis. |
| `visuals/TechStack` | Catalogue par catégorie, sur la page intégration. Une légende unique, mention « à étudier » par marque. |
| `visuals/UseCaseCard` | Un cas d’usage illustratif, version complète ou courte. |
| `visuals/RealisationCard` | Outil ou démonstrateur d’AGS & Co : besoin, fonctionnement, technologies, vraie capture, statut. Affiché si `visible` et `capture`. |
| `visuals/Badges` | Badges personnels, chacun avec son lien de vérification. |
| `visuals/ResourceList` | Liste de ressources cliquables. |
| `layout/ServicePage` | Trame des trois pages d’accompagnement, blocs optionnels. |
| `WorkshopForm` | Être informé de la prochaine session d’atelier. |

## Composants modifiés

- `visuals/OfferLadder` : reçoit des étapes génériques (`LadderItem`) et fonctionne sans prix. `highlight` donne l’accent à une seule étape.
- `ui/Button` : texte centré quand il passe sur deux lignes. Aucun autre changement.
- `layout/Nav` : les libellés ne passent jamais sur deux lignes ; menu complet dès 1024 px.
- `ContactForm` : champ « Sujet » prérempli par `?sujet=`.
- `visuals/PersonCard` : version courte horizontale pour l’accueil. `visuals/Ecosystem` : ancrage territorial sur `/a-propos`, `MemberLogos` seul sous le hero de l’accueil et dans le footer.
- `ui/Icon` (trait fin, toujours à côté d’un texte), `visuals/Photo` (`PHOTOS.md`), `VideoPlayer` (`VIDEOS.md`).
