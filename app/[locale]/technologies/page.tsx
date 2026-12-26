import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { techCategories } from "@/lib/data/technologies";
import { techLogo } from "@/lib/data/tech-logos";
import { PageHero } from "@/components/PageHero";
import { BookingPanel } from "@/components/BookingPanel";
import { buildMetadata } from "@/lib/seo";

const tones = ["cyan", "blue", "violet", "magenta", "orange", "navy"];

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
      <PageHero
        crumbs={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.nav.technologies, href: `/${locale}/technologies` },
        ]}
        title={dict.technologiesPage.title}
        text={dict.technologiesPage.intro}
        photo="serveurs"
        m={100}
      />

      <div className="wrap space-y-16 py-20 lg:space-y-24 lg:py-32">
        {techCategories.map((cat, i) => (
          <section key={cat.slug} className="grid gap-6 lg:grid-cols-[1fr_3fr] lg:gap-10">
            <h2 className="display text-2xl text-navy-800 sm:text-3xl dark:text-white">{cat.title[locale]}</h2>
            <ul className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 ${cat.items.length > 5 ? "xl:grid-cols-6" : "xl:grid-cols-5"}`}>
              {cat.items.map((tech) => {
                const logo = techLogo(tech.name);
                return (
                  /* Le contexte d'usage recouvre la tuile au survol, au focus clavier ou au toucher */
                  <li
                    key={tech.name}
                    tabIndex={0}
                    className="group relative flex aspect-square flex-col items-center justify-center gap-5 overflow-hidden rounded-lg rounded-tr-[2.75rem] bg-navy-50 p-4 text-navy-800 dark:bg-navy-900 dark:text-white"
                  >
                    {logo.path ? (
                      <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="currentColor" aria-hidden="true">
                        <path d={logo.path} />
                      </svg>
                    ) : (
                      <span className="display flex h-12 items-center text-3xl sm:h-14 sm:text-4xl" aria-hidden="true">
                        {logo.letters}
                      </span>
                    )}
                    <span className="text-center text-sm font-semibold">{tech.name}</span>
                    <span
                      data-tone={tones[i % tones.length]}
                      className="absolute inset-0 flex items-end p-4 text-sm font-semibold leading-snug opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100 sm:p-5 sm:text-base"
                    >
                      {tech.context[locale]}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <BookingPanel dict={dict} />
    </>
  );
}
