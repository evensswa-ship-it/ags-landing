import { diag } from '@/data/diag'
import { computeProfile, fallbackSynthese, isValidAnswers, selectPistes } from '@/lib/diag'
import { renderDiagReport } from '@/lib/diag-pdf'
import { isSignedSynthese } from '@/lib/diag-sign'
import { readGuarded, tooMany } from '@/lib/garde'

/**
 * Envoi du rapport du Diag IA. Le serveur recalcule tout à partir des réponses,
 * fabrique le PDF et le transmet au webhook n8n (N8N_DIAG_WEBHOOK_URL, jamais envoyée
 * au navigateur), qui l'envoie au dirigeant depuis la boîte d'AGS & Co et prévient Evens.
 */
export const maxDuration = 30

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function POST(request: Request) {
  // Seuil large : lors d’un événement, tous les participants partagent la même adresse.
  const { body, refused } = await readGuarded(request, { name: 'diag-lead', max: 30, windowMs: 10 * 60_000 })
  if (refused) return refused

  // Pot de miel rempli : un robot. On répond comme si tout allait bien, sans rien envoyer.
  if (text(body.website, 200)) return Response.json({ ok: true })

  const prenom = text(body.firstName, 80)
  const email = text(body.email, 200).toLowerCase()
  const entreprise = text(body.company, 120)
  if (!prenom || !EMAIL.test(email) || body.rgpd !== true || !isValidAnswers(body.answers)) {
    return Response.json({ ok: false }, { status: 400 })
  }

  const url = process.env.N8N_DIAG_WEBHOOK_URL
  if (!url) {
    console.error('[diag/lead] N8N_DIAG_WEBHOOK_URL absente : rapport non envoyé')
    return Response.json({ ok: false }, { status: 503 })
  }

  // Personne ne peut remplir la boîte d’un tiers avec nos rapports.
  if (tooMany(`email:${email}`, 4, 60 * 60_000)) return Response.json({ ok: false }, { status: 429 })

  const src = text(body.src, 20)
  const networkSlug = src && diag.networks[src] ? src : null
  const profile = computeProfile(body.answers)
  const pistes = selectPistes(profile)
  const synthese = isSignedSynthese(body.synthese, body.sig) ? body.synthese : fallbackSynthese(profile, pistes)

  let pdf: Buffer
  try {
    pdf = await renderDiagReport({ profile, pistes, synthese, company: entreprise, networkSlug })
  } catch (error) {
    console.error('[diag/lead] PDF non généré', error instanceof Error ? error.name : 'erreur')
    return Response.json({ ok: false }, { status: 500 })
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'diag',
        prenom,
        email,
        entreprise,
        src: networkSlug ?? 'direct',
        consentement: true,
        date: new Date().toISOString(),
        score_global: profile.global,
        niveau: profile.level.label,
        scores_par_axe: profile.axes.map((a) => ({ axe: a.long, score: a.score })),
        objectif: diag.questions.find((q) => q.id === 'objectif')?.options[profile.objectif]?.label ?? '',
        collaborateur_ia_possible: profile.agentReady,
        actions: pistes.map((p) => p.title),
        synthese,
        pdf_nom: diag.pdf.fileName,
        pdf_base64: pdf.toString('base64'),
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (!response.ok) {
      console.error('[diag/lead] webhook n8n en erreur', response.status)
      return Response.json({ ok: false }, { status: 502 })
    }
  } catch (error) {
    console.error('[diag/lead] webhook n8n injoignable', error instanceof Error ? error.name : 'erreur')
    return Response.json({ ok: false }, { status: 502 })
  }

  return Response.json({ ok: true })
}
