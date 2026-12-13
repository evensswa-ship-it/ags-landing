import type { Metadata } from 'next'
import DiagApp from '@/components/DiagApp'
import JsonLd from '@/components/ui/JsonLd'
import { diag } from '@/data/diag'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(diag)

/** Réseaux autorisés pour le co-branding : un paramètre inconnu retombe sur AGS seul. */
const NETWORKS = new Set(['rnr', 'rba'])

export default async function DiagPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const src = typeof params.src === 'string' ? params.src : ''
  const network = NETWORKS.has(src) ? src : null
  const embed = params.embed === '1'

  return (
    <>
      <JsonLd data={breadcrumbSchema(diag)} />
      <DiagApp networkSlug={network} embed={embed} />
    </>
  )
}
