import type { Metadata } from 'next'
import { Suspense } from 'react'
import ContactForm, { ContactFormFromUrl } from '@/components/ContactForm'
import PageHero from '@/components/layout/PageHero'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import { contact } from '@/data/contact'
import { site } from '@/data/site'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(contact)

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(contact)} />
      <PageHero title={contact.title} intro={contact.intro} />

      <Section tone="deep" className="!pt-16">
        <div className="grid gap-16 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <h2 className="t-h3">{contact.form.title}</h2>
            <div className="mt-7">
              <Suspense fallback={<ContactForm />}>
                <ContactFormFromUrl />
              </Suspense>
            </div>
          </div>
          <div className="border-t border-line pt-10 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <h2 className="t-h3">{contact.next.title}</h2>
            <ol className="mt-7 grid gap-7">
              {contact.next.steps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-2">
                  <span className="t-num t-small pt-0.5 font-medium text-signal">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{step.title}</h3>
                    <p className="mt-1 text-mist">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="t-small mt-10 text-mist">
              {contact.next.direct}{' '}
              <a href={`mailto:${site.email}`} className="font-medium text-ink underline decoration-mist/50 underline-offset-4 hover:decoration-ink">
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
