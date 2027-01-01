import Link from 'next/link'
import type { CSSProperties } from 'react'
import Icon from '@/components/ui/Icon'
import type { LadderItem } from '@/data/accompagnements'

type Labels = { list: string; audience?: string }

/**
 * Échelle : étapes reliées par une ligne, mêmes nœuds que le flux.
 * `full` (page Accompagnements) : prix, pour qui, trois puces. `compact` (accueil, pages locales) :
 * nom, promesse et lien. `highlight` donne l’accent à une seule étape.
 */
export default function OfferLadder({
  items,
  labels,
  variant = 'full',
  headingLevel = 'h2',
}: {
  items: LadderItem[]
  labels: Labels
  variant?: 'full' | 'compact'
  headingLevel?: 'h2' | 'h3'
}) {
  const Heading = headingLevel
  const full = variant === 'full'
  return (
    <ol aria-label={labels.list} className="ladder" style={{ '--ladder-count': items.length } as CSSProperties}>
      {items.map((item, i) => (
        <li
          key={item.id}
          id={full ? item.id : undefined}
          className="ladder-step"
          data-entry={item.highlight ? '' : undefined}
          data-last={i === items.length - 1 ? '' : undefined}
        >
          <span className="ladder-node" aria-hidden="true" />
          <div
            className={`ladder-body rounded-card border ${item.highlight ? 'border-signal/50 bg-deep' : 'border-transparent'}`}
          >
            {item.icon ? <Icon name={item.icon} className="mb-5 size-9" /> : null}
            <p className="t-num t-small font-medium text-mist">
              {String(i + 1).padStart(2, '0')}
              {item.highlight ? <span className="text-signal"> · {item.highlight}</span> : null}
            </p>
            <Heading className="mt-2 font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
              {item.name}
            </Heading>
            {item.offer ? <p className="mt-2 font-medium text-signal">{item.offer}</p> : null}
            {full && item.headline ? (
              <p className="t-num mt-3 font-display text-[clamp(1.75rem,2.3vw,2.1rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                {item.headline}
                {item.unit ? (
                  <span className="t-small mt-2 block font-sans font-medium tracking-normal text-mist">{item.unit}</span>
                ) : null}
              </p>
            ) : null}
            {full && item.format ? <p className="t-small mt-2 text-mist">{item.format}</p> : null}
            <p className={`mt-4 ${full ? 'font-medium' : ''} text-ink`}>{item.promise}</p>
            {full && item.audience ? (
              <p className="t-small mt-4 text-mist">
                <span className="font-medium text-ink">{labels.audience} : </span>
                {item.audience}
              </p>
            ) : null}
            {full && item.includes ? (
              <ul className="t-small mt-5">
                {item.includes.map((line) => (
                  <li key={line} className="border-t border-line py-3 text-ink">
                    {line}
                  </li>
                ))}
              </ul>
            ) : null}
            <Link
              href={item.link.href}
              className="mt-4 inline-block font-medium text-signal underline decoration-signal/40 underline-offset-[6px] transition-colors duration-200 hover:decoration-signal"
            >
              {item.link.label}
            </Link>
          </div>
        </li>
      ))}
    </ol>
  )
}
