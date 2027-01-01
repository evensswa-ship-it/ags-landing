import type { Metadata } from 'next'
import FinalCta from '@/components/layout/FinalCta'
import PageHero from '@/components/layout/PageHero'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import Title from '@/components/ui/Title'
import RealisationCard from '@/components/visuals/RealisationCard'
import ResourceList from '@/components/visuals/ResourceList'
import { realisations } from '@/data/realisations'
import { ressources } from '@/data/ressources'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(ressources)

/** Les outils déjà présentés en fiche ne sont pas répétés dans la liste. */
const shown = new Set(realisations.items.map((item) => item.link.href))
const reading = ressources.items.filter((item) => !shown.has(item.href))

export default function RessourcesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(ressources)} />
      <PageHero title={ressources.hero.title} intro={ressources.hero.intro} />
      <Section tone="deep" labelledBy="tools-title">
        <Title id="tools-title" stacked {...realisations.title} />
        <p className="t-lede mt-6">{realisations.text}</p>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {realisations.items.map((item) => (
            <RealisationCard key={item.id} item={item} />
          ))}
        </div>
      </Section>
      <Section labelledBy="reading-title">
        <Title id="reading-title" stacked {...ressources.reading} />
        <div className="mt-12">
          <ResourceList items={reading} />
        </div>
      </Section>
      <FinalCta tone="deep" {...ressources.closing} />
    </>
  )
}
