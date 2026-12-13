import { diag, type DiagAxisId, type DiagPiste } from '@/data/diag'

/**
 * Modèle du Diag IA. Cinq axes notés 0–100 (moyenne de deux questions), un score global,
 * un niveau, puis trois pistes à lancer seul. La question d'objectif ne compte pas :
 * elle départage les axes à égalité. Règle de fond : la piste « collaborateur IA »
 * n'apparaît que si les données et les processus tiennent (agentReady).
 */

export type DiagAnswers = Record<string, number>

export type DiagAxisScore = { id: DiagAxisId; name: string; long: string; score: number; reading: string }

export type DiagProfile = {
  axes: DiagAxisScore[]
  global: number
  level: { label: string; text: string }
  objectif: number
  /** Axes du plus faible au plus fort, égalités départagées par l'objectif. */
  order: DiagAxisId[]
  agentReady: boolean
}

export const AXIS_IDS: DiagAxisId[] = ['vision', 'usages', 'competences', 'donnees', 'processus']

const POINTS_MAX = 3

/** Ordre de priorité à score égal, selon ce que le dirigeant attend d'abord de l'IA. */
const PRIORITY_BY_OBJECTIF: Record<number, DiagAxisId[]> = {
  0: ['competences', 'vision', 'usages', 'donnees', 'processus'],
  1: ['usages', 'competences', 'donnees', 'vision', 'processus'],
  2: ['processus', 'donnees', 'competences', 'usages', 'vision'],
  3: ['vision', 'donnees', 'processus', 'usages', 'competences'],
}

function points(value: unknown): number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= POINTS_MAX ? value : 0
}

export function isValidAnswers(value: unknown): value is DiagAnswers {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  return diag.questions.every((q) => {
    const answer = v[q.id]
    return typeof answer === 'number' && Number.isInteger(answer) && answer >= 0 && answer <= POINTS_MAX
  })
}

function readingFor(axis: DiagAxisId, score: number): string {
  const [low, mid, high] = diag.axes[axis].reading
  return score < 34 ? low : score < 67 ? mid : high
}

export function computeProfile(answers: DiagAnswers): DiagProfile {
  const axes: DiagAxisScore[] = AXIS_IDS.map((id) => {
    const questions = diag.questions.filter((q) => q.axis === id)
    const total = questions.reduce((sum, q) => sum + points(answers[q.id]), 0)
    const score = Math.round((total / (questions.length * POINTS_MAX)) * 100)
    return { id, name: diag.axes[id].name, long: diag.axes[id].long, score, reading: readingFor(id, score) }
  })

  const global = Math.round(axes.reduce((sum, a) => sum + a.score, 0) / axes.length)
  const level = diag.levels.find((l) => global <= l.max) ?? diag.levels[diag.levels.length - 1]
  const objectif = points(answers.objectif)
  const priority = PRIORITY_BY_OBJECTIF[objectif]
  const scoreOf = (id: DiagAxisId) => axes.find((a) => a.id === id)?.score ?? 0

  const order = [...AXIS_IDS].sort((a, b) => scoreOf(a) - scoreOf(b) || priority.indexOf(a) - priority.indexOf(b))
  const agentReady = scoreOf('donnees') >= 67 && scoreOf('processus') >= 50

  return { axes, global, level: { label: level.label, text: level.text }, objectif, order, agentReady }
}

function pisteFor(axis: DiagAxisId, score: number): DiagPiste | undefined {
  const forAxis = diag.pistes.filter((p) => p.axis === axis)
  return score < 50 ? forAxis[0] : forAxis[1]
}

/**
 * Trois pistes : les axes les plus faibles d'abord. Données faibles → une piste données
 * est toujours présente. Données et processus prêts → la troisième piste devient
 * « premier travail confié à un collaborateur IA ».
 */
export function selectPistes(profile: DiagProfile): DiagPiste[] {
  const scoreOf = (id: DiagAxisId) => profile.axes.find((a) => a.id === id)?.score ?? 0
  let axes = profile.order.slice(0, 3)

  if (scoreOf('donnees') < 50 && !axes.includes('donnees')) axes = [...axes.slice(0, 2), 'donnees']

  const pistes = axes.flatMap((id) => {
    const piste = pisteFor(id, scoreOf(id))
    return piste ? [piste] : []
  })

  if (profile.agentReady) {
    const agent = diag.pistes.find((p) => p.axis === 'agent')
    if (agent) return [...pistes.slice(0, 2), agent]
  }
  return pistes
}

/** Synthèse de repli, quand l'IA n'est pas disponible. Même contrat que la route API. */
export function fallbackSynthese(profile: DiagProfile, pistes: DiagPiste[]): string {
  const weakest = profile.axes.find((a) => a.id === profile.order[0])
  const strongest = profile.axes.find((a) => a.id === profile.order[profile.order.length - 1])
  const donnees = profile.axes.find((a) => a.id === 'donnees')

  return [
    `Votre entreprise se situe au niveau « ${profile.level.label} » (${profile.global}/100). ${profile.level.text}`,
    strongest && weakest && strongest.score > weakest.score
      ? `Votre point d’appui : ${strongest.long.toLowerCase()}. Votre marge de progression : ${weakest.long.toLowerCase()}.`
      : '',
    donnees && donnees.score < 50
      ? 'Avant tout collaborateur IA, vos données doivent tenir : c’est le chantier qui rendra les suivants utiles.'
      : '',
    pistes[0]
      ? `Commencez par « ${pistes[0].title.charAt(0).toLowerCase()}${pistes[0].title.slice(1)} » (temps à prévoir : ${pistes[0].effort.toLowerCase()}).`
      : '',
  ]
    .filter(Boolean)
    .join(' ')
}
