# SEO et redirections

Redirections permanentes (308, équivalent d’une 301 pour Google), en une seule étape, dans `next.config.ts` :

| Ancienne adresse | Nouvelle adresse |
|---|---|
| `/offres`, `/methode`, `/accompagnement` | `/accompagnements` |
| `/offres/audit` | `/accompagnements/conseil-strategie-ia` |
| `/offres/deploiement` | `/accompagnements/integration-automatisation` |
| `/offres/accompagnement` | `/accompagnements/direction-ia-externalisee` |
| `/formation` | `/ateliers-ia` |
| `/secteurs/assurance` | `/courtiers` |
| `/secteurs/*` | `/expertises` |

`/cas-usage` est de nouveau une page : son ancienne redirection vers l’accueil est supprimée. Les navigateurs qui l’avaient mémorisée peuvent encore aller à l’accueil, dont l’ancre `#cas-usage` est conservée.

## Point de départ (Search Console, 3 mois avant la refonte)

26 clics, 974 impressions, position moyenne 15,9. L’accueil apporte 20 clics. Requêtes à surveiller : « agent ia pme » (54 impressions), « ags rouen » (32), « agence ia paris » (29), « intégrateur ia pour pme en normandie » (18).

## Le jour de la mise en ligne

1. Fusionner `main` dans `refonte-2027`, corriger les appels à l’action des nouveaux articles, relancer `node scripts/verifier-refonte.mjs`.
2. Mettre à jour les dates du sitemap si elles ont changé.
3. Fusionner dans `main` et attendre la publication Vercel.
4. Lancer le contrôle sur la version publiée.
5. Renvoyer le sitemap, lancer IndexNow, demander l’indexation des nouvelles pages dans Search Console.
6. Suivre les requêtes ci-dessus pendant 4 semaines.
