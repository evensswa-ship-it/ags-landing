import type { Metadata } from 'next'
import Image from 'next/image'
import WorkshopForm from '@/components/WorkshopForm'
import FinalCta from '@/components/layout/FinalCta'
import Button from '@/components/ui/Button'
import Faq from '@/components/ui/Faq'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import Title from '@/components/ui/Title'
import Icon from '@/components/ui/Icon'
import Photo from '@/components/visuals/Photo'
import Badges from '@/components/visuals/Badges'
import { faqTitle } from '@/data/accompagnements'
import { ateliers } from '@/data/ateliers'
import { workshopPhoto, workshopPricing, workshopSessions } from '@/data/ateliers-config'
import { formatDate } from '@/data/blog'
import { certifications } from '@/data/certifications'
import { getMarque } from '@/data/marques'
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(ateliers)

const schemas = [
  breadcrumbSchema(ateliers),
  serviceSchema({
    name: ateliers.serviceName,
    description: ateliers.meta.description,
    path: ateliers.path,
    offers: {
      '@type': 'Offer',
      price: workshopPricing.amount,
      priceCurrency: 'EUR',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: workshopPricing.amount,
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: false,
        unitText: workshopPricing.unit,
      },
    },
  }),
  faqSchema(ateliers.faq),
]

export default function AteliersPage() {
  const { hero, formats, exercises, deliverables, programme, audience, tools, speaker, sessions } = ateliers
  return (
    <>
      <JsonLd data={schemas} />

      <section aria-labelledby="page-title" className="hero-bg px-5 pb-16 pt-16 sm:px-8 sm:pt-24 lg:pb-24">
        <div className="mx-auto max-w-page">
          <p className="t-small font-medium text-mist">{hero.eyebrow}</p>
          <Title as="h1" size="h2" id="page-title" stacked className="mt-6 max-w-[24ch]" {...hero.title} />
          <p className="t-lede mt-8 max-w-[38rem] text-ink">{hero.intro}</p>
          <Button href={hero.primary.href} className="mt-9">
            {hero.primary.label}
          </Button>
        </div>
      </section>

      <Section id="participer" tone="deep" labelledBy="formats-title">
        <Title id="formats-title" stacked {...formats.title} />
        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {formats.items.map((item) => (
            <li
              key={item.id}
              className={`flex flex-col rounded-card border p-6 sm:p-8 ${item.highlight ? 'border-signal/50 bg-night' : 'border-line'}`}
            >
              <h3 className="t-h3">{item.name}</h3>
              <p className="t-num mt-5 font-display text-[clamp(1.75rem,2.3vw,2.1rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                {item.price}
                {item.unit ? (
                  <span className="t-small ml-2 font-sans font-medium tracking-normal text-mist">{item.unit}</span>
                ) : null}
              </p>
              <p className="t-small mt-3 text-mist">{item.format}</p>
              <p className="mb-7 mt-5 text-ink">{item.text}</p>
              <Button
                href={item.link.href}
                variant={item.highlight ? 'primary' : 'secondary'}
                className="mt-auto self-start"
              >
                {item.link.label}
                <span className="sr-only">&nbsp;{item.link.hint}</span>
              </Button>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="exercises-title">
        <Title id="exercises-title" stacked {...exercises.title} />
        <ul className="mt-14 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {exercises.items.map((item) => (
            <li key={item.title} className="border-t border-line py-6">
              <h3 className="t-h3">{item.title}</h3>
              <p className="mt-3 text-mist">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[44rem] text-ink">{exercises.note}</p>
      </Section>

      <Section tone="deep" labelledBy="deliverables-title">
        <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <div>
            <Title id="deliverables-title" stacked {...deliverables.title} />
            {workshopPhoto ? <Photo photo={workshopPhoto} sizes="(min-width: 1024px) 380px, 100vw" className="mt-10" /> : null}
          </div>
          <dl className="border-t border-line">
            {deliverables.items.map((item) => (
              <div key={item.title} className="relative border-b border-line py-6 pl-14">
                <dt className="t-h3">
                  <Icon name={item.icon} className="absolute left-0 top-6 size-8" />
                  {item.title}
                </dt>
                <dd className="mt-2 text-mist">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section labelledBy="programme-title">
        <Title id="programme-title" stacked {...programme.title} />
        <ol className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {programme.items.map((item, i) => (
            <li key={item.title} className="border-t border-line py-6">
              <p className="t-num t-small font-medium text-signal">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="t-h3 mt-3">{item.title}</h3>
              <p className="mt-3 text-mist">{item.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-x-16">
          <div>
            <Title as="h3" {...audience.title} />
            <p className="mt-4 text-ink">{audience.items.join(' · ')}</p>
            <p className="mt-3 text-mist">{audience.note}</p>
          </div>
          <div>
            <Title as="h3" {...tools.title} />
            <p className="mt-4 text-ink">{tools.items.map((id) => getMarque(id).nom).join(' · ')}</p>
            <p className="mt-3 text-mist">{tools.text}</p>
          </div>
        </div>
      </Section>

      <Section tone="deep" labelledBy="speaker-title">
        <div className="grid gap-10 md:grid-cols-[minmax(0,16rem)_1fr] md:gap-16">
          <div className="relative aspect-[4/5] w-full max-w-[16rem] overflow-hidden rounded-card border border-line">
            <Image
              src={speaker.photo.src}
              alt={speaker.photo.alt}
              fill
              sizes="256px"
              className="object-cover object-top saturate-[0.8]"
            />
          </div>
          <div>
            <Title id="speaker-title" stacked {...speaker.title} />
            <h3 className="t-h3 mt-7">{speaker.name}</h3>
            <p className="t-small mt-1 font-medium text-signal">{speaker.role}</p>
            <p className="t-lede mt-5 max-w-[40rem]">{speaker.text}</p>
            {certifications.items.length > 0 ? (
              <div className="mt-9">
                <p className="t-small mb-4 text-mist">{speaker.badges}</p>
                <Badges headingLevel="h4" />
              </div>
            ) : null}
            <Button href={speaker.link.href} variant="link" className="mt-8">
              {speaker.link.label}
            </Button>
          </div>
        </div>
      </Section>

      <Section id="prochaine-session" labelledBy="session-title">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <Title id="session-title" stacked {...sessions.title} />
            <p className="t-lede mt-8">{workshopSessions.length > 0 ? sessions.open : sessions.empty}</p>
            {workshopSessions.length > 0 ? (
              <ul className="mt-8 border-t border-line">
                {workshopSessions.map((session) => (
                  <li key={`${session.date}-${session.place}`} className="t-num border-b border-line py-5 text-ink">
                    {formatDate(session.date)} · {session.time} · {session.place}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <WorkshopForm />
        </div>
      </Section>

      <Section tone="deep" labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <Title id="faq-title" stacked {...faqTitle} />
          <Faq items={ateliers.faq} />
        </div>
      </Section>

      <FinalCta {...ateliers.closing} />
    </>
  )
}
