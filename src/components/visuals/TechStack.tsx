import BrandLogo from '@/components/ui/BrandLogo'
import Title from '@/components/ui/Title'
import { marques, technologies, type MarqueUsage } from '@/data/marques'

const usages: Exclude<MarqueUsage, 'institution'>[] = ['utilisee', 'a-etudier']

/** Technologies par catégorie : celles déjà utilisées d’abord, puis celles à étudier. Jamais de mur de logos. */
export default function TechStack({ id = 'tech-title' }: { id?: string }) {
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-20">
        <Title id={id} stacked {...technologies.title} />
        <p className="t-lede">{technologies.text}</p>
      </div>
      <div className="mt-14 border-t border-line">
        {technologies.categories.map((category) => (
          <div key={category.id} className="grid gap-5 border-b border-line py-7 lg:grid-cols-[3fr_9fr] lg:gap-12">
            <h3 className="t-small font-medium text-mist lg:pt-1">{category.name}</h3>
            <dl className="grid gap-6">
              {usages.map((usage) => {
                const items = marques.filter((marque) => marque.categorie === category.id && marque.usage === usage)
                if (items.length === 0) return null
                const used = usage === 'utilisee'
                return (
                  <div key={usage}>
                    <dt className={`t-small ${used ? 'text-signal' : 'text-mist'}`}>{technologies.labels[usage]}</dt>
                    <dd className="mt-3">
                      <ul className="flex flex-wrap items-center gap-x-9 gap-y-4">
                        {items.map((marque) => (
                          <li key={marque.id}>
                            <BrandLogo id={marque.id} detail muted={!used} />
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
        ))}
      </div>
      <p className="t-small mt-8 text-mist">{technologies.notice}</p>
    </>
  )
}
