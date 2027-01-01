import Link from 'next/link'

type Resource = { name: string; meta: string; text: string; href: string }

/** Ressources : une ligne par ressource (page), ou trois colonnes (accueil). Tout le bloc est cliquable. */
export default function ResourceList({
  items,
  headingLevel = 'h3',
  columns = false,
}: {
  items: Resource[]
  headingLevel?: 'h2' | 'h3'
  columns?: boolean
}) {
  const Heading = headingLevel
  return (
    <ul className={columns ? 'grid gap-x-12 md:grid-cols-3' : 'border-t border-line'}>
      {items.map((item) => (
        <li key={item.href} className={columns ? 'border-t border-line' : 'border-b border-line'}>
          <Link
            href={item.href}
            className={`group grid gap-3 ${columns ? 'py-6' : 'py-8 lg:grid-cols-[3fr_9fr] lg:gap-12'}`}
          >
            <p className="t-small text-mist">{item.meta}</p>
            <div>
              <Heading className="t-h3 transition-colors duration-200 group-hover:text-signal">{item.name}</Heading>
              <p className="mt-3 max-w-[44rem] text-mist">{item.text}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
