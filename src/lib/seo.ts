import type { Metadata } from 'next'
import { seo, site } from '@/data/site'

type PageInfo = { path: string; breadcrumb: string; meta: { title: string; description: string } }

export function pageMetadata({ path, meta }: PageInfo): Metadata {
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      siteName: site.name,
      url: path,
      title: meta.title,
      description: meta.description,
    },
  }
}

/** `parent` : page intermédiaire du fil d’Ariane (ex. Accompagnements). */
export function breadcrumbSchema({ path, breadcrumb }: PageInfo, parent?: { path: string; breadcrumb: string }) {
  const trail = [{ name: 'Accueil', item: site.url }]
  if (parent) trail.push({ name: parent.breadcrumb, item: `${site.url}${parent.path}` })
  trail.push({ name: breadcrumb, item: `${site.url}${path}` })
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, i) => ({ '@type': 'ListItem', position: i + 1, ...step })),
  }
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function serviceSchema({ name, description, path, ...extra }: { name: string; description: string; path: string; [key: string]: unknown }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType: name,
    provider: { '@id': `${site.url}/#organization` },
    areaServed: seo.areaServed,
    url: `${site.url}${path}`,
    ...extra,
  }
}
