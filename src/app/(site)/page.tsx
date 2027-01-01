import type { Metadata } from 'next'
import FinalCta from '@/components/layout/FinalCta'
import BrandLogo from '@/components/ui/BrandLogo'
import Button from '@/components/ui/Button'
import Section from '@/components/ui/Section'
import Tag from '@/components/ui/Tag'
import Title from '@/components/ui/Title'
import { MemberLogos } from '@/components/visuals/Ecosystem'
import OfferLadder from '@/components/visuals/OfferLadder'
import PersonCard from '@/components/visuals/PersonCard'
import ResourceList from '@/components/visuals/ResourceList'
import Results from '@/components/visuals/Results'
import UseCaseCard from '@/components/visuals/UseCaseCard'
import { maturite } from '@/data/accompagnements'
import { ateliers } from '@/data/ateliers'
import { workshopPricing } from '@/data/ateliers-config'
import { casUsage, pickCases } from '@/data/cas-usage'
import { dispositifs } from '@/data/dispositifs'
import { about, ecosystem, finalCta, fundingTeaser, hero, resourcesTeaser, results, workshops } from '@/data/home'
import { getMarque, technologies } from '@/data/marques'
import { ressources } from '@/data/ressources'

/** Canonique propre à l’accueil : le layout n’en déclare pas, pour qu’aucune page n’hérite de « / ». */
export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <>
      {/* 1 et 2 — Hero et technologies */}
      <section aria-labelledby="hero-title" className="hero-bg px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-20">
        <div className="mx-auto max-w-page">
          <p className="t-small font-medium text-mist">{hero.eyebrow}</p>
          <Title as="h1" size="h2" id="hero-title" stacked className="mt-6 max-w-[26ch]" {...hero.title} />
          <p className="t-lede mt-8 max-w-[38rem] text-ink">{hero.subtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </Button>
          </div>

          <div className="mt-14 border-t border-line pt-6 lg:mt-16">
            <p className="t-small text-mist">{technologies.heroLabel}</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 xl:flex xl:justify-between">
              {technologies.hero.map((id) => (
                <li key={id}>
                  <BrandLogo id={id} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3 — Quatre parcours */}
      <Section tone="deep" labelledBy="maturite-title">
        <Title id="maturite-title" stacked {...maturite.title} />
        <div className="mt-12">
          <OfferLadder items={maturite.steps} labels={{ list: maturite.listLabel }} variant="compact" headingLevel="h3" />
        </div>
      </Section>

      {/* 4 — Le cabinet et ses réseaux */}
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
        <div className="mt-12 grid gap-7 border-t border-line pt-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
          <h3 className="t-small font-medium text-mist">{about.networksLabel}</h3>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-7 lg:justify-between">
            <MemberLogos members={ecosystem.members} />
          </ul>
        </div>
      </Section>

      {/* 5 — Ateliers */}
      <Section tone="deep" labelledBy="workshops-title">
        <div className="grid gap-12 lg:grid-cols-[6fr_6fr] lg:gap-20">
          <div>
            <Title id="workshops-title" stacked {...workshops.title} />
            <p className="t-lede mt-7 text-ink">{workshops.text}</p>
            <p className="t-small mt-9 font-medium text-mist">{workshops.otherLabel}</p>
            <ul className="mt-3 grid gap-3">
              {workshops.other.map((link) => (
                <li key={link.href}>
                  <Button href={link.href} variant="link">
                    {link.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
          <article className="self-start rounded-card border border-signal/50 bg-night p-6 sm:p-9">
            <h3 className="t-h3">{workshops.cardLabel}</h3>
            <p className="t-num mt-4 font-display text-[clamp(2rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
              {workshopPricing.label}
              <span className="t-small ml-2 font-sans font-medium tracking-normal text-mist">{workshopPricing.unit}</span>
            </p>
            <p className="t-small mt-3 text-mist">{workshopPricing.duration}</p>
            <ul className="mt-6 border-b border-line">
              {ateliers.deliverables.items.map((item) => (
                <li key={item.title} className="border-t border-line py-3 text-ink">
                  {item.title}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-x-7 gap-y-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href={hero.secondary.href} className="sm:whitespace-nowrap">
                {hero.secondary.label}
              </Button>
              <Button href={workshops.cardLink.href} variant="link">
                {workshops.cardLink.label}
              </Button>
            </div>
          </article>
        </div>
      </Section>

      {/* 6 — Cas d’usage */}
      <Section id="cas-usage" labelledBy="cas-usage-title">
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

      {/* 7 — Dispositifs publics */}
      <Section tone="deep" labelledBy="funding-title">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Title id="funding-title" stacked {...fundingTeaser.title} />
          <div>
            <p className="t-lede text-ink">{fundingTeaser.text}</p>
            <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
              {dispositifs.list.items.map((item) => (
                <li
                  key={item.id}
                  className="font-display text-[1.125rem] font-semibold leading-tight tracking-[-0.02em] text-ink"
                >
                  {getMarque(item.id).nom}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-start gap-5">
              <Button href={fundingTeaser.primary.href}>{fundingTeaser.primary.label}</Button>
              <Button href={fundingTeaser.link.href} variant="link">
                {fundingTeaser.link.label}
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 8 — Ressources gratuites */}
      <Section labelledBy="resources-title">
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

      {/* 9 — Appel final */}
      <FinalCta tone="deep" {...finalCta} />
    </>
  )
}
