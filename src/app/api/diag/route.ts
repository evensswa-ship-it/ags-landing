import { diag } from '@/data/diag'
import { readGuarded } from '@/lib/garde'
import { signSynthese } from '@/lib/diag-sign'
import { computeProfile, fallbackSynthese, isValidAnswers, selectPistes, type DiagAnswers } from '@/lib/diag'

/**
 * Synthèse personnalisée du Diag IA. Appelle Mistral quand MISTRAL_API_KEY est
 * configurée ; sinon, ou en cas de panne, répond avec la synthèse de repli
 * déterministe. Le visiteur n'est jamais bloqué et ne voit jamais d'erreur.
 */

/** Vercel : le raisonnement Mistral peut prendre plus de 30 s. */
export const maxDuration = 60

const SYSTEM_PROMPT = `Tu rédiges la lecture d'un diagnostic général de maturité IA pour le dirigeant d'une PME française, au nom du cabinet AGS & Co (Rouen · Paris). Ce diagnostic sert l'acculturation du dirigeant : il doit comprendre où en est son entreprise et ce qu'il peut faire seul, maintenant.

Règles, non négociables :
- Ton premium, sobre, direct, concret. Vouvoiement. Rédige en français.
- Exactement 4 phrases courtes, dans cet ordre :
  1. Où en est l'entreprise (niveau), en lien avec objectif_du_dirigeant.
  2. Son point d'appui : point_appui uniquement. S'il vaut null, dis qu'aucun axe n'est encore un appui et que c'est le moment de poser les bases dans le bon ordre. Ne présente jamais un autre axe comme un atout.
  3. Ce qui freine : axe_a_renforcer, et pourquoi c'est lui d'abord.
  4. Par quoi commencer : premiere_action, reprise telle quelle entre guillemets.
- Les scores vont de 0 (rien en place) à 100 (axe mûr). Ne cite aucun score chiffré, sauf éventuellement le score global.
- Les actions sont déjà calculées et affichées sous ta lecture. Ne recommande aucune autre action, aucun outil, aucun prestataire.
- Si collaborateur_ia_possible vaut false, ne propose ni agent, ni collaborateur IA, ni automatisation : dis que le socle (données, processus, compétences) passe d'abord.
- Si collaborateur_ia_possible vaut true, tu peux dire qu'un premier collaborateur IA devient envisageable : un expert métier augmenté qui prépare, vérifie, relance, et passe la main à une personne pour les décisions. Jamais un chatbot ni un "assistant".
- Interdits : le mot "problème", promesses irréalistes, délais promis, "révolutionner", "puissance de l'IA", "magique", tout chiffre absent des données, tout exemple de client inventé, toute promesse de conformité ou de sécurité, le financement, toute formule commerciale finale.

Réponds uniquement en JSON : {"synthese": "..."}`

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
  // Seuil large : lors d’un événement, tous les participants partagent la même adresse.
  const { body, refused } = await readGuarded(request, { name: 'diag', max: 40, windowMs: 10 * 60_000 })
  if (refused) return refused

  if (!isValidAnswers(body.answers)) return Response.json({ ok: false }, { status: 400 })

  const answers = body.answers as DiagAnswers
  const profile = computeProfile(answers)
  const pistes = selectPistes(profile)
  const strongest = profile.axes.find((a) => a.id === profile.order[profile.order.length - 1])
  const weakest = profile.axes.find((a) => a.id === profile.order[0])
  const objectif = diag.questions.find((q) => q.id === 'objectif')?.options[profile.objectif]?.label

  const key = process.env.MISTRAL_API_KEY
  const mistral = key
    ? await mistralSynthese(
        {
          objectif_du_dirigeant: objectif,
          point_appui: strongest && strongest.score >= 50 ? strongest.long : null,
          axe_a_renforcer: weakest?.long,
          premiere_action: pistes[0]?.title,
          score_global: profile.global,
          niveau: profile.level.label,
          scores_par_axe: profile.axes.map((a) => ({ axe: a.long, score: a.score })),
          collaborateur_ia_possible: profile.agentReady,
          actions: pistes.map((p) => p.title),
        },
        key,
      )
    : null

  const synthese = mistral ?? fallbackSynthese(profile, pistes)
  return Response.json({ ok: true, synthese, sig: signSynthese(synthese), source: mistral ? 'mistral' : 'local' })
}
