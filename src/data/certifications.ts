/**
 * Badges personnels d’Evens Augustin. Ce sont des badges de fin de cours (« Completion badge »),
 * pas un statut de partenaire : ne jamais les présenter autrement. Aucun badge sans lien de vérification.
 */
export const certifications = {
  title: { lead: 'Des compétences', rest: 'vérifiables en ligne.' },
  text: 'Evens suit les cours de Claude Academy, le programme d’apprentissage d’Anthropic. Chaque badge renvoie vers sa page de vérification officielle.',
  issuer: 'Claude Academy · Anthropic',
  obtained: 'Obtenu le',
  verify: 'Vérifier le badge',
  verifyHint: 'page officielle, nouvel onglet',
  notice: 'Badges de fin de cours, obtenus à titre personnel. AGS & Co n’est pas partenaire d’Anthropic.',
  items: [
    { name: 'Claude Code 101', date: '2026-10-23', href: 'https://academy.claude.com/verify/89437e2745654de101ec7e2a2065ed25' },
    { name: 'Building effective human-agent teams (beta)', date: '2026-10-20', href: 'https://academy.claude.com/verify/18cc0df78b5ebd78531a0a1c0e39b70a' },
    { name: 'Claude Platform 101', date: '2026-10-20', href: 'https://academy.claude.com/verify/1412bcd7d751f2a30dd2f9f5f23de22f' },
  ],
}
