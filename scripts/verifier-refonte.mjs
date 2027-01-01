/**
 * Contrôle du site construit : node scripts/verifier-refonte.mjs [http://localhost:3100] [--production]
 * Pages du sitemap, métadonnées uniques, liens et ancres internes, redirections, anciennes offres,
 * Calendly hors /rencontre. `--production` : aucun logo « à confirmer » ne doit être servi.
 */
import { readFileSync } from 'node:fs'

const base = process.argv.find((arg) => arg.startsWith('http')) ?? 'http://localhost:3100'
const production = process.argv.includes('--production')
const errors = []
const fail = (message) => errors.push(message)

const xml = await (await fetch(`${base}/sitemap.xml`)).text()
const paths = [...xml.matchAll(/<loc>https:\/\/www\.agsandco\.fr([^<]*)<\/loc>/g)].map((m) => m[1] || '/')
const pages = new Map()
await Promise.all(
  [...paths, '/rencontre'].map(async (path) => {
    const res = await fetch(base + path, { redirect: 'manual' })
    if (res.status !== 200) return fail(`${path} répond ${res.status}`)
    pages.set(path, await res.text())
  }),
)

// Logos du registre dont le statut interdit l’affichage en production.
const registry = readFileSync(new URL('../src/data/marques.ts', import.meta.url), 'utf8')
const hidden = [...registry.matchAll(/statut: '(?:a-confirmer|texte)'[^\n]*\n\s+logo: \{ src: '([^']+)'/g)].map((m) => m[1])

const attr = (html, re) => html.match(re)?.[1]
const seen = { title: new Map(), description: new Map() }
const ids = new Map([...pages].map(([path, html]) => [path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]))
const links = new Map()
const forbidden = [/diagnostic (?:initial )?gratuit/i, /45[\s\u00a0]min/i, /1[\s\u00a0\u202f]500[\s\u00a0\u202f]€/, /250[\s\u00a0\u202f]€/, /AGS Care/, /Atelier d’idéation/, /À valider par/, /\bETI\b/]

for (const [path, html] of pages) {
  const title = attr(html, /<title>([^<]*)<\/title>/)
  const description = attr(html, /<meta name="description" content="([^"]*)"/)
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/)
  if (path !== '/rencontre') {
    if (!title) fail(`${path} : pas de titre`)
    if (!description) fail(`${path} : pas de description`)
    const expected = `https://www.agsandco.fr${path === '/' ? '' : path}`
    if (canonical !== expected && canonical !== `${expected}/`) fail(`${path} : canonique ${canonical}`)
    for (const [key, value] of Object.entries({ title, description })) {
      if (seen[key].has(value)) fail(`${path} : ${key} identique à ${seen[key].get(value)}`)
      seen[key].set(value, path)
    }
    if (/noindex/.test(attr(html, /<meta name="robots" content="([^"]*)"/) ?? '')) fail(`${path} : noindex`)
    // Texte affiché seulement (sans scripts). « ETI » est permis pour citer l’objectif public officiel.
    const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ')
    for (const re of forbidden) {
      // « PME et ETI » : formulation officielle de l’objectif national, seulement sur ces deux pages.
      if (re.source.includes('ETI') && ['/', '/dispositifs-financements'].includes(path)) continue
      if (re.test(text) || re.test(description ?? '')) fail(`${path} : ancienne mention ${re}`)
    }
    if (html.includes('calendly.com')) fail(`${path} : lien Calendly`)
  }
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length
  if (h1 !== 1) fail(`${path} : ${h1} titres h1`)
  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(block[1]) } catch { fail(`${path} : données structurées illisibles`) }
  }
  for (const m of html.matchAll(/<a\b[^>]*?href="([^"]+)"/g)) {
    const href = m[1].replaceAll('&amp;', '&')
    if (href.startsWith('/') || href.startsWith('#')) links.set(href.startsWith('#') ? path + href : href, path)
  }
  for (const src of production ? hidden : []) if (html.includes(src)) fail(`${path} : logo non affichable servi en production (${src})`)
}

await Promise.all(
  [...links].map(async ([href, from]) => {
    const [target, hash] = href.split('#')
    const path = target.split('?')[0] || '/'
    if (!pages.has(path)) {
      const res = await fetch(base + path, { redirect: 'manual' })
      if (res.status !== 200) fail(`${from} : lien ${href} répond ${res.status}`)
    } else if (hash && !ids.get(path).has(hash)) fail(`${from} : ancre absente ${href}`)
  }),
)

const config = readFileSync(new URL('../next.config.ts', import.meta.url), 'utf8')
const redirects = [...config.matchAll(/source: '([^']+)', destination: '([^']+)'/g)].map((m) => [m[1].replace(':slug', 'industrie'), m[2]])
await Promise.all(
  redirects.map(async ([source, destination]) => {
    const res = await fetch(base + source, { redirect: 'manual' })
    const location = (res.headers.get('location') ?? '').replace(base, '')
    if (![301, 308].includes(res.status) || location !== destination) fail(`${source} : ${res.status} vers ${location}`)
    else if (!pages.has(destination)) fail(`${source} : destination hors sitemap`)
  }),
)

console.log(`${pages.size} pages, ${links.size} liens internes, ${redirects.length} redirections contrôlés.`)
if (errors.length) {
  console.log(errors.map((e) => `- ${e}`).join('\n'))
  process.exit(1)
}
console.log('Tout est conforme.')
