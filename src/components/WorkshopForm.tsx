'use client'

import { useState, type FormEvent } from 'react'
import { ateliers } from '@/data/ateliers'
import { acquisitionFields } from '@/lib/acquisition'
import { track } from '@/lib/analytics'

const { form } = ateliers.sessions

const fieldClass =
  'min-h-12 w-full rounded-xl border border-mist/40 bg-night px-4 text-ink outline-none transition-colors duration-200 focus:border-signal'
const labelClass = 'grid gap-2 t-small font-medium text-ink'

type Status = 'idle' | 'sending' | 'success' | 'error'

/** Être informé de la prochaine session : consentement propre à cet usage, case jamais précochée. */
export default function WorkshopForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    const data: Record<string, string> = { ...acquisitionFields(), _subject: form.subject }
    new FormData(event.currentTarget).forEach((value, key) => {
      data[key] = String(value)
    })
    data.consentement = form.consent
    try {
      const response = await fetch(form.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(response.ok ? 'success' : 'error')
      if (response.ok) track({ name: 'generate_lead', params: { form: 'atelier', sujet: 'atelier' } })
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
      <label className={labelClass}>
        {form.fields.company}
        <input className={fieldClass} name="company" autoComplete="organization" />
      </label>
      <label className="t-small flex items-start gap-3 text-mist">
        <input type="checkbox" name="consentement" required className="mt-1 h-4 w-4 shrink-0 accent-signal" />
        <span>{form.consent}</span>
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
    </form>
  )
}
