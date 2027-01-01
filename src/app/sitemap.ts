import type { MetadataRoute } from 'next'
import { articles, blog } from '@/data/blog'

/** Dates de dernière modification réelle du contenu : à mettre à jour quand une page change. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.agsandco.fr'

  return [
    { url: base, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/accompagnements`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/accompagnements/conseil-strategie-ia`, lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/accompagnements/integration-automatisation`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/accompagnements/direction-ia-externalisee`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/ateliers-ia`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/expertises`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/cas-usage`, lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/dispositifs-financements`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/ressources`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/calculateur`, lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/diag`, lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/ia-entreprise-normandie`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/courtiers`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/ia-entreprise-paris`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}${blog.path}`, lastModified: articles[0].published, changeFrequency: 'weekly', priority: 0.8 },
    ...articles.map((article) => ({
      url: `${base}${blog.path}/${article.slug}`,
      lastModified: article.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${base}/gouvernance`, lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/a-propos`, lastModified: '2027-01-01', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contact`, lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/legal/mentions-legales`, lastModified: '2026-11-10', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/legal/confidentialite`, lastModified: '2026-11-13', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/legal/rgpd`, lastModified: '2026-11-10', changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/legal/cookies`, lastModified: '2026-11-10', changeFrequency: 'yearly', priority: 0.3 },
  ]
}
