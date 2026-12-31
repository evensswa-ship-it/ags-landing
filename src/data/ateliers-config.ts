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
