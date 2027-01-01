import type { Metadata } from 'next'
import FinalCta from '@/components/layout/FinalCta'
import PageHero from '@/components/layout/PageHero'
import JsonLd from '@/components/ui/JsonLd'
import Section from '@/components/ui/Section'
import Title from '@/components/ui/Title'
import RealisationCard from '@/components/visuals/RealisationCard'
import VideoPlayer from '@/components/VideoPlayer'
import ResourceList from '@/components/visuals/ResourceList'
import { realisations } from '@/data/realisations'
import { ressources } from '@/data/ressources'
import { videoGroups, videoTexts } from '@/data/videos'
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
      {videoGroups.length > 0 ? (
        <Section id="videos" tone="deep" labelledBy="videos-title">
          <Title id="videos-title" stacked {...videoTexts.grid} />
          {videoGroups.map((group) => (
            <div key={group.id} className="mt-12">
              <h3 className="t-small font-semibold text-signal">{group.label}</h3>
              <ul className="mt-6 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((video) => (
                  <li key={video.id}>
                    <VideoPlayer video={video} headingLevel="h4" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      ) : null}
      <FinalCta tone={videoGroups.length > 0 ? 'night' : 'deep'} {...ressources.closing} />
    </>
  )
}
