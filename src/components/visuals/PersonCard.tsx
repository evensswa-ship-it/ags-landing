import Image from 'next/image'

export type Person = {
  name: string
  role: string
  bio: string
  photo: { src: string; alt: string }
}

/** Membre de l’équipe, en format court : portrait et texte côte à côte. Même traitement pour les deux photos. */
export default function PersonCard({ name, role, bio, photo }: Person) {
  return (
    <article className="grid content-start gap-6 border-t border-line pt-7 sm:grid-cols-[9rem_1fr] sm:gap-7">
      <div className="relative aspect-[4/5] w-36 overflow-hidden rounded-card border border-line">
        <Image src={photo.src} alt={photo.alt} fill sizes="144px" className="object-cover object-top saturate-[0.8]" />
      </div>
      <div>
        <h3 className="t-h3">{name}</h3>
        <p className="t-small mt-1 font-medium text-signal">{role}</p>
        <p className="mt-4 text-mist">{bio}</p>
      </div>
    </article>
  )
}
