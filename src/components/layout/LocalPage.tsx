import FinalCta from '@/components/layout/FinalCta'
import Button from '@/components/ui/Button'
import Faq from '@/components/ui/Faq'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import Title from '@/components/ui/Title'
import OfferLadder from '@/components/visuals/OfferLadder'
import UseCaseCard from '@/components/visuals/UseCaseCard'
import { ladderLabels, piliers, pillarsTeaser } from '@/data/accompagnements'
import { localLabels, type LocalPageData } from '@/data/local'
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/seo'

/** Page locale (Normandie, Paris) : même trame, textes propres à chaque territoire. */
export default function LocalPage({ data }: { data: LocalPageData }) {
  const schemas = [
    breadcrumbSchema(data),
    serviceSchema({ name: data.serviceName, description: data.meta.description, path: data.path, areaServed: data.area }),
    faqSchema(data.faq),
  ]

  return (
    <>
      <JsonLd data={schemas} />

      <section aria-labelledby="page-title" className="hero-bg px-5 pb-16 pt-16 sm:px-8 sm:pt-24 lg:pb-24">
        <div className="mx-auto max-w-page">
          <p className="t-small font-medium text-mist">{data.hero.eyebrow}</p>
          <Title as="h1" size="h2" id="page-title" stacked className="mt-6 max-w-[24ch]" {...data.hero.title} />
          <p className="t-lede mt-8 max-w-[38rem] text-ink">{data.hero.intro}</p>
          <Button href={localLabels.closing.primary.href} className="mt-9">
            {localLabels.closing.primary.label}
          </Button>
        </div>
      </section>

      <Section tone="deep" labelledBy="context-title">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Title id="context-title" stacked {...data.context.title} />
          <div>
            {data.context.paragraphs.map((paragraph, i) => (
              <p key={paragraph} className={i === 0 ? 't-lede text-ink' : 'mt-5 text-mist'}>
                {paragraph}
              </p>
            ))}
            {data.context.link ? (
              <Button href={data.context.link.href} variant="link" className="mt-8">
                {data.context.link.label}
              </Button>
            ) : null}
          </div>
        </div>
      </Section>

      <Section labelledBy="cases-title">
        <Title id="cases-title" stacked className="max-w-[24ch]" {...localLabels.casesTitle} />
        <div className="mt-14 grid gap-14">
          {data.cases.map((item) => (
            <UseCaseCard key={item.title} item={item} />
          ))}
        </div>
        <Button href={localLabels.casesLink.href} variant="link" className="mt-12">
          {localLabels.casesLink.label}
        </Button>
      </Section>

      <Section tone="deep" labelledBy="offers-title">
        <Title id="offers-title" stacked {...pillarsTeaser.title} />
        <p className="t-lede mt-6 max-w-[38rem]">{pillarsTeaser.text}</p>
        <div className="mt-12">
          <OfferLadder items={piliers} labels={ladderLabels} variant="compact" headingLevel="h3" />
        </div>
        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:gap-10">
          <Button href={pillarsTeaser.link.href} variant="link">
            {pillarsTeaser.link.label}
          </Button>
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <Title id="faq-title" stacked {...localLabels.faqTitle} />
          <Faq items={data.faq} />
        </div>
      </Section>

      <FinalCta tone="deep" {...localLabels.closing} />
    </>
  )
}
