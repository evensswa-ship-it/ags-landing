import type { Metadata } from 'next'
import FinalCta from '@/components/layout/FinalCta'
import BrandLogo from '@/components/ui/BrandLogo'
import Button from '@/components/ui/Button'
import Section from '@/components/ui/Section'
import Title from '@/components/ui/Title'
import Ecosystem from '@/components/visuals/Ecosystem'
import Flow from '@/components/visuals/Flow'
import OfferLadder from '@/components/visuals/OfferLadder'
import PersonCard from '@/components/visuals/PersonCard'
import ResourceList from '@/components/visuals/ResourceList'
import Results from '@/components/visuals/Results'
import TechStack from '@/components/visuals/TechStack'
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
      {/* 1 — Hero */}
      <section aria-labelledby="hero-title" className="hero-bg px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:pb-28">
        <div className="mx-auto max-w-page">
          <p className="t-small font-medium text-mist">{hero.eyebrow}</p>
          <Title as="h1" size="h2" id="hero-title" stacked className="mt-6 max-w-[24ch]" {...hero.title} />
          <p className="t-lede mt-8 max-w-[38rem] text-ink">{hero.subtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </Button>
          </div>

          <div className="mt-14 border-t border-line pt-6 lg:mt-16">
            <p className="t-small text-mist">{technologies.heroLabel}</p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
              {technologies.hero.map((id) => (
                <li key={id}>
                  <BrandLogo id={id} />
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 lg:mt-20">
            <p className="t-small mb-8 text-mist">{hero.flowLabel}</p>
            <Flow steps={hero.flow} label={hero.flowLabel} />
          </div>
        </div>
      </section>

      {/* 2 — Où en êtes-vous ? */}
      <Section labelledBy="maturite-title">
        <Title id="maturite-title" stacked {...maturite.title} />
        <div className="mt-14">
          <OfferLadder items={maturite.steps} labels={{ list: maturite.listLabel }} variant="compact" headingLevel="h3" />
        </div>
      </Section>

      {/* 3 — Ateliers */}
      <Section tone="deep" labelledBy="workshops-title">
        <div className="grid gap-14 lg:grid-cols-[6fr_6fr] lg:gap-20">
          <div>
            <Title id="workshops-title" stacked {...workshops.title} />
            <p className="t-lede mt-8 text-ink">{workshops.text}</p>
            <h3 className="t-small mt-12 font-medium text-mist">{workshops.other.label}</h3>
            <ul className="mt-4 border-t border-line">
              {workshops.other.items.map((item) => (
                <li key={item.title} className="border-b border-line py-5">
                  <p className="font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-ink">{item.title}</p>
                  <p className="mt-1 text-mist">{item.text}</p>
                  <Button href={item.link.href} variant="link" className="t-small mt-3">
                    {item.link.label}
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
            <ol className="mt-7">
              {ateliers.programme.items.map((item, i) => (
                <li key={item.title} className="grid grid-cols-[2rem_1fr] gap-x-2 border-t border-line py-4">
                  <span className="t-num t-small pt-0.5 font-medium text-signal">{i + 1}</span>
                  <p className="text-mist">
                    <span className="font-medium text-ink">{item.title}. </span>
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
            <Button href={hero.secondary.href} className="mt-5">
              {hero.secondary.label}
            </Button>
          </article>
        </div>
      </Section>

      {/* 4 — Cas d’usage */}
      <Section id="cas-usage" labelledBy="cas-usage-title">
        <Title id="cas-usage-title" stacked {...casUsage.home.title} />
        <p className="t-lede mt-6 max-w-[38rem]">{casUsage.home.text}</p>
        <div className="mt-14 grid gap-x-16 gap-y-14 md:grid-cols-2">
          {pickCases(casUsage.home.cases).map((item) => (
            <UseCaseCard key={item.title} item={item} compact />
          ))}
        </div>
        <Button href={casUsage.home.link.href} variant="link" className="mt-12">
          {casUsage.home.link.label}
        </Button>
      </Section>

      {/* 5 — Technologies */}
      <Section tone="deep" labelledBy="tech-title">
        <TechStack />
      </Section>

      {results.enabled ? <Results {...results} /> : null}

      {/* 6 — Dispositifs publics */}
      <Section labelledBy="funding-title">
        <Title id="funding-title" stacked {...fundingTeaser.title} />
        <div className="mt-10 grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <p className="t-lede">{fundingTeaser.text}</p>
            <Button href={fundingTeaser.link.href} variant="link" className="mt-8">
              {fundingTeaser.link.label}
            </Button>
          </div>
          <dl className="border-t border-line">
            {dispositifs.list.items.map((item) => (
              <div key={item.id} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <dt className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
                  {getMarque(item.id).nom}
                </dt>
                <dd className="text-mist">{item.kind}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* 7 — Le cabinet */}
      <Section tone="deep" labelledBy="about-title">
        <Title id="about-title" stacked {...about.title} />
        <div className="mt-14 grid gap-12 lg:grid-cols-[8fr_4fr] lg:gap-16">
          <div className="grid gap-6 md:grid-cols-2">
            {about.people.map((person) => (
              <PersonCard key={person.name} {...person} />
            ))}
          </div>
          <div>
            <h3 className="t-small font-medium text-mist">{about.strengthsLabel}</h3>
            <dl className="mt-4 border-t border-line">
              {about.strengths.map((item) => (
                <div key={item.title} className="border-b border-line py-6">
                  <dt className="t-h3">{item.title}</dt>
                  <dd className="mt-2 text-mist">{item.text}</dd>
                </div>
              ))}
            </dl>
            <Button href={about.link.href} variant="link" className="mt-8">
              {about.link.label}
            </Button>
          </div>
        </div>
      </Section>

      {/* 8 — Réseaux */}
      <Section labelledBy="ecosystem-title">
        <Ecosystem {...ecosystem} />
      </Section>

      {/* 9 — Ressources gratuites */}
      <Section tone="deep" labelledBy="resources-title">
        <Title id="resources-title" stacked {...resourcesTeaser.title} />
        <div className="mt-14">
          <ResourceList items={ressources.items.filter((item) => item.featured)} />
        </div>
        <Button href={resourcesTeaser.link.href} variant="link" className="mt-10">
          {resourcesTeaser.link.label}
        </Button>
      </Section>

      {/* 10 — Appel final */}
      <FinalCta {...finalCta} />
    </>
  )
}
