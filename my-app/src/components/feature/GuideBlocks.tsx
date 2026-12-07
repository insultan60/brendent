'use client';

/**
 * Long-form page sections shared by the Buyers and Sellers pages, styled to
 * match the rest of the v2 design (editorial eyebrows, Reveal fade-ins,
 * rounded photo frames). Copy is passed in as data; inside paragraphs, list
 * items and FAQ answers, [label](href) becomes a link and **text** is bold.
 */

import { useState, type ReactNode } from 'react';
import { ArrowUpRight, Check, ChevronDown, Phone } from 'lucide-react';
import Reveal from '@/components/base/Reveal';
import { CtaButton, Eyebrow, GhostButton } from '@/views/home-v2/components/shared';

export type Action = { label: string; href: string; ghost?: boolean };

/** Renders [label](href) links and **bold** inside a plain string. */
export function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) {
      parts.push(
        <a
          key={m.index}
          href={m[2]}
          className="font-medium text-foreground-950 underline decoration-primary-400 decoration-2 underline-offset-4 transition-colors duration-300 hover:text-primary-600"
        >
          {m[1]}
        </a>,
      );
    } else {
      parts.push(
        <strong key={m.index} className="font-semibold text-foreground-900">
          {m[3]}
        </strong>,
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** An H2 whose last word is set in italic, the site's heading style. */
function Heading({ title, className = '' }: { title: string; className?: string }) {
  const i = title.lastIndexOf(' ');
  return (
    <h2
      className={`font-heading text-[32px] font-normal leading-[1.06] tracking-[-0.02em] text-foreground-950 md:text-[46px] ${className}`}
    >
      {i > 0 ? (
        <>
          {title.slice(0, i)} <em className="italic">{title.slice(i + 1)}</em>
        </>
      ) : (
        title
      )}
    </h2>
  );
}

function Actions({ actions, center = false }: { actions?: Action[]; center?: boolean }) {
  if (!actions?.length) return null;
  return (
    <div className={`mt-10 flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
      {actions.map((a) =>
        a.ghost ? (
          <GhostButton key={a.label} href={a.href}>
            {a.label}
          </GhostButton>
        ) : (
          <CtaButton key={a.label} href={a.href}>
            {a.label}
          </CtaButton>
        ),
      )}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 flex flex-col gap-4">
      {items.map((item) => (
        <li key={item} className="flex gap-4 text-[15px] leading-relaxed text-foreground-600">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-500/12 text-primary-600">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
          <span>
            <Rich text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export interface SplitProps {
  id?: string;
  index: string;
  eyebrow: string;
  /** Omit for an intro block with no heading of its own. */
  title?: string;
  /** Larger first paragraph, for intro copy. */
  lead?: boolean;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
  image: string;
  alt: string;
  reverse?: boolean;
  tone?: 'light' | 'white';
  actions?: Action[];
}

/** Copy beside a tall rounded photo; `reverse` puts the photo on the left. */
export function SplitBlock({ id, index, eyebrow, title, lead, paragraphs = [], bullets, after = [], image, alt, reverse, tone = 'light', actions }: SplitProps) {
  return (
    <section id={id} className={`${tone === 'white' ? 'bg-background-50' : 'bg-background-100'} px-5 py-24 md:px-10 md:py-32`}>
      <div
        className={`mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:gap-16 ${
          reverse ? 'lg:grid-cols-[0.95fr_1.05fr]' : 'lg:grid-cols-[1.05fr_0.95fr]'
        }`}
      >
        <Reveal className={reverse ? 'lg:order-2' : ''}>
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          {title && <Heading title={title} className="mt-6" />}
          {paragraphs.map((p, i) => (
            <p
              key={p}
              className={
                lead && i === 0
                  ? 'mt-7 max-w-xl font-heading text-[22px] leading-[1.4] text-foreground-900 md:text-[27px]'
                  : 'mt-6 max-w-xl text-[15.5px] leading-relaxed text-foreground-600 md:text-[16.5px]'
              }
            >
              <Rich text={p} />
            </p>
          ))}
          {bullets && <Bullets items={bullets} />}
          {after.map((p) => (
            <p key={p} className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-foreground-600 md:text-[16.5px]">
              <Rich text={p} />
            </p>
          ))}
          <Actions actions={actions} />
        </Reveal>

        <Reveal delay={120} className={reverse ? 'lg:order-1' : ''}>
          <div className="h-[380px] w-full overflow-hidden rounded-[30px] md:h-[600px]">
            <img loading="lazy" decoding="async" src={image} alt={alt} title={alt} className="h-full w-full object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export interface StepsProps {
  id?: string;
  index: string;
  eyebrow: string;
  title: string;
  intro: string;
  steps: { title: string; text: string }[];
  notes?: { title: string; text: string }[];
}

/** A numbered process as a card grid, with optional note panels below. */
export function StepsBlock({ id, index, eyebrow, title, intro, steps, notes = [] }: StepsProps) {
  return (
    <section id={id} className="bg-background-50 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="max-w-3xl">
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <Heading title={title} className="mt-6" />
          <p className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-foreground-600 md:text-[16.5px]">
            <Rich text={intro} />
          </p>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 90}>
              <li className="group flex h-full flex-col rounded-[26px] border border-background-300 bg-background-50 p-8 transition-colors duration-300 hover:border-foreground-400">
                <span className="font-heading text-[15px] text-primary-500">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 font-heading text-[23px] leading-tight text-foreground-950 md:text-[25px]">{s.title}</h3>
                <p className="mt-4 text-[14.5px] leading-relaxed text-foreground-600">
                  <Rich text={s.text} />
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        {notes.length > 0 && (
          <div className={`mt-8 grid grid-cols-1 gap-5 ${notes.length > 1 ? 'lg:grid-cols-2' : ''}`}>
            {notes.map((n) => (
              <Reveal key={n.title}>
                <div className="h-full rounded-[26px] bg-foreground-950 p-8 text-background-100 md:p-10">
                  <h3 className="font-heading text-[23px] leading-tight text-background-50 md:text-[26px]">{n.title}</h3>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-background-200">{n.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export interface AreaCard {
  name: string;
  text: string;
  href: string;
  image: string;
}

/** Linked neighborhood cards with photos. */
export function AreaCards({ index, eyebrow, title, intro, cards, after = [] }: { index: string; eyebrow: string; title: string; intro: string; cards: AreaCard[]; after?: string[] }) {
  return (
    <section className="bg-background-100 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="max-w-3xl">
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <Heading title={title} className="mt-6" />
          <p className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-foreground-600 md:text-[16.5px]">{intro}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.name} delay={i * 90}>
              <a href={c.href} className="group block h-full overflow-hidden rounded-[26px] border border-background-300 bg-background-50">
                <div className="h-56 overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={c.image}
                    alt={`${c.name}, Washington DC`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <h3 className="flex items-center justify-between gap-3 font-heading text-[23px] text-foreground-950">
                    {c.name}
                    <ArrowUpRight className="h-5 w-5 text-foreground-400 transition-colors group-hover:text-primary-500" aria-hidden="true" />
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-foreground-600">{c.text}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {after.map((p) => (
          <Reveal key={p}>
            <p className="mt-10 max-w-3xl text-[15.5px] leading-relaxed text-foreground-600 md:text-[16.5px]">
              <Rich text={p} />
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Strips [label](href) and ** markers, for FAQ structured data. */
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');

/** Accordion FAQ with FAQPage structured data built from the same items. */
export function FaqBlock({ index, eyebrow, title, intro, items }: { index: string; eyebrow: string; title: string; intro?: string; items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
  };
  return (
    <section id="faq" className="bg-background-50 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
          <Heading title={title} className="mt-7" />
          {intro && <p className="mt-6 max-w-md text-[15px] leading-relaxed text-foreground-600 md:text-[16.5px]">{intro}</p>}
        </Reveal>
        <Reveal>
          <div className="border-t border-background-300">
            {items.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="border-b border-background-300">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <h3 className="font-heading text-[19px] leading-snug text-foreground-950 md:text-[21px]">{f.q}</h3>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-foreground-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <p className="min-h-0 pr-2 text-[14.5px] leading-relaxed text-foreground-600 md:pr-14">
                      <span className="block pb-7">
                        <Rich text={f.a} />
                      </span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </section>
  );
}

/** The closing call to action, on a dark band with a background photo. */
export function FinalCta({ title, text, actions, phone, closing, image }: { title: string; text: string; actions: Action[]; phone: { label: string; href: string }; closing: string; image: string }) {
  return (
    <section className="relative overflow-hidden bg-foreground-950 px-5 py-28 md:px-10 md:py-36">
      <img loading="lazy" decoding="async" src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="v2-scrim absolute inset-0" aria-hidden="true" />
      <Reveal className="relative mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-[34px] font-normal leading-[1.05] tracking-[-0.02em] text-background-50 md:text-[54px]">{title}</h2>
        <p className="mx-auto mt-7 max-w-2xl text-[15.5px] leading-relaxed text-background-100 md:text-[17px]">{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {actions.map((a) =>
            a.ghost ? (
              <GhostButton key={a.label} href={a.href} tone="light">
                {a.label}
              </GhostButton>
            ) : (
              <CtaButton key={a.label} href={a.href}>
                {a.label}
              </CtaButton>
            ),
          )}
          <GhostButton href={phone.href} tone="light">
            <Phone className="h-4 w-4" aria-hidden="true" /> {phone.label}
          </GhostButton>
        </div>
        <p className="mt-8 text-[13px] text-background-200/80">{closing}</p>
      </Reveal>
    </section>
  );
}

export { Actions as GuideActions };
