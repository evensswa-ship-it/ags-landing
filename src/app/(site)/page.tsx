import type { Metadata } from 'next'
import VideoPlayer from '@/components/VideoPlayer'
import FinalCta from '@/components/layout/FinalCta'
import BrandLogo from '@/components/ui/BrandLogo'
import Button from '@/components/ui/Button'
import Icon from '@/components/ui/Icon'
import Section from '@/components/ui/Section'
import Tag from '@/components/ui/Tag'
import Title from '@/components/ui/Title'
import { MemberLogos } from '@/components/visuals/Ecosystem'
import Goal from '@/components/visuals/Goal'
import OfferLadder from '@/components/visuals/OfferLadder'
import PersonCard from '@/components/visuals/PersonCard'
import Photo from '@/components/visuals/Photo'
import ResourceList from '@/components/visuals/ResourceList'
import Results from '@/components/visuals/Results'
import UseCaseCard from '@/components/visuals/UseCaseCard'
import { maturite } from '@/data/accompagnements'
import { ateliers } from '@/data/ateliers'
import { workshopPhoto, workshopPricing } from '@/data/ateliers-config'
import { casUsage, pickCases } from '@/data/cas-usage'
import { objectifs2030, osezIa } from '@/data/dispositifs'
import { about, ecosystem, finalCta, hero, resourcesTeaser, results, workshops } from '@/data/home'
import { getMarque, technologies } from '@/data/marques'
import { ressources } from '@/data/ressources'
import { featuredVideo, videoGroups, videoTexts } from '@/data/videos'

