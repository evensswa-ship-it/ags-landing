import type { PhotoData } from '@/components/visuals/Photo'

/**
 * Réglages commerciaux de l’atelier dirigeants : prix, durée, sessions.
 * Une session n’est ajoutée que lorsque la date et le lieu sont réellement fixés.
 * Liste vide : la page propose d’être informé de la prochaine session.
 */
export type WorkshopSession = {
  /** Date ISO, par exemple 2027-02-11. */
  date: string
  time: string
  place: string
}

export const workshopPricing = { amount: 500, label: '500 € HT', unit: 'par participant', duration: 'Une demi-journée' }

export const workshopSessions: WorkshopSession[] = []

/**
 * Photo de la section Ateliers, sur l’accueil et sur /ateliers-ia. `null` : la section s’affiche sans emplacement vide.
 * Seulement une vraie photo d’atelier ou de travail, avec l’accord des personnes visibles. Mode d’emploi : docs/PHOTOS.md.
 */
export const workshopPhoto: PhotoData | null = null
