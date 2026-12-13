import type { ReactNode } from 'react'

/**
 * Le diag vit sans navigation ni pied de page : la même page sert de parcours autonome
 * et d'iframe intégrable chez les réseaux. Le parcours gère lui-même son en-tête.
 */
export default function DiagLayout({ children }: { children: ReactNode }) {
  return <main id="contenu">{children}</main>
}
