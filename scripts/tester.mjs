/**
 * Batterie complète, à lancer après chaque modification du site : node scripts/tester.mjs
 * Technique (types, lint, build), SEO, fonctionnel, affichage et sécurité. Rien n’est envoyé à l’extérieur :
 * les webhooks n8n sont remplacés par un faux serveur local et Mistral est coupé.
 */
import { spawn } from 'node:child_process'
import { createServer } from 'node:http'

const PORT = 3210
const base = `http://localhost:${PORT}`
const received = []
const fake = createServer((req, res) => {
  let body = ''
  req.on('data', (chunk) => (body += chunk))
  req.on('end', () => {
    if (req.method === 'POST') received.push(JSON.parse(body))
    res.end(JSON.stringify(req.method === 'POST' ? { ok: true } : received))
  })
})
await new Promise((resolve) => fake.listen(0, '127.0.0.1', resolve))
const FAUX_WEBHOOK = `http://127.0.0.1:${fake.address().port}`
const env = {
  ...process.env, FAUX_WEBHOOK, N8N_DIAG_WEBHOOK_URL: FAUX_WEBHOOK, N8N_RENCONTRE_WEBHOOK_URL: FAUX_WEBHOOK,
  MISTRAL_API_KEY: '', DIAG_SIGNING_SECRET: 'secret-de-test', VERCEL_ENV: '', BRAND_PREVIEW: '',
}

const results = []
const run = (name, args) =>
  new Promise((resolve) => {
    const start = Date.now()
    const child = spawn(process.execPath, args, { env })
    let output = ''
    child.stdout.on('data', (d) => (output += d))
    child.stderr.on('data', (d) => (output += d))
    child.on('close', (code) => {
      const ok = code === 0
      results.push(ok)
      console.log(`\n${ok ? 'RÉUSSI' : 'ÉCHEC'}  ${name} (${Math.round((Date.now() - start) / 1000)} s)`)
      if (!ok || args[0].startsWith('scripts/')) console.log(output.trim())
      resolve(ok)
    })
  })

const next = 'node_modules/next/dist/bin/next'
let server
let ready = false
try {
  if (await fetch(base).then(() => true, () => false)) throw new Error(`Le port ${PORT} est déjà occupé.`)
  const lint = run('Technique : ESLint', ['node_modules/eslint/bin/eslint.js', 'src', 'scripts'])
  const built = await run('Technique : build de production', [next, 'build'])
  await Promise.all([lint, run('Technique : TypeScript', ['node_modules/typescript/bin/tsc', '--noEmit'])])
  if (built) {
    server = spawn(process.execPath, [next, 'start', '-p', String(PORT)], { env, stdio: 'ignore' })
    for (let i = 0; i < 60 && !ready; i++) {
      await new Promise((r) => setTimeout(r, 500))
      ready = await fetch(base).then((r) => r.ok, () => false)
    }
    if (!ready) throw new Error('Le site construit ne démarre pas.')
    await Promise.all([
      run('SEO : pages, métadonnées, liens, redirections', ['scripts/verifier-refonte.mjs', base, '--production']),
      run('Fonctionnel : parcours, formulaires, outils', ['scripts/tests/parcours.mjs', base]),
      run('Affichage : six largeurs, console', ['scripts/tests/affichage.mjs', base]),
      run('Sécurité', ['scripts/tests/securite.mjs', base]),
    ])
  }
} catch (error) {
  results.push(false)
  console.error(error.message)
} finally {
  server?.kill()
  fake.close()
}
const ok = results.length === 7 && results.every(Boolean)
console.log(ok ? '\nTOUT EST RÉUSSI : 7 contrôles sur 7.' : '\nDES CONTRÔLES ONT ÉCHOUÉ : ne pas livrer.')
process.exit(ok ? 0 : 1)
