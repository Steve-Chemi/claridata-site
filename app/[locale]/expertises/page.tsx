import type { CSSProperties } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { expertises } from "@/lib/data/expertises";
import { expertiseToArticles } from "@/lib/data/related";
import { getPosts } from "@/lib/posts";
import { Photo } from "@/components/Photo";
import { PageHero } from "@/components/PageHero";
import { BookingPanel } from "@/components/BookingPanel";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, servicesJsonLd, absoluteUrl } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/expertises">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title =
    locale === "fr"
      ? "Expertises Data & IA — Conseil, AMOA, gouvernance, BI, IA appliquée"
      : "Data & AI expertise — Advisory, business analysis, governance, BI, applied AI";
  const description =
    locale === "fr"
      ? "Conseil et pilotage Data/IA, AMOA Data, gouvernance Data, migration de systèmes, BI et IA appliquée aux métiers : les 7 expertises complémentaires de CLARIDATA."
      : "Data/AI advisory and program leadership, business analysis, Data governance, system migration, BI and applied AI: CLARIDATA's 7 complementary areas of expertise.";
  return buildMetadata({ locale, path: "/expertises", title, description });
}

export default async function ExpertisesPage({
  params,
}: PageProps<"/[locale]/expertises">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const posts = getPosts(locale);

  return (
    <>
      <JsonLd
        data={servicesJsonLd(
          locale,
          expertises.map((e) => ({
            title: e.title[locale],
            description: e.tagline[locale],
            url: `${absoluteUrl(locale, "/expertises")}#${e.slug}`,
          }))
        )}
      />
      <PageHero
        crumbs={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.nav.expertises, href: `/${locale}/expertises` },
        ]}
        title={dict.expertisesPage.title}
        photo="equipe-table"
      >
        <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-1 font-medium">
          {expertises.map((e) => (
            <li key={e.slug}>
              <a href={`#${e.slug}`} className="bar-link inline-block">
                {e.short[locale]}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="wrap space-y-20 py-20 lg:space-y-32 lg:py-32">
        {expertises.map((e, i) => (
          <article
            key={e.slug}
            id={e.slug}
            className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-24"
            style={{ "--c": e.color } as CSSProperties}
          >
            <div className={`rise aspect-[16/11] overflow-hidden ${i % 2 ? "arc-bl lg:order-last" : "arc-tr"}`}>
              <Photo
                name={e.card}
                sizes="(min-width: 1024px) 50vw, 100vw"
                eager={i === 0}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 className="display text-3xl text-navy-800 sm:text-[2.75rem] dark:text-white">{e.title[locale]}</h2>
              <p className="mt-4 max-w-lg text-pretty text-xl text-navy-600 dark:text-navy-100">{e.tagline[locale]}</p>
              <h3 className="sr-only">{dict.expertisesPage.servicesLabel}</h3>
              <ul className="tags mt-7">
                {e.services[locale].map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {(expertiseToArticles[e.slug] ?? []).slice(0, 1).map((slug) => {
                const post = posts.find((p) => p.slug === slug);
                return (
                  post && (
                    <Link key={slug} href={`/${locale}/insights/${slug}`} className="lk lk-sm mt-7 max-w-md">
                      {post.title}
                    </Link>
                  )
                );
              })}
            </div>
          </article>
        ))}
      </div>

      <BookingPanel dict={dict} />
    </>
  );
}
