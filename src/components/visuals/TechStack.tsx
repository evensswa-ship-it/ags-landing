import BrandLogo from '@/components/ui/BrandLogo'
import Title from '@/components/ui/Title'
import { marques, technologies, type Marque } from '@/data/marques'

/** Utilisées avant « à étudier », marques avec symbole avant les noms seuls : l’alignement reste régulier. */
const rank = (marque: Marque) => (marque.usage === 'a-etudier' ? 2 : 0) + (marque.logo ? 0 : 1)
const catalogue = (marques as readonly Marque[])
  .filter((marque) => marque.catalogue !== false)
  .sort((a, b) => rank(a) - rank(b))

/** Technologies par catégorie, une seule légende. Celles « à étudier » le disent sous leur nom. */
export default function TechStack({ id = 'tech-title' }: { id?: string }) {
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[6fr_6fr] lg:items-end lg:gap-20">
        <Title id={id} stacked {...technologies.title} />
        <p className="t-lede font-medium !text-ink">{technologies.text}</p>
      </div>
      <div className="mt-14 border-t border-line">
        {technologies.categories.map((category) => (
          <div key={category.id} className="grid gap-5 border-b border-line py-7 lg:grid-cols-[3fr_9fr] lg:gap-12">
            <h3 className="t-small font-medium text-mist lg:pt-2.5">{category.name}</h3>
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {catalogue
                .filter((marque) => marque.categorie === category.id)
                .map((marque) => (
                  <li key={marque.id} className="flex min-h-10 items-center">
                    <BrandLogo id={marque.id as (typeof marques)[number]['id']} detail />
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="t-small mt-8 text-mist">
        {technologies.legend} {technologies.notice}
      </p>
    </>
  )
}
