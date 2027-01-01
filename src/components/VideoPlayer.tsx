'use client'

import Image from 'next/image'
import { useState } from 'react'
import JsonLd from '@/components/ui/JsonLd'
import { site } from '@/data/site'
import { videoTexts, type Video } from '@/data/videos'
import { track } from '@/lib/analytics'
import { hasConsent } from '@/lib/consent'

/** Nom du service YouTube dans Axeptio, s’il y est ajouté un jour. */
const AXEPTIO_YOUTUBE_VENDOR = 'youtube'

/**
 * Vidéo YouTube. Au repos : une image locale, aucun appel à YouTube. Le lecteur (mode de confidentialité
 * avancé) ne se charge qu’après l’accord du visiteur, donné dans Axeptio ou ici, au moment de lire.
 */
export default function VideoPlayer({ video, headingLevel = 'h3' }: { video: Video; headingLevel?: 'h2' | 'h3' | 'h4' }) {
  const [step, setStep] = useState<'idle' | 'ask' | 'play'>('idle')
  const Heading = headingLevel
  const event = (name: 'video_open' | 'video_play' | 'video_youtube') =>
    track({ name, params: { video: video.id, from: window.location.pathname } })

  const play = () => {
    event('video_play')
    setStep('play')
  }
  const open = () => {
    event('video_open')
    if (hasConsent(AXEPTIO_YOUTUBE_VENDOR)) play()
    else setStep('ask')
  }
  const onYoutube = (className: string) => (
    <a href={video.url} target="_blank" rel="noopener noreferrer" onClick={() => event('video_youtube')} className={className}>
      {videoTexts.youtube}
      <span className="sr-only"> : {video.title} (nouvel onglet)</span>
    </a>
  )

  return (
    <article>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: video.title,
          description: video.description,
          thumbnailUrl: site.url + video.thumbnail.src,
          uploadDate: video.date,
          embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
        }}
      />
      <div className="relative aspect-video overflow-hidden rounded-card border border-line bg-night">
        {step === 'play' ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <Image
            src={video.thumbnail.src}
            alt=""
            width={video.thumbnail.width}
            height={video.thumbnail.height}
            sizes="(min-width: 1024px) 680px, 100vw"
            className={`size-full object-cover ${step === 'ask' ? 'opacity-20' : ''}`}
          />
        )}
        {step === 'idle' ? (
          <button type="button" onClick={open} className="group absolute inset-0 grid cursor-pointer place-items-center">
            <span className="sr-only">
              {videoTexts.play} : {video.title}
            </span>
            <span
              aria-hidden="true"
              className="grid size-16 place-items-center rounded-pill bg-signal text-night transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none"
            >
              <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </span>
            {video.duration ? (
              <span className="t-num t-small absolute bottom-3 right-3 rounded-sm bg-night px-2 py-0.5 font-medium text-ink">
                {video.duration}
              </span>
            ) : null}
          </button>
        ) : null}
        {step === 'ask' ? (
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 p-5 text-center">
            <p className="t-small max-w-[26rem] text-ink">{videoTexts.notice}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <button
                type="button"
                autoFocus
                onClick={play}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-pill bg-signal px-5 font-semibold text-night hover:brightness-110"
              >
                {videoTexts.accept}
              </button>
              {onYoutube('font-medium text-signal underline underline-offset-4')}
            </div>
          </div>
        ) : null}
      </div>
      <Heading className="t-h3 mt-5">{video.title}</Heading>
      <p className="mt-2 text-mist">{video.description}</p>
      {onYoutube('t-small mt-3 inline-block font-medium text-signal underline decoration-signal/40 underline-offset-[6px] hover:decoration-signal')}
    </article>
  )
}
