import { computeProfile, fallbackSynthese, isValidAnswers, selectOpportunities, type DiagAnswers } from '@/lib/diag'

/**
 * Synthèse personnalisée du Diag IA. Appelle Mistral quand MISTRAL_API_KEY est
 * configurée ; sinon, ou en cas de panne, répond avec la synthèse de repli
 * déterministe. Le visiteur n'est jamais bloqué et ne voit jamais d'erreur.
 */

/** Vercel : le raisonnement Mistral peut prendre plus de 30 s. */
export const maxDuration = 60

const SYSTEM_PROMPT = `Tu rédiges la synthèse d'un diagnostic de maturité IA pour une PME française, au nom du cabinet AGS & Co (Rouen · Paris).

Règles de style, non négociables :
- Ton premium, sobre, direct, business, concret. Vouvoiement. Rédige en français.
- Une synthèse de 3 à 5 phrases courtes. Chaque phrase dit au dirigeant ce qu'il y gagne ou ce qu'il faut faire.
- Interdits : promesses irréalistes, "révolutionner", "puissance de l'IA", "100% automatisé", "magique", le mot "problème", tout chiffre non fourni dans les données, tout exemple de client inventé.
- Un collaborateur IA est un expert métier augmenté qui vérifie, prépare, relance, met à jour, et passe la main à une personne pour les décisions. Jamais un chatbot, jamais un "assistant".
- Ne promets jamais de conformité ni de sécurité ; ne parle pas de financement.
- Si une phrase libre du dirigeant est fournie, rebondis dessus en première phrase.
- Lis les données avec exactitude : les scores vont de 0 (rien en place) à 100 (fonction mûre) ; socle_donnees va de 0 (données dispersées) à 3 (données centralisées et à jour). Ne conseille pas de structurer les données si socle_donnees vaut 2 ou 3.
- Les priorités sont déjà calculées et affichées à côté de ta synthèse : le premier chantier est opportunites[0], dans fonctions_prioritaires[0], puis fonctions_prioritaires[1]. Ne recommande jamais une autre fonction comme priorité ; une fonction au score élevé est un acquis, pas un chantier.
- Pas de délai ni de résultat promis (« dès demain », « immédiatement », « en quelques jours »).
- Termine sur l'action la plus utile pour ce dirigeant, pas sur une formule commerciale (pas de « AGS & Co vous accompagne »).

Réponds uniquement en JSON : {"synthese": "..."}`

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

async function mistralSynthese(payload: Record<string, unknown>, key: string): Promise<string | null> {
  try {
    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        // Modèle sans raisonnement interne : réponse en 2 à 4 s, ce qu'attend un dirigeant
        // devant le diagnostic. mistral-large-latest raisonne avant de répondre (13 à 30 s,
        // et son raisonnement épuisait max_tokens) : ne pas y revenir sans mesurer.
        model: 'mistral-medium-latest',
        temperature: 0.3,
        max_tokens: 600,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: JSON.stringify(payload) },
        ],
      }),
      signal: AbortSignal.timeout(45000),
    })
    if (!response.ok) {
      console.error('[diag] Mistral en erreur', response.status)
      return null
    }
    const data = (await response.json()) as {
      choices?: { message?: { content?: unknown }; finish_reason?: string }[]
    }
    const content = data.choices?.[0]?.message?.content
    const finish = data.choices?.[0]?.finish_reason
    // Les logs ne contiennent jamais de texte : la réponse peut citer la phrase libre du visiteur.
    // Le champ content peut être : une string JSON, déjà un objet {synthese}, ou un tableau de
    // segments dont les « thinking » (raisonnement) doivent être écartés pour ne garder que le JSON final.
    const raw =
      typeof content === 'string'
        ? content
        : Array.isArray(content)
          ? content
              .filter((c) => !(c && typeof c === 'object' && (c as { type?: unknown }).type === 'thinking'))
              .map((c) => (c && typeof c === 'object' && 'text' in c ? String((c as { text: unknown }).text) : ''))
              .join('')
          : content
            ? JSON.stringify(content)
            : ''
    if (!raw.trim()) {
      console.error('[diag] réponse Mistral vide', finish)
      return null
    }
    const parsed = JSON.parse(raw) as { synthese?: unknown }
    const synthese = typeof parsed.synthese === 'string' ? parsed.synthese.trim() : ''
    if (!synthese) console.error('[diag] format de réponse inattendu', finish, typeof parsed.synthese)
    return synthese || null
  } catch (error) {
    // Un SyntaxError de JSON.parse cite un extrait de la réponse : on n'en garde que le nom.
    const { name, message } = error as Error
    console.error('[diag] Mistral injoignable ou JSON illisible', name, name === 'SyntaxError' ? '' : message)
    return null
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return Response.json({ ok: false }, { status: 400 })
  }

  if (!isValidAnswers(body.answers)) return Response.json({ ok: false }, { status: 400 })

  const answers = body.answers as DiagAnswers
  const profile = computeProfile(answers)
  const opportunities = selectOpportunities(profile)
  const freeText = text(body.freeText, 400)

  const key = process.env.MISTRAL_API_KEY
  const mistral = key
    ? await mistralSynthese(
        {
          reponses: answers,
          score_global: profile.global,
          niveau: profile.level.label,
          scores_par_fonction: profile.functions.map((f) => ({ fonction: f.name, score: f.score })),
          socle_donnees: profile.readiness,
          fonctions_prioritaires: profile.weakest.map((id) => profile.functions.find((f) => f.id === id)?.name ?? id),
          opportunites: opportunities.map((o) => o.title),
          phrase_libre: freeText || undefined,
        },
        key,
      )
    : null

  return Response.json({
    ok: true,
    synthese: mistral ?? fallbackSynthese(profile, opportunities, freeText),
    source: mistral ? 'mistral' : 'local',
  })
}
