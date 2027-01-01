import type { NextConfig } from "next";

/** Limites sans risque pour GA4, Clarity et Axeptio : ni module externe, ni détournement des liens ou des formulaires. */
const csp = "object-src 'none'; base-uri 'self'; form-action 'self' https://formspree.io"

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: process.cwd(),
  },
  // Polices et logos du rapport PDF du Diag IA, lus sur disque par la fonction.
  outputFileTracingIncludes: {
    '/api/diag/lead': ['./src/assets/pdf/**/*'],
  },
  async redirects() {
    return [
      // Refonte 2027. Chaque ancienne adresse mène directement à sa page, sans chaîne (docs/SEO_REDIRECTS.md).
      { source: '/offres', destination: '/accompagnements', permanent: true },
      { source: '/methode', destination: '/accompagnements', permanent: true },
      { source: '/accompagnement', destination: '/accompagnements', permanent: true },
      { source: '/offres/audit', destination: '/accompagnements/conseil-strategie-ia', permanent: true },
      { source: '/offres/deploiement', destination: '/accompagnements/integration-automatisation', permanent: true },
      { source: '/offres/accompagnement', destination: '/accompagnements/direction-ia-externalisee', permanent: true },
      { source: '/formation', destination: '/ateliers-ia', permanent: true },
      { source: '/secteurs/assurance', destination: '/courtiers', permanent: true },
      { source: '/secteurs/:slug', destination: '/expertises', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Aucune page du site ne s'affiche dans un cadre extérieur…
        source: '/((?!diag).*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: `frame-ancestors 'none'; ${csp}` },
        ],
      },
      {
        // …sauf le Diag IA, intégré en iframe et via widget.js sur les sites des réseaux (HTTPS uniquement).
        source: '/diag',
        headers: [{ key: 'Content-Security-Policy', value: `frame-ancestors 'self' https:; ${csp}` }],
      },
    ]
  },
};

export default nextConfig;