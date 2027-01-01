/**
 * Contrôle de sécurité : node scripts/tests/securite.mjs <adresse locale>
 * Lancé par scripts/tester.mjs, qui branche un faux webhook n8n : aucun e-mail réel ne part.
 */
import { execSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const base = process.argv[2] ?? 'http://localhost:3100'
const fake = process.env.FAUX_WEBHOOK
if (!fake || !/^http:\/\/(localhost|127\.0\.0\.1):/.test(base)) {
  console.error('À lancer par scripts/tester.mjs, sur le site local seulement.')
  process.exit(2)
}
let ko = 0
const check = (name, ok, detail = '') => {
  if (!ok) ko++
  console.log(`${ok ? 'OK' : 'KO'}  ${name}${ok || !detail ? '' : ` : ${detail}`}`)
}

// 1. Dépendances : aucune faille élevée ou critique connue.
let audit
try {
  audit = JSON.parse(execSync('npm audit --json', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }))
} catch (error) {
  audit = JSON.parse(error.stdout || '{}')
}
const levels = audit.metadata?.vulnerabilities
check('Dépendances sans faille élevée ou critique', levels && !levels.high && !levels.critical, JSON.stringify(levels ?? 'audit indisponible'))

// 2. En-têtes.
for (const path of ['/', '/contact', '/diag']) {
  const h = (await fetch(base + path)).headers
  const csp = h.get('content-security-policy') ?? ''
  const frames = path === '/diag' ? "frame-ancestors 'self' https:" : "frame-ancestors 'none'"
  const ok =
    h.get('x-content-type-options') === 'nosniff' && h.get('referrer-policy') && h.get('permissions-policy') &&
    csp.includes(frames) && csp.includes("object-src 'none'") && csp.includes("base-uri 'self'") &&
    !h.get('x-powered-by') && (path === '/diag' || h.get('x-frame-options') === 'DENY')
  check(`En-têtes de ${path}`, ok, csp)
}

// 3. Fichiers et secrets.
const leaks = []
for (const path of ['/.env', '/.env.local', '/.git/config', '/package.json', '/CLAUDE.md', '/docs/BRAND_ASSETS.md', '/.next/BUILD_ID']) {
  if ((await fetch(base + path)).status !== 404) leaks.push(path)
}
check('Fichiers internes inaccessibles', !leaks.length, leaks.join(', '))

const SECRET = /sk_live_|sk_test_|rk_live_|whsec_|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{30}|ghp_[0-9A-Za-z]{30}|-----BEGIN [A-Z ]*PRIVATE KEY/
const tracked = execSync('git ls-files -co --exclude-standard', { encoding: 'utf8', maxBuffer: 1e8 }).split('\n').filter(Boolean)
const readable = tracked.filter((f) => /\.(ts|tsx|js|mjs|json|md|css|svg|txt|html|ya?ml)$/.test(f) && f !== 'scripts/tests/securite.mjs')
const exposed = readable.filter((f) => { try { return SECRET.test(readFileSync(f, 'utf8')) } catch { return false } })
check('Aucun secret ni fichier .env dans le dépôt', !exposed.length && !tracked.some((f) => /(^|\/)\.env/.test(f)), exposed.join(', '))

// Valeurs privées de .env.local (jamais affichées) : aucune ne doit se trouver dans le code envoyé au navigateur.
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))
const client = walk('.next/static').filter((f) => f.endsWith('.js')).map((f) => readFileSync(f, 'utf8')).join('\n')
let env = ''
try { env = readFileSync('.env.local', 'utf8') } catch {}
const values = [...env.matchAll(/^(?!NEXT_PUBLIC_)([A-Z0-9_]+)=["']?([^"'\r\n]{12,})/gm)]
const found = values.filter(([, , value]) => client.includes(value)).map(([, name]) => name)
if (/N8N_[A-Z_]+_URL|MISTRAL_API_KEY|DIAG_SIGNING_SECRET/.test(client) || SECRET.test(client)) found.push('nom ou clé de service')
check('Aucun secret dans le code envoyé au navigateur', !found.length, found.join(', '))

// Les étapes ci-dessus bloquent Node plusieurs secondes : on le laisse constater les connexions fermées entre-temps.
await new Promise((resolve) => setTimeout(resolve, 200))

// 4. Routes serveur. Chaque test utilise une adresse de visiteur différente.
let visitor = 0
const post = (path, body, { headers = {}, ip = `203.0.113.${++visitor}` } = {}) =>
  fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip, ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
const received = async () => (await fetch(fake)).json()

const questions = [...readFileSync('src/data/diag.ts', 'utf8').matchAll(/^\s+id: '([a-z0-9_-]+)'/gm)].map((m) => m[1])
const answers = Object.fromEntries(questions.map((id) => [id, 1]))
const lead = { firstName: 'TEST', email: 'test@example.com', company: 'TEST', website: '', rgpd: true, answers, synthese: '', sig: '', src: '' }
const visit = { type: 'visite', src: 'test' }
const routes = { '/api/diag': { answers }, '/api/diag/lead': lead, '/api/rencontre': visit }

for (const [path, body] of Object.entries(routes)) {
  const get = (await fetch(base + path)).status
  const bad = (await post(path, '{pas du json')).status
  const empty = (await post(path, 'null')).status
  const foreign = (await post(path, body, { headers: { Origin: 'https://site-pirate.example' } })).status
  const big = (await post(path, { ...body, x: 'a'.repeat(30_000) })).status
  check(`${path} refuse lecture, données illisibles, autre site, envoi trop lourd`, `${get} ${bad} ${empty} ${foreign} ${big}` === '405 400 400 403 413', `${get} ${bad} ${empty} ${foreign} ${big}`)
}

const before = (await received()).length
const noConsent = (await post('/api/diag/lead', { ...lead, rgpd: false })).status
const badMail = (await post('/api/diag/lead', { ...lead, email: 'pas-un-email' })).status
const robot = (await post('/api/diag/lead', { ...lead, website: 'http://spam' })).status
const noConsentCard = (await post('/api/rencontre', { type: 'fiche', prenom: 'TEST', email: 'a@example.com' })).status
check('Sans consentement, adresse fausse ou robot : rien n’est transmis', `${noConsent} ${badMail} ${robot} ${noConsentCard}` === '400 400 200 400' && (await received()).length === before, `${noConsent} ${badMail} ${robot} ${noConsentCard}`)

const sent = (await post('/api/diag/lead', { ...lead, synthese: 'TEXTE PIRATE', sig: 'ab'.repeat(32) }, { headers: { Origin: base } })).status
const last = (await received()).at(-1) ?? {}
check('Rapport envoyé une fois, avec son PDF', sent === 200 && (await received()).length === before + 1 && Buffer.from(last.pdf_base64 ?? '', 'base64').subarray(0, 4).toString() === '%PDF', `réponse ${sent}`)
check('Texte falsifié écarté du rapport', last.synthese && !last.synthese.includes('PIRATE'))

const sameMail = []
for (let i = 0; i < 5; i++) sameMail.push((await post('/api/diag/lead', { ...lead, email: 'victime@example.com' })).status)
check('Une même adresse e-mail ne peut pas être inondée', sameMail.join() === '200,200,200,200,429', sameMail.join())
const flood = await Promise.all(Array.from({ length: 110 }, () => post('/api/rencontre', visit, { ip: '198.51.100.7' }).then((r) => r.status)))
check('Envois en rafale freinés', flood.filter((s) => s === 429).length === 10, `${flood.filter((s) => s === 429).length} refus sur 110`)

process.exit(ko ? 1 : 0)