/** Canonique propre à l’accueil : le layout n’en déclare pas, pour qu’aucune page n’hérite de « / ». */
export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <>
      {/* 1 — Hero */}
      <section aria-labelledby="hero-title" className="hero-bg px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:pb-16">
        <div className="mx-auto grid max-w-page items-center gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
            <p className="t-small font-medium text-mist">{hero.eyebrow}</p>
            <Title as="h1" size="h2" id="hero-title" stacked className="mt-6" {...hero.title} />
            <p className="t-lede mt-7 max-w-[38rem] text-ink">{hero.subtitle}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href={hero.primary.href}>{hero.primary.label}</Button>
              <Button href={hero.secondary.href} variant="secondary">
                {hero.secondary.label}
              </Button>
            </div>
          </div>
          <Photo photo={hero.photo} sizes="(min-width: 448px) 416px, 100vw" eager className="w-full max-w-[26rem] lg:justify-self-end" />
        </div>
      </section>

      {/* 2 — Réseaux */}
      <section aria-labelledby="networks-title" className="border-y border-line bg-deep px-5 py-9 sm:px-8">
        <div className="mx-auto grid max-w-page items-center gap-7 lg:grid-cols-[auto_1fr] lg:gap-14">
          <h2 id="networks-title" className="t-small font-medium text-mist">
            {ecosystem.label}
          </h2>
          <ul className="grid grid-cols-2 items-center justify-items-center gap-x-6 gap-y-7 sm:flex sm:flex-wrap sm:justify-between">
            <MemberLogos members={ecosystem.members} size="band" />
          </ul>
        </div>
      </section>

      {/* 3 — Ateliers */}
      <Section labelledBy="workshops-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Title id="workshops-title" stacked {...workshops.title} />
            <p className="t-lede mt-7 max-w-[36rem] !text-ink">{workshops.text}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
              <Button href={workshops.primary.href}>{workshops.primary.label}</Button>
              <Button href={workshops.network.href} variant="secondary">
                {workshops.network.label}
              </Button>
              <Button href={workshops.company.href} variant="link">
                {workshops.company.label}
              </Button>
            </div>
          </div>
          <div className="grid gap-6">
            {workshopPhoto ? <Photo photo={workshopPhoto} sizes="(min-width: 1024px) 576px, 100vw" /> : null}
            <div className="rounded-card border border-signal/50 bg-deep p-6 sm:p-9">
              <p className="t-num font-display text-[clamp(2.25rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                {workshopPricing.label}
              </p>
              <p className="mt-3 font-medium text-ink">
                {workshopPricing.unit} · {workshopPricing.duration.toLowerCase()}
              </p>
              <p className="mt-1 text-mist">{workshops.audience}</p>
              <h3 className="t-small mt-7 border-t border-line pt-6 font-medium text-mist">{workshops.deliverablesLabel}</h3>
              <ul className="mt-5 grid gap-x-6 gap-y-6 sm:grid-cols-2">
                {ateliers.deliverables.items.map((item) => (
                  <li key={item.title} className="flex items-start gap-3.5 font-medium leading-snug text-ink">
                    <Icon name={item.icon} />
                    {item.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* 4 — Dimension nationale : un objectif, une question */}
      <section aria-labelledby="osez-ia-title" data-zone="osez-ia" className="border-y border-line bg-deep px-5 py-[clamp(3.5rem,7vw,6rem)] sm:px-8">
        <div className="mx-auto grid max-w-page items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Goal value={osezIa.value} label={objectifs2030.label} size="hero">
            {osezIa.legend}
          </Goal>
          <div>
            <p className="t-lede !text-ink">{osezIa.text}</p>
            <Title id="osez-ia-title" stacked className="mt-5" {...osezIa.title} />
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
              <Button href={osezIa.primary.href}>{osezIa.primary.label}</Button>
              <Button href={osezIa.secondary.href} variant="link">
                {osezIa.secondary.label}
              </Button>
            </div>
            <p className="t-small mt-8 max-w-[32rem] text-mist">{osezIa.notice}</p>
            <Button href={objectifs2030.source.href} variant="link" className="t-small mt-2">
              {objectifs2030.source.label}
            </Button>
          </div>
        </div>
      </section>

      {/* 5 — Quatre accompagnements */}
      <Section labelledBy="maturite-title">
        <Title id="maturite-title" stacked {...maturite.title} />
        <div className="mt-12">
          <OfferLadder items={maturite.steps} labels={{ list: maturite.listLabel }} variant="compact" headingLevel="h3" />
        </div>
      </Section>

      {/* 6 — Technologies */}
      <section aria-labelledby="tech-title" className="border-t border-line bg-night px-5 py-9 sm:px-8">
        <div className="mx-auto max-w-page">
          <h2 id="tech-title" className="t-small font-medium text-mist">
            {technologies.heroLabel}
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 xl:flex xl:justify-between">
            {technologies.hero.map((id) => (
              <li key={id}>
                <BrandLogo id={id} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 — Cas d’usage */}
      <Section tone="deep" id="cas-usage" labelledBy="cas-usage-title">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <Title id="cas-usage-title" stacked {...casUsage.home.title} />
          <Tag />
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {pickCases(casUsage.home.cases).map((item) => (
            <UseCaseCard key={item.title} item={item} compact />
          ))}
        </div>
        <Button href={casUsage.home.link.href} variant="link" className="mt-10">
          {casUsage.home.link.label}
        </Button>
      </Section>

      {results.enabled ? <Results {...results} /> : null}

      {/* 8 — Le cabinet et la vidéo choisie par Evens */}
      <Section labelledBy="about-title">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <Title id="about-title" stacked {...about.title} />
          <Button href={about.link.href} variant="link">
            {about.link.label}
          </Button>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {about.people.map((person) => (
            <PersonCard key={person.name} {...person} />
          ))}
        </div>
        {featuredVideo ? (
          <div className="mt-16 grid items-center gap-10 border-t border-line pt-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <h3 className="t-h2">
                {videoTexts.home.title.lead} <span className="text-mist">{videoTexts.home.title.rest}</span>
              </h3>
              <p className="t-lede mt-6 !text-ink">{videoTexts.home.text}</p>
              {videoGroups.length > 0 ? (
                <Button href={videoTexts.home.all.href} variant="link" className="mt-7">
                  {videoTexts.home.all.label}
                </Button>
              ) : null}
            </div>
            <VideoPlayer video={featuredVideo} headingLevel="h4" />
          </div>
        ) : null}
      </Section>

      {/* 9 — Ressources gratuites */}
      <Section tone="deep" labelledBy="resources-title">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <Title id="resources-title" stacked {...resourcesTeaser.title} />
          <Button href={resourcesTeaser.link.href} variant="link">
            {resourcesTeaser.link.label}
          </Button>
        </div>
        <div className="mt-12">
          <ResourceList items={ressources.items.filter((item) => item.featured)} columns />
        </div>
      </Section>

      {/* 10 — Appel final */}
      <FinalCta {...finalCta} />
    </>
  )
}
