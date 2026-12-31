# Design system

La direction artistique « Flux » n’a pas changé avec la refonte 2027. La référence reste la section « Design system » de `CLAUDE.md` et les tokens `@theme` de `src/app/globals.css`.

## Composants ajoutés, avec les styles existants

| Composant | Rôle |
|---|---|
| `ui/BrandLogo` | Nom d’une marque du registre, avec son logo officiel si son usage est permis. |
| `visuals/TechStack` | Technologies par catégorie : déjà utilisées, puis à étudier. |
| `visuals/UseCaseCard` | Un cas d’usage illustratif, version complète ou courte. |
| `visuals/Badges` | Badges personnels, chacun avec son lien de vérification. |
| `visuals/ResourceList` | Liste de ressources cliquables. |
| `layout/ServicePage` | Trame des trois pages d’accompagnement, blocs optionnels. |
| `WorkshopForm` | Être informé de la prochaine session d’atelier. |

## Composants modifiés

- `visuals/OfferLadder` : reçoit des étapes génériques (`LadderItem`) et fonctionne sans prix. `highlight` donne l’accent à une seule étape.
- `ui/Button` : texte centré quand il passe sur deux lignes. Aucun autre changement.
- `layout/Nav` : les libellés ne passent jamais sur deux lignes ; menu complet dès 1024 px.
- `ContactForm` : champ « Sujet » prérempli par `?sujet=`.
