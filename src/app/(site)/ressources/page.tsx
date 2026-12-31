import type { Metadata } from 'next'
import FinalCta from '@/components/layout/FinalCta'
import PageHero from '@/components/layout/PageHero'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import ResourceList from '@/components/visuals/ResourceList'
import { ressources } from '@/data/ressources'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(ressources)

export default function RessourcesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(ressources)} />
      <PageHero title={ressources.hero.title} intro={ressources.hero.intro} />
      <Section tone="deep" className="!pt-16">
        <ResourceList items={ressources.items} headingLevel="h2" />
      </Section>
      <FinalCta {...ressources.closing} />
    </>
  )
}
