import { cta } from './site'

/**
 * Outils et démonstrateurs développés par AGS & Co. `statut` s’affiche sur chaque fiche, pour ne jamais
 * confondre un outil maison, une expérimentation et une mission client.
 * - Une fiche n’apparaît que si `visible` est vrai ET que `capture` existe (vraie capture, jamais un montage).
 * - `client` : uniquement avec l’accord écrit du client.
 * - Le Diag IA et le calculateur sont des outils du site : ne pas en faire des preuves d’intégration d’agents IA.
 */
export type RealisationStatut = 'outil' | 'demonstrateur' | 'experimentation' | 'client'

export type Realisation = {
  id: string
  nom: string
  statut: RealisationStatut
  visible: boolean
  besoin: string
  fonctionnement: string
  technologies: string
  capture?: { src: string; width: number; height: number; alt: string }
  link: { label: string; href: string }
}

export const statutLabels: Record<RealisationStatut, string> = {
  outil: 'Outil développé par AGS & Co',
  demonstrateur: 'Démonstrateur interne',
  experimentation: 'Expérimentation',
  client: 'Réalisation client',
}

const items: Realisation[] = [
  {
    id: 'diag-ia',
    nom: 'Diag IA',
    statut: 'outil',
    visible: true,
    besoin: 'Savoir où en est votre entreprise avec l’IA, avant d’investir.',
    fonctionnement: 'Onze questions, un niveau sur cinq axes et trois premières actions à lancer vous-même. 3 minutes.',
    technologies: 'Mistral AI, n8n',
    capture: { src: '/outils/diag-ia.webp', width: 1200, height: 750, alt: 'Écran d’accueil du Diag IA d’AGS & Co' },
    link: { label: 'Faire le Diag IA', href: '/diag' },
  },
  {
    id: 'calculateur',
    nom: 'Calculateur de rentabilité',
    statut: 'outil',
    visible: true,
    besoin: 'Chiffrer ce que coûte un processus manuel, temps perdu et reprises compris.',
    fonctionnement: 'Cinq réponses suffisent pour obtenir un coût annuel et la part que l’on ne voit pas. 2 minutes.',
    technologies: 'Calcul direct, sans IA',
    capture: { src: '/outils/calculateur.webp', width: 1200, height: 750, alt: 'Calculateur de rentabilité d’AGS & Co, avec ses cinq questions' },
    link: { label: 'Calculer le coût d’un processus', href: '/calculateur' },
  },
  // À compléter avec Evens : textes, technologies et vraie capture, puis `visible: true`.
  { id: 'ags-signal', nom: 'AGS Signal', statut: 'demonstrateur', visible: false, besoin: '', fonctionnement: '', technologies: '', link: cta.project },
  { id: 'agents-metiers', nom: 'Agents métiers', statut: 'demonstrateur', visible: false, besoin: '', fonctionnement: '', technologies: '', link: cta.project },
  { id: 'dust', nom: 'Démonstrateurs Dust', statut: 'demonstrateur', visible: false, besoin: '', fonctionnement: '', technologies: 'Dust', link: cta.project },
]

export const realisations = {
  title: { lead: 'Les outils développés', rest: 'par AGS & Co.' },
  text: 'Gratuits et utilisables tout de suite.',
  labels: { besoin: 'Le besoin', fonctionnement: 'Comment ça marche', technologies: 'Technologies' },
  items: items.filter((item) => item.visible && item.capture),
}
