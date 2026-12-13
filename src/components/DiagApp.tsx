'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import Title from '@/components/ui/Title'
import { diag, type DiagPiste } from '@/data/diag'
import { cta, site } from '@/data/site'
import { track } from '@/lib/analytics'
import {
  computeProfile,
  fallbackSynthese,
  selectPistes,
  type DiagAnswers,
  type DiagAxisScore,
  type DiagProfile,
} from '@/lib/diag'

const fieldClass =
  'min-h-12 w-full rounded-xl border border-mist/40 bg-night px-4 text-ink outline-none transition-colors duration-200 focus:border-signal'
const labelClass = 'grid gap-2 t-small font-medium text-ink'
const primaryClass =
  'inline-flex min-h-12 items-center justify-center rounded-pill bg-signal px-6 text-[1rem] font-semibold text-night transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98] disabled:opacity-50'
const linkClass =
  't-small font-medium text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:decoration-signal'

type Step = 'intro' | 'quiz' | 'resultat'

const scoreFmt = new Intl.NumberFormat('fr-FR')
const dateFmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

function ScoreBar({ axis }: { axis: DiagAxisScore }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="t-small font-medium text-ink">{axis.long}</span>
        <span className="t-num t-small text-mist">{scoreFmt.format(axis.score)}/100</span>
      </div>
      <div role="img" aria-label={`${axis.long} : ${axis.score} sur 100`} className="mt-2 h-2 overflow-hidden rounded-pill bg-line">
        <div className="h-full rounded-pill bg-signal transition-[width] duration-500" style={{ width: `${axis.score}%` }} />
      </div>
      <p className="t-small mt-2 text-mist">{axis.reading}</p>
    </div>
  )
}

/** Radar à cinq branches : anneaux à 25/50/75/100, polygone des scores. */
function Radar({ axes }: { axes: DiagAxisScore[] }) {
  const size = 320
  const c = size / 2
  const r = 108
  const point = (i: number, value: number) => {
    const angle = (-90 + (360 / axes.length) * i) * (Math.PI / 180)
    return [c + Math.cos(angle) * r * (value / 100), c + Math.sin(angle) * r * (value / 100)] as const
  }
  const ring = (value: number) => axes.map((_, i) => point(i, value).join(',')).join(' ')
  const shape = axes.map((a, i) => point(i, Math.max(a.score, 4)).join(',')).join(' ')

  return (
    <svg
      // Marge latérale pour les libellés des branches gauche et droite.
      viewBox={`-64 -6 ${size + 128} ${size + 12}`}
      role="img"
      aria-label={`${diag.results.radarLabel} : ${axes.map((a) => `${a.name} ${a.score}`).join(', ')}`}
      className="diag-radar mx-auto h-auto w-full max-w-[24rem]"
    >
      {[25, 50, 75, 100].map((v) => (
        <polygon key={v} points={ring(v)} className="fill-none stroke-line" strokeWidth={1} />
      ))}
      {axes.map((a, i) => {
        const [x, y] = point(i, 100)
        return <line key={a.id} x1={c} y1={c} x2={x} y2={y} className="stroke-line" strokeWidth={1} />
      })}
      <polygon points={shape} className="fill-signal/20 stroke-signal" strokeWidth={2} strokeLinejoin="round" />
      {axes.map((a, i) => {
        const [x, y] = point(i, Math.max(a.score, 4))
        return <circle key={a.id} cx={x} cy={y} r={3.5} className="fill-signal" />
      })}
      {axes.map((a, i) => {
        const [x, y] = point(i, 128)
        const anchor = Math.abs(x - c) < 4 ? 'middle' : x > c ? 'start' : 'end'
        return (
          <text key={a.id} x={x} y={y} textAnchor={anchor} dominantBaseline="middle" className="fill-mist text-[17px] font-medium">
            {a.name}
          </text>
        )
      })}
    </svg>
  )
}

