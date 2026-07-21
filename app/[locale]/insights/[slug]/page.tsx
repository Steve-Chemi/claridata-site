import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, externalLinks } from "@/lib/i18n";
import { getPost, getPosts, formatDate } from "@/lib/posts";
import { CtaLink } from "@/components/CtaLink";
import { CalendarIcon, ArrowRight } from "@/components/icons";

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
  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.summary,
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.summary,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: post.ogImage ? [post.ogImage] : undefined,
    },
  };
}

export default async function InsightPostPage({
  params,
}: PageProps<"/[locale]/insights/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const post = await getPost(locale, slug);
  if (!post) notFound();

  return (
    <article className="py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href={`/${locale}/insights`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-500 hover:text-violet-500 dark:text-cyan-400"
        >
          <ArrowRight className="h-3.5 w-3.5 rotate-180" />
          {dict.insightsPage.backToList}
        </Link>

        <p className="mt-8 text-xs font-semibold uppercase tracking-wider text-magenta-500">
          {post.category}
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold leading-tight text-navy-800 sm:text-4xl dark:text-white">
          {post.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-navy-400 dark:text-navy-300">
          <span>{post.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>
            {dict.insightsPage.published} {formatDate(post.date, locale)}
          </time>
          <span aria-hidden="true">·</span>
          <span>
            {post.readingMinutes} {dict.insightsPage.minRead}
          </span>
        </div>

        <div
          className="prose-insights mt-10"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        {post.tags.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-navy-100 px-3 py-1 text-xs font-medium text-navy-500 dark:border-navy-600 dark:text-navy-200"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-12 rounded-3xl bg-navy-50/80 p-8 text-center dark:bg-navy-900/60">
          <p className="font-display text-lg font-semibold text-navy-800 dark:text-white">
            {dict.home.finalCta.title}
          </p>
          <div className="mt-5">
            <CtaLink href={externalLinks.booking} external>
              <CalendarIcon className="h-4 w-4" />
              {dict.common.bookCall}
            </CtaLink>
          </div>
        </div>
      </div>
    </article>
  );
}
