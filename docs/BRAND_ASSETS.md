# Marques et logos

Registre : `src/data/marques.ts`. Affichage : `components/ui/BrandLogo`, sur une petite plaque claire identique pour toutes les marques, nom en texte à côté. Relevé du 1er janvier 2027.

## Statuts

- **Logo autorisé** (`autorise`) : accord écrit reçu. Aucune marque à ce jour.
- **Logo affiché** (`affiche`) : affiché partout, production comprise, sur décision d’Evens du 1er janvier 2027, sans accord écrit. Retrait dès qu’une marque le demande. Dix logos.
- **Logo en aperçu** (`a-confirmer`) : visible en aperçu Vercel seulement, ou en local avec `BRAND_PREVIEW=1` au moment du build. En production, le nom s’affiche en texte.
- **Nom en texte** (`texte`) : pas de fichier, ou règles non trouvées.

**Retirer un logo** : passer son `statut` à `texte` dans `src/data/marques.ts`, puis publier. Le nom en texte prend sa place partout.
Accord reçu : enregistrer la preuve, puis passer `statut` à `autorise`.
**Ne jamais promouvoir un aperçu Vercel en production** : il peut contenir des logos à confirmer. Toujours reconstruire depuis `main`.

## Conditions par usage

- **Illustratif** : citer une technologie pour expliquer.
- **Commercial** : la montrer sur un site qui vend une prestation. C’est le cas d’agsandco.fr, donc la colonne qui s’applique.
- **Partenariat** : annoncer une relation officielle. AGS & Co n’en a aucune à ce jour avec ces marques.

Résumés des pages officielles, pas un avis juridique.

