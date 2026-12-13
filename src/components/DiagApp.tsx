'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import Tag from '@/components/ui/Tag'
import Title from '@/components/ui/Title'
import { diag } from '@/data/diag'
import { cta, site } from '@/data/site'
import { track } from '@/lib/analytics'
import {
  computeProfile,
  estimateGain,
  fallbackSynthese,
  selectOpportunities,
  type DiagAnswers,
  type DiagFunctionId,
  type DiagOpportunity,
  type DiagProfile,
} from '@/lib/diag'

const fieldClass =
  'min-h-12 w-full rounded-xl border border-mist/40 bg-night px-4 text-ink outline-none transition-colors duration-200 focus:border-signal'
const labelClass = 'grid gap-2 t-small font-medium text-ink'

type Step = 'intro' | 'quiz' | 'score' | 'creusage' | 'resultat'

type FollowupValues = Record<string, { volume: string; minutes: string }>

const hoursFmt = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const scoreFmt = new Intl.NumberFormat('fr-FR')
const dateFmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

function num(value: string) {
  const parsed = Number(value.replace(',', '.').replace(/\s/g, ''))
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
}

function NumField({
  label,
  unit,
  value,
  onChange,
}: {
  label: string
  unit?: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className={labelClass}>
      {label}
      <span className="relative block">
        <input
          className={`${fieldClass} t-num ${unit ? 'pr-28' : ''}`}
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {unit ? (
          <span className="t-small pointer-events-none absolute inset-y-0 right-4 flex items-center text-mist">
            {unit}
          </span>
        ) : null}
      </span>
    </label>
  )
}

function ScoreBar({ name, score }: { name: string; score: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="t-small font-medium text-ink">{name}</span>
        <span className="t-num t-small text-mist">{scoreFmt.format(score)}/100</span>
      </div>
      <div
        role="img"
        aria-label={`${name} : ${score} sur 100`}
        className="mt-2 h-2 overflow-hidden rounded-pill bg-line"
      >
        <div className="h-full rounded-pill bg-signal transition-[width] duration-500" style={{ width: `${score}%` }} />
      </div>
    </div>
  )
}

