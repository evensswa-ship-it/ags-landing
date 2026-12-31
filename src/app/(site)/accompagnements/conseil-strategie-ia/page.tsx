import type { Metadata } from 'next'
import ServicePage from '@/components/layout/ServicePage'
import { conseil } from '@/data/accompagnements'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(conseil)

export default function ConseilPage() {
  return <ServicePage data={conseil} />
}
