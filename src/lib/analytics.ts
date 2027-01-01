import type { IntentEvent, SujetId } from '@/data/sujets'

/**
 * Événements GA4. Sans gtag après quelques secondes (bloqueur) : rien n’est envoyé.
 * Le consentement reste géré par Google Consent Mode : refusé, GA4 ne dépose aucun cookie.
 *
 * Intentions (clics) et conversions sont distinctes : `generate_lead` ne part qu’après
 * l’envoi réussi d’un formulaire.
 */
export type TrackEvent =
  | { name: IntentEvent; params: { from: string } }
  /** Clics dans la section Osez l’IA de l’accueil : diagnostic, dispositifs ou source officielle. */
  | { name: 'osez_ia_click'; params: { from: string; cible: 'diag' | 'dispositifs' | 'source' } }
  | { name: 'diagnostic_click'; params: { from: string } }
  | { name: 'video_open' | 'video_play' | 'video_youtube'; params: { video: string; from: string } }
  | { name: 'calculator_result'; params: { processus: string } }
  | { name: 'diag_result'; params: { src: string } }
  | { name: 'generate_lead'; params: { form: 'calculateur' | 'contact' | 'diag' | 'atelier'; sujet?: SujetId } }

/** gtag arrive juste après la première interaction : un clic immédiat attend qu’il soit prêt. */
const RETRY_MS = 500
const MAX_RETRIES = 10

export function track({ name, params }: TrackEvent, attempt = 0) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function') window.gtag('event', name, params)
  else if (attempt < MAX_RETRIES) window.setTimeout(() => track({ name, params } as TrackEvent, attempt + 1), RETRY_MS)
}
