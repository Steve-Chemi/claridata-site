import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, externalLinks } from "@/lib/i18n";
import { techCategories } from "@/lib/data/technologies";
import { Reveal } from "@/components/Reveal";
import { CtaLink } from "@/components/CtaLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { CalendarIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/technologies">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title =
    locale === "fr"
      ? "Technologies — Consultant Microsoft Fabric, Azure, Power BI, Python"
      : "Technologies — Microsoft Fabric, Azure, Power BI, Python consultant";
  const description =
    locale === "fr"
      ? "Consultant Microsoft Fabric et Azure, expert Power BI, Dataiku et Python : les technologies Data & IA mobilisées par CLARIDATA, organisées par usages métiers."
      : "Microsoft Fabric and Azure consultant, Power BI, Dataiku and Python expert: the Data & AI technologies CLARIDATA works with, organized by business usage.";
  return buildMetadata({ locale, path: "/technologies", title, description });
}

export default async function TechnologiesPage({
  params,
}: PageProps<"/[locale]/technologies">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.nav.technologies, href: `/${locale}/technologies` },
        ]}
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display max-w-3xl text-3xl font-bold text-navy-800 sm:text-4xl dark:text-white">
            {dict.technologiesPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-navy-100/90">
            {dict.technologiesPage.intro}
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          {techCategories.map((cat) => (
            <Reveal key={cat.slug}>
              <div>
                <h2 className="font-display text-xl font-bold text-navy-800 dark:text-white">
                  {cat.title[locale]}
                </h2>
                <div className="gradient-brand mt-2 h-1 w-12 rounded-full" aria-hidden="true" />
                <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {cat.items.map((tech) => (
                    <li key={`${cat.slug}-${tech.name}`}>
                      {/* Carte : nom visible, contexte révélé au survol / focus */}
                      <div
                        tabIndex={0}
                        className="group relative h-full rounded-2xl border border-navy-100 bg-white p-5 shadow-sm outline-none transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-md focus-visible:border-blue-500 dark:border-navy-700 dark:bg-navy-900 dark:hover:border-cyan-400/40"
                      >
                        <p className="font-display text-sm font-semibold text-navy-800 dark:text-white">
                          {tech.name}
                        </p>
                        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-navy-400 dark:text-navy-300">
                          {cat.title[locale]}
                        </p>
                        <p className="mt-2 hidden text-xs leading-relaxed text-navy-600 group-hover:block group-focus-visible:block dark:text-navy-100/80">
                          {tech.context[locale]}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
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
