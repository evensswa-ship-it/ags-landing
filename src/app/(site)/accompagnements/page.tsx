import type { Metadata } from 'next'
import FinalCta from '@/components/layout/FinalCta'
import Button from '@/components/ui/Button'
import Faq from '@/components/ui/Faq'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import Title from '@/components/ui/Title'
import Flow from '@/components/visuals/Flow'
import FundingNote from '@/components/visuals/FundingNote'
import OfferLadder from '@/components/visuals/OfferLadder'
import { accompagnements, ladderLabels, piliers } from '@/data/accompagnements'
import { site } from '@/data/site'
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(accompagnements)

export default function AccompagnementsPage() {
  const { hero, start, mission, advice, faq } = accompagnements
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(accompagnements),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: piliers.map((item, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: item.name,
              url: `${site.url}${item.link.href}`,
            })),
          },
          faqSchema(faq.items),
        ]}
      />

      <section aria-labelledby="page-title" className="bg-night px-5 pb-[clamp(4.5rem,11vw,9.5rem)] pt-12 sm:px-8 sm:pt-16">
        <div className="mx-auto max-w-page">
          <div className="grid gap-8 lg:grid-cols-[8fr_4fr] lg:items-end lg:gap-12">
            <Title as="h1" size="h2" id="page-title" stacked className="text-[clamp(2.05rem,3.9vw,3.25rem)]" {...hero.title} />
            <div>
              <p className="t-lede text-ink">{hero.text}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href={hero.primary.href}>{hero.primary.label}</Button>
                <p className="t-small text-mist">{hero.place}</p>
              </div>
            </div>
          </div>
          <div className="mt-12 lg:mt-14">
            <OfferLadder items={piliers} labels={ladderLabels} />
          </div>
        </div>
      </section>

      <Section tone="deep" labelledBy="start-title">
        <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <Title id="start-title" stacked {...start.title} />
          <ul className="border-t border-line">
            {start.items.map((item) => (
              <li
                key={item.situation}
                className="flex flex-col gap-3 border-b border-line py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10"
              >
                <p className="t-lede !text-ink">{item.situation}</p>
                <p className="t-small shrink-0 text-mist">
                  {start.label}{' '}
                  <Button href={item.link.href} variant="link">
                    {item.link.label}
                  </Button>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="mission-title">
        <Title id="mission-title" stacked {...mission.title} />
        <p className="t-lede mt-6 max-w-[38rem]">{mission.text}</p>
        <div className="mt-14">
          <Flow steps={mission.steps} label={mission.label} />
        </div>
      </Section>

      <Section tone="deep" labelledBy="advice-title">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <Title id="advice-title" stacked {...advice.title} />
            <p className="t-lede mt-8">{advice.text}</p>
          </div>
          <dl className="border-t border-line">
            {advice.items.map((item) => (
              <div key={item.title} className="border-b border-line py-5">
                <dt className="font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{item.title}</dt>
                <dd className="mt-2 text-mist">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <div>
            <Title id="faq-title" stacked {...faq.title} />
            <FundingNote />
          </div>
          <Faq items={faq.items} />
        </div>
      </Section>

      <FinalCta tone="deep" {...accompagnements.closing} />
    </>
  )
}
