import Button from '@/components/ui/Button'

/** `\n\n` dans la réponse : nouveau paragraphe. `links` : sources ou pages utiles. */
type Item = { question: string; answer: string; links?: { label: string; href: string }[] }

export default function Faq({ items }: { items: Item[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <span className="t-h3">{item.question}</span>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5 shrink-0 fill-none stroke-mist stroke-[1.75] transition-transform duration-200 group-open:rotate-45"
            >
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
          </summary>
          <div className="grid max-w-[44rem] gap-4 pb-7">
            {item.answer.split('\n\n').map((paragraph) => (
              <p key={paragraph} className="t-lede">
                {paragraph}
              </p>
            ))}
            {item.links?.map((link) => (
              <Button key={link.href} href={link.href} variant="link" className="justify-self-start">
                {link.label}
              </Button>
            ))}
          </div>
        </details>
      ))}
    </div>
  )
}
