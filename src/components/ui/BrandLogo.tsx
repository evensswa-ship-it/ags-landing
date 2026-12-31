import Image from 'next/image'
import { getMarque, type MarqueId } from '@/data/marques'

/**
 * Un logo « à confirmer » ne s’affiche qu’en aperçu Vercel, ou en local avec BRAND_PREVIEW=1.
 * Partout ailleurs, production comprise, le nom s’affiche en texte.
 */
const previewLogos = process.env.VERCEL_ENV === 'preview' || process.env.BRAND_PREVIEW === '1'

/** Nom d’une marque, avec son logo officiel quand son usage est permis. Composant serveur uniquement. */
export default function BrandLogo({
  id,
  detail = false,
  muted = false,
}: {
  id: MarqueId
  /** Affiche la précision du registre (Outlook, Teams…). */
  detail?: boolean
  muted?: boolean
}) {
  const marque = getMarque(id)
  const showLogo = marque.logo && (marque.statut === 'autorise' || (marque.statut === 'a-confirmer' && previewLogos))
  return (
    <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
      {showLogo && marque.logo ? (
        <Image
          src={marque.logo.src}
          alt={marque.alt}
          width={marque.logo.width}
          height={marque.logo.height}
          unoptimized
          className="w-auto"
          style={{ height: `${marque.logo.display / 16}rem` }}
        />
      ) : (
        <span
          className={`font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] ${muted ? 'text-mist' : 'text-ink'}`}
        >
          {marque.nom}
        </span>
      )}
      {detail && marque.detail ? <span className="t-small text-mist">{marque.detail}</span> : null}
    </span>
  )
}
