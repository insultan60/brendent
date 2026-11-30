'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import Reveal from '@/components/base/Reveal';
import { CtaButton, GhostButton } from '@/views/home-v2/components/shared';
import { SectionTitle } from '@/views/neighborhoods/components/GuideParts';
import type { CityHub } from '@/mocks/cityHubs';

const CITIES = [
  { slug: 'washington', label: 'Washington, DC' },
  { slug: 'alexandria', label: 'Alexandria, VA' },
  { slug: 'arlington', label: 'Arlington, VA' },
  { slug: 'bethesda', label: 'Bethesda, MD' },
  { slug: 'silver-spring', label: 'Silver Spring, MD' },
];

/** Renders "[text](/path)" as links inside plain copy. */
function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <Link key={m.index} href={m[2]} className="font-medium text-foreground-950 underline decoration-foreground-300 underline-offset-4 hover:decoration-foreground-950">
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

const P = ({ text }: { text: string }) => (
  <p className="mt-5 text-[15px] leading-relaxed text-foreground-600 md:text-[16.5px]">
    <Rich text={text} />
  </p>
);

const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="font-heading text-[26px] leading-tight text-foreground-950 md:text-[32px]">{children}</h3>
);

/**
 * City hub editorial block (November 2026 briefs): intro, at-a-glance,
 * neighborhood grid, choosing table, buying notes, transit, market, Brandon,
 * FAQ (all answers visible) and a closing CTA. Sits between the hero and the
 * template listing / market / schools modules.
 */
export default function CityHubSection({ hub }: { hub: CityHub }) {
  return (
    <>
      <section id="guide" className="scroll-mt-28 bg-background-50 px-5 py-24 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <SectionTitle eyebrow="City Guide" title={hub.hoods.title}>
              <P text={hub.intro} />
              <P text={hub.hoods.intro} />
              <div className="mt-8 flex flex-wrap gap-3">
                <CtaButton href="#featured-listings">See Listings</CtaButton>
                <GhostButton href="/get-in-touch">Talk With Brandon</GhostButton>
              </div>
            </SectionTitle>
            <Reveal className="self-start rounded-[26px] bg-foreground-950 p-8 md:p-10">
              <h2 className="font-heading text-[26px] text-background-50">{hub.glance.title}</h2>
              <dl className="mt-6 divide-y divide-background-50/10">
                {hub.glance.items.map((f) => (
                  <div key={f.label} className="grid grid-cols-[120px_1fr] gap-4 py-3.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-background-200/70">{f.label}</dt>
                    <dd className="text-[14px] leading-relaxed text-background-100">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <ul className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hub.hoods.items.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="group flex h-full flex-col rounded-[22px] border border-background-200 bg-background-100/60 p-6 transition-colors hover:border-foreground-950"
                >
                  <span className="font-heading text-[22px] leading-tight text-foreground-950">{n.name}</span>
                  <span className="mt-3 text-[14px] leading-relaxed text-foreground-600">{n.text}</span>
                  <span className="mt-auto pt-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-foreground-950 group-hover:underline">
                    {n.href.startsWith('#') ? 'Jump to section' : 'View guide'} &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href="/neighborhoods" className="text-[14px] font-semibold text-foreground-950 underline underline-offset-4">
              All neighborhoods
            </Link>
          </p>

          {hub.also && (
            <Reveal className="mt-16 max-w-3xl">
              <H3>{hub.also.title}</H3>
              {hub.also.paragraphs.map((p) => <P key={p} text={p} />)}
            </Reveal>
          )}

          {hub.choose && (
            <>
              <Reveal className="mt-16 max-w-3xl">
                <H3>{hub.choose.title}</H3>
                <P text={hub.choose.intro} />
              </Reveal>
              <Reveal className="mt-8 overflow-x-auto rounded-[22px] border border-background-200">
                <table className="w-full min-w-[560px] text-left text-[14px]">
                  <thead className="bg-foreground-950 text-background-50">
                    <tr>
                      <th scope="col" className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.16em]">If you want</th>
                      <th scope="col" className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.16em]">Start with</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-background-200">
                    {hub.choose.rows.map((r) => (
                      <tr key={r.want} className="align-top odd:bg-background-50 even:bg-background-100/60">
                        <th scope="row" className="px-5 py-4 font-normal text-foreground-950">{r.want}</th>
                        <td className="px-5 py-4 text-foreground-600">
                          {r.start.map((s, i) => (
                            <span key={s.href}>
                              {i > 0 && ', '}
                              <Link href={s.href} className="text-foreground-950 underline underline-offset-4">{s.name}</Link>
                            </span>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
            </>
          )}

          <Reveal className="mt-16">
            <H3>{hub.know.title}</H3>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {hub.know.items.map((k) => (
              <Reveal key={k.title} className="rounded-[22px] border border-background-200 p-6">
                <h4 className="font-heading text-[20px] text-foreground-950">{k.title}</h4>
                <p className="mt-3 text-[14.5px] leading-relaxed text-foreground-600">
                  <Rich text={k.text} />
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-2">
            <Reveal>
              <H3>{hub.around.title}</H3>
              {hub.around.paragraphs.map((p) => <P key={p} text={p} />)}
            </Reveal>
            <Reveal>
              <H3>{hub.market.title}</H3>
              <P text={hub.market.text} />
              <div className="mt-8">
                <CtaButton href="/home-valuation">{hub.market.cta}</CtaButton>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16 max-w-3xl">
            <H3>{hub.experience.title}</H3>
            {hub.experience.paragraphs.map((p) => <P key={p} text={p} />)}
          </Reveal>
        </div>
      </section>

      <section id="faq" className="scroll-mt-28 bg-background-100 px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1080px]">
          <Reveal>
            <h2 className="font-heading text-[32px] leading-[1.06] text-foreground-950 md:text-[46px]">{hub.faqTitle}</h2>
          </Reveal>
          <dl className="mt-10 divide-y divide-background-200 border-y border-background-200">
            {hub.faqs.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="font-heading text-[20px] text-foreground-950">{f.q}</dt>
                <dd className="mt-3 text-[15px] leading-relaxed text-foreground-600">
                  <Rich text={f.a} />
                </dd>
              </div>
            ))}
          </dl>

          <Reveal className="mt-16 rounded-[26px] bg-foreground-950 p-8 md:p-12">
            <h2 className="font-heading text-[28px] leading-tight text-background-50 md:text-[38px]">{hub.cta.title}</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-background-200">{hub.cta.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton href="/properties">{hub.cta.button}</CtaButton>
              <GhostButton href="/schedule" tone="light">Schedule a Call</GhostButton>
            </div>
          </Reveal>

          <nav aria-label="Other city guides" className="mt-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground-500">Other city guides</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {CITIES.filter((c) => c.slug !== hub.slug).map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} className="inline-flex rounded-full border border-background-300 px-5 py-2.5 text-[14px] font-medium text-foreground-950 transition-colors hover:border-foreground-950">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
