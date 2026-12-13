import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  // Polices et logos du rapport PDF du Diag IA, lus sur disque par la fonction.
  outputFileTracingIncludes: {
    '/api/diag/lead': ['./src/assets/pdf/**/*'],
  },
  async redirects() {
    return [
      // Sources exactes : `/offres` reste une vraie page, seules ses anciennes sous-pages redirigent.
      { source: '/methode', destination: '/offres', permanent: true },
      { source: '/offres/audit', destination: '/offres#atelier', permanent: true },
      { source: '/offres/deploiement', destination: '/offres#setup', permanent: true },
      { source: '/offres/accompagnement', destination: '/offres#abonnement', permanent: true },
      { source: '/accompagnement', destination: '/offres#abonnement', permanent: true },
      { source: '/formation', destination: '/offres#setup', permanent: true },
      { source: '/secteurs/:slug', destination: '/#cas-usage', permanent: true },
      { source: '/cas-usage', destination: '/#cas-usage', permanent: true },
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
        headers: [{ key: 'X-Frame-Options', value: 'DENY' }],
      },
      {
        // …sauf le Diag IA, intégré en iframe et via widget.js sur les sites des réseaux (HTTPS uniquement).
        source: '/diag',
        headers: [{ key: 'Content-Security-Policy', value: "frame-ancestors 'self' https:" }],
      },
    ]
  },
};

export default nextConfig;