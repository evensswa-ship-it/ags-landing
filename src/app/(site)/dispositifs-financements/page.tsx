import type { Metadata } from 'next'
import FinalCta from '@/components/layout/FinalCta'
import PageHero from '@/components/layout/PageHero'
import BrandLogo from '@/components/ui/BrandLogo'
import Button from '@/components/ui/Button'
import Faq from '@/components/ui/Faq'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import Title from '@/components/ui/Title'
import Goal from '@/components/visuals/Goal'
import { faqTitle } from '@/data/accompagnements'
import { dispositifs, objectifs2030 } from '@/data/dispositifs'
import { getMarque } from '@/data/marques'
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(dispositifs)

export default function DispositifsPage() {
  const { hero, goals, list, role, support } = dispositifs
  return (
    <>
      <JsonLd data={[breadcrumbSchema(dispositifs), faqSchema(dispositifs.faq)]} />
      <PageHero title={hero.title} intro={hero.intro} />

      <Section tone="deep" labelledBy="goals-title">
        <Title id="goals-title" stacked {...goals.title} />
        <p className="t-lede mt-6 max-w-[38rem]">{goals.text}</p>
        <ul className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-3">
          {objectifs2030.items.map((item) => (
            <li key={item.who}>
              <Goal value={item.value} label={objectifs2030.label}>
                {item.who}
              </Goal>
            </li>
          ))}
        </ul>
        <Button href={objectifs2030.source.href} variant="link" className="t-small mt-10">
          {objectifs2030.source.label}
        </Button>
      </Section>

      <Section labelledBy="list-title">
        <Title id="list-title" stacked {...list.title} />
        <div className="mt-14 border-t border-line">
          {list.items.map((item) => (
            <article key={item.id} className="grid gap-6 border-b border-line py-9 lg:grid-cols-[4fr_8fr] lg:gap-16">
              <div>
                <h3>
                  <BrandLogo id={item.id} />
                </h3>
                <p className="t-small mt-2 font-medium text-signal">{item.kind}</p>
              </div>
              <div>
                <p className="t-lede !text-ink">{item.role}</p>
                <dl className="mt-6 grid gap-4">
                  {item.facts.map((fact) => (
                    <div key={fact.label} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
                      <dt className="t-small text-mist">{fact.label}</dt>
                      <dd className="text-ink">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <Button href={getMarque(item.id).url} variant="link" className="mt-6">
                  {list.linkLabel} · {getMarque(item.id).nom}
                </Button>
              </div>
            </article>
          ))}
        </div>
        <p className="t-small mt-8 text-mist">{list.checked}</p>
        <p className="t-small mt-6 font-medium text-mist">{list.sourcesLabel}</p>
        <ul className="mt-2 grid justify-items-start gap-2">
          {list.sources.map((source) => (
            <li key={source.href}>
              <Button href={source.href} variant="link" className="t-small">
                {source.label}
              </Button>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="deep" labelledBy="role-title">
        <Title id="role-title" stacked {...role.title} />
        <p className="t-lede mt-6 max-w-[38rem]">{role.intro}</p>
        <ol className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
          {role.steps.map((step, i) => (
            <li key={step.title} className="border-t border-line py-6">
              <p className="t-num t-small font-medium text-signal">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-ink">{step.title}</h3>
              <p className="mt-3 text-mist">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="support-title">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Title id="support-title" stacked {...support.title} />
          <div>
            <p className="t-lede !text-ink">{support.text}</p>
            <Button href={role.cta.href} className="mt-9">
              {role.cta.label}
            </Button>
            <p className="t-small mt-9 border-t border-line pt-5 text-mist">{support.notice}</p>
          </div>
        </div>
      </Section>

      <Section tone="deep" labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <Title id="faq-title" stacked {...faqTitle} />
          <Faq items={dispositifs.faq} />
        </div>
      </Section>

      <FinalCta {...dispositifs.closing} />
    </>
  )
}
