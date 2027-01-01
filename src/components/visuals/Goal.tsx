/** Objectif chiffré : un grand nombre et une jauge. `hero` : le chiffre unique de l’accueil. */
export default function Goal({ value, label, children, size = 'default' }: { value: number; label: string; children: string; size?: 'default' | 'hero' }) {
  const number = size === 'hero' ? 'text-[clamp(6rem,15vw,11rem)]' : 'text-[clamp(3.75rem,7vw,5.5rem)]'
  return (
    <div>
      <p className="t-small font-medium text-signal">{label}</p>
      <p className={`t-num mt-3 font-display font-bold leading-[0.9] tracking-[-0.05em] text-ink ${number}`}>{value}&nbsp;%</p>
      <div aria-hidden="true" className="mt-6 h-1 rounded-pill bg-line">
        <div className="h-full rounded-pill bg-signal" style={{ width: `${value}%` }} />
      </div>
      <p className={`mt-4 font-display font-semibold tracking-[-0.02em] text-ink ${size === 'hero' ? 't-h3' : 'text-[1.25rem]'}`}>{children}</p>
    </div>
  )
}
