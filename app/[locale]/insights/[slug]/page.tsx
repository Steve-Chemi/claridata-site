import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { getPost, getPosts, formatDate } from "@/lib/posts";
import { expertises } from "@/lib/data/expertises";
import { articlePhoto, articleToExpertise } from "@/lib/data/related";
import { Photo } from "@/components/Photo";
import { ArticleCover } from "@/components/ArticleCover";
import { BookingPanel } from "@/components/BookingPanel";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, blogPostingJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    getPosts(locale).map((post) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/insights/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = await getPost(locale, slug);
  if (!post) return {};
  return buildMetadata({
    locale,
    path: `/insights/${slug}`,
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.summary,
    type: "article",
    image: post.ogImage ?? post.image,
    publishedTime: post.date,
    authors: [post.author],
  });
}

export default async function InsightPostPage({
  params,
}: PageProps<"/[locale]/insights/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const post = await getPost(locale, slug);
  if (!post) notFound();

  const relatedExpertise = expertises.find((e) => e.slug === articleToExpertise[slug]);
  const relatedPosts = getPosts(locale)
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  return (
    <>
      <JsonLd
        data={blogPostingJsonLd({
          locale,
          slug,
          title: post.seoTitle ?? post.title,
          description: post.seoDescription ?? post.summary,
          datePublished: post.date,
          author: post.author,
          image: post.ogImage ?? post.image,
        })}
      />
      <article>
        <PageHero
          crumbs={[
            { name: dict.nav.home, href: `/${locale}` },
            { name: dict.nav.insights, href: `/${locale}/insights` },
            { name: post.title, href: `/${locale}/insights/${slug}` },
          ]}
          title={post.title}
          photo={articlePhoto(slug).photo}
          media={
            post.image && (
              <span className="cover">
                <Image src={post.image} alt="" fill sizes="100vw" preload className="object-cover" />
              </span>
            )
          }
        >
          <p className="mt-6 text-navy-100">
            {post.author}, <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            <br />
            {post.readingMinutes} {dict.insightsPage.minRead}
          </p>
        </PageHero>

        <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:px-8 lg:pb-32">
          <p className="mt-14 font-display text-2xl font-semibold leading-snug text-navy-800 dark:text-white">
            {post.summary}
          </p>
          <div
            className="prose-insights mt-10"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          {relatedExpertise && (
            <Link
              href={`/${locale}/expertises#${relatedExpertise.slug}`}
              className="group arc-tr mt-16 grid overflow-hidden bg-navy-800 text-white sm:grid-cols-[1fr_1.1fr]"
            >
              <span className="zoom order-last overflow-hidden">
                <Photo
                  name={relatedExpertise.card}
                  sizes="(min-width: 640px) 25rem, 100vw"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex flex-col items-start justify-center p-7 sm:p-9">
                <span className="display text-2xl sm:text-3xl">{relatedExpertise.short[locale]}</span>
                <span className="lk lk-sm mt-4">{dict.home.expertisesSection.discover}</span>
              </span>
            </Link>
          )}
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="wrap pb-24 lg:pb-32">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-3xl text-navy-800 sm:text-[2.75rem] dark:text-white">
              {locale === "fr" ? "Articles liés" : "Related articles"}
            </h2>
            <Link href={`/${locale}/insights`} className="lk">
              {dict.insightsPage.backToList}
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {relatedPosts.map((p, i) => (
              <li key={p.slug}>
                <Link href={`/${locale}/insights/${p.slug}`} className="group block">
                  <ArticleCover
                    post={p}
                    sizes="(min-width: 640px) 45vw, 100vw"
                    className={i % 2 ? "arc-tr" : "arc-bl"}
                  />
                  <h3 className="mt-6 text-balance font-display text-xl font-bold leading-snug tracking-tight text-navy-800 decoration-cyan-400 decoration-[3px] underline-offset-[6px] group-hover:underline sm:text-2xl dark:text-white">
                    {p.title}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <BookingPanel dict={dict} />
    </>
  );
}
