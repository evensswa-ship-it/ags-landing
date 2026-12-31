import type { Metadata } from 'next'
import FinalCta from '@/components/layout/FinalCta'
import PageHero from '@/components/layout/PageHero'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import AgentAvatar from '@/components/visuals/AgentAvatar'
import UseCaseCard from '@/components/visuals/UseCaseCard'
import { casUsage } from '@/data/cas-usage'
import { expertises } from '@/data/expertises'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(casUsage)

export default function CasUsagePage() {
  const { groups, labels } = casUsage
  return (
    <>
      <JsonLd data={breadcrumbSchema(casUsage, expertises)} />
      <PageHero title={casUsage.title} intro={casUsage.intro} />

      {groups.map((group, index) => (
        <Section key={group.id} id={group.id} tone={index % 2 === 0 ? 'deep' : 'night'} labelledBy={`${group.id}-title`}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-16">
            <div className="grid gap-7 lg:sticky lg:top-28 lg:self-start">
              <h2 id={`${group.id}-title`} className="t-h2 text-[clamp(1.75rem,2.7vw,2.25rem)]">
                {group.name}
              </h2>
              <AgentAvatar {...group.avatar} kind={labels.agentKind} role={group.name} />
            </div>
            <div className="grid gap-14">
              {group.cases.map((item) => (
                <UseCaseCard key={item.title} item={item} />
              ))}
            </div>
          </div>
          {index === groups.length - 1 ? <p className="t-small mt-14 text-mist">{labels.aiNotice}</p> : null}
        </Section>
      ))}

      <FinalCta tone="night" {...casUsage.closing} />
    </>
  )
}
