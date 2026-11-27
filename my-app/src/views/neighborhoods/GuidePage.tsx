'use client';

import { useCallback } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/base/Reveal';
import { useReveal } from '@/hooks/useReveal';
import { hub, routeForName, type NeighborhoodGuide } from '@/mocks/neighborhoodsData';
import { CITY_LABEL, GUIDE_CITY, guidePath } from '@/mocks/guidePaths';

/** Cross-city links allowed by the silo plan, only where the areas touch. */
const CROSS_CITY = new Set([
  'friendship-heights-dc>downtown-bethesda', 'downtown-bethesda>friendship-heights-dc',
  'chevy-chase-dc>downtown-bethesda', 'chevy-chase-dc>kenwood', 'chevy-chase-dc>edgemoor',
  'kenwood>chevy-chase-dc', 'edgemoor>chevy-chase-dc', 'downtown-bethesda>chevy-chase-dc',
  'georgetown>rosslyn', 'rosslyn>georgetown',
  'national-landing>potomac-yard', 'potomac-yard>national-landing',
]);

/** A nearby card links only within its own city, or across a touching border. */
function nearbyHref(from: string, name: string): string | undefined {
  const href = routeForName(name);
  if (!href) return undefined;
  const city = GUIDE_CITY[from];
  const [, toCity, toSlug] = href.split(/[/#]/);
  if (toCity === city) return href;
  return toSlug && CROSS_CITY.has(`${from}>${toSlug}`) ? href : undefined;
}
import NavbarV2 from '@/views/home-v2/components/NavbarV2';
import FooterV2 from '@/views/home-v2/components/FooterV2';
import { CtaButton, GhostButton } from '@/views/home-v2/components/shared';
import AreaListings from '@/views/washington/components/AreaListings';
import type { Listing } from '@/views/properties/types';
import { Faq, GuideCta, GuideHero, GuideSchema, Prose, SectionTitle } from './components/GuideParts';

export default function NeighborhoodGuidePage({ guide }: { guide: NeighborhoodGuide }) {
  useReveal();
  const path = guidePath(guide.slug);
  const citySlug = GUIDE_CITY[guide.slug];
  const cityLabel = CITY_LABEL[citySlug];
  const match = useCallback((l: Listing) => l.state === guide.listings.state && guide.listings.zips.includes(l.zip), [guide]);

  return (
    <div className="min-h-screen bg-background-100">
      <GuideSchema
        crumbs={[
          { label: 'Home', path: '' },
          { label: 'Neighborhoods', path: hub.path },
          { label: cityLabel, path: `/${citySlug}` },
          { label: guide.name, path },
        ]}
        faqs={guide.faqs}
      />
      <NavbarV2 linkBase="/" homeHref="/" />
      <main>
        <GuideHero
          eyebrow={`${guide.city} Neighborhood Guide`}
          h1={guide.hero.h1}
          text={guide.hero.text}
          image={guide.hero.image}
          imageAlt={guide.hero.imageAlt}
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Neighborhoods', href: hub.path }, { label: cityLabel, href: `/${citySlug}` }, { label: guide.name }]}
          primary={{ label: guide.hero.listingsLabel, href: '#listings' }}
          secondary={{ label: 'Talk With Brandon', href: '/get-in-touch' }}
        />

        <section className="bg-background-50 px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <SectionTitle index="01" eyebrow="The Neighborhood" title={guide.about.title}>
              <Prose paragraphs={guide.about.paragraphs} />
            </SectionTitle>
            <Reveal className="self-start rounded-[26px] bg-foreground-950 p-8 md:p-10">
              <h2 className="font-heading text-[26px] text-background-50">{guide.name} at a Glance</h2>
              <dl className="mt-6 divide-y divide-background-50/10">
                {guide.facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[110px_1fr] gap-4 py-3.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-background-200/70">{f.label}</dt>
                    <dd className="text-[14px] leading-relaxed text-background-100">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        <AreaListings
          id="listings"
          index="02"
          eyebrow="Live Listings"
          titleLead={guide.listings.title.replace(/ for Sale$/, '')}
          titleAccent="for Sale"
          text={guide.listings.text}
          match={match}
          viewAllHref={guide.listings.viewAllHref}
          variant="sale"
          tone="light"
          areaName={guide.name}
        />

        <section className="bg-background-100 px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1280px]">
            <SectionTitle index="03" eyebrow="Market" title={guide.market.title}>
              <Prose paragraphs={guide.market.paragraphs} />
            </SectionTitle>
            <div className="mt-8">
              <CtaButton href="/home-valuation">Request a {guide.name} Price Check</CtaButton>
            </div>
          </div>
        </section>

        {guide.sections.map((s, i) => (
          <section key={s.title} className={`px-5 py-20 md:px-10 md:py-28 ${i % 2 ? 'bg-background-100' : 'bg-background-50'}`}>
            <div className="mx-auto max-w-[1280px]">
              <SectionTitle index={String(i + 4).padStart(2, '0')} eyebrow={guide.name} title={s.title}>
                <Prose paragraphs={s.paragraphs} />
              </SectionTitle>
              {s.table ? (
                <Reveal className="mt-10 overflow-x-auto rounded-[22px] border border-background-200">
                  <table className="w-full min-w-[640px] text-left text-[14px]">
                    <thead className="bg-foreground-950 text-background-50">
                      <tr>
                        {s.table.headers.map((h, n) => (
                          <th key={n} scope="col" className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.16em]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-background-200">
                      {s.table.rows.map(([label, ...cells]) => (
                        <tr key={label} className="align-top odd:bg-background-50 even:bg-background-100/60">
                          <th scope="row" className="px-5 py-4 font-heading text-[16px] font-normal text-foreground-950">
                            {label}
                          </th>
                          {cells.map((cell, n) => (
                            <td key={n} className="px-5 py-4 leading-relaxed text-foreground-600">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Reveal>
              ) : null}
              {s.steps ? (
                <Reveal className="mt-10 max-w-3xl rounded-[22px] border border-background-200 bg-background-50 p-7 md:p-9">
                  <p className="text-[15px] font-semibold text-foreground-950">{s.steps.lead}</p>
                  <ol className="mt-5 space-y-4">
                    {s.steps.items.map((item, n) => (
                      <li key={item} className="flex gap-4 text-[15px] leading-relaxed text-foreground-600">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foreground-950 text-[12px] font-semibold text-background-50">
                          {n + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                  {s.steps.after ? <p className="mt-5 text-[14px] leading-relaxed text-foreground-500">{s.steps.after}</p> : null}
                </Reveal>
              ) : null}
              {s.points ? (
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {s.points.map((p) => (
                    <Reveal key={p.title} className="rounded-[22px] border border-background-200 bg-background-50 p-7">
                      <h3 className="font-heading text-[22px] leading-tight text-foreground-950">{p.title}</h3>
                      <p className="mt-4 text-[14.5px] leading-relaxed text-foreground-600">{p.text}</p>
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </div>
          </section>
        ))}

        <section className="bg-foreground-950 px-5 py-20 md:px-10 md:py-24">
          <Reveal className="mx-auto flex max-w-[1280px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-heading text-[30px] leading-tight text-background-50 md:text-[40px]">{guide.agent.title}</h2>
              {guide.agent.paragraphs.map((p) => (
                <p key={p} className="mt-5 text-[15px] leading-relaxed text-background-200/85">
                  {p}
                </p>
              ))}
            </div>
            <CtaButton href={`/get-in-touch`}>Talk With Brandon</CtaButton>
          </Reveal>
        </section>

        <section className="bg-background-50 px-5 py-24 md:px-10 md:py-28">
          <div className="mx-auto max-w-[1280px]">
            <SectionTitle eyebrow="Nearby" title="Nearby Neighborhoods">
              <Prose paragraphs={[`Not sure ${guide.name} is the right fit? These areas share the same Metro lines and sit within a few minutes:`]} />
            </SectionTitle>
            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {guide.nearby.map((n) => {
                const href = nearbyHref(guide.slug, n.name);
                return (
                  <li key={n.name} className="rounded-[20px] border border-background-200 bg-background-100 p-6">
                    <h3 className="font-heading text-[20px] text-foreground-950">
                      {href ? <a href={href}>{n.name}</a> : n.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-foreground-600">{n.text}</p>
                  </li>
                );
              })}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <GhostButton href={hub.path}>View all neighborhoods</GhostButton>
              <GhostButton href={guide.cityHref}>
                {guide.city} homes for sale <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </GhostButton>
            </div>
          </div>
        </section>

        <Faq index={String(guide.sections.length + 4).padStart(2, '0')} title={guide.faqTitle} items={guide.faqs} />
        <GuideCta title={guide.cta.title} text={guide.cta.text} primary={{ label: guide.cta.button, href: '#listings' }} />
      </main>
      <FooterV2 linkBase="/" />
    </div>
  );
}
