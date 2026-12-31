import type { Metadata } from 'next'
import Link from 'next/link'
import FinalCta from '@/components/layout/FinalCta'
import PageHero from '@/components/layout/PageHero'
import Button from '@/components/ui/Button'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import Title from '@/components/ui/Title'
import { casUsage } from '@/data/cas-usage'
import { expertises } from '@/data/expertises'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(expertises)

export default function ExpertisesPage() {
  const { hero, sectors, functions, approach } = expertises
  return (
    <>
      <JsonLd data={breadcrumbSchema(expertises)} />
      <PageHero title={hero.title} intro={hero.intro} />

      <Section tone="deep" labelledBy="sectors-title">
        <Title id="sectors-title" stacked {...sectors.title} />
        <ul className="mt-14 grid gap-x-14 gap-y-10 lg:grid-cols-2">
          {sectors.items.map((item) => (
            <li key={item.name} className="border-t border-line pt-7">
              <h3 className="t-h3">{item.name}</h3>
              <p className="t-lede mt-4">{item.text}</p>
              <Button href={item.link.href} variant="link" className="mt-6">
                {item.link.label}
              </Button>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="functions-title">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <Title id="functions-title" stacked {...functions.title} />
            <p className="t-lede mt-8">{functions.text}</p>
            <Button href={functions.link.href} variant="link" className="mt-8">
              {functions.link.label}
            </Button>
          </div>
          <ul className="border-t border-line">
            {casUsage.groups.map((group) => (
              <li key={group.id} className="border-b border-line">
                <Link href={`${casUsage.path}#${group.id}`} className="group block py-6">
                  <h3 className="t-h3 transition-colors duration-200 group-hover:text-signal">{group.name}</h3>
                  <p className="mt-2 text-mist">{group.cases.map((item) => item.title).join(' · ')}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="deep" labelledBy="approach-title">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Title id="approach-title" stacked {...approach.title} />
          <p className="t-lede !text-ink">{approach.text}</p>
        </div>
      </Section>

      <FinalCta {...expertises.closing} />
    </>
  )
}
