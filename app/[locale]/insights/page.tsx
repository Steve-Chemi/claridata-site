import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { getPosts, formatDate } from "@/lib/posts";
import { Reveal } from "@/components/Reveal";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { ArrowRight } from "@/components/icons";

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
  const posts = getPosts(locale);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.nav.insights, href: `/${locale}/insights` },
        ]}
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display text-3xl font-bold text-navy-800 sm:text-4xl dark:text-white">
            {dict.insightsPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-navy-100/90">
            {dict.insightsPage.subtitle}
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 90}>
              <Link
                href={`/${locale}/insights/${post.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-navy-700 dark:bg-navy-900"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-magenta-500">
                  {post.category}
                </p>
                <h2 className="font-display mt-3 text-lg font-semibold leading-snug text-navy-800 group-hover:text-blue-500 dark:text-white dark:group-hover:text-cyan-400">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-sm text-navy-600 dark:text-navy-100/80">
                  {post.summary}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-navy-400 dark:text-navy-300">
                  <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                  <span>
                    {post.readingMinutes} {dict.insightsPage.minRead}
                  </span>
                </div>
                <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-500 dark:text-cyan-400">
                  {dict.common.readMore}
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
