'use client'

import { useSearchParams } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { contact } from '@/data/contact'
import { findSujet, sujets, type SujetId } from '@/data/sujets'
import { acquisitionFields } from '@/lib/acquisition'
import { track } from '@/lib/analytics'

const { form } = contact

const fieldClass =
  'min-h-12 w-full rounded-xl border border-mist/40 bg-night px-4 text-ink outline-none transition-colors duration-200 focus:border-signal'
const labelClass = 'grid gap-2 t-small font-medium text-ink'

type Status = 'idle' | 'sending' | 'success' | 'error'

/** Formulaire prérempli par `?sujet=`. À placer dans un <Suspense> (lecture de l’adresse côté navigateur). */
export function ContactFormFromUrl() {
  const sujet = findSujet(useSearchParams().get('sujet'))
  // `key` : un nouveau lien « sujet » remet le formulaire sur le bon choix.
  return <ContactForm key={sujet.id} initial={sujet.id} />
}

export default function ContactForm({ initial = 'projet' }: { initial?: SujetId }) {
  const [status, setStatus] = useState<Status>('idle')
  const [sujetId, setSujetId] = useState<string>(initial)
  const sujet = findSujet(sujetId)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    const data: Record<string, string> = { ...acquisitionFields(), _subject: `${form.subject} · ${sujet.label}` }
    new FormData(event.currentTarget).forEach((value, key) => {
      data[key] = String(value)
    })
    data.sujet = sujet.label
    try {
      const response = await fetch(form.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(response.ok ? 'success' : 'error')
      if (response.ok) track({ name: 'generate_lead', params: { form: 'contact', sujet: sujet.id } })
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <p role="status" className="t-h3 text-signal">
        {form.success}
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <label className={labelClass}>
        {form.fields.sujet}
        <select
          className={fieldClass}
          name="sujet"
          required
          value={sujet.id}
          onChange={(event) => setSujetId(event.target.value)}
        >
          {sujets.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          {form.fields.firstName}
          <input className={fieldClass} name="firstName" autoComplete="given-name" required />
        </label>
        <label className={labelClass}>
          {form.fields.email}
          <input className={fieldClass} type="email" name="email" autoComplete="email" required />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          {form.fields.company}
          <input className={fieldClass} name="company" autoComplete="organization" required />
        </label>
        <label className={labelClass}>
          {form.fields.size}
          <select className={fieldClass} name="size" defaultValue="">
            <option value="">
              {form.placeholder}
            </option>
            {form.sizes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className={labelClass}>
        {sujet.message}
        <textarea className={`${fieldClass} min-h-36 resize-y py-3`} name="message" required />
      </label>

      <label className="t-small flex items-start gap-3 text-mist">
        <input type="checkbox" name="rgpd" required className="mt-1 h-4 w-4 accent-signal" />
        <span>{form.rgpd}</span>
      </label>

      {status === 'error' ? (
        <p role="alert" className="t-small font-medium text-human">
          {form.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex min-h-12 items-center justify-center justify-self-start rounded-pill bg-signal px-6 text-[1rem] font-semibold text-night transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
      >
        {status === 'sending' ? form.sending : form.submit}
      </button>
      <p className="t-small text-mist">{form.aiNotice}</p>
    </form>
  )
}
