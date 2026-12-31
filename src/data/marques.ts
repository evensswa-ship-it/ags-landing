/**
 * Registre des marques citées sur le site : technologies et dispositifs publics.
 * Les réseaux dont AGS & Co est membre restent dans `ecosystem.members` (home.ts), les badges
 * personnels dans `certifications.ts` : six familles, jamais mélangées à l’écran.
 *
 * `statut` décide de l’affichage (components/ui/BrandLogo) :
 * - `autorise` : logo affiché partout ;
 * - `a-confirmer` : logo visible en aperçu seulement, nom en texte en production ;
 * - `texte` : le logo exige un accord écrit ou ses règles sont inconnues, nom en texte partout.
 * Sources et citations : docs/BRAND_ASSETS.md.
 */
export type MarqueCategorie = 'modeles' | 'agents' | 'travail' | 'commercial' | 'gestion' | 'dispositif'
export type MarqueStatut = 'autorise' | 'a-confirmer' | 'texte'
/** `utilisee` : déjà employée par AGS & Co. `a-etudier` : envisageable selon le contexte du client. */
export type MarqueUsage = 'utilisee' | 'a-etudier' | 'institution'

export type Marque = {
  id: string
  nom: string
  /** Précision affichée à côté du nom. */
  detail?: string
  categorie: MarqueCategorie
  usage: MarqueUsage
  url: string
  statut: MarqueStatut
  /** Fichier officiel, jamais modifié. `display` : hauteur affichée en px. */
  logo?: { src: string; width: number; height: number; display: number }
  alt: string
  source: string
  conditions: string
  verifie: string
}

const VERIFIE = '2026-12-31'
const INCONNU = 'Règles d’usage du logo non trouvées sur le site officiel : nom en texte.'

