import type { ReactNode } from 'react'

/** Icônes au trait fin du site, toutes dessinées sur la même grille de 24. Toujours à côté d’un texte : décoratives. */
const paths = {
  atelier: <><path d="M3.5 4.5h17v10h-17z" /><path d="M12 14.5v3M8.5 20.5l3.5-3 3.5 3M7.5 8.5h6M7.5 11h3.5" /></>,
  strategie: <><circle cx="6" cy="18.5" r="2" /><circle cx="18" cy="5.5" r="2" /><path d="M8 18.5h7a3.25 3.25 0 0 0 0-6.5H9a3.25 3.25 0 0 1 0-6.5h7" /></>,
  connexion: <><rect x="3.5" y="3.5" width="6" height="6" rx="1.5" /><rect x="14.5" y="14.5" width="6" height="6" rx="1.5" /><path d="M9.5 6.5h5a3 3 0 0 1 3 3v5M14.5 17.5h-5a3 3 0 0 1-3-3v-5" /></>,
  pilotage: <><path d="M4.6 18a9 9 0 1 1 14.8 0" /><path d="m12 13.5 4-4.5M12 5.5v1.5M5 12.5h1.5M17.5 12.5H19" /><circle cx="12" cy="14" r="1.25" /></>,
  prompts: <><path d="M4 5.5h16v10.5h-8.5L7.5 19.5V16H4z" /><path d="M8 9.25h8M8 12.25h5" /></>,
  confidentialite: <><path d="M12 3.5 19 6v5.5c0 4.3-2.9 7.4-7 9-4.1-1.6-7-4.7-7-9V6z" /><path d="m9 12 2.25 2.25L15.25 10" /></>,
  personnalise: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></>,
  calendrier: <><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 9.75h17M8 3v4M16 3v4M8 14.5l2.25 2.25L15 13" /></>,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths

export default function Icon({ name, className = 'size-7' }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 text-signal ${className}`}
    >
      {paths[name]}
    </svg>
  )
}
