import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, externalLinks } from "@/lib/i18n";
import { expertises } from "@/lib/data/expertises";
import { cases } from "@/lib/data/cases";
import { Hero } from "@/components/Hero";
import { ExpertiseStage } from "@/components/ExpertiseStage";
import { Dimensions } from "@/components/Dimensions";
import { StatsBand } from "@/components/StatsBand";
import { CaseStrips } from "@/components/CaseStrips";
import { BookingPanel } from "@/components/BookingPanel";
import { CalendarIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title =
    locale === "fr"
      ? "CLARIDATA — Consultant Data & IA, conseil et pilotage de transformations"
      : "CLARIDATA — Data & AI Consultant, transformation advisory and delivery";
  const description =
    locale === "fr"
      ? "Consultant Data & IA senior : conseil, gouvernance Data, AMOA Data et pilotage de programmes complexes. Structurez et réussissez votre transformation Data et IA."
      : "Senior Data & AI consultant: advisory, Data governance, business analysis and program leadership for complex Data and AI transformations.";
  return buildMetadata({ locale, path: "", title, description });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const h = dict.home;

  return (
    <>
      {/* L'ouverture reste en place pendant que les expertises glissent par-dessus */}
      <div>
        <Hero
          steps={h.method.steps}
          methodLabel={h.method.title}
          pauseLabel={h.hero.pause}
          playLabel={h.hero.play}
        >
          <h1 className="display">
            {h.hero.titleLines.map((line, i) => (
              <span key={line} className="line">
                <span style={{ animationDelay: `${i * 90}ms` }}>{line} </span>
              </span>
            ))}
          </h1>
          <p className="fade mt-5 text-xl text-navy-100">{h.hero.text}</p>
          <a href={externalLinks.booking} target="_blank" rel="noopener noreferrer" className="btn fade mt-7">
            <CalendarIcon />
            {dict.common.bookCallShort}
          </a>
        </Hero>
        <ExpertiseStage
          title={h.expertisesSection.title}
          more={h.expertisesSection.discover}
          items={expertises.map((e) => ({
            href: `/${locale}/expertises#${e.slug}`,
            label: e.short[locale],
            text: e.tagline[locale],
            color: e.color,
            photo: e.photo,
            m: e.m,
          }))}
        />
      </div>

      <Dimensions title={h.why.title} pillars={h.why.pillars} />
      <StatsBand title={h.stats.title} locale={locale} />

      <section className="py-24 lg:py-40">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
            <h2 className="display reveal max-w-[12em] text-[2rem] text-navy-800 sm:text-5xl xl:text-6xl dark:text-white">
              {h.cases.title}
            </h2>
            <Link href={`/${locale}/realisations`} className="lk">
              {h.cases.viewAll}
            </Link>
          </div>
          <CaseStrips
            items={cases.map((c) => ({
              href: `/${locale}/realisations#${c.slug}`,
              title: c.title[locale],
              text: c.result[locale],
              color: c.color,
              photo: c.photo,
              p: c.p,
            }))}
          />
        </div>
      </section>

      <section className="wrap grid gap-10 pb-24 lg:grid-cols-[1fr_1.9fr] lg:gap-20 lg:pb-40">
        <JsonLd data={faqJsonLd(h.faq.items)} />
        <h2 className="display text-[2rem] text-navy-800 sm:text-5xl dark:text-white">{h.faq.title}</h2>
        <div className="divide-y divide-navy-100 border-y border-navy-100 dark:divide-navy-700 dark:border-navy-700">
          {h.faq.items.map((item) => (
            <details key={item.question} name="faq" className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-navy-800 [&::-webkit-details-marker]:hidden dark:text-white">
                {item.question}
                <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-blue-600 transition-transform group-open:rotate-45 dark:text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 4v16M4 12h16" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-navy-600 dark:text-navy-100">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <BookingPanel dict={dict} />
    </>
  );
}
