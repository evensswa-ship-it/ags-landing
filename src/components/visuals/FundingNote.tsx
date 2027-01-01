import Button from '@/components/ui/Button'
import { fundingNote } from '@/data/dispositifs'

/** Mention discrète des dispositifs publics, sous les questions fréquentes de trois pages. */
export default function FundingNote() {
  return (
    <div className="mt-10 max-w-[24rem] border-t border-line pt-5">
      <p className="t-small text-mist">{fundingNote.text}</p>
      <Button href={fundingNote.link.href} variant="link" className="t-small mt-3">
        {fundingNote.link.label}
      </Button>
    </div>
  )
}
