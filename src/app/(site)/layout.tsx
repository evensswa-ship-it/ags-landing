import type { ReactNode } from 'react'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'

/** Chrome complet du site : toutes les pages sauf le diag (qui sert aussi de widget intégré). */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="contenu">{children}</main>
      <Footer />
    </>
  )
}
