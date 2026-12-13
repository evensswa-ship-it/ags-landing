import { readFileSync } from 'node:fs'
import path from 'node:path'
import {
  Circle,
  Document,
  Font,
  Image,
  Line,
  Link,
  Page,
  Polygon,
  StyleSheet,
  Svg,
  Text,
  View,
  renderToBuffer,
} from '@react-pdf/renderer'
import { diag, type DiagPiste } from '@/data/diag'
import type { DiagAxisScore, DiagProfile } from '@/lib/diag'

/**
 * Rapport PDF du Diag IA, généré côté serveur et joint à l'email du dirigeant.
 * DA AGS version claire : fond blanc, couleurs du logo clair (brand/logo-light.svg),
 * Inter Tight pour les titres et les chiffres, Inter pour le texte.
 * Polices et logos sont des fichiers de src/assets/pdf (inclus dans la fonction via next.config.ts).
 */

const ASSETS = path.join(process.cwd(), 'src', 'assets', 'pdf')
const asset = (file: string) => path.join(ASSETS, file)
/** Images lues en mémoire : react-pdf ne charge pas toujours un chemin local. */
const png = (file: string) => ({ data: readFileSync(asset(file)), format: 'png' as const })

/** Palette claire : reprise exacte des couleurs du logo clair et de la signature email. */
const brand = {
  navy: '#0B1530',
  blue: '#1F4FD8',
  blueSoft: '#2F7BEA',
  text: '#0B1530',
  muted: '#5A6785',
  rule: '#D9DFEC',
  tint: '#F3F6FC',
  track: '#E4E9F4',
  white: '#FFFFFF',
}

let fontsReady = false
function registerFonts() {
  if (fontsReady) return
  Font.register({
    family: 'Inter',
    fonts: [
      { src: asset('inter-latin-400-normal.woff'), fontWeight: 400 },
      { src: asset('inter-latin-500-normal.woff'), fontWeight: 500 },
      { src: asset('inter-latin-600-normal.woff'), fontWeight: 600 },
    ],
  })
  Font.register({
    family: 'InterTight',
    fonts: [
      { src: asset('inter-tight-latin-600-normal.woff'), fontWeight: 600 },
      { src: asset('inter-tight-latin-700-normal.woff'), fontWeight: 700 },
    ],
  })
  // Pas de césure automatique : les mots français restent entiers.
  Font.registerHyphenationCallback((word) => [word])
  fontsReady = true
}

/** Logos des réseaux, versions PNG des fichiers de public/ecosysteme. */
const NETWORK_LOGOS: Record<string, { file: string; width: number; height: number }> = {
  rnr: { file: 'rouen-normandie-rugby.png', width: 259, height: 320 },
  rba: { file: 'rba-rouen-business-audace.png', width: 265, height: 138 },
}

const s = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingBottom: 64,
    paddingHorizontal: 48,
    fontFamily: 'Inter',
    fontSize: 10,
    lineHeight: 1.5,
    color: brand.text,
    backgroundColor: brand.white,
  },
  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: brand.rule,
  },
  headRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  small: { fontSize: 8.5, color: brand.muted },
  title: { fontFamily: 'InterTight', fontWeight: 700, fontSize: 24, lineHeight: 1.1, letterSpacing: -0.6 },
  titleRest: { color: brand.muted },
  h2: { fontFamily: 'InterTight', fontWeight: 700, fontSize: 16, lineHeight: 1.2, letterSpacing: -0.3 },
  h3: { fontFamily: 'InterTight', fontWeight: 600, fontSize: 12.5, lineHeight: 1.25, letterSpacing: -0.2 },
  label: { fontSize: 8.5, fontWeight: 600, color: brand.blue },
  card: { backgroundColor: brand.tint, borderRadius: 10, padding: 18 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  score: { fontFamily: 'InterTight', fontWeight: 700, fontSize: 46, lineHeight: 1, color: brand.blue, letterSpacing: -1.5 },
  pill: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: brand.blue,
    borderRadius: 99,
    paddingVertical: 3,
    paddingHorizontal: 10,
    fontSize: 9,
    fontWeight: 600,
    color: brand.blue,
  },
  barTrack: { height: 5, borderRadius: 3, backgroundColor: brand.track, marginTop: 4 },
  barFill: { height: 5, borderRadius: 3, backgroundColor: brand.blue },
  footer: {
    position: 'absolute',
    top: 841.89 - 46,
    left: 48,
    right: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: brand.rule,
    paddingTop: 8,
    fontSize: 8,
    color: brand.muted,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: brand.blue,
    color: brand.white,
    borderRadius: 99,
    paddingVertical: 7,
    paddingHorizontal: 16,
    fontSize: 10,
    fontWeight: 600,
    textDecoration: 'none',
  },
})

