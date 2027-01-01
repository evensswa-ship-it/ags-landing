import { Fragment } from 'react'
import Tag from '@/components/ui/Tag'
import { casUsage, type UseCase } from '@/data/cas-usage'
import { getMarque } from '@/data/marques'

const { labels } = casUsage

/** Un cas d’usage illustratif : situation, solution, bénéfice, validation humaine, technologies, indicateur. */
export default function UseCaseCard({
  item,
  headingLevel = 'h3',
  compact = false,
}: {
  item: UseCase
  headingLevel?: 'h2' | 'h3'
  /** Accueil : une situation et un bénéfice. L’étiquette « Exemple illustratif » est alors sur la section. */
  compact?: boolean
}) {
  const Heading = headingLevel
  if (compact) {
    return (
      <article className="border-t border-line pt-6">
        <Heading className="t-h3">{item.title}</Heading>
        <p className="mt-4 text-mist">{item.today}</p>
        <p className="mt-4 font-medium text-ink">{item.benefit}</p>
      </article>
    )
  }
  return (
    <article className="border-t border-line pt-7">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <Heading className="t-h3">{item.title}</Heading>
        <Tag />
      </div>
      <dl className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-8">
        <div>
          <dt className="t-small font-medium text-mist">{labels.today}</dt>
          <dd className="mt-2 text-ink">{item.today}</dd>
        </div>
        <div>
          <dt className="t-small font-medium text-signal">{labels.solution}</dt>
          <dd className="mt-2 text-ink">{item.solution}</dd>
        </div>
        <div>
          <dt className="t-small font-medium text-mist">{labels.benefit}</dt>
          <dd className="mt-2 text-ink">{item.benefit}</dd>
        </div>
        <div>
          <dt className="t-small font-medium text-human">{labels.human}</dt>
          <dd className="mt-2 text-ink">{item.human}</dd>
        </div>
        <div>
          <dt className="t-small font-medium text-mist">{labels.tools}</dt>
          <dd className="mt-2 text-ink">
            {item.tools.map((id, i) => (
              <Fragment key={id}>
                {i > 0 ? ' · ' : ''}
                {getMarque(id).nom}
              </Fragment>
            ))}
          </dd>
        </div>
        <div>
          <dt className="t-small font-medium text-mist">{labels.metric}</dt>
          <dd className="mt-2 text-ink">{item.metric}</dd>
        </div>
      </dl>
    </article>
  )
}
