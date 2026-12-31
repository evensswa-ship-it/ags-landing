/**
 * Provenance de la visite (UTM, site référent, page d’arrivée), jointe aux formulaires envoyés.
 * Gardée en mémoire : rien n’est écrit sur l’appareil. Elle n’est conservée dans sessionStorage
 * qu’après l’accord du visiteur pour la mesure d’audience, et effacée s’il le retire.
 */
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const
const STORAGE_KEY = 'ags-acquisition'
const MAX_LENGTH = 100

type Acquisition = Record<string, string>

let memory: Acquisition | null = null

function read(): Acquisition {
  const data: Acquisition = {}
  const params = new URLSearchParams(window.location.search)
  for (const key of UTM_KEYS) {
    const value = params.get(key)
    if (value) data[key] = value.slice(0, MAX_LENGTH)
  }
  try {
    const referrer = document.referrer ? new URL(document.referrer).hostname : ''
    if (referrer && referrer !== window.location.hostname) data.referent = referrer.slice(0, MAX_LENGTH)
  } catch {
    // Référent illisible : on s’en passe.
  }
  data.pageArrivee = window.location.pathname
  return data
}

function hasSource(data: Acquisition) {
  return Object.keys(data).some((key) => key !== 'pageArrivee')
}

/** À appeler une fois au chargement du site. */
export function captureAcquisition() {
  memory ??= read()
}

export function persistAcquisition(allowed: boolean) {
  captureAcquisition()
  try {
    if (!allowed) {
      window.sessionStorage.removeItem(STORAGE_KEY)
      return
    }
    // Page rechargée sans UTM : on reprend la provenance déjà enregistrée pendant cette visite.
    const stored = window.sessionStorage.getItem(STORAGE_KEY)
    if (stored && memory && !hasSource(memory)) memory = JSON.parse(stored) as Acquisition
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(memory))
  } catch {
    // Stockage indisponible (navigation privée) : la mémoire suffit.
  }
}

export function acquisitionFields(): Acquisition {
  return memory ?? {}
}
