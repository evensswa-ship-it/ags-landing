import { createHmac, timingSafeEqual } from 'node:crypto'

/**
 * Signe la synthèse renvoyée par /api/diag. Au moment de l'envoi du rapport,
 * /api/diag/lead n'accepte que la synthèse signée par le serveur : personne ne peut
 * faire envoyer par email, au nom d'AGS & Co, un texte écrit par un tiers.
 */
function key(): string {
  return process.env.DIAG_SIGNING_SECRET || process.env.MISTRAL_API_KEY || ''
}

export function signSynthese(synthese: string): string {
  const k = key()
  return k ? createHmac('sha256', k).update(synthese).digest('hex') : ''
}

export function isSignedSynthese(synthese: unknown, sig: unknown): synthese is string {
  if (typeof synthese !== 'string' || typeof sig !== 'string' || !synthese || !key()) return false
  const expected = Buffer.from(signSynthese(synthese), 'hex')
  const given = Buffer.from(sig, 'hex')
  return given.length === expected.length && timingSafeEqual(given, expected)
}
