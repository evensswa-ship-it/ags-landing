import Image from 'next/image'
import Button from '@/components/ui/Button'
import Tag from '@/components/ui/Tag'
import { realisations, statutLabels, type Realisation } from '@/data/realisations'

const { labels } = realisations

/** Fiche d’un outil ou d’un démonstrateur : vraie capture, statut explicite, besoin, fonctionnement. */
export default function RealisationCard({ item }: { item: Realisation }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-line bg-night">
      {item.capture ? (
        <Image
          src={item.capture.src}
          alt={item.capture.alt}
          width={item.capture.width}
          height={item.capture.height}
          sizes="(min-width: 1024px) 580px, 100vw"
          className="w-full border-b border-line"
        />
      ) : null}
      <div className="flex grow flex-col items-start p-6 sm:p-8">
        <Tag>{statutLabels[item.statut]}</Tag>
        <h3 className="t-h3 mt-5">{item.nom}</h3>
        <dl className="mt-5 grid gap-4">
          <div>
            <dt className="t-small font-medium text-mist">{labels.besoin}</dt>
            <dd className="mt-1 text-ink">{item.besoin}</dd>
          </div>
          <div>
            <dt className="t-small font-medium text-mist">{labels.fonctionnement}</dt>
            <dd className="mt-1 text-ink">{item.fonctionnement}</dd>
          </div>
          <div>
            <dt className="t-small font-medium text-mist">{labels.technologies}</dt>
            <dd className="mt-1 text-ink">{item.technologies}</dd>
          </div>
        </dl>
        <div className="mt-auto pt-7">
          <Button href={item.link.href}>{item.link.label}</Button>
        </div>
      </div>
    </article>
  )
}
