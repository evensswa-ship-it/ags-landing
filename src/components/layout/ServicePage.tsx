import FinalCta from '@/components/layout/FinalCta'
import Button from '@/components/ui/Button'
import Faq from '@/components/ui/Faq'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import Tag from '@/components/ui/Tag'
import Title from '@/components/ui/Title'
import Flow from '@/components/visuals/Flow'
import FundingNote from '@/components/visuals/FundingNote'
import TechStack from '@/components/visuals/TechStack'
import { accompagnements, faqTitle, type ServicePageData } from '@/data/accompagnements'
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/seo'

/** Page d’un accompagnement (conseil, intégration, direction IA) : même trame, blocs optionnels. */
export default function ServicePage({ data }: { data: ServicePageData }) {
  // Les fonds alternent selon les blocs réellement affichés.
  let index = 0
  const tone = () => (index++ % 2 === 0 ? 'deep' : 'night')
  const { hero, situations, flow, blocks, month, deliverables, pricing } = data

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(data, accompagnements),
          serviceSchema({ name: data.serviceName, description: data.meta.description, path: data.path }),
          faqSchema(data.faq),
        ]}
      />

      <section aria-labelledby="page-title" className="hero-bg px-5 pb-16 pt-16 sm:px-8 sm:pt-24 lg:pb-24">
        <div className="mx-auto max-w-page">
          <p className="t-small font-medium text-mist">{hero.eyebrow}</p>
          <Title as="h1" size="h2" id="page-title" stacked className="mt-6 max-w-[24ch]" {...hero.title} />
          <p className="t-lede mt-8 max-w-[38rem] text-ink">{hero.intro}</p>
          <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            {hero.secondary ? (
              <Button href={hero.secondary.href} variant="link">
                {hero.secondary.label}
              </Button>
            ) : null}
          </div>
          {hero.points ? (
            <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
              {hero.points.map((point) => (
                <li
                  key={point}
                  className="border-t border-line py-4 font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-ink"
                >
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      <Section tone={tone()} labelledBy="situations-title">
        <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <Title id="situations-title" stacked {...situations.title} />
          <ul className="border-t border-line">
            {situations.items.map((item) => (
              <li key={item} className="t-lede border-b border-line py-6 !text-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {flow ? (
        <Section tone={tone()} labelledBy="flow-title">
          <Title id="flow-title" stacked {...flow.title} />
          <p className="t-lede mt-6 max-w-[38rem]">{flow.intro}</p>
          <div className="mt-14">
            <Flow steps={flow.steps} label={flow.label} />
          </div>
        </Section>
      ) : null}

      <Section tone={tone()} labelledBy="blocks-title">
        <Title id="blocks-title" stacked {...blocks.title} />
        {blocks.intro ? <p className="t-lede mt-6 max-w-[38rem]">{blocks.intro}</p> : null}
        <div className={`mt-14 grid gap-x-14 gap-y-12 ${blocks.groups.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
          {blocks.groups.map((group) => (
            <div key={group.name}>
              <h3 className="t-h3 text-signal">{group.name}</h3>
              <dl className="mt-6">
                {group.items.map((item) => (
                  <div key={item.title} className="border-t border-line py-5">
                    <dt className="font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{item.title}</dt>
                    <dd className="mt-2 text-mist">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      {month ? (
        <Section id="mois-type" tone={tone()} labelledBy="month-title">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <Title id="month-title" stacked {...month.title} />
            <Tag />
          </div>
          <p className="t-lede mt-6 max-w-[38rem]">{month.intro}</p>
          <ol className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {month.weeks.map((week) => (
              <li key={week.when} className="border-t border-line py-6">
                <p className="t-num t-small font-medium text-signal">{week.when}</p>
                <h3 className="t-h3 mt-3">{week.title}</h3>
                <p className="mt-3 text-mist">{week.text}</p>
              </li>
            ))}
          </ol>
          <p className="t-small mt-6 text-mist">{month.note}</p>
        </Section>
      ) : null}

      {deliverables ? (
        <Section tone={tone()} labelledBy="deliverables-title">
          <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
            <Title id="deliverables-title" stacked {...deliverables.title} />
            <div>
              <ul className="border-t border-line">
                {deliverables.items.map((item) => (
                  <li key={item} className="t-lede border-b border-line py-6 !text-ink">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-mist">{deliverables.note}</p>
            </div>
          </div>
        </Section>
      ) : null}

      {data.technologies ? (
        <Section tone={tone()} labelledBy="tech-title">
          <TechStack />
        </Section>
      ) : null}

      <Section tone={tone()} labelledBy="pricing-title">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Title id="pricing-title" stacked {...pricing.title} />
          <div>
            <p className="t-lede text-ink">{pricing.text}</p>
            <Button href={pricing.link.href} variant="link" className="mt-7">
              {pricing.link.label}
            </Button>
          </div>
        </div>
      </Section>

      <Section tone={tone()} labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <div>
            <Title id="faq-title" stacked {...faqTitle} />
            {data.fundingNote ? <FundingNote /> : null}
          </div>
          <Faq items={data.faq} />
        </div>
      </Section>

      <FinalCta tone={tone()} {...data.closing} />
    </>
  )
}