| Marque | Usage par AGS | Affichage | Illustratif | Commercial | Partenariat | Source | Lu le |
|---|---|---|---|---|---|---|---|
| Claude | Utilisée | **Logo affiché**, sans accord écrit | Aucune règle pour la simple illustration : usage réservé à ce qu’Anthropic autorise. | Supports approuvés au préalable par Anthropic, logo non modifié. | Interdit de suggérer un lien. Relation existante : marketing@anthropic.com. | https://www.anthropic.com/legal/trademark-guidelines | 01/01/2027 |
| ChatGPT | Utilisée | **Logo affiché**, sans accord écrit | Logo seulement en lien direct avec les services d’OpenAI, et avec autorisation. Le nom en texte est permis si les faits sont exacts. | Pas de logo sans autorisation (partnercomms@openai.com), ni plus visible que le vôtre. | Utiliser les produits ne fait pas de vous un partenaire officiel. | https://openai.com/brand/ | 01/01/2027 |
| Gemini | Utilisée | Nom en texte | Éléments graphiques approuvés par Google seulement. Accès au kit sur demande. | Jamais l’élément le plus visible, ni associé à votre nom ou à vos offres. | Logo interdit pour indiquer un partenariat. Le co-marketing relève d’un accord séparé. | https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/ | 01/01/2027 |
| Mistral AI | Utilisée | **Logo affiché**, sans accord écrit | Non précisé sur la page de marque. | Non précisé sur la page de marque. Les conditions commerciales (14.4) exigent un accord écrit, un e-mail suffit, entre Mistral et ses clients. | « Partners and collaborators are welcome to use our brand » : statut de partenaire à faire confirmer par Mistral. | https://mistral.ai/brand/ | 01/01/2027 |
| Microsoft Copilot | Utilisée | Nom en texte | Licence expresse exigée pour tout logo ou icône. Le nom en texte est permis pour décrire une compatibilité. | Licence expresse exigée. | Interdit de suggérer une affiliation. Programme partenaires : règles séparées, non consultées. | https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks | 01/01/2027 |
| Dust | Utilisée | **Logo affiché**, sans accord écrit | Non précisé sur la page de marque. | Non précisé sur la page de marque. | Non précisé. Un programme partenaires existe : à demander à Dust. | https://dust.tt/home/brand-resources | 01/01/2027 |
| n8n | Utilisée | **Logo affiché**, sans accord écrit | Non précisé. La page presse demande d’employer les fichiers officiels dans les publications. | Non précisé sur les pages officielles. | Présentation à deux logos décrite, sans dire qui peut l’employer : accord à demander. | https://guidelines.n8n.design/logo | 01/01/2027 |
| Make | À étudier | Nom en texte | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | https://www.make.com | 31/12/2026 |
| Microsoft | Utilisée | **Logo affiché**, sans accord écrit | Licence expresse exigée pour tout logo ou icône. Le nom en texte est permis pour décrire une compatibilité. | Licence expresse exigée. | Interdit de suggérer une affiliation. Programme partenaires : règles séparées, non consultées. | https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks | 01/01/2027 |
| Google | Utilisée | **Logo affiché**, sans accord écrit | Éléments graphiques approuvés par Google seulement. Accès au kit sur demande. | Jamais l’élément le plus visible, ni associé à votre nom ou à vos offres. | Logo interdit pour indiquer un partenariat. Le co-marketing relève d’un accord séparé. | https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/ | 01/01/2027 |
| Microsoft 365 | Utilisée | Nom en texte | Licence expresse exigée pour tout logo ou icône. Le nom en texte est permis pour décrire une compatibilité. | Licence expresse exigée. | Interdit de suggérer une affiliation. Programme partenaires : règles séparées, non consultées. | https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks | 01/01/2027 |
| Google Workspace | Utilisée | Nom en texte | Éléments graphiques approuvés par Google seulement. Accès au kit sur demande. | Jamais l’élément le plus visible, ni associé à votre nom ou à vos offres. | Logo interdit pour indiquer un partenariat. Le co-marketing relève d’un accord séparé. | https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/ | 01/01/2027 |
| Slack | Utilisée | **Logo affiché**, sans accord écrit | Captures d’écran permises pour expliquer. Logo : licence écrite dans la plupart des cas. | Logo interdit sans licence écrite. Les consultants sont cités dans les règles. | Interdit de suggérer un parrainage ou une recommandation. | https://slack.com/terms-of-service/slack-brand | 01/01/2027 |
| Notion | Utilisée | Nom en texte | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | https://www.notion.com | 31/12/2026 |
| HubSpot | Utilisée | **Logo affiché**, sans accord écrit | Nom en texte permis, moins visible que le vôtre. Logo : accord écrit. | Logo interdit sur un site tiers sans accord écrit. | Réservé aux membres du programme partenaires, avec les badges fournis. | https://legal.hubspot.com/tm-usage-guidelines | 01/01/2027 |
| Pipedrive | À étudier | Nom en texte | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | https://www.pipedrive.com | 31/12/2026 |
| Salesforce | À étudier | **Logo affiché**, sans accord écrit | Logo produit permis seulement dans un schéma technique d’intégration. Nom en texte permis avec une formule de référence. | Interdit dans la publicité sans autorisation écrite. | Badges du programme partenaires seulement. Interdit de suggérer une affiliation. | https://www.salesforce.com/company/legal/tmcusageguidelines/ | 01/01/2027 |
| Pennylane | Utilisée | Nom en texte | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | https://www.pennylane.com/fr/conditions-generales | 31/12/2026 |
| Tiime | Utilisée | Nom en texte | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | https://www.tiime.fr | 31/12/2026 |
| Sage | À étudier | Nom en texte | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | Règle non trouvée sur le site officiel. | https://www.sage.com | 31/12/2026 |
| Osez l’IA | Dispositif public | Nom en texte | Nom en texte et lien officiel. Pas de logo sans autorisation. | Identité institutionnelle : pas d’usage commercial sans autorisation. | Aucun partenariat ni agrément à laisser entendre. | https://www.entreprises.gouv.fr/osez-lia | 31/12/2026 |
| France 2030 | Dispositif public | Nom en texte | Nom en texte et lien officiel. Pas de logo sans autorisation. | Identité institutionnelle : pas d’usage commercial sans autorisation. | Aucun partenariat ni agrément à laisser entendre. | https://www.info.gouv.fr/grand-dossier/france-2030 | 31/12/2026 |
| Bpifrance | Dispositif public | Nom en texte | Nom en texte et lien officiel. Pas de logo sans autorisation. | Identité institutionnelle : pas d’usage commercial sans autorisation. | Aucun partenariat ni agrément à laisser entendre. | https://diag.bpifrance.fr/diag-data-ia | 31/12/2026 |
| France Num | Dispositif public | Nom en texte | Nom en texte et lien officiel. Pas de logo sans autorisation. | Identité institutionnelle : pas d’usage commercial sans autorisation. | Aucun partenariat ni agrément à laisser entendre. | https://www.entreprises.gouv.fr/osez-lia | 31/12/2026 |

## Points d’attention

- **Mistral AI** : sa page de marque déconseille les fonds colorés et les cadres. La plaque claire peut être lue ainsi : à faire confirmer avec l’accord.
- **n8n** : marge demandée égale à la hauteur du symbole. Dust : 24 px au minimum pour le logo, 23 px affichés sur la plaque de 40 px, à ajuster si Dust le demande.
- **Microsoft et Google** sont des logos d’entreprise. Copilot et Gemini sont des produits : ils restent en texte.

## Fichiers (`public/marques/`, copies dans `brand/marques/`)

| Fichier | Origine | Modification |
|---|---|---|
| `claude`, `chatgpt`, `microsoft`, `google`, `hubspot`, `slack`, `salesforce` `-symbole.svg` | Fournis par Evens le 1er janvier 2027, origine à rattacher aux kits officiels | Aucune |
| `dust-symbole.svg` | Kit officiel Dust, `Dust_LogoSquare.svg` | Aucune |
| `n8n-symbole.svg` | guidelines.n8n.design, `n8n-symbol.svg` | Aucune |
| `mistral-symbole.svg` | Icône en dégradé affichée sur mistral.ai/brand, 1er janvier 2027 | Aucune |

## Réseaux et badges

- Réseaux dont AGS & Co est membre (Normandie Numérique, Hub France IA, Rouen Business & Audace, Rouen Normandie Rugby) : `ecosystem.members` dans `src/data/home.ts`, fichiers inchangés.
- Badges Claude Academy : texte et lien de vérification, sans visuel. Les règles d’Anthropic réservent ses logos aux usages approuvés.
