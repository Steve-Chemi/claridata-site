import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, externalLinks } from "@/lib/i18n";
import { cases } from "@/lib/data/cases";
import { Reveal } from "@/components/Reveal";
import { CtaLink } from "@/components/CtaLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { CalendarIcon } from "@/components/icons";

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
      <Breadcrumbs
        items={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.nav.realisations, href: `/${locale}/realisations` },
        ]}
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display max-w-3xl text-3xl font-bold text-navy-800 sm:text-4xl dark:text-white">
            {t.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-navy-100/90">
            {t.intro}
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          {cases.map((c) => (
            <Reveal key={c.slug}>
              <article
                id={c.slug}
                className="scroll-mt-24 overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-sm dark:border-navy-700 dark:bg-navy-900"
              >
                <div className="gradient-brand h-1.5" aria-hidden="true" />
                <div className="p-7 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-magenta-500">
                    {c.sector[locale]}
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-bold text-navy-800 dark:text-white">
                    {c.title[locale]}
                  </h2>

                  <div className="mt-8 grid gap-8 md:grid-cols-3">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-500 dark:text-cyan-400">
                        {t.challenge}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-navy-700 dark:text-navy-100">
                        {c.challenge[locale]}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-violet-500">
                        {t.intervention}
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {c.intervention[locale].map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-navy-700 dark:text-navy-100"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-orange-500">
                        {t.result}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-navy-700 dark:text-navy-100">
                        {c.result[locale]}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <CtaLink href={externalLinks.booking} external>
            <CalendarIcon className="h-4 w-4" />
            {dict.common.bookCall}
          </CtaLink>
        </div>
      </section>
    </>
  );
}
