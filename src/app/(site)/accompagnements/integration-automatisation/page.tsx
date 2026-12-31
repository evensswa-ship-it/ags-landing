import type { Metadata } from 'next'
import ServicePage from '@/components/layout/ServicePage'
import { integration } from '@/data/accompagnements'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(integration)

export default function IntegrationPage() {
  return <ServicePage data={integration} />
}