export const marques = [
  {
    id: 'claude', nom: 'Claude', categorie: 'modeles', usage: 'utilisee', url: 'https://claude.com', statut: 'texte', alt: 'Claude',
    source: 'https://www.anthropic.com/legal/trademark-guidelines',
    conditions: 'Logo réservé aux supports approuvés au préalable par Anthropic.', verifie: VERIFIE,
  },
  {
    id: 'chatgpt', nom: 'ChatGPT', categorie: 'modeles', usage: 'utilisee', url: 'https://chatgpt.com', statut: 'texte', alt: 'ChatGPT',
    source: 'https://openai.com/brand/',
    conditions: 'Logo soumis à autorisation ; ne pas suggérer de partenariat.', verifie: VERIFIE,
  },
  {
    id: 'gemini', nom: 'Gemini', categorie: 'modeles', usage: 'utilisee', url: 'https://gemini.google.com', statut: 'texte', alt: 'Gemini',
    source: 'https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/',
    conditions: 'Demande préalable à Google ; ne pas employer le logo pour indiquer un partenariat.', verifie: VERIFIE,
  },
  {
    id: 'mistral', nom: 'Mistral AI', categorie: 'modeles', usage: 'utilisee', url: 'https://mistral.ai', statut: 'texte', alt: 'Mistral AI',
    source: 'https://mistral.ai/fr/brand/',
    conditions: 'Usage par un cabinet de conseil non précisé, kit non téléchargeable automatiquement : à récupérer et à faire confirmer. Ni déformation, ni recoloration, ni cadre.', verifie: VERIFIE,
  },
  {
    id: 'copilot', nom: 'Microsoft Copilot', categorie: 'modeles', usage: 'utilisee', url: 'https://copilot.microsoft.com', statut: 'texte', alt: 'Microsoft Copilot',
    source: 'https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks',
    conditions: 'Logos et icônes soumis à licence ; le nom seul est permis.', verifie: VERIFIE,
  },
  {
    id: 'dust', nom: 'Dust', categorie: 'agents', usage: 'utilisee', url: 'https://dust.tt', statut: 'a-confirmer', alt: 'Dust',
    logo: { src: '/marques/dust.svg', width: 96, height: 24, display: 24 },
    source: 'https://dust.tt/home/brand-resources',
    conditions: 'Kit officiel public. Usage par un cabinet de conseil non précisé : accord à demander. Hauteur minimale 24 px, ni rotation, ni recoloration.', verifie: VERIFIE,
  },
  {
    id: 'n8n', nom: 'n8n', categorie: 'agents', usage: 'utilisee', url: 'https://n8n.io', statut: 'a-confirmer', alt: 'n8n',
    logo: { src: '/marques/n8n.svg', width: 480, height: 96, display: 20 },
    source: 'https://guidelines.n8n.design/logo',
    conditions: 'Kit officiel public. Usage par un cabinet de conseil non précisé : accord à demander. Marge égale à la hauteur du symbole.', verifie: VERIFIE,
  },
  {
    id: 'make', nom: 'Make', categorie: 'agents', usage: 'a-etudier', url: 'https://www.make.com', statut: 'texte', alt: 'Make',
    source: 'https://www.make.com', conditions: INCONNU, verifie: VERIFIE,
  },
  {
    id: 'microsoft-365', nom: 'Microsoft 365', detail: 'Outlook, Teams, SharePoint', categorie: 'travail', usage: 'utilisee', url: 'https://www.microsoft.com/microsoft-365', statut: 'texte', alt: 'Microsoft 365',
    source: 'https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks',
    conditions: 'Logos et icônes soumis à licence ; le nom seul est permis.', verifie: VERIFIE,
  },
  {
    id: 'google-workspace', nom: 'Google Workspace', detail: 'Gmail, Drive, Sheets', categorie: 'travail', usage: 'utilisee', url: 'https://workspace.google.com', statut: 'texte', alt: 'Google Workspace',
    source: 'https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/',
    conditions: 'Demande préalable à Google ; ne pas employer le logo pour indiquer un partenariat.', verifie: VERIFIE,
  },
  {
    id: 'slack', nom: 'Slack', categorie: 'travail', usage: 'utilisee', url: 'https://slack.com', statut: 'texte', alt: 'Slack',
    source: 'https://slack.com/terms-of-service/slack-brand',
    conditions: 'Logo soumis à licence écrite.', verifie: VERIFIE,
  },
  {
    id: 'notion', nom: 'Notion', categorie: 'travail', usage: 'utilisee', url: 'https://www.notion.com', statut: 'texte', alt: 'Notion',
    source: 'https://www.notion.com', conditions: INCONNU, verifie: VERIFIE,
  },
  {
    id: 'hubspot', nom: 'HubSpot', categorie: 'commercial', usage: 'utilisee', url: 'https://www.hubspot.fr', statut: 'texte', alt: 'HubSpot',
    source: 'https://legal.hubspot.com/tm-usage-guidelines',
    conditions: 'Logo interdit sur un site tiers sans accord écrit ; citation du nom permise.', verifie: VERIFIE,
  },
  {
    id: 'pipedrive', nom: 'Pipedrive', categorie: 'commercial', usage: 'a-etudier', url: 'https://www.pipedrive.com', statut: 'texte', alt: 'Pipedrive',
    source: 'https://www.pipedrive.com', conditions: INCONNU, verifie: VERIFIE,
  },
  {
    id: 'salesforce', nom: 'Salesforce', categorie: 'commercial', usage: 'a-etudier', url: 'https://www.salesforce.com', statut: 'texte', alt: 'Salesforce',
    source: 'https://www.salesforce.com/company/legal/tmcusageguidelines/',
    conditions: 'La plupart des usages exigent une autorisation écrite.', verifie: VERIFIE,
  },
  {
    id: 'pennylane', nom: 'Pennylane', categorie: 'gestion', usage: 'utilisee', url: 'https://www.pennylane.com', statut: 'texte', alt: 'Pennylane',
    source: 'https://www.pennylane.com/fr/conditions-generales', conditions: INCONNU, verifie: VERIFIE,
  },
  {
    id: 'tiime', nom: 'Tiime', categorie: 'gestion', usage: 'utilisee', url: 'https://www.tiime.fr', statut: 'texte', alt: 'Tiime',
    source: 'https://www.tiime.fr', conditions: INCONNU, verifie: VERIFIE,
  },
  {
    id: 'sage', nom: 'Sage', categorie: 'gestion', usage: 'a-etudier', url: 'https://www.sage.com/fr-fr/', statut: 'texte', alt: 'Sage',
    source: 'https://www.sage.com', conditions: INCONNU, verifie: VERIFIE,
  },
  {
    id: 'osez-ia', nom: 'Osez l’IA', categorie: 'dispositif', usage: 'institution', url: 'https://www.entreprises.gouv.fr/osez-lia', statut: 'texte', alt: 'Osez l’IA',
    source: 'https://www.entreprises.gouv.fr/osez-lia', conditions: 'Identité de l’État : pas de logo sans autorisation.', verifie: VERIFIE,
  },
  {
    id: 'france-2030', nom: 'France 2030', categorie: 'dispositif', usage: 'institution', url: 'https://www.info.gouv.fr/grand-dossier/france-2030', statut: 'texte', alt: 'France 2030',
    source: 'https://www.info.gouv.fr/grand-dossier/france-2030', conditions: 'Identité de l’État : pas de logo sans autorisation.', verifie: VERIFIE,
  },
  {
    id: 'bpifrance', nom: 'Bpifrance', categorie: 'dispositif', usage: 'institution', url: 'https://diag.bpifrance.fr/diag-data-ia', statut: 'texte', alt: 'Bpifrance',
    source: 'https://diag.bpifrance.fr/diag-data-ia', conditions: 'Logo institutionnel : pas d’usage sans autorisation.', verifie: VERIFIE,
  },
  {
    id: 'france-num', nom: 'France Num', categorie: 'dispositif', usage: 'institution', url: 'https://www.francenum.gouv.fr/', statut: 'texte', alt: 'France Num',
    source: 'https://www.entreprises.gouv.fr/osez-lia', conditions: 'Identité de l’État : pas de logo sans autorisation.', verifie: VERIFIE,
  },
] as const satisfies readonly Marque[]

export type MarqueId = (typeof marques)[number]['id']

export function getMarque(id: MarqueId): Marque {
  const found: Marque | undefined = marques.find((marque) => marque.id === id)
  if (!found) throw new Error(`Marque introuvable : ${id}`)
  return found
}

export const technologies = {
  title: { lead: 'L’IA dans les outils', rest: 'que vous utilisez déjà.' },
  text: 'Nous ne vendons aucun de ces outils. Nous choisissons avec vous celui qui convient, et souvent celui que vous payez déjà.',
  heroLabel: 'Nous travaillons notamment avec',
  hero: ['claude', 'mistral', 'chatgpt', 'copilot', 'dust', 'n8n', 'google-workspace', 'hubspot'] satisfies MarqueId[],
  labels: { utilisee: 'Déjà utilisés par AGS & Co', 'a-etudier': 'À étudier selon votre contexte' },
  categories: [
    { id: 'modeles', name: 'Modèles et assistants' },
    { id: 'agents', name: 'Agents et automatisation' },
    { id: 'travail', name: 'Environnement de travail' },
    { id: 'commercial', name: 'Gestion commerciale' },
    { id: 'gestion', name: 'Gestion et comptabilité' },
  ] satisfies { id: MarqueCategorie; name: string }[],
  notice: 'Ces marques appartiennent à leurs propriétaires. Les citer n’indique ni partenariat ni recommandation de leur part.',
}
