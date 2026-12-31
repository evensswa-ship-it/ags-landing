import Link from 'next/link'

type Resource = { name: string; meta: string; text: string; href: string }

/** Liste de ressources : une ligne par ressource, toute la ligne est cliquable (même style que le blog). */
export default function ResourceList({ items, headingLevel = 'h3' }: { items: Resource[]; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel
  return (
    <ul className="border-t border-line">
      {items.map((item) => (
        <li key={item.href} className="border-b border-line">
          <Link href={item.href} className="group grid gap-3 py-8 lg:grid-cols-[3fr_9fr] lg:gap-12">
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
