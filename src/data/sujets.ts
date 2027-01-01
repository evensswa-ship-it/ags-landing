/**
 * Sujets du formulaire de contact : source unique.
 * `/contact?sujet=<id>` préremplit le formulaire ; `event` est l’intention mesurée au clic (GA4).
 */
export type SujetId =
  | 'projet'
  | 'conseil'
  | 'integration'
  | 'courtage'
  | 'direction-ia'
  | 'atelier'
  | 'atelier-entreprise'
  | 'atelier-reseau'
  | 'dispositifs'
  | 'partenariat'

export type IntentEvent =
  | 'project_click'
  | 'workshop_interest'
  | 'workshop_company'
  | 'workshop_network'
  | 'funding_interest'
  | 'fractional_ai_direction'
  | 'partner_interest'

export type Sujet = { id: SujetId; label: string; event: IntentEvent; message: string }

export const sujets: Sujet[] = [
  { id: 'projet', label: 'Présenter mon projet', event: 'project_click', message: 'Votre projet, ou ce qui prend du temps aujourd’hui' },
  { id: 'conseil', label: 'Conseil et stratégie IA', event: 'project_click', message: 'Ce que vous souhaitez clarifier ou décider' },
  { id: 'integration', label: 'Intégration et automatisation', event: 'project_click', message: 'Le processus concerné et les outils que vous utilisez' },
  { id: 'courtage', label: 'Projet pour un cabinet de courtage ou de CGP', event: 'project_click', message: 'Votre cabinet, vos logiciels et le travail qui vous prend le plus de temps' },
  { id: 'direction-ia', label: 'Direction IA externalisée', event: 'fractional_ai_direction', message: 'Vos projets IA en cours et ce que vous aimeriez piloter' },
  { id: 'atelier', label: 'Participer à un atelier', event: 'workshop_interest', message: 'Votre activité et ce que vous attendez de l’atelier' },
  { id: 'atelier-entreprise', label: 'Organiser un atelier dans mon entreprise', event: 'workshop_company', message: 'Les équipes concernées, leur nombre et vos attentes' },
  { id: 'atelier-reseau', label: 'Organiser un atelier pour mon réseau professionnel', event: 'workshop_network', message: 'Votre réseau, le profil des participants et le format envisagé' },
  { id: 'dispositifs', label: 'Dispositifs et financements', event: 'funding_interest', message: 'Votre projet, la taille de votre entreprise et votre calendrier' },
  { id: 'partenariat', label: 'Échanger sur un partenariat', event: 'partner_interest', message: 'Votre activité et ce que nous pourrions faire ensemble' },
]

export function contactHref(id: SujetId) {
  return id === 'projet' ? '/contact' : `/contact?sujet=${id}`
}

export function findSujet(id: string | null): Sujet {
  return sujets.find((sujet) => sujet.id === id) ?? sujets[0]
}
