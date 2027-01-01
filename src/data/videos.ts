import type { PhotoData } from '@/components/visuals/Photo'

/**
 * Vidéos choisies une par une par Evens : rien n’est importé de la chaîne YouTube.
 * Une vidéo n’apparaît que si `published` est vrai. `featured` : celle de l’accueil (une seule).
 * Ajouter une vidéo : docs/VIDEOS.md.
 */
export const videoCategories = {
  decouvrir: 'Découvrir l’IA',
  usages: 'Usages métiers',
  agents: 'Agents IA',
  strategie: 'Stratégie et transformation',
  demonstrations: 'Démonstrations',
  veille: 'Veille et actualités',
} as const

export type Video = {
  /** Identifiant YouTube : les 11 caractères après « v= » ou « youtu.be/ ». */
  id: string
  url: string
  /** Titre exact de la vidéo sur YouTube. */
  title: string
  description: string
  /** AAAA-MM-JJ. */
  date: string
  /** « 4:32 », ou rien si elle n’est pas connue. */
  duration?: string
  category: keyof typeof videoCategories
  /** Vraie miniature, enregistrée dans public/videos/ : aucun appel à YouTube avant la lecture. */
  thumbnail: Pick<PhotoData, 'src' | 'width' | 'height'>
  featured: boolean
  order: number
  published: boolean
}

// En attente du lien de la vidéo retenue par Evens.
const all: Video[] = []

/** En dessous, la rubrique de /ressources reste masquée : pas de grille presque vide. */
const MIN_GRID = 3

const published = all.filter((video) => video.published).sort((a, b) => a.order - b.order)

export const findVideo = (id: string) => published.find((video) => video.id === id)
export const featuredVideo = published.find((video) => video.featured)
export const videoGrid = published.length >= MIN_GRID ? published : []
/** Catégories réellement utilisées, dans l’ordre du registre. */
export const videoGroups = (Object.keys(videoCategories) as Video['category'][])
  .map((id) => ({ id, label: videoCategories[id], items: videoGrid.filter((video) => video.category === id) }))
  .filter((group) => group.items.length > 0)

export const videoTexts = {
  home: {
    title: { lead: 'L’IA,', rest: 'parlons-en.' },
    text: 'En quelques minutes, Evens décrypte les usages de l’IA et leurs implications pour les dirigeants et leurs équipes.',
    all: { label: 'Voir les autres vidéos', href: '/ressources#videos' },
  },
  grid: { lead: 'Les vidéos', rest: 'd’AGS & Co.' },
  play: 'Lire la vidéo',
  notice: 'La lecture se fait sur YouTube (Google), qui peut déposer des cookies sur votre appareil.',
  accept: 'Accepter et lire',
  youtube: 'Voir sur YouTube',
}
