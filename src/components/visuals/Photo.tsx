import Image from 'next/image'

export type PhotoData = { src: string; width: number; height: number; alt: string; caption?: string; credit?: string }

/** Photographie réelle, sans filtre ni texte posé dessus. Le crédit du photographe reste toujours visible. */
export default function Photo({
  photo,
  sizes,
  eager = false,
  className = '',
}: {
  photo: PhotoData
  sizes: string
  /** Photo du premier écran : chargée tout de suite. Les autres attendent le défilement. */
  eager?: boolean
  className?: string
}) {
  const legend = [photo.caption, photo.credit].filter(Boolean).join(' ')
  return (
    <figure className={className}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        className="h-auto w-full rounded-card border border-line"
      />
      {legend ? <figcaption className="t-small mt-3 text-mist">{legend}</figcaption> : null}
    </figure>
  )
}
