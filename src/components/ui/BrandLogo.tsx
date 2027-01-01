import Image from 'next/image'
import { getMarque, technologies, type MarqueId } from '@/data/marques'

/**
 * Un logo « à confirmer » ne s’affiche qu’en aperçu Vercel, ou en local avec BRAND_PREVIEW=1.
 * Les logos « affiche » et « autorise » sont visibles partout, production comprise.
 */
const previewLogos = process.env.VERCEL_ENV === 'preview' || process.env.BRAND_PREVIEW === '1'

/**
 * Nom d’une marque, précédé de son symbole officiel selon son statut dans le registre. Le symbole n’est jamais
 * recoloré : il est posé sur une plaque claire, de même taille pour toutes les marques.
 * Composant serveur uniquement.
 */
export default function BrandLogo({
  id,
  detail = false,
}: {
  id: MarqueId
  /** Affiche les produits concernés (Outlook, Teams…) et la mention « à étudier ». */
  detail?: boolean
}) {
  const marque = getMarque(id)
  const { logo } = marque
  const showLogo = logo && (marque.statut === 'autorise' || marque.statut === 'affiche' || (marque.statut === 'a-confirmer' && previewLogos))
  const study = detail && marque.usage === 'a-etudier'
  const note = study ? technologies.studyLabel : detail ? marque.detail : undefined
  return (
    <span className="inline-flex items-center gap-3">
      {showLogo ? (
        <span className="grid size-10 shrink-0 place-items-center rounded-[0.625rem] bg-ink">
          <Image
            src={logo.src}
            alt={marque.alt}
            width={logo.width}
            height={logo.height}
            unoptimized
            className="w-auto"
            style={{ height: `${logo.display / 16}rem` }}
          />
        </span>
      ) : null}
      <span>
        <span
          className={`block font-display text-[1.125rem] font-semibold leading-tight tracking-[-0.02em] ${study ? 'text-mist' : 'text-ink'}`}
        >
          {marque.nom}
        </span>
        {note ? <span className="t-small mt-0.5 block text-mist">{note}</span> : null}
      </span>
    </span>
  )
}