function PisteCard({ piste, index }: { piste: DiagPiste; index: number }) {
  const axisName = piste.axis === 'agent' ? diag.axes.processus.name : diag.axes[piste.axis].name
  return (
    <li className="rounded-card border border-line bg-deep p-6 sm:p-7">
      <p className="t-small font-semibold text-signal">
        {index + 1} · {axisName}
      </p>
      <h3 className="t-h3 mt-2">{piste.title}</h3>
      <p className="t-small mt-3 text-mist">{piste.why}</p>
      <p className="t-small mt-5 font-medium text-ink">{diag.results.labels.steps}</p>
      <ol className="mt-2 grid gap-2">
        {piste.steps.map((s, i) => (
          <li key={s} className="t-small flex gap-3 text-ink">
            <span className="t-num shrink-0 text-signal">{i + 1}.</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      <p className="t-small mt-5 text-mist">
        {diag.results.labels.effort} : <span className="font-medium text-ink">{piste.effort}</span>
      </p>
    </li>
  )
}

export default function DiagApp({ networkSlug, embed }: { networkSlug: string | null; embed: boolean }) {
  const [step, setStep] = useState<Step>('intro')
  const [answers, setAnswers] = useState<DiagAnswers>({})
  const [quizIndex, setQuizIndex] = useState(0)
  const [synthese, setSynthese] = useState('')
  const [profile, setProfile] = useState<DiagProfile | null>(null)
  const [pistes, setPistes] = useState<DiagPiste[]>([])
  const [apiNotice, setApiNotice] = useState(false)
  const [building, setBuilding] = useState(false)
  const [company, setCompany] = useState('')
  const [leadStatus, setLeadStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const network = networkSlug ? diag.networks[networkSlug] : undefined
  const questions = diag.questions
  const question = questions[quizIndex]
  const answer = question ? (answers[question.id] ?? -1) : -1
  const answeredAll = questions.every((q) => (answers[q.id] ?? -1) >= 0)
  const unlocked = leadStatus === 'success'

  // Un seul événement par visite : l'affichage des résultats.
  const resultTracked = useRef(false)
  useEffect(() => {
    if (step !== 'resultat' || resultTracked.current) return
    resultTracked.current = true
    track({ name: 'diag_result', params: { src: networkSlug || 'direct' } })
  }, [step, networkSlug])

  function select(value: number) {
    if (!question) return
    setAnswers((prev) => ({ ...prev, [question.id]: value }))
  }

  async function finish() {
    if (!answeredAll) return
    const p = computeProfile(answers)
    const selected = selectPistes(p)
    setProfile(p)
    setPistes(selected)
    setBuilding(true)
    setApiNotice(false)
    try {
      const response = await fetch('/api/diag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      })
      const data = (await response.json()) as { ok?: boolean; synthese?: string }
      if (response.ok && data.ok && data.synthese) setSynthese(data.synthese)
      else {
        setApiNotice(true)
        setSynthese(fallbackSynthese(p, selected))
      }
    } catch {
      setApiNotice(true)
      setSynthese(fallbackSynthese(p, selected))
    }
    setBuilding(false)
    setStep('resultat')
    window.scrollTo({ top: 0 })
  }

  function restart() {
    setAnswers({})
    setQuizIndex(0)
    setProfile(null)
    setPistes([])
    setSynthese('')
    setStep('quiz')
    window.scrollTo({ top: 0 })
  }

  async function handleLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!profile) return
    setLeadStatus('sending')
    const data: Record<string, string> = { _subject: diag.lead.subject }
    new FormData(event.currentTarget).forEach((value, key) => {
      data[key] = String(value)
    })
    setCompany((data.company ?? '').trim())
    Object.assign(data, {
      score_global: `${profile.global}/100 (${profile.level.label})`,
      scores_par_axe: profile.axes.map((a) => `${a.long} : ${a.score}/100`).join(' · '),
      objectif: diag.questions.find((q) => q.id === 'objectif')?.options[profile.objectif]?.label ?? '',
      collaborateur_ia_possible: profile.agentReady ? 'oui' : 'non',
      actions: pistes.map((p) => p.title).join(' · '),
      synthese,
      source: networkSlug || 'direct',
      format: 'diag',
    })
    try {
      const response = await fetch(diag.lead.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      setLeadStatus(response.ok ? 'success' : 'error')
      if (response.ok) track({ name: 'generate_lead', params: { form: 'diag' } })
    } catch {
      setLeadStatus('error')
    }
  }

  const networkLogo = (scale: number) =>
    network ? (
      <Image
        src={network.logo.src}
        alt={network.name}
        width={network.logo.width}
        height={network.logo.height}
        style={{ height: `${network.logo.display * scale}px` }}
        className="w-auto"
      />
    ) : null

  return (
    <div className="min-h-screen bg-night">
      {/* En-tête : logo seul en autonome, co-branding réseau en mode intégré. */}
      <header className="px-5 pb-2 pt-6 sm:px-8" data-noprint="">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4">
          <Link href="/" aria-label={diag.intro.homeLabel} className="flex items-center">
            <Logo className="h-8 w-auto" />
          </Link>
          {network ? (
            <p className="flex items-center gap-3 t-small text-mist">
              {diag.intro.networkMention}
              <span className="flex items-center">
                {network.plate ? <span className="rounded-pill bg-ink px-3 py-1">{networkLogo(0.5)}</span> : networkLogo(1)}
              </span>
            </p>
          ) : (
            <p className="t-small text-mist">{diag.footer.place}</p>
          )}
        </div>
      </header>

      <div className={`px-5 pb-16 sm:px-8 ${embed ? 'pt-6' : 'pt-8 sm:pt-12'}`}>
        <div className="mx-auto max-w-[46rem]">
          {/* Accueil */}
          {step === 'intro' ? (
            <div className="grid gap-8">
              <Title as="h1" size="h2" stacked {...diag.intro.title} />
              <p className="t-lede text-ink">{diag.intro.text}</p>
              <div>
                <p className="t-small font-medium text-mist">{diag.intro.axesTitle}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {Object.values(diag.axes).map((a) => (
                    <li key={a.name} className="rounded-pill border border-mist/40 px-3 py-1 t-small text-ink">
                      {a.long}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="t-small text-mist">{diag.intro.note}</p>
              <div>
                <button type="button" onClick={() => setStep('quiz')} className={primaryClass}>
                  {diag.intro.start}
                </button>
              </div>
            </div>
          ) : null}

          {/* Questionnaire : une question par écran */}
          {step === 'quiz' && question ? (
            <div className="grid gap-10">
              <div>
                <p className="t-small font-medium text-mist">
                  {diag.quiz.legend} {quizIndex + 1} {diag.quiz.of} {questions.length}
                  {question.axis ? ` · ${diag.axes[question.axis].long}` : ''}
                </p>
                <div
                  role="progressbar"
                  aria-label={diag.quiz.progressLabel}
                  aria-valuenow={quizIndex + 1}
                  aria-valuemin={1}
                  aria-valuemax={questions.length}
                  className="mt-3 h-1 overflow-hidden rounded-pill bg-line"
                >
                  <div
                    className="h-full rounded-pill bg-signal transition-[width] duration-500"
                    style={{ width: `${((quizIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <fieldset className="grid gap-5">
                <legend className="t-h3">{question.label}</legend>
                {question.note ? <p className="t-small text-mist">{question.note}</p> : null}
                <div className="mt-3 grid gap-3">
                  {question.options.map((option) => (
                    <label
                      key={option.label}
                      className="group flex cursor-pointer items-start gap-4 rounded-card border border-line bg-deep p-4 transition-colors duration-200 hover:border-mist/60 has-[:checked]:border-signal has-[:checked]:bg-signal/10"
                    >
                      {/* Radio visuel : l'input reste seul porteur d'état, la coche est dessinée. */}
                      <input
                        type="radio"
                        name={question.id}
                        value={option.points}
                        checked={answer === option.points}
                        onChange={() => select(option.points)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-mist/60 transition-colors duration-200 peer-checked:border-signal peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal"
                      >
                        <span className="h-2.5 w-2.5 scale-0 rounded-full bg-signal transition-transform duration-150 group-has-[:checked]:scale-100" />
                      </span>
                      <span className="t-small text-ink">{option.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex items-center justify-between gap-4">
                {quizIndex > 0 ? (
                  <button type="button" onClick={() => setQuizIndex((i) => i - 1)} className={linkClass}>
                    {diag.quiz.prev}
                  </button>
                ) : (
                  <span />
                )}
                {quizIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    disabled={answer < 0}
                    onClick={() => setQuizIndex((i) => i + 1)}
                    className={primaryClass}
                  >
                    {diag.quiz.next}
                  </button>
                ) : (
                  <button type="button" disabled={!answeredAll || building} onClick={finish} className={primaryClass}>
                    {building ? diag.quiz.building : diag.quiz.finish}
                  </button>
                )}
              </div>
            </div>
          ) : null}

          {/* Résultats : tout est visible ; le plan sur 30 jours et le PDF se débloquent par email. */}
          {step === 'resultat' && profile ? (
            <div className="diag-report grid gap-14">
              {/* En-tête du PDF : invisible à l'écran, où l'en-tête du parcours fait foi. */}
              <div className="diag-print-head hidden gap-6 print:grid">
                <div className="flex items-center justify-between gap-6 border-b border-line pb-5">
                  <Image
                    src={diag.pdf.logo.src}
                    alt={diag.pdf.logo.alt}
                    width={diag.pdf.logo.width}
                    height={diag.pdf.logo.height}
                    unoptimized
                    className="h-9 w-auto"
                  />
                  {network ? (
                    <p className="flex items-center gap-3 t-small text-mist">
                      {diag.intro.networkMention}
                      {networkLogo(0.8)}
                    </p>
                  ) : (
                    <p className="t-small text-mist">{diag.footer.place}</p>
                  )}
                </div>
                <Title as="h1" size="h2" stacked {...diag.pdf.title} />
                <p className="t-small text-mist">
                  {company ? `${diag.pdf.preparedFor} ${company} · ` : ''}
                  {dateFmt.format(new Date())}
                </p>
              </div>

              {/* Niveau, radar et lecture par axe */}
              <div className="grid gap-8">
                <div className="print:hidden">
                  <Title as="h1" size="h2" stacked {...diag.results.title} />
                </div>
                <div className="rounded-card border border-line bg-deep p-6 sm:p-8">
                  <div className="grid items-center gap-8 sm:grid-cols-[1fr_1.1fr]">
                    <div>
                      <p className="t-small font-medium text-mist">{diag.results.globalLabel}</p>
                      <p className="t-num mt-2 font-display text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.035em] text-signal">
                        {profile.global}
                        <span className="t-num t-h3 text-mist">/100</span>
                      </p>
                      <p className="mt-4 inline-flex items-center rounded-pill border border-mist/40 px-3 py-1 t-small font-medium text-ink">
                        {profile.level.label}
                      </p>
                      <p className="t-small mt-4 text-ink">{profile.level.text}</p>
                    </div>
                    <Radar axes={profile.axes} />
                  </div>
                  <div className="mt-8 grid gap-6 border-t border-line pt-7">
                    <p className="t-small font-medium text-mist">{diag.results.axesTitle}</p>
                    {profile.axes.map((a) => (
                      <ScoreBar key={a.id} axis={a} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Lecture rédigée */}
              <div className="grid gap-4">
                <h2 className="t-h3">{diag.results.syntheseTitle}</h2>
                {apiNotice ? <p className="t-small text-mist">{diag.error.api}</p> : null}
                <p className="t-lede text-ink">{synthese}</p>
                <p className="t-small text-mist">{diag.results.aiNotice}</p>
              </div>

              {/* Trois actions à lancer seul */}
              <div className="grid gap-6">
                <Title as="h2" size="h3" stacked {...diag.results.pistesTitle} />
                <p className="t-small text-mist">{diag.results.pistesIntro}</p>
                {!profile.agentReady ? (
                  <p className="t-small rounded-card border border-line p-4 text-ink">{diag.results.dataGate}</p>
                ) : null}
                <ol className="grid gap-4">
                  {pistes.map((p, i) => (
                    <PisteCard key={p.id} piste={p} index={i} />
                  ))}
                </ol>
              </div>

              {/* Plan sur 30 jours (débloqué) ou formulaire */}
              {unlocked ? (
                <div className="grid gap-6 border-t border-line pt-10">
                  <Title as="h2" size="h3" stacked {...diag.plan.title} />
                  <ol className="grid gap-3">
                    {[...pistes.map((p) => ({ title: p.title, text: p.steps[0] })), diag.plan.review].map((w, i) => (
                      <li key={w.title} className="grid gap-1 rounded-card border border-line bg-deep p-5 sm:grid-cols-[7rem_1fr] sm:gap-4">
                        <p className="t-num t-small font-semibold text-signal">
                          {diag.plan.week} {i + 1}
                        </p>
                        <div>
                          <p className="t-small font-medium text-ink">{w.title}</p>
                          <p className="t-small mt-1 text-mist">{w.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <p role="status" className="t-small font-medium text-signal print:hidden">
                    {diag.lead.success}
                  </p>
                  <div className="flex flex-wrap items-center gap-4" data-noprint="">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-12 items-center justify-center rounded-pill border border-mist/40 px-6 text-[1rem] font-medium text-ink transition-colors duration-200 hover:border-ink"
                    >
                      {diag.plan.print}
                    </button>
                    <Button href={diag.plan.casUsage.href} variant="link">
                      {diag.plan.casUsage.label}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLead} className="grid gap-4 rounded-card border border-line bg-deep p-6 sm:p-7" data-noprint="">
                  <h2 className="t-h3">{diag.lead.title}</h2>
                  <p className="t-small text-mist">{diag.lead.text}</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className={labelClass}>
                      {diag.lead.fields.firstName}
                      <input className={fieldClass} name="firstName" autoComplete="given-name" required />
                    </label>
                    <label className={labelClass}>
                      {diag.lead.fields.email}
                      <input className={fieldClass} type="email" name="email" autoComplete="email" required />
                    </label>
                  </div>
                  <label className={labelClass}>
                    {diag.lead.fields.company}
                    <input className={fieldClass} name="company" autoComplete="organization" />
                  </label>
                  <label className="t-small group flex items-start gap-3 text-mist">
                    <input type="checkbox" name="rgpd" required className="peer sr-only" />
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border border-mist/60 transition-colors duration-200 peer-checked:border-signal peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal"
                    >
                      <span className="t-small scale-0 font-semibold leading-none text-signal transition-transform duration-150 group-has-[:checked]:scale-100">
                        ✓
                      </span>
                    </span>
                    <span>{diag.lead.rgpd}</span>
                  </label>
                  {leadStatus === 'error' ? (
                    <p role="alert" className="t-small font-medium text-human">
                      {diag.lead.error}
                    </p>
                  ) : null}
                  <button type="submit" disabled={leadStatus === 'sending'} className={primaryClass}>
                    {leadStatus === 'sending' ? diag.lead.sending : diag.lead.submit}
                  </button>
                </form>
              )}

              {/* Accompagnement : le seul appel à l'action principal du site */}
              <div className="grid gap-4 border-t border-line pt-10" data-noprint="">
                <Title as="h2" size="h3" stacked {...diag.results.accompany.title} />
                <p className="t-small text-mist">{diag.results.accompany.text}</p>
                <div className="flex flex-wrap items-center gap-6">
                  <Button href={site.calendly}>{cta.primary.label}</Button>
                  <button type="button" onClick={restart} className={linkClass}>
                    {diag.results.restart}
                  </button>
                </div>
              </div>

              {/* Pied de page du PDF */}
              <div className="hidden gap-1 border-t border-line pt-5 t-small text-mist print:grid">
                <p className="font-medium text-ink">{diag.pdf.footer}</p>
                <p>
                  {diag.pdf.book} <span className="text-signal">{diag.pdf.bookHref.replace('https://', '')}</span>
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Pied de page minimal, hors impression. */}
      <footer className="border-t border-line px-5 py-6 sm:px-8" data-noprint="">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-6 gap-y-2 t-small text-mist">
          <p>© 2026 AGS &amp; Co · {diag.footer.place}</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={diag.footer.governanceHref} className="underline decoration-mist/40 underline-offset-4 hover:decoration-mist">
              {diag.footer.governance}
            </a>
            <a href={diag.footer.legalHref} className="underline decoration-mist/40 underline-offset-4 hover:decoration-mist">
              {diag.footer.legal}
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
