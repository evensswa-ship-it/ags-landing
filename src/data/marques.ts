/**
 * Registre des marques citées sur le site : technologies et dispositifs publics.
 * Les réseaux dont AGS & Co est membre restent dans `ecosystem.members` (home.ts), les badges
 * personnels dans `certifications.ts` : six familles, jamais mélangées à l’écran.
 *
 * `statut` décide de l’affichage (components/ui/BrandLogo) :
 * - `autorise` : accord écrit reçu, logo affiché partout ;
 * - `affiche` : logo affiché partout sur décision d’Evens (1er janvier 2027), sans accord écrit ;
 *   si une marque demande son retrait, passer son statut à `texte` ;
 * - `a-confirmer` : logo visible en aperçu seulement, nom en texte en production ;
 * - `texte` : le logo exige un accord écrit ou ses règles sont inconnues, nom en texte partout.
 * Sources et citations : docs/BRAND_ASSETS.md.
 */
export type MarqueCategorie = 'modeles' | 'agents' | 'travail' | 'commercial' | 'gestion' | 'dispositif'
export type MarqueStatut = 'autorise' | 'affiche' | 'a-confirmer' | 'texte'
/** `utilisee` : déjà employée par AGS & Co. `a-etudier` : envisageable selon le contexte du client. */
export type MarqueUsage = 'utilisee' | 'a-etudier' | 'institution'

/** Trois usages à distinguer : citer, vendre, ou annoncer un partenariat. */
export type MarqueConditions = { illustratif: string; commercial: string; partenariat: string }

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
  conditions: MarqueConditions
  /** Date de lecture de la source. */
  verifie: string
  /** `false` : produit cité dans les cas d’usage, regroupé sous son entreprise dans le catalogue. */
  catalogue?: false
}

const VERIFIE = '2026-12-31'
const LU = '2027-01-01'
const PAS_TROUVE = 'Règle non trouvée sur le site officiel.'
const INCONNU: MarqueConditions = { illustratif: PAS_TROUVE, commercial: PAS_TROUVE, partenariat: PAS_TROUVE }
const ETAT: MarqueConditions = {
  illustratif: 'Nom en texte et lien officiel. Pas de logo sans autorisation.',
  commercial: 'Identité institutionnelle : pas d’usage commercial sans autorisation.',
  partenariat: 'Aucun partenariat ni agrément à laisser entendre.',
}

