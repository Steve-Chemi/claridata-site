import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { ArticleCover } from "@/components/ArticleCover";
import { PageHero } from "@/components/PageHero";
import { BookingPanel } from "@/components/BookingPanel";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/insights">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title =
    locale === "fr"
      ? "Insights — Data, IA et transformation : le blog de CLARIDATA"
      : "Insights — Data, AI and transformation: the CLARIDATA blog";
  const description =
    locale === "fr"
      ? "Cadrage, gouvernance Data, pilotage de programme, migration, IA appliquée : réflexions et retours d'expérience d'un consultant Data & IA senior."
      : "Framing, Data governance, program leadership, migration, applied AI: perspectives and lessons learned from a senior Data & AI consultant.";
  return buildMetadata({ locale, path: "/insights", title, description });
}

export default async function InsightsPage({
  params,
}: PageProps<"/[locale]/insights">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const [featured, ...others] = getPosts(locale);

  return (
    <>
      <PageHero
        crumbs={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.nav.insights, href: `/${locale}/insights` },
        ]}
        title={dict.insightsPage.title}
        text={dict.insightsPage.subtitle}
        photo="microscope"
        m={100}
      />

      <div className="wrap py-20 lg:py-32">
        {featured && (
          <Link
            href={`/${locale}/insights/${featured.slug}`}
            className="group grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16"
          >
            <ArticleCover post={featured} sizes="(min-width: 1024px) 55vw, 100vw" className="arc-tr" />
            <div>
              <h2 className="display text-3xl text-navy-800 sm:text-[2.75rem] dark:text-white">{featured.title}</h2>
              <p className="mt-5 text-lg text-navy-600 dark:text-navy-100">{featured.summary}</p>
              <p className="mt-4 text-navy-500 dark:text-navy-200">
                {featured.readingMinutes} {dict.insightsPage.minRead}
              </p>
              <span className="lk mt-5 text-navy-800 dark:text-white">{dict.common.readMore}</span>
            </div>
          </Link>
        )}

        <ul className="mt-20 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-28">
          {others.map((post, i) => (
            <li key={post.slug} className="rise">
              <Link href={`/${locale}/insights/${post.slug}`} className="group block">
                <ArticleCover
                  post={post}
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className={i % 2 ? "arc-tr" : "arc-bl"}
                />
                <h2 className="mt-6 text-balance font-display text-xl font-bold leading-snug tracking-tight text-navy-800 decoration-cyan-400 decoration-[3px] underline-offset-[6px] group-hover:underline sm:text-2xl dark:text-white">
                  {post.title}
                </h2>
                <p className="mt-2 text-navy-500 dark:text-navy-200">
                  {post.readingMinutes} {dict.insightsPage.minRead}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <BookingPanel dict={dict} />
    </>
  );
}
