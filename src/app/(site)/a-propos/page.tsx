import type { Metadata } from 'next'
import Image from 'next/image'
import FinalCta from '@/components/layout/FinalCta'
import PageHero from '@/components/layout/PageHero'
import Button from '@/components/ui/Button'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import Title from '@/components/ui/Title'
import Badges from '@/components/visuals/Badges'
import Ecosystem from '@/components/visuals/Ecosystem'
import { aPropos } from '@/data/a-propos'
import { certifications } from '@/data/certifications'
import { ecosystem } from '@/data/home'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(aPropos)

export default function AProposPage() {
  const { partners } = aPropos
  return (
    <>
      <JsonLd data={breadcrumbSchema(aPropos)} />
      <PageHero title={aPropos.title} intro={aPropos.intro} />

      {aPropos.people.map((person, index) => (
        <Section key={person.name} tone={index % 2 === 0 ? 'deep' : 'night'}>
          <article className="grid gap-10 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16 lg:gap-24">
            <div className="relative aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-card border border-line">
              <Image
                src={person.photo.src}
                alt={person.photo.alt}
                fill
                sizes="(min-width: 768px) 320px, 100vw"
                className="object-cover object-top saturate-[0.8]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-night to-transparent"
              />
            </div>
            <div>
              <h2 className="t-h2">{person.name}</h2>
              <p className="mt-3 font-medium text-signal">{person.role}</p>
              <div className="t-lede mt-8 grid max-w-[40rem] gap-5">
                {person.paragraphs.map((paragraph, i) => (
                  <p key={paragraph} className={i === 0 ? 'text-ink' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </article>
        </Section>
      ))}

      {certifications.items.length > 0 ? (
        <Section id="badges" tone="deep" labelledBy="badges-title">
          <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <div>
              <Title id="badges-title" stacked {...certifications.title} />
              <p className="t-lede mt-8">{certifications.text}</p>
            </div>
            <div>
              <Badges />
              <p className="t-small mt-6 text-mist">{certifications.notice}</p>
            </div>
          </div>
        </Section>
      ) : null}

      <Section labelledBy="ecosystem-title">
        <Ecosystem
          title={ecosystem.title}
          text={ecosystem.text}
          photo={ecosystem.photo}
          members={ecosystem.members}
          note={ecosystem.note}
        />
      </Section>

      <Section tone="deep" labelledBy="principles-title">
        <Title id="principles-title" stacked {...aPropos.principles.title} />
        <ul className="mt-14 grid gap-x-12 md:grid-cols-3">
          {aPropos.principles.items.map((item) => (
            <li key={item.title} className="border-t border-line py-6">
              <h3 className="t-h3">{item.title}</h3>
              <p className="mt-3 text-mist">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id={partners.id} labelledBy="partners-title">
        <Title id="partners-title" stacked className="max-w-[26ch]" {...partners.title} />
        <p className="t-lede mt-8 max-w-[40rem] !text-ink">{partners.intro}</p>

        <h3 className="t-small mt-14 font-semibold text-signal">{partners.audienceLabel}</h3>
        <ul className="mt-6 grid gap-x-14 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {partners.audience.map((item) => (
            <li key={item.title} className="border-t border-line pt-5">
              <h4 className="font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">{item.title}</h4>
              <p className="mt-2 text-mist">{item.text}</p>
            </li>
          ))}
        </ul>

        <h3 className="t-small mt-16 font-semibold text-mist">{partners.itemsLabel}</h3>
        <ul className="mt-6 grid gap-x-14 gap-y-6 lg:grid-cols-3">
          {partners.items.map((item) => (
            <li key={item.title} className="border-t border-line pt-5">
              <h4 className="font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{item.title}</h4>
              <p className="mt-2 text-mist">{item.text}</p>
            </li>
          ))}
        </ul>
        <Button href={partners.link.href} className="mt-12">
          {partners.link.label}
        </Button>
      </Section>

      <FinalCta tone="deep" {...aPropos.closing} />
    </>
  )
}
