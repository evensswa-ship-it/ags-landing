# Marques et logos

Registre : `src/data/marques.ts`. Affichage : `components/ui/BrandLogo`. Relevé du 31 décembre 2026.

## Statuts

- **Logo** : usage permis, affiché partout.
- **Logo à confirmer** : visible en aperçu Vercel seulement (ou en local avec `BRAND_PREVIEW=1`). En production, le nom s’affiche en texte.
- **Nom en texte** : le logo exige un accord écrit, ou ses règles n’ont pas été trouvées.

Pour activer un logo après accord : enregistrer la preuve de l’accord, puis passer `statut` à `autorise`.
**Ne jamais promouvoir un aperçu Vercel en production** : il contient les logos à confirmer. Toujours reconstruire depuis `main`.

## Relevé

| Marque | Usage | Affichage | Conditions | Source |
|---|---|---|---|---|
| Claude | Utilisée | Nom en texte | Logo réservé aux supports approuvés au préalable par Anthropic. | https://www.anthropic.com/legal/trademark-guidelines |
| ChatGPT | Utilisée | Nom en texte | Logo soumis à autorisation ; ne pas suggérer de partenariat. | https://openai.com/brand/ |
| Gemini | Utilisée | Nom en texte | Demande préalable à Google ; ne pas employer le logo pour indiquer un partenariat. | https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/ |
| Mistral AI | Utilisée | Nom en texte | Usage par un cabinet de conseil non précisé, kit non téléchargeable automatiquement : à récupérer et à faire confirmer. Ni déformation, ni recoloration, ni cadre. | https://mistral.ai/fr/brand/ |
| Microsoft Copilot | Utilisée | Nom en texte | Logos et icônes soumis à licence ; le nom seul est permis. | https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks |
| Dust | Utilisée | **Logo à confirmer** | Kit officiel public. Usage par un cabinet de conseil non précisé : accord à demander. Hauteur minimale 24 px, ni rotation, ni recoloration. | https://dust.tt/home/brand-resources |
| n8n | Utilisée | **Logo à confirmer** | Kit officiel public. Usage par un cabinet de conseil non précisé : accord à demander. Marge égale à la hauteur du symbole. | https://guidelines.n8n.design/logo |
| Make | À étudier | Nom en texte | Règles d’usage du logo non trouvées sur le site officiel : nom en texte. | https://www.make.com |
| Microsoft 365 | Utilisée | Nom en texte | Logos et icônes soumis à licence ; le nom seul est permis. | https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks |
| Google Workspace | Utilisée | Nom en texte | Demande préalable à Google ; ne pas employer le logo pour indiquer un partenariat. | https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/ |
| Slack | Utilisée | Nom en texte | Logo soumis à licence écrite. | https://slack.com/terms-of-service/slack-brand |
| Notion | Utilisée | Nom en texte | Règles d’usage du logo non trouvées sur le site officiel : nom en texte. | https://www.notion.com |
| HubSpot | Utilisée | Nom en texte | Logo interdit sur un site tiers sans accord écrit ; citation du nom permise. | https://legal.hubspot.com/tm-usage-guidelines |
| Pipedrive | À étudier | Nom en texte | Règles d’usage du logo non trouvées sur le site officiel : nom en texte. | https://www.pipedrive.com |
| Salesforce | À étudier | Nom en texte | La plupart des usages exigent une autorisation écrite. | https://www.salesforce.com/company/legal/tmcusageguidelines/ |
| Pennylane | Utilisée | Nom en texte | Règles d’usage du logo non trouvées sur le site officiel : nom en texte. | https://www.pennylane.com/fr/conditions-generales |
| Tiime | Utilisée | Nom en texte | Règles d’usage du logo non trouvées sur le site officiel : nom en texte. | https://www.tiime.fr |
| Sage | À étudier | Nom en texte | Règles d’usage du logo non trouvées sur le site officiel : nom en texte. | https://www.sage.com |
| Osez l’IA | Dispositif public | Nom en texte | Identité de l’État : pas de logo sans autorisation. | https://www.entreprises.gouv.fr/osez-lia |
| France 2030 | Dispositif public | Nom en texte | Identité de l’État : pas de logo sans autorisation. | https://www.info.gouv.fr/grand-dossier/france-2030 |
| Bpifrance | Dispositif public | Nom en texte | Logo institutionnel : pas d’usage sans autorisation. | https://diag.bpifrance.fr/diag-data-ia |
| France Num | Dispositif public | Nom en texte | Identité de l’État : pas de logo sans autorisation. | https://www.entreprises.gouv.fr/osez-lia |

## Fichiers

| Fichier | Origine | Modification |
|---|---|---|
| `public/marques/dust.svg` | Kit officiel Dust, `SVG/Dust_Logo.svg` | Aucune |
| `public/marques/n8n.svg` | guidelines.n8n.design, `n8n-logo-white-accent.svg` | Aucune |

Copies d’origine dans `brand/marques/`. Le kit de Mistral AI n’a pas pu être téléchargé automatiquement (refus du serveur) : à récupérer à la main sur mistral.ai/fr/brand.

## Réseaux et badges

- Réseaux dont AGS & Co est membre (Normandie Numérique, Hub France IA, Rouen Business & Audace, Rouen Normandie Rugby) : `ecosystem.members` dans `src/data/home.ts`, fichiers inchangés.
- Badges Claude Academy : texte et lien de vérification, sans visuel. Les règles d’Anthropic réservent ses logos aux usages approuvés.