function Radar({ axes }: { axes: DiagAxisScore[] }) {
  const size = 180
  const c = size / 2
  const r = 58
  const point = (i: number, value: number) => {
    const angle = (-90 + (360 / axes.length) * i) * (Math.PI / 180)
    return [c + Math.cos(angle) * r * (value / 100), c + Math.sin(angle) * r * (value / 100)] as const
  }
  const ring = (value: number) => axes.map((_, i) => point(i, value).join(',')).join(' ')
  const shape = axes.map((a, i) => point(i, Math.max(a.score, 4)).join(',')).join(' ')
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {[25, 50, 75, 100].map((v) => (
          <Polygon key={v} points={ring(v)} fill="none" stroke={brand.rule} strokeWidth={0.8} />
        ))}
        {axes.map((a, i) => {
          const [x, y] = point(i, 100)
          return <Line key={a.id} x1={c} y1={c} x2={x} y2={y} stroke={brand.rule} strokeWidth={0.8} />
        })}
        <Polygon points={shape} fill={brand.blueSoft} fillOpacity={0.18} stroke={brand.blue} strokeWidth={1.6} />
        {axes.map((a, i) => {
          const [x, y] = point(i, Math.max(a.score, 4))
          return <Circle key={a.id} cx={x} cy={y} r={2.4} fill={brand.blue} />
        })}
      </Svg>
      {/* Libellés en texte PDF (police de marque), placés autour du radar. */}
      {axes.map((a, i) => {
        const [x, y] = point(i, 128)
        const width = 70
        const left = Math.abs(x - c) < 4 ? x - width / 2 : x > c ? x - 6 : x - width + 6
        return (
          <Text
            key={a.id}
            style={{
              position: 'absolute',
              left,
              top: y - 6,
              width,
              fontSize: 8,
              fontWeight: 500,
              color: brand.muted,
              textAlign: Math.abs(x - c) < 4 ? 'center' : x > c ? 'left' : 'right',
            }}
          >
            {a.name}
          </Text>
        )
      })}
    </View>
  )
}

function Footer() {
  return (
    <View style={s.footer} fixed>
      <Text>{diag.pdf.footer}</Text>
      <Text render={({ pageNumber, totalPages }) => `${diag.pdf.page} ${pageNumber} / ${totalPages}`} />
    </View>
  )
}

export type DiagReportInput = {
  profile: DiagProfile
  pistes: DiagPiste[]
  synthese: string
  company?: string
  networkSlug?: string | null
  date?: Date
}

