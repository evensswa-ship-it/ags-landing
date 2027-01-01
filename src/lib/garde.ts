/**
 * Protection des routes qui envoient un e-mail ou appellent un service payant : origine, taille, fréquence.
 * Le compteur vit en mémoire, par instance Vercel : il freine les abus ordinaires, il ne remplace pas
 * une règle du pare-feu Vercel contre une attaque répartie.
 */
const MAX_BODY = 20_000
const MAX_KEYS = 5_000
const hits = new Map<string, number[]>()

/** Vrai si `key` dépasse `max` appels sur la fenêtre. */
export function tooMany(key: string, max: number, windowMs: number): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max) return true
  // Réinsérée en fin de Map : les clés les plus anciennes partent en premier.
  hits.delete(key)
  hits.set(key, [...recent, now])
  if (hits.size > MAX_KEYS) hits.delete(hits.keys().next().value as string)
  return false
}

/** Adresse du visiteur. Vercel écrit lui-même cet en-tête : le visiteur ne peut pas le falsifier. */
function clientIp(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'inconnue'
}

/** Un navigateur envoie toujours Origin sur un POST. Absent ou « null » (cadre isolé) : on laisse passer. */
function foreignOrigin(request: Request): boolean {
  const origin = request.headers.get('origin')
  if (!origin || origin === 'null') return false
  try {
    return new URL(origin).host !== request.headers.get('host')
  } catch {
    return true
  }
}

type Guarded = { body: Record<string, unknown>; refused?: undefined } | { body?: undefined; refused: Response }

const refuse = (status: number): Guarded => ({ refused: Response.json({ ok: false }, { status }) })

/** Lit le corps JSON après contrôle, ou renvoie la réponse de refus. */
export async function readGuarded(request: Request, limit: { name: string; max: number; windowMs: number }): Promise<Guarded> {
  if (foreignOrigin(request)) return refuse(403)
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return refuse(413)
  if (tooMany(`${limit.name}:${clientIp(request)}`, limit.max, limit.windowMs)) return refuse(429)
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY) return refuse(413)
    const body: unknown = JSON.parse(raw)
    if (typeof body !== 'object' || body === null || Array.isArray(body)) return refuse(400)
    return { body: body as Record<string, unknown> }
  } catch {
    return refuse(400)
  }
}
