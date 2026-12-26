import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { cases } from "@/lib/data/cases";
import { Photo } from "@/components/Photo";
import { PageHero } from "@/components/PageHero";
import { BookingPanel } from "@/components/BookingPanel";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/realisations">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title =
    locale === "fr"
      ? "Réalisations — Transformations Data & IA pilotées par CLARIDATA"
      : "Case studies — Data & AI transformations delivered by CLARIDATA";
  const description =
    locale === "fr"
      ? "Migration de systèmes CRM/ERP, plateforme Data & IA, IA appliquée au service client, pilotage prédictif : des transformations Data pilotées de bout en bout, clients anonymisés."
      : "CRM/ERP system migration, Data & AI platform, applied AI for customer service, predictive performance management: real transformations steered end to end, clients kept anonymous.";
  return buildMetadata({ locale, path: "/realisations", title, description });
}

export default async function RealisationsPage({
  params,
}: PageProps<"/[locale]/realisations">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const t = dict.realisationsPage;

  return (
    <>
      <PageHero
        crumbs={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.nav.realisations, href: `/${locale}/realisations` },
        ]}
        title={t.title}
        text={t.intro}
        photo="ingenieur-terrain"
        m={100}
      />

      <div className="wrap space-y-20 py-20 lg:space-y-32 lg:py-32">
        {cases.map((c, i) => (
          <article
            key={c.slug}
            id={c.slug}
            className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-24"
            style={{ "--c": c.color, "--p": c.p } as CSSProperties}
          >
            <div
              className={`rise aspect-[4/3] overflow-hidden lg:aspect-[5/6] lg:max-h-[82svh] lg:w-full ${
                i % 2 ? "arc-bl lg:order-last" : "arc-tr"
              }`}
            >
              <Photo
                name={c.photo}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-full w-full object-cover [object-position:var(--p)]"
              />
            </div>
            <div>
              <h2 className="display text-3xl text-navy-800 sm:text-[2.75rem] dark:text-white">{c.title[locale]}</h2>
              <h3 className="sr-only">{t.intervention}</h3>
              <ul className="tags mt-6">
                {c.intervention[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <dl className="mt-10 space-y-7">
                <div>
                  <dt className="font-semibold text-navy-500 dark:text-navy-200">{t.challenge}</dt>
                  <dd className="mt-1 max-w-lg text-lg text-navy-700 dark:text-navy-100">{c.challenge[locale]}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy-500 dark:text-navy-200">{t.result}</dt>
                  <dd className="mt-1 max-w-lg text-pretty font-display text-2xl font-bold leading-snug tracking-tight text-navy-800 dark:text-white">
                    {c.result[locale]}
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>

      <BookingPanel dict={dict} />
    </>
  );
}