function Report({ profile, pistes, synthese, company, networkSlug, date = new Date() }: DiagReportInput) {
  const network = networkSlug ? diag.networks[networkSlug] : undefined
  const networkLogo = networkSlug ? NETWORK_LOGOS[networkSlug] : undefined
  const dateLabel = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)
  const weeks = [...pistes.map((p) => ({ title: p.title, text: p.steps[0] ?? '' })), diag.plan.review]

  return (
    <Document title={diag.pdf.documentTitle} author="AGS & Co" creator="AGS & Co" producer="AGS & Co" language="fr">
      {/* Page 1 : où en est l'entreprise */}
      <Page size="A4" style={s.page}>
        <Footer />
        <View style={s.head}>
          {/* eslint-disable-next-line jsx-a11y/alt-text -- Image de react-pdf : pas d'attribut alt en PDF. */}
          <Image src={png('logo-light.png')} style={{ width: 118, height: 30 }} />
          {network && networkLogo ? (
            <View style={s.headRight}>
              <Text style={s.small}>{diag.pdf.networkMention}</Text>
              {/* eslint-disable-next-line jsx-a11y/alt-text -- Image de react-pdf : pas d'attribut alt en PDF. */}
              <Image
                src={png(networkLogo.file)}
                style={{ height: 26, width: (26 * networkLogo.width) / networkLogo.height }}
              />
            </View>
          ) : (
            <Text style={s.small}>{diag.footer.place}</Text>
          )}
        </View>

        <View style={{ marginTop: 20 }}>
          <Text style={s.title}>{diag.pdf.title.lead}</Text>
          <Text style={[s.title, s.titleRest]}>{diag.pdf.title.rest}</Text>
          <Text style={[s.small, { marginTop: 10, fontSize: 9.5 }]}>
            {company ? `${diag.pdf.preparedFor} ${company} · ` : ''}
            {dateLabel}
          </Text>
        </View>

        <View style={[s.card, { marginTop: 16, paddingVertical: 10 }]}>
          <View style={s.scoreRow}>
            <View style={{ flex: 1 }}>
              <Text style={[s.small, { fontWeight: 500 }]}>{diag.results.globalLabel}</Text>
              <Text style={{ marginTop: 6 }}>
                <Text style={s.score}>{profile.global}</Text>
                <Text style={{ fontFamily: 'InterTight', fontWeight: 600, fontSize: 14, color: brand.muted }}>/100</Text>
              </Text>
              <Text style={[s.pill, { marginTop: 10 }]}>{profile.level.label}</Text>
              <Text style={{ marginTop: 10 }}>{profile.level.text}</Text>
            </View>
            <Radar axes={profile.axes} />
          </View>
        </View>

        <View style={{ marginTop: 16 }}>
          <Text style={s.h3}>{diag.results.axesTitle}</Text>
          {profile.axes.map((a) => (
            <View key={a.id} style={{ marginTop: 9 }} wrap={false}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontWeight: 600 }}>{a.long}</Text>
                <Text style={{ color: brand.muted }}>{a.score}/100</Text>
              </View>
              <View style={s.barTrack}>
                <View style={[s.barFill, { width: `${Math.max(a.score, 2)}%` }]} />
              </View>
              <Text style={[s.small, { marginTop: 4, fontSize: 9 }]}>{a.reading}</Text>
            </View>
          ))}
        </View>
      </Page>

      {/* Page 2 : la lecture et les trois actions */}
      <Page size="A4" style={s.page}>
        <Footer />
        <Text style={s.h2}>{diag.results.syntheseTitle}</Text>
        <Text style={{ marginTop: 6, fontSize: 10.5, lineHeight: 1.5 }}>{synthese}</Text>
        <Text style={[s.small, { marginTop: 6 }]}>{diag.results.aiNotice}</Text>

        <View style={{ marginTop: 18 }}>
          <Text style={s.h2}>
            {diag.results.pistesTitle.lead} <Text style={s.titleRest}>{diag.results.pistesTitle.rest}</Text>
          </Text>
          <Text style={[s.small, { marginTop: 6, fontSize: 9.5 }]}>{diag.results.pistesIntro}</Text>
          {!profile.agentReady ? (
            <View style={{ marginTop: 10, borderLeftWidth: 2, borderLeftColor: brand.blue, paddingLeft: 10 }}>
              <Text style={{ fontSize: 9.5 }}>{diag.results.dataGate}</Text>
            </View>
          ) : null}
        </View>

        {pistes.map((p, i) => {
          const axisName = p.axis === 'agent' ? diag.axes.processus.name : diag.axes[p.axis].name
          return (
            <View key={p.id} style={[s.card, { marginTop: 9, paddingVertical: 11, paddingHorizontal: 14 }]} wrap={false}>
              <Text style={s.label}>
                {i + 1} · {axisName}
              </Text>
              <Text style={[s.h3, { marginTop: 4 }]}>{p.title}</Text>
              <Text style={[s.small, { marginTop: 4, fontSize: 9.5 }]}>{p.why}</Text>
              <Text style={{ marginTop: 5, fontWeight: 600, fontSize: 9 }}>{diag.results.labels.steps}</Text>
              {p.steps.map((step, k) => (
                <View key={step} style={{ flexDirection: 'row', gap: 6, marginTop: 1 }}>
                  <Text style={{ color: brand.blue, fontWeight: 600, width: 12 }}>{k + 1}.</Text>
                  <Text style={{ flex: 1, fontSize: 9 }}>{step}</Text>
                </View>
              ))}
              <Text style={[s.small, { marginTop: 5 }]}>
                {diag.results.labels.effort} : <Text style={{ color: brand.text, fontWeight: 600 }}>{p.effort}</Text>
              </Text>
            </View>
          )
        })}
      </Page>

      {/* Page 3 : le plan sur 30 jours et la suite */}
      <Page size="A4" style={s.page}>
        <Footer />
        <Text style={s.h2}>{diag.plan.title.lead}</Text>
        <Text style={[s.h2, s.titleRest]}>{diag.plan.title.rest}</Text>
        <Text style={[s.small, { marginTop: 6, fontSize: 9.5 }]}>{diag.pdf.planIntro}</Text>
        <View style={{ marginTop: 12 }}>
          {weeks.map((w, i) => (
            <View
              key={w.title}
              wrap={false}
              style={{ flexDirection: 'row', gap: 14, paddingVertical: 12, borderTopWidth: 1, borderTopColor: brand.rule }}
            >
              <Text style={{ width: 62, color: brand.blue, fontWeight: 600 }}>
                {diag.plan.week} {i + 1}
              </Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: 600 }}>{w.title}</Text>
                <Text style={[s.small, { marginTop: 2, fontSize: 9.5 }]}>{w.text}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={[s.card, { marginTop: 26 }]} wrap={false}>
          <Text style={s.h2}>{diag.results.accompany.title.lead}</Text>
          <Text style={[s.h2, s.titleRest]}>{diag.results.accompany.title.rest}</Text>
          <Text style={{ marginTop: 8 }}>{diag.results.accompany.text}</Text>
          <Link src={diag.pdf.bookHref} style={[s.button, { marginTop: 14 }]}>
            {diag.pdf.cta}
          </Link>
          <Text style={[s.small, { marginTop: 8 }]}>{diag.pdf.bookHref.replace('https://', '')}</Text>
        </View>
      </Page>
    </Document>
  )
}

export async function renderDiagReport(input: DiagReportInput): Promise<Buffer> {
  registerFonts()
  return renderToBuffer(<Report {...input} />)
}
