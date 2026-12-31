import { certifications } from '@/data/certifications'
import { formatDate } from '@/data/blog'

/** Badges personnels, chacun avec son lien de vérification officiel. Rien ne s’affiche si la liste est vide. */
export default function Badges({ headingLevel = 'h3' }: { headingLevel?: 'h3' | 'h4' }) {
  const Heading = headingLevel
  const { items, issuer, obtained, verify, verifyHint } = certifications
  return (
    <ul className="border-t border-line">
      {items.map((badge) => (
        <li
          key={badge.href}
          className="flex flex-col gap-3 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10"
        >
          <div>
            <Heading className="font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{badge.name}</Heading>
            <p className="t-small t-num mt-1 text-mist">
              {issuer} · {obtained} {formatDate(badge.date)}
            </p>
          </div>
          <a
            href={badge.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${verify} ${badge.name} (${verifyHint})`}
            className="t-small shrink-0 font-medium text-signal underline decoration-signal/40 underline-offset-[6px] transition-colors duration-200 hover:decoration-signal"
          >
            {verify}
          </a>
        </li>
      ))}
    </ul>
  )
}
