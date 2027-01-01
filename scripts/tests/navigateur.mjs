/** Chrome installé sur le poste, piloté par playwright-core. CHROME_PATH pour un autre emplacement. */
import { chromium } from 'playwright-core'
export const ouvrir = () =>
  chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' })
/** Services tiers coupés pendant les tests : aucune visite fictive dans GA4 ou Clarity. */
export const TIERS = /axept|clarity|googletagmanager|google-analytics|_vercel/
