# Rapport de validation, refonte 2027

31 décembre 2026, branche `refonte-2027`, site construit en mode production et servi en local.

## Contrôles techniques

| Contrôle | Résultat |
|---|---|
| TypeScript, ESLint, build | Aucune erreur |
| `node scripts/verifier-refonte.mjs --production` | 36 pages, 86 liens internes, 9 redirections : conforme |
| Titres, descriptions, adresses canoniques | Uniques sur chaque page du sitemap |
| Anciennes offres, « 45 min », Calendly hors `/rencontre` | Aucune mention |
| Logos à confirmer dans la version production | Aucun |
| Débordements à 375, 390, 768, 1024, 1440 et 1920 px | Aucun sur 19 pages |
| Erreurs de console (hors services tiers bloqués pour le test) | Aucune |
| Clavier | Lien d’évitement, puis menu et boutons, focus visible |
| Menu mobile | S’ouvre, se referme après un clic |

## Lighthouse mobile (en local)

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Accueil | 87 | 100 | 96 | 100 |
| Accompagnements | 88 | 100 | 96 | 100 |
| Ateliers IA | 90 | 100 | 96 | 100 |

L’objectif de 90 en performance n’est pas atteint sur deux pages. L’accueil en ligne avant la refonte obtient 88 le même jour. Les 96 viennent de deux scripts Vercel absents en local. À remesurer après la mise en ligne.

## Cinq visiteurs types (mobile 390 px, envoi intercepté)

| Visiteur | Chemin | Clics | Sujet prérempli |
|---|---|---|---|
| Dirigeant qui découvre l’IA | Accueil → Ateliers → prochaine session | 2 | Inscription, consentement exigé |
| Courtier | Expertises → Courtiers → formulaire | 2 | Intégration et automatisation |
| Dirigeant qui structure sa stratégie | Accueil → Conseil → formulaire | 2 | Conseil et stratégie IA |
| Responsable de réseau | Accueil → formulaire | 1 | Atelier pour mon réseau professionnel |
| PME qui cherche un dispositif | Accueil → Dispositifs → formulaire | 2 | Dispositifs et financements |

Le courtier a été testé depuis `/expertises` ; depuis l’accueil, compter un clic de plus par le menu.
Direction IA externalisée (2 clics) et partenariat (1 clic) aboutissent aussi au bon sujet.

## Mesure et outils

- Chaque clic envoie son intention ; `generate_lead` ne part qu’après un envoi réussi. Vérifié dans la page, pas dans GA4.
- Provenance (UTM) jointe aux formulaires, vérifiée.
- Calculateur : l’exemple de référence donne toujours 15 688 €.
- Diag IA : résultat affiché avec la synthèse de secours, PDF généré avec un destinataire factice. L’IA et l’e-mail réels n’ont pas été sollicités.

## Non testé

- Lecteur d’écran réel, iPhone et Safari.
- Réception réelle des formulaires dans Formspree.

## À confirmer avant publication

- Programme de l’atelier (proposition d’AGS & Co à relire), lieu, nombre de places, dates.
- Droit d’employer le mot « formation » pour une prestation vendue.
- Accords de marque : Dust, n8n, Mistral AI, et toute autre marque dont le logo est souhaité.
- Présentation de France Num : sa page officielle n’a pas pu être lue automatiquement ; la description vient d’entreprises.gouv.fr et du communiqué du ministère du 2 décembre 2026.
- Suivi des clients AGS Care éventuels à 250 € par mois.
- Politique de confidentialité : ajouter la liste d’attente des ateliers et la provenance de la visite. Texte proposé ci-dessous, non publié.

> Si vous demandez à être informé d’une session d’atelier, nous utilisons votre prénom, votre e-mail et le nom de votre entreprise pour cet envoi uniquement, sur la base de votre consentement. Vous pouvez le retirer à tout moment en écrivant à evens@agsandco.fr. Quand vous envoyez un formulaire, nous recevons aussi l’origine de votre visite (site ou campagne d’où vous venez, page d’arrivée). Cette information n’est conservée sur votre appareil que si vous acceptez la mesure d’audience.
