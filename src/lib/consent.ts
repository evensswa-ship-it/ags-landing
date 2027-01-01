/** Derniers choix du visiteur dans le bandeau Axeptio, par service. Vide tant qu’il n’a pas répondu. */
let choices: Record<string, boolean> = {}

export function setConsent(next: Record<string, boolean>) {
  choices = next
}

export function hasConsent(vendor: string): boolean {
  return choices[vendor] === true
}