export const marques = [
  {
    id: 'claude', nom: 'Claude', categorie: 'modeles', usage: 'utilisee', url: 'https://claude.com', statut: 'affiche', alt: 'Logo Claude',
    logo: { src: '/marques/claude-symbole.svg', width: 256, height: 257, display: 24 },
    source: 'https://www.anthropic.com/legal/trademark-guidelines',
    conditions: {
      illustratif: 'Aucune règle pour la simple illustration : usage réservé à ce qu’Anthropic autorise.',
      commercial: 'Supports approuvés au préalable par Anthropic, logo non modifié.',
      partenariat: 'Interdit de suggérer un lien. Relation existante : marketing@anthropic.com.',
    }, verifie: LU,
  },
  {
    id: 'chatgpt', nom: 'ChatGPT', categorie: 'modeles', usage: 'utilisee', url: 'https://chatgpt.com', statut: 'affiche', alt: 'Logo ChatGPT',
    logo: { src: '/marques/chatgpt-symbole.svg', width: 256, height: 260, display: 25 },
    source: 'https://openai.com/brand/',
    conditions: {
      illustratif: 'Logo seulement en lien direct avec les services d’OpenAI, et avec autorisation. Le nom en texte est permis si les faits sont exacts.',
      commercial: 'Pas de logo sans autorisation (partnercomms@openai.com), ni plus visible que le vôtre.',
      partenariat: 'Utiliser les produits ne fait pas de vous un partenaire officiel.',
    }, verifie: LU,
  },
  {
    id: 'gemini', nom: 'Gemini', categorie: 'modeles', usage: 'utilisee', url: 'https://gemini.google.com', statut: 'texte', alt: 'Gemini',
    source: 'https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/',
    conditions: {
      illustratif: 'Éléments graphiques approuvés par Google seulement. Accès au kit sur demande.',
      commercial: 'Jamais l’élément le plus visible, ni associé à votre nom ou à vos offres.',
      partenariat: 'Logo interdit pour indiquer un partenariat. Le co-marketing relève d’un accord séparé.',
    }, verifie: LU,
  },
  {
    id: 'mistral', nom: 'Mistral AI', categorie: 'modeles', usage: 'utilisee', url: 'https://mistral.ai', statut: 'affiche', alt: 'Logo Mistral AI',
    logo: { src: '/marques/mistral-symbole.svg', width: 21, height: 15, display: 20 },
    source: 'https://mistral.ai/brand/',
    conditions: {
      illustratif: 'Non précisé sur la page de marque.',
      commercial: 'Non précisé sur la page de marque. Les conditions commerciales (14.4) exigent un accord écrit, un e-mail suffit, entre Mistral et ses clients.',
      partenariat: '« Partners and collaborators are welcome to use our brand » : statut de partenaire à faire confirmer par Mistral.',
    }, verifie: LU,
  },
  {
    id: 'copilot', nom: 'Microsoft Copilot', categorie: 'modeles', usage: 'utilisee', url: 'https://copilot.microsoft.com', statut: 'texte', alt: 'Microsoft Copilot',
    source: 'https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks',
    conditions: {
      illustratif: 'Licence expresse exigée pour tout logo ou icône. Le nom en texte est permis pour décrire une compatibilité.',
      commercial: 'Licence expresse exigée.',
      partenariat: 'Interdit de suggérer une affiliation. Programme partenaires : règles séparées, non consultées.',
    }, verifie: LU,
  },
  {
    id: 'dust', nom: 'Dust', categorie: 'agents', usage: 'utilisee', url: 'https://dust.tt', statut: 'affiche', alt: 'Logo Dust',
    logo: { src: '/marques/dust-symbole.svg', width: 48, height: 48, display: 23 },
    source: 'https://dust.tt/home/brand-resources',
    conditions: {
      illustratif: 'Non précisé sur la page de marque.',
      commercial: 'Non précisé sur la page de marque.',
      partenariat: 'Non précisé. Un programme partenaires existe : à demander à Dust.',
    }, verifie: LU,
  },
  {
    id: 'n8n', nom: 'n8n', categorie: 'agents', usage: 'utilisee', url: 'https://n8n.io', statut: 'affiche', alt: 'Logo n8n',
    logo: { src: '/marques/n8n-symbole.svg', width: 75, height: 30, display: 13 },
    source: 'https://guidelines.n8n.design/logo',
    conditions: {
      illustratif: 'Non précisé. La page presse demande d’employer les fichiers officiels dans les publications.',
      commercial: 'Non précisé sur les pages officielles.',
      partenariat: 'Présentation à deux logos décrite, sans dire qui peut l’employer : accord à demander.',
    }, verifie: LU,
  },
  {
    id: 'make', nom: 'Make', categorie: 'agents', usage: 'a-etudier', url: 'https://www.make.com', statut: 'texte', alt: 'Make',
    source: 'https://www.make.com', conditions: INCONNU, verifie: VERIFIE,
  },
  {
    id: 'microsoft', nom: 'Microsoft', detail: 'Microsoft 365, Outlook, Teams, SharePoint', categorie: 'travail', usage: 'utilisee', url: 'https://www.microsoft.com', statut: 'affiche', alt: 'Logo Microsoft',
    logo: { src: '/marques/microsoft-symbole.svg', width: 256, height: 256, display: 21 },
    source: 'https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks',
    conditions: {
      illustratif: 'Licence expresse exigée pour tout logo ou icône. Le nom en texte est permis pour décrire une compatibilité.',
      commercial: 'Licence expresse exigée.',
      partenariat: 'Interdit de suggérer une affiliation. Programme partenaires : règles séparées, non consultées.',
    }, verifie: LU,
  },
  {
    id: 'google', nom: 'Google', detail: 'Workspace, Gmail, Drive, Sheets', categorie: 'travail', usage: 'utilisee', url: 'https://about.google', statut: 'affiche', alt: 'Logo Google',
    logo: { src: '/marques/google-symbole.svg', width: 256, height: 262, display: 23 },
    source: 'https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/',
    conditions: {
      illustratif: 'Éléments graphiques approuvés par Google seulement. Accès au kit sur demande.',
      commercial: 'Jamais l’élément le plus visible, ni associé à votre nom ou à vos offres.',
      partenariat: 'Logo interdit pour indiquer un partenariat. Le co-marketing relève d’un accord séparé.',
    }, verifie: LU,
  },
  {
    id: 'microsoft-365', nom: 'Microsoft 365', detail: 'Outlook, Teams, SharePoint', categorie: 'travail', usage: 'utilisee', catalogue: false, url: 'https://www.microsoft.com/microsoft-365', statut: 'texte', alt: 'Microsoft 365',
    source: 'https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks',
    conditions: {
      illustratif: 'Licence expresse exigée pour tout logo ou icône. Le nom en texte est permis pour décrire une compatibilité.',
      commercial: 'Licence expresse exigée.',
      partenariat: 'Interdit de suggérer une affiliation. Programme partenaires : règles séparées, non consultées.',
    }, verifie: LU,
  },
  {
    id: 'google-workspace', nom: 'Google Workspace', detail: 'Gmail, Drive, Sheets', categorie: 'travail', usage: 'utilisee', catalogue: false, url: 'https://workspace.google.com', statut: 'texte', alt: 'Google Workspace',
    source: 'https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/',
    conditions: {
      illustratif: 'Éléments graphiques approuvés par Google seulement. Accès au kit sur demande.',
      commercial: 'Jamais l’élément le plus visible, ni associé à votre nom ou à vos offres.',
      partenariat: 'Logo interdit pour indiquer un partenariat. Le co-marketing relève d’un accord séparé.',
    }, verifie: LU,
  },
  {
    id: 'slack', nom: 'Slack', categorie: 'travail', usage: 'utilisee', url: 'https://slack.com', statut: 'affiche', alt: 'Logo Slack',
    logo: { src: '/marques/slack-symbole.svg', width: 256, height: 256, display: 22 },
    source: 'https://slack.com/terms-of-service/slack-brand',
    conditions: {
      illustratif: 'Captures d’écran permises pour expliquer. Logo : licence écrite dans la plupart des cas.',
      commercial: 'Logo interdit sans licence écrite. Les consultants sont cités dans les règles.',
      partenariat: 'Interdit de suggérer un parrainage ou une recommandation.',
    }, verifie: LU,
  },
  {
    id: 'notion', nom: 'Notion', categorie: 'travail', usage: 'utilisee', url: 'https://www.notion.com', statut: 'texte', alt: 'Notion',
    source: 'https://www.notion.com', conditions: INCONNU, verifie: VERIFIE,
  },
  {
    id: 'hubspot', nom: 'HubSpot', categorie: 'commercial', usage: 'utilisee', url: 'https://www.hubspot.fr', statut: 'affiche', alt: 'Logo HubSpot',
    logo: { src: '/marques/hubspot-symbole.svg', width: 24, height: 24, display: 25 },
    source: 'https://legal.hubspot.com/tm-usage-guidelines',
    conditions: {
      illustratif: 'Nom en texte permis, moins visible que le vôtre. Logo : accord écrit.',
      commercial: 'Logo interdit sur un site tiers sans accord écrit.',
      partenariat: 'Réservé aux membres du programme partenaires, avec les badges fournis.',
    }, verifie: LU,
  },
  {
    id: 'pipedrive', nom: 'Pipedrive', categorie: 'commercial', usage: 'a-etudier', url: 'https://www.pipedrive.com', statut: 'texte', alt: 'Pipedrive',
    source: 'https://www.pipedrive.com', conditions: INCONNU, verifie: VERIFIE,
  },
  {
    id: 'salesforce', nom: 'Salesforce', categorie: 'commercial', usage: 'a-etudier', url: 'https://www.salesforce.com', statut: 'affiche', alt: 'Logo Salesforce',
    logo: { src: '/marques/salesforce-symbole.svg', width: 256, height: 180, display: 22 },
    source: 'https://www.salesforce.com/company/legal/tmcusageguidelines/',
    conditions: {
      illustratif: 'Logo produit permis seulement dans un schéma technique d’intégration. Nom en texte permis avec une formule de référence.',
      commercial: 'Interdit dans la publicité sans autorisation écrite.',
      partenariat: 'Badges du programme partenaires seulement. Interdit de suggérer une affiliation.',
    }, verifie: LU,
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
    source: 'https://www.entreprises.gouv.fr/osez-lia', conditions: ETAT, verifie: VERIFIE,
  },
  {
    id: 'france-2030', nom: 'France 2030', categorie: 'dispositif', usage: 'institution', url: 'https://www.info.gouv.fr/grand-dossier/france-2030', statut: 'texte', alt: 'France 2030',
    source: 'https://www.info.gouv.fr/grand-dossier/france-2030', conditions: ETAT, verifie: VERIFIE,
  },
  {
    id: 'bpifrance', nom: 'Bpifrance', categorie: 'dispositif', usage: 'institution', url: 'https://www.bpifrance.fr/catalogue-offres/diag-data-ia', statut: 'texte', alt: 'Bpifrance',
    source: 'https://www.bpifrance.fr/catalogue-offres/diag-data-ia', conditions: ETAT, verifie: VERIFIE,
  },
  {
    id: 'france-num', nom: 'France Num', categorie: 'dispositif', usage: 'institution', url: 'https://www.francenum.gouv.fr/', statut: 'texte', alt: 'France Num',
    source: 'https://www.entreprises.gouv.fr/osez-lia', conditions: ETAT, verifie: VERIFIE,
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
  text: 'Nous privilégions les outils que vous utilisez déjà lorsqu’ils répondent à votre besoin.',
  heroLabel: 'Les technologies que nous mobilisons',
  /** Huit marques au plus, toutes avec un symbole : la ligne reste homogène en aperçu comme en production. */
  hero: ['claude', 'chatgpt', 'mistral', 'microsoft', 'google', 'dust', 'n8n', 'hubspot'] satisfies MarqueId[],
  legend: 'Nous utilisons déjà ces technologies. Celles marquées « à étudier » s’envisagent selon votre contexte.',
  studyLabel: 'à étudier',
  categories: [
    { id: 'modeles', name: 'Modèles et assistants' },
    { id: 'agents', name: 'Agents et automatisation' },
    { id: 'travail', name: 'Environnement de travail' },
    { id: 'commercial', name: 'Gestion commerciale' },
    { id: 'gestion', name: 'Gestion et comptabilité' },
  ] satisfies { id: MarqueCategorie; name: string }[],
  notice: 'Ces marques appartiennent à leurs propriétaires. Les citer n’indique ni partenariat ni recommandation de leur part.',
}
