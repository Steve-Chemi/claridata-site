import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, externalLinks } from "@/lib/i18n";
import { expertises } from "@/lib/data/expertises";
import { cases } from "@/lib/data/cases";
import { stats } from "@/lib/data/stats";
import { HeroVisual } from "@/components/HeroVisual";
import { ValueDiagram } from "@/components/ValueDiagram";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { CtaLink } from "@/components/CtaLink";
import { ExpertiseIcon, ArrowRight, CalendarIcon } from "@/components/icons";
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
      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,200,245,0.10),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(122,59,224,0.08),transparent_55%)]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-500 dark:text-cyan-400">
              {h.hero.signature}
            </p>
            <h1 className="font-display mt-4 text-4xl font-bold leading-tight text-navy-800 sm:text-5xl dark:text-white">
              {h.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-navy-600 dark:text-navy-100/90">
              {h.hero.text1}
            </p>
            <p className="mt-4 max-w-xl text-lg text-navy-600 dark:text-navy-100/90">
              {h.hero.text2}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink href={externalLinks.booking} external>
                <CalendarIcon className="h-4 w-4" />
                {dict.common.bookCall}
              </CtaLink>
              <CtaLink href={`/${locale}/expertises`} variant="secondary">
                {h.hero.ctaSecondary}
                <ArrowRight />
              </CtaLink>
            </div>
          </div>
          <div className="mx-auto hidden md:block">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* ─── Le problème ─── */}
      <section className="bg-navy-50/60 py-16 md:py-24 dark:bg-navy-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display mx-auto max-w-3xl text-center text-2xl font-bold text-navy-800 sm:text-3xl dark:text-white">
              {h.problem.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {h.problem.cards.map((card, i) => (
              <Reveal key={card.title} delay={i * 90}>
                <div className="group h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-navy-700 dark:bg-navy-900">
                  <div
                    className="gradient-brand mb-4 h-1.5 w-10 rounded-full transition-all group-hover:w-16"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-semibold text-navy-800 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy-600 dark:text-navy-100/80">
                    {card.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Proposition de valeur ─── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-navy-800 sm:text-3xl dark:text-white">
                {h.value.title}
              </h2>
              <p className="mt-6 text-lg text-navy-600 dark:text-navy-100/90">
                {h.value.message}
              </p>
              <div className="mt-8">
                <CtaLink href={`/${locale}/expertises`} variant="ghost">
                  {h.expertisesSection.viewAll}
                  <ArrowRight />
                </CtaLink>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="overflow-x-auto">
                <ValueDiagram dict={dict} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── Expertises (aperçu) ─── */}
      <section className="bg-navy-50/60 py-16 md:py-24 dark:bg-navy-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display mx-auto max-w-2xl text-center text-2xl font-bold text-navy-800 sm:text-3xl dark:text-white">
              {h.expertisesSection.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertises.map((e, i) => (
              <Reveal key={e.slug} delay={(i % 3) * 90}>
                <Link
                  href={`/${locale}/expertises#${e.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg dark:border-navy-700 dark:bg-navy-900 dark:hover:border-cyan-400/40"
                >
                  <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 transition group-hover:bg-blue-500 group-hover:text-white dark:bg-cyan-400/10 dark:text-cyan-400 dark:group-hover:bg-cyan-400 dark:group-hover:text-navy-950">
                    <ExpertiseIcon name={e.icon} />
                  </span>
                  <h3 className="font-display text-base font-semibold text-navy-800 dark:text-white">
                    {e.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm text-navy-600 dark:text-navy-100/80">
                    {e.tagline[locale]}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Pourquoi CLARIDATA ─── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display mx-auto max-w-2xl text-center text-2xl font-bold text-navy-800 sm:text-3xl dark:text-white">
              {h.why.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {h.why.pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 90}>
                <div className="text-center">
                  <div
                    className="gradient-brand mx-auto flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </div>
                  <h3 className="font-display mt-4 text-lg font-semibold text-navy-800 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy-600 dark:text-navy-100/80">
                    {pillar.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Chiffres clés ─── */}
      <section className="relative overflow-hidden bg-navy-800 py-16 md:py-20 dark:bg-navy-900">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(34,200,245,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(232,49,138,0.12),transparent_50%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-center text-2xl font-bold text-white sm:text-3xl">
              {h.stats.title}
            </h2>
          </Reveal>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 text-center sm:grid-cols-3 lg:grid-cols-6">
            {stats.map((s, i) => (
              <Reveal key={s.label.fr} delay={i * 70}>
                <div>
                  <dd className="font-display text-4xl font-bold text-white">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                  <dt className="mt-2 text-sm text-navy-100/80">{s.label[locale]}</dt>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ─── Réalisations (aperçu) ─── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-navy-800 sm:text-3xl dark:text-white">
                {h.cases.title}
              </h2>
              <CtaLink href={`/${locale}/realisations`} variant="ghost">
                {h.cases.viewAll}
                <ArrowRight />
              </CtaLink>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {cases.slice(0, 2).map((c, i) => (
              <Reveal key={c.slug} delay={i * 120}>
                <Link
                  href={`/${locale}/realisations#${c.slug}`}
                  className="group block h-full rounded-2xl border border-navy-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-navy-700 dark:bg-navy-900"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-magenta-500">
                    {c.sector[locale]}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold text-navy-800 dark:text-white">
                    {c.title[locale]}
                  </h3>
                  <p className="mt-3 text-sm text-navy-600 dark:text-navy-100/80">
                    {c.challenge[locale]}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-500 dark:text-cyan-400">
                    {dict.common.learnMore}
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-16 md:py-24">
        <JsonLd data={faqJsonLd(h.faq.items)} />
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-center text-2xl font-bold text-navy-800 sm:text-3xl dark:text-white">
              {h.faq.title}
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {h.faq.items.map((item, i) => (
              <Reveal key={item.question} delay={i * 60}>
                <details className="group rounded-2xl border border-navy-100 bg-white p-5 dark:border-navy-700 dark:bg-navy-900">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-navy-800 marker:content-none dark:text-white">
                    {item.question}
                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-navy-200 text-navy-400 transition group-open:rotate-45 dark:border-navy-600 dark:text-navy-300"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600 dark:text-navy-100/80">
                    {item.answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA final ─── */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="gradient-brand relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white sm:px-12">
              <h2 className="font-display mx-auto max-w-2xl text-2xl font-bold sm:text-3xl">
                {h.finalCta.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/90">{h.finalCta.text}</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={externalLinks.booking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy-800 shadow-lg transition hover:bg-navy-50"
                >
                  <CalendarIcon className="h-4 w-4" />
                  {dict.common.bookCall}
                </a>
                <a
                  href={externalLinks.presentationPdf}
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {dict.common.downloadPdfLong}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