export default function DiagApp({ networkSlug, embed }: { networkSlug: string | null; embed: boolean }) {
  const [step, setStep] = useState<Step>('intro')
  const [answers, setAnswers] = useState<DiagAnswers>({
    functions: { commercial: -1, 'service-client': -1, 'admin-finance': -1, operations: -1, direction: -1 },
    donnees: -1,
  })
  const [quizIndex, setQuizIndex] = useState(0)
  const [followupValues, setFollowupValues] = useState<FollowupValues>({})
  const [freeText, setFreeText] = useState('')
  const [synthese, setSynthese] = useState('')
  const [profile, setProfile] = useState<DiagProfile | null>(null)
  const [opportunities, setOpportunities] = useState<DiagOpportunity[]>([])
  const [apiNotice, setApiNotice] = useState(false)
  const [building, setBuilding] = useState(false)
  const [company, setCompany] = useState('')
  const [leadStatus, setLeadStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const network = networkSlug ? diag.networks[networkSlug] : undefined
  const questions = diag.questions
  const question = questions[quizIndex]
  // Les réponses des cinq fonctions sont rangées sous answers.functions, la question « données » à part.
  const answerOf = (id: string): number =>
    id === 'donnees' ? answers.donnees : (answers.functions[id as DiagFunctionId] ?? -1)
  const answer = question ? answerOf(question.id) : -1
  const answeredAll = questions.every((q) => answerOf(q.id) >= 0)

  // Un seul événement par visite : l'affichage du premier score.
  const resultTracked = useRef(false)
  useEffect(() => {
    if (step !== 'score' || resultTracked.current) return
    resultTracked.current = true
    track({ name: 'diag_result', params: { src: networkSlug || 'direct' } })
  }, [step, networkSlug])

  function select(value: number) {
    if (!question) return
    setAnswers((prev) =>
      question.id === 'donnees' ? { ...prev, donnees: value } : { ...prev, functions: { ...prev.functions, [question.id]: value } },
    )
  }

  function buildReport() {
    if (!answeredAll) return
    const p = computeProfile(answers)
    setProfile(p)
    setOpportunities(selectOpportunities(p))
    setStep('score')
  }

  async function generateSynthese() {
    if (!profile) return
    setBuilding(true)
    setApiNotice(false)
    try {
      const response = await fetch('/api/diag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers, freeText }),
      })
      const data = (await response.json()) as { ok?: boolean; synthese?: string }
      if (response.ok && data.ok && data.synthese) setSynthese(data.synthese)
      else setApiNotice(true), setSynthese(fallbackSynthese(profile, opportunities, freeText))
    } catch {
      setApiNotice(true)
      setSynthese(fallbackSynthese(profile, opportunities, freeText))
    }
    setBuilding(false)
    setStep('resultat')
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
      socle_donnees: `${profile.readiness}/3`,
      scores_par_fonction: profile.functions.map((f) => `${f.name} : ${f.score}/100`).join(' · '),
      fonctions_faibles: profile.weakest.join(' · '),
      top_opportunites: opportunities.map((o) => o.title).join(' · '),
      phrase_libre: freeText,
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

  const gains = new Map<DiagFunctionId, ReturnType<typeof estimateGain>>()
  if (profile) {
    for (const id of profile.weakest) {
      const values = followupValues[id]
      gains.set(id, estimateGain(id, num(values?.volume ?? ''), values ? num(values.minutes) : null))
    }
  }

  const unlocked = leadStatus === 'success'
  const gainLine = (id: DiagFunctionId) => {
    const gain = gains.get(id)
    if (!gain || gain.recoverableMonth <= 0) return null
    return `${hoursFmt.format(gain.recoverableMonth)} h par mois récupérables`
  }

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
                {network.plate ? (
                  <span className="rounded-pill bg-ink px-3 py-1">
                    <Image
                      src={network.logo.src}
                      alt={network.name}
                      width={network.logo.width}
                      height={network.logo.height}
                      style={{ height: `${network.logo.display / 2}px` }}
                      className="w-auto"
                    />
                  </span>
                ) : (
                  <Image
                    src={network.logo.src}
                    alt={network.name}
                    width={network.logo.width}
                    height={network.logo.height}
                    style={{ height: `${network.logo.display}px` }}
                    className="w-auto"
                  />
                )}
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
              <p className="t-small text-mist">{diag.intro.note}</p>
              <div>
                <button
                  type="button"
                  onClick={() => setStep('quiz')}
                  className="inline-flex min-h-12 items-center justify-center rounded-pill bg-signal px-6 text-[1rem] font-semibold text-night transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98]"
                >
                  {diag.intro.start}
                </button>
              </div>
            </div>
          ) : null}

          {/* Quiz : une question par écran */}
          {step === 'quiz' && question ? (
            <div className="grid gap-10">
              <div aria-hidden="true">
                <p className="t-small font-medium text-mist">
                  {diag.quiz.legend} {quizIndex + 1} {diag.quiz.of} {questions.length}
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
                  {question.options.map((option, index) => (
                    <label
                      key={option.label}
                      className="group flex cursor-pointer items-start gap-4 rounded-card border border-line bg-deep p-4 transition-colors duration-200 hover:border-mist/60 has-[:checked]:border-signal has-[:checked]:bg-signal/10"
                    >
                      {/* Radio visuel : l'input reste seul porteur d'état, la coche est dessinée. */}
                      <input
                        type="radio"
                        name={question.id}
                        value={index}
                        checked={answer === index}
                        onChange={() => select(index)}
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
                  <button
                    type="button"
                    onClick={() => setQuizIndex((i) => i - 1)}
                    className="t-small font-medium text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:decoration-signal"
                  >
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
                    className="inline-flex min-h-12 items-center justify-center rounded-pill bg-signal px-6 font-semibold text-night transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
                  >
                    {diag.quiz.next}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!answeredAll}
                    onClick={buildReport}
                    className="inline-flex min-h-12 items-center justify-center rounded-pill bg-signal px-6 font-semibold text-night transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
                  >
                    {diag.quiz.finish}
                  </button>
                )}
              </div>
            </div>
          ) : null}

          {/* Score : maturité par fonction + socle données */}
          {step === 'score' && profile ? (
            <div className="diag-report grid gap-12">
              <div className="grid gap-8">
                <Title as="h1" size="h2" stacked {...diag.score.title} />
                <div className="rounded-card border border-line bg-deep p-6 sm:p-8">
                  <p className="t-small font-medium text-mist">{diag.score.globalLabel}</p>
                  <p className="t-num mt-2 font-display text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.035em] text-signal">
                    {profile.global}
                    <span className="t-num t-h3 text-mist">/100</span>
                  </p>
                  <p className="mt-4 inline-flex items-center rounded-pill border border-mist/40 px-3 py-1 t-small font-medium text-ink">
                    {profile.level.label}
                  </p>
                  <p className="t-lede mt-4 text-ink">{profile.level.text}</p>
                  <div className="mt-7 grid gap-4 border-t border-line pt-6">
                    {profile.functions.map((f) => (
                      <ScoreBar key={f.id} name={f.name} score={f.score} />
                    ))}
                  </div>
                  <div className="mt-7 border-t border-line pt-6">
                    <p className="t-small font-medium text-ink">{diag.score.readinessTitle}</p>
                    <p className="t-small mt-2 text-mist">{diag.score.readiness[profile.readiness]}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-5">
                <Title as="h2" size="h3" {...diag.score.creusageTitle} />
                <p className="t-lede text-ink">{diag.score.creusageText}</p>
                <div>
                  <button
                    type="button"
                    onClick={() => setStep('creusage')}
                    className="inline-flex min-h-12 items-center justify-center rounded-pill bg-signal px-6 font-semibold text-night transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98]"
                  >
                    {diag.score.next}
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {/* Creusage : volumes des deux fonctions faibles + phrase libre */}
          {step === 'creusage' && profile ? (
            <div className="grid gap-10">
              <Title as="h1" size="h2" stacked {...diag.creusage.title} />
              <div className="grid gap-10">
                {profile.weakest.map((id) => {
                  const config = diag.followups[id]
                  const fnName = diag.questions.find((q) => q.id === id)?.fn ?? ''
                  const values = followupValues[id] ?? { volume: '', minutes: '' }
                  return (
                    <fieldset key={id} className="grid gap-4 rounded-card border border-line bg-deep p-6 sm:p-7">
                      <legend className="t-small font-semibold text-signal">{fnName}</legend>
                      <NumField
                        label={config.volume}
                        unit={config.volumeUnit}
                        value={values.volume}
                        onChange={(v) => setFollowupValues((prev) => ({ ...prev, [id]: { ...values, volume: v } }))}
                      />
                      {config.minutes ? (
                        <NumField
                          label={config.minutes}
                          unit="min"
                          value={values.minutes}
                          onChange={(v) => setFollowupValues((prev) => ({ ...prev, [id]: { ...values, minutes: v } }))}
                        />
                      ) : null}
                    </fieldset>
                  )
                })}
                <label className={labelClass}>
                  {diag.freefield.label}
                  <input
                    className={fieldClass}
                    placeholder={diag.freefield.placeholder}
                    maxLength={200}
                    value={freeText}
                    onChange={(event) => setFreeText(event.target.value)}
                  />
                  <span className="t-small font-normal text-mist">{diag.freefield.note}</span>
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  disabled={building}
                  onClick={generateSynthese}
                  className="inline-flex min-h-12 items-center justify-center rounded-pill bg-signal px-6 font-semibold text-night transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
                >
                  {building ? diag.creusage.building : diag.creusage.submit}
                </button>
                <button
                  type="button"
                  onClick={() => setStep('score')}
                  className="t-small font-medium text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:decoration-signal"
                >
                  {diag.quiz.prev}
                </button>
              </div>
            </div>
          ) : null}

          {/* Rapport : synthèse + opportunités visibles ; plan et PDF débloqués par email */}
          {step === 'resultat' && profile ? (
            <div className="diag-report grid gap-12">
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
                      <Image
                        src={network.logo.src}
                        alt={network.name}
                        width={network.logo.width}
                        height={network.logo.height}
                        style={{ height: `${network.logo.display * 0.8}px` }}
                        className="w-auto"
                      />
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
              <div className="grid gap-8">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Doublon du titre du PDF : masqué à l'impression. */}
                  <span className="print:hidden">
                    <Tag>{diag.report.tag}</Tag>
                  </span>
                  <p className="t-num t-small text-mist">
                    {profile.global}/100 · {profile.level.label}
                  </p>
                </div>
                {apiNotice ? <p className="t-small text-human">{diag.error.api}</p> : null}
                <p className="t-lede text-ink">{synthese}</p>
                <div className="rounded-card border border-line bg-deep p-6 sm:p-7">
                  <div className="grid gap-4">
                    {profile.functions.map((f) => (
                      <ScoreBar key={f.id} name={f.name} score={f.score} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-8">
                <Title as="h2" size="h3" stacked {...diag.report.opportunitiesTitle} />
                <p className="t-small text-mist">{diag.report.opportunitiesIntro}</p>
                <ol className="grid gap-4">
                  {opportunities.map((o, index) => (
                    <li key={o.title} className="rounded-card border border-line bg-deep p-6">
                      <p className="t-small font-semibold text-signal">
                        {index + 1} · {o.fn}
                      </p>
                      <h3 className="t-h3 mt-2">{o.title}</h3>
                      <dl className="mt-4 grid gap-3">
                        <div>
                          <dt className="t-small text-mist">{diag.report.labels.agent}</dt>
                          <dd className="t-small mt-1 text-ink">{o.agent}</dd>
                        </div>
                        <div>
                          <dt className="t-small text-mist">{diag.report.labels.human}</dt>
                          <dd className="t-small mt-1 text-ink">{o.human}</dd>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                          <div>
                            <dt className="t-small text-mist">{diag.report.labels.metric}</dt>
                            <dd className="t-small mt-1 text-ink">{o.metric}</dd>
                          </div>
                          {gainLine(o.functionId) ? (
                            <div>
                              <dt className="t-small text-mist">{diag.report.labels.gain}</dt>
                              <dd className="t-small mt-1 flex items-center gap-3 text-ink">
                                <span className="t-num font-display text-[1.125rem] font-semibold text-signal">
                                  {gainLine(o.functionId)}
                                </span>
                                <Tag />
                              </dd>
                            </div>
                          ) : null}
                        </div>
                      </dl>
                    </li>
                  ))}
                </ol>
                <p className="t-small text-mist">{diag.report.disclaimer}</p>
              </div>

              {unlocked ? (
                <div className="grid gap-8 border-t border-line pt-10">
                  <Title as="h2" size="h3" stacked {...diag.report.planTitle} />
                  <ol className="grid gap-4">
                    {diag.report.plan.map((step30, index) => (
                      <li key={step30.title} className="rounded-card border border-line bg-deep p-6">
                        <p className="t-small font-semibold text-signal">{index + 1}</p>
                        <h3 className="t-h3 mt-2">{step30.title}</h3>
                        <p className="t-small mt-2 text-mist">{step30.text}</p>
                        {step30.href ? (
                          <Button href={step30.href} variant="link" className="mt-3">
                            {step30.link}
                          </Button>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                  <p className="t-small text-mist">{diag.report.aiNotice}</p>
                  <p role="status" className="t-small font-medium text-signal print:hidden">
                    {diag.lead.success}
                  </p>
                  <div className="flex flex-wrap items-center gap-4" data-noprint="">
                    <Button href={diag.report.casUsage.href} variant="secondary">
                      {diag.report.casUsage.label}
                    </Button>
                    <Button href={site.calendly}>{cta.primary.label}</Button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-12 items-center justify-center rounded-pill border border-mist/40 px-6 text-[1rem] font-medium text-ink transition-colors duration-200 hover:border-ink"
                    >
                      {diag.report.print}
                    </button>
                  </div>
                </div>
              ) : null}

              {unlocked ? (
                <div className="hidden gap-1 border-t border-line pt-5 t-small text-mist print:grid">
                  <p className="font-medium text-ink">{diag.pdf.footer}</p>
                  <p>
                    {diag.pdf.book} <span className="text-signal">{diag.pdf.bookHref.replace('https://', '')}</span>
                  </p>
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
                  <button
                    type="submit"
                    disabled={leadStatus === 'sending'}
                    className="inline-flex min-h-12 items-center justify-center rounded-pill bg-signal px-6 font-semibold text-night transition-[filter] duration-200 hover:brightness-110 disabled:opacity-50"
                  >
                    {leadStatus === 'sending' ? diag.lead.sending : diag.lead.submit}
                  </button>
                </form>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {/* Pied de page minimal : impressions incluses, actions hors impression. */}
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
