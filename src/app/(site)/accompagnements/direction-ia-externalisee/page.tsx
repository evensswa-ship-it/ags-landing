import type { Metadata } from 'next'
import ServicePage from '@/components/layout/ServicePage'
import { direction } from '@/data/accompagnements'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(direction)

export default function DirectionPage() {
  return <ServicePage data={direction} />
}
