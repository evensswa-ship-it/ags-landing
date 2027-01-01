# Règles de contenu

Les règles de ton et de vocabulaire sont dans `CLAUDE.md`. Celles-ci s’ajoutent avec la refonte 2027.

- **Une information nouvelle par section.** L’accueil reste synthétique : le déroulement d’une mission est sur `/accompagnements`, le catalogue technologique sur la page intégration.
- **Quatre réponses par page commerciale** : quel besoin, comment nous intervenons, ce que reçoit le client, prochaine action. Pas de formule défensive inutile ; les précisions indispensables restent, en mention discrète.
- **Outils d’AGS & Co** (Diag IA, calculateur) : « développés par AGS & Co », jamais présentés comme des preuves d’intégration chez un client.
- **Cas d’usage** : toujours « Exemple illustratif », avec ce qu’une personne valide et un indicateur. Aucun résultat chiffré présenté comme celui d’un client.
- **Dispositifs publics** : uniquement des faits lus sur la page officielle liée, avec la date de lecture (`src/data/dispositifs.ts`). À relire chaque trimestre. Jamais de promesse d’aide ou d’éligibilité. AGS n’est ni agréé, ni mandaté, ni partenaire de ces organismes.
- **Ateliers** : aucune date, place ou inscription inventée. Dire « atelier » ou « montée en compétences » pour ce que vend AGS, pas « formation », tant que la déclaration d’activité n’est pas confirmée.
- **Badges Claude Academy** : badges de fin de cours, jamais un statut de partenaire Anthropic. Aucun badge sans lien de vérification.
- **Six familles à ne pas mélanger** : technologies utilisées, technologies à étudier, réseaux, partenaires confirmés (aucun à ce jour), dispositifs publics, badges personnels.
- **« ETI »** : jamais pour les cibles d’AGS. Permis pour citer l’objectif officiel du plan Osez l’IA.

## Articles de blog

Appel à l’action : `cta.project` (« Présenter mon projet »), `cta.calculator` ou `cta.diag`. Ne plus écrire « diagnostic gratuit de 45 minutes » ni utiliser `site.calendly`. Le contrôle `node scripts/verifier-refonte.mjs` signale ces anciennes mentions.
