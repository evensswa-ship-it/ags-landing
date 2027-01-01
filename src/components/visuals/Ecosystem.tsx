import Image from 'next/image'
import Title from '@/components/ui/Title'
import Photo, { type PhotoData } from '@/components/visuals/Photo'

export type EcosystemMember = {
  name: string
  href: string
  linkLabel: string
  /** Hauteurs en px, réglées par logo pour un poids visuel homogène : `display` (/a-propos), `compact` (bandeau, footer). */
  logo: { src: string; width: number; height: number; display: number; compact: number }
  /** Logo sombre : affiché sur une plaque claire, jamais recoloré. */
  plate?: boolean
}

const scales = { full: 1, band: 1, footer: 0.72 }

/** Logos des réseaux, en éléments de liste. Partagé par l’accueil, /a-propos et le footer. */
export function MemberLogos({ members, size = 'full' }: { members: EcosystemMember[]; size?: keyof typeof scales }) {
  const height = ({ logo }: EcosystemMember) => (size === 'full' ? logo.display : logo.compact * scales[size])
  const plate = { full: 'rounded-card px-5 py-3', band: 'rounded-[0.875rem] px-4 py-2.5', footer: 'rounded-[0.625rem] px-3 py-1.5' }[size]
  return (
    <>
      {members.map((member) => (
        <li key={member.name}>
          <a
            href={member.href}
            target="_blank"
            rel="noopener"
            aria-label={member.linkLabel}
            className={`block transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${member.plate ? `bg-ink ${plate}` : 'rounded-sm'}`}
          >
            <Image
              src={member.logo.src}
              alt={member.name}
              width={member.logo.width}
              height={member.logo.height}
              sizes="200px"
              className="w-auto"
              style={{ height: `${height(member) / 16}rem` }}
            />
          </a>
        </li>
      ))}
    </>
  )
}

/**
 * Ancrage territorial : une vraie photo, un texte court, puis les réseaux dont AGS & Co est membre.
 * Ce sont des adhésions : ne pas les présenter comme des partenaires, des cautions ou du sponsoring.
 */
export default function Ecosystem({
  title,
  text,
  photo,
  members,
  note,
}: {
  title: { lead: string; rest?: string }
  text: string
  photo: PhotoData
  members: EcosystemMember[]
  note: string
}) {
  return (
    <div className="grid items-center gap-12 md:grid-cols-[5fr_7fr] lg:gap-20">
      <Photo photo={photo} sizes="(min-width: 1280px) 480px, (min-width: 768px) 40vw, 100vw" className="max-w-[30rem]" />
      <div>
        <Title id="ecosystem-title" stacked {...title} />
        <p className="t-lede mt-8 max-w-[36rem] !text-ink">{text}</p>
        <ul className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-7 border-t border-line pt-10">
          <MemberLogos members={members} size="band" />
        </ul>
        <p className="t-small mt-8 text-mist">{note}</p>
      </div>
    </div>
  )
}
