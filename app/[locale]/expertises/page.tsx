import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, externalLinks } from "@/lib/i18n";
import { expertises } from "@/lib/data/expertises";
import { Reveal } from "@/components/Reveal";
import { CtaLink } from "@/components/CtaLink";
import { ExpertiseIcon, CalendarIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/expertises">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.expertisesPage.metaTitle,
    description: dict.expertisesPage.metaDescription,
  };
}

export default async function ExpertisesPage({
  params,
}: PageProps<"/[locale]/expertises">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display max-w-3xl text-3xl font-bold text-navy-800 sm:text-4xl dark:text-white">
            {dict.expertisesPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-navy-100/90">
            {dict.expertisesPage.intro}
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          {expertises.map((e, i) => (
            <Reveal key={e.slug}>
              <article
                id={e.slug}
                className="scroll-mt-24 rounded-3xl border border-navy-100 bg-white p-7 shadow-sm sm:p-10 dark:border-navy-700 dark:bg-navy-900"
              >
                <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="gradient-brand inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white">
                        <ExpertiseIcon name={e.icon} />
                      </span>
                      <p className="text-sm font-semibold uppercase tracking-wider text-navy-400 dark:text-navy-300">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                    </div>
                    <h2 className="font-display mt-5 text-2xl font-bold text-navy-800 dark:text-white">
                      {e.title[locale]}
                    </h2>
                    <p className="mt-3 text-lg text-navy-600 dark:text-navy-100/90">
                      {e.tagline[locale]}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-400 dark:text-navy-300">
                      {dict.expertisesPage.servicesLabel}
                    </h3>
                    <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {e.services[locale].map((s) => (
                        <li
                          key={s}
                          className="flex items-start gap-2.5 text-sm text-navy-700 dark:text-navy-100"
                        >
                          <span
                            className="gradient-brand mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            aria-hidden="true"
                          />
                          {s}
                        </li>
                      ))}
                    </ul>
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
