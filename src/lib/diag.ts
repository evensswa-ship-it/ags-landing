import { casUsage } from '@/data/cas-usage'
import { diag, diagOpportunities } from '@/data/diag'

/**
 * Modèle de scoring du Diag IA. Cinq fonctions notées 0–100 d'après la question
 * qui les concerne ; la question « données » ne compte pas dans la maturité,
 * elle qualifie le socle. Les opportunités reprennent les cas d'usage du site
 * (source unique du wording) pour les deux fonctions les moins mûres.
 */

export type DiagFunctionId = 'commercial' | 'service-client' | 'admin-finance' | 'operations' | 'direction'

export type DiagAnswers = {
  functions: Record<DiagFunctionId, number>
  donnees: number
}

export type DiagFunctionScore = { id: DiagFunctionId; name: string; score: number }

export type DiagProfile = {
  functions: DiagFunctionScore[]
  global: number
  level: { label: string; text: string }
  readiness: number
  weakest: [DiagFunctionId, DiagFunctionId]
}

const FUNCTION_IDS: DiagFunctionId[] = ['commercial', 'service-client', 'admin-finance', 'operations', 'direction']

const POINTS_MAX = 3

export function clampPoints(value: unknown): number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= POINTS_MAX ? value : 0
}

export function isValidAnswers(value: unknown): value is DiagAnswers {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  if (typeof v.functions !== 'object' || v.functions === null) return false
  const f = v.functions as Record<string, unknown>
  return FUNCTION_IDS.every((id) => typeof f[id] === 'number') && typeof v.donnees === 'number'
}

export function computeProfile(answers: DiagAnswers): DiagProfile {
  const functions: DiagFunctionScore[] = FUNCTION_IDS.map((id) => {
    const question = diag.questions.find((q) => q.id === id)
    return {
      id,
      name: question?.fn ?? id,
      score: Math.round((clampPoints(answers.functions[id]) / POINTS_MAX) * 100),
    }
  })

  const global = Math.round(functions.reduce((sum, f) => sum + f.score, 0) / functions.length)
  const readiness = clampPoints(answers.donnees)
  const level = diag.score.levels.find((l) => global <= l.max) ?? diag.score.levels[diag.score.levels.length - 1]

  const weakest = [...functions]
    .sort((a, b) => a.score - b.score || FUNCTION_IDS.indexOf(a.id) - FUNCTION_IDS.indexOf(b.id))
    .slice(0, 2)
    .map((f) => f.id) as [DiagFunctionId, DiagFunctionId]

  return { functions, global, level, readiness, weakest }
}

export type DiagOpportunity = {
  fn: string
  title: string
  agent: string
  human: string
  metric: string
  functionId: DiagFunctionId
}

/** Deux cas d'usage pour la fonction la moins mûre, un pour la deuxième. */
export function selectOpportunities(profile: DiagProfile): DiagOpportunity[] {
  const picks: { functionId: DiagFunctionId; caseIndex: number }[] = [
    { functionId: profile.weakest[0], caseIndex: diagOpportunities[profile.weakest[0]][0] },
    { functionId: profile.weakest[0], caseIndex: diagOpportunities[profile.weakest[0]][1] },
    { functionId: profile.weakest[1], caseIndex: diagOpportunities[profile.weakest[1]][0] },
  ]

  return picks.flatMap(({ functionId, caseIndex }) => {
    const group = casUsage.groups.find((g) => g.name === (diag.questions.find((q) => q.id === functionId)?.fn ?? ''))
    const useCase = group?.cases[caseIndex]
    if (!useCase) return []
    return [
      {
        fn: group?.name ?? '',
        title: useCase.title,
        agent: useCase.agent,
        human: useCase.human,
        metric: useCase.metric,
        functionId,
      },
    ]
  })
}

/**
 * Gain estimé à partir du creusage : minutes hebdomadaires × 4,33 semaines,
 * 40 % récupérables — mêmes hypothèses prudentes que le calculateur.
 */
export function estimateGain(
  followupId: DiagFunctionId,
  volume: number,
  minutes: number | null,
): { hoursMonth: number; recoverableMonth: number } {
  const config = diag.followups[followupId]
  const minutesPerItem = config.minutes === null ? 1 : minutes || 0
  if (!Number.isFinite(volume) || volume <= 0 || minutesPerItem <= 0) {
    return { hoursMonth: 0, recoverableMonth: 0 }
  }
  const hoursMonth = (volume * config.weeklyFactor * minutesPerItem) / 60
  return { hoursMonth, recoverableMonth: hoursMonth * 0.4 }
}

/** Synthèse de repli, quand l'IA n'est pas disponible. Même contrat que la route API. */
export function fallbackSynthese(
  profile: DiagProfile,
  opportunities: DiagOpportunity[],
  freeText: string,
): string {
  const [first, second] = profile.functions
    .filter((f) => f.id === profile.weakest[0] || f.id === profile.weakest[1])
  const opener = freeText.trim()
    ? `Vous pointez « ${freeText.trim()} » : cela rejoint ce que montrent vos réponses.`
    : `Vos réponses placent ${first.name} (${first.score}/100) et ${second.name} (${second.score}/100) en tête de vos marges de progression.`

  return [
    `${opener}`,
    `Score global : ${profile.global}/100, niveau « ${profile.level.label} ». ${profile.level.text}`,
    `Vos plus grosses marges sont sur ${first.name.toLowerCase()} : ${opportunities[0]?.title.toLowerCase()} est le premier chantier concret, avec une personne qui valide chaque décision.`,
    profile.readiness <= 1
      ? 'Avant tout outil, regroupez vos données clients et vos documents : c’est ce socle qui décidera de ce qu’un collaborateur IA pourra prendre en charge.'
      : 'Votre socle de données tient : un premier collaborateur IA peut s’intégrer dans vos outils actuels, sans changement de matière.',
    'Le rapport détaille les trois premières opportunités et un plan de 30 jours pour vérifier le gain sur un vrai processus.',
  ].join(' ')
}
