import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, externalLinks } from "@/lib/i18n";
import { CtaLink } from "@/components/CtaLink";
import { CalendarIcon, DownloadIcon, LinkedInIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/a-propos">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.aboutPage.metaTitle,
    description: dict.aboutPage.metaDescription,
  };
}

export default async function AboutPage({
  params,
}: PageProps<"/[locale]/a-propos">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const t = dict.aboutPage;

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto grid max-w-5xl items-start gap-12 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-3xl bg-white p-8 shadow-md dark:shadow-navy-950/60">
          <Image
            src="/claridata-logo.png"
            alt="Logo CLARIDATA"
            width={400}
            height={400}
            className="h-auto w-full"
            priority
          />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-navy-800 sm:text-4xl dark:text-white">
            {t.title}
          </h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-navy-600 dark:text-navy-100/90">
            {t.paragraphs.map((p) => (
              <p key={p.slice(0, 30)}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaLink href={externalLinks.booking} external>
              <CalendarIcon className="h-4 w-4" />
              {dict.common.bookCall}
            </CtaLink>
            <CtaLink href={externalLinks.presentationPdf} variant="secondary">
              <DownloadIcon className="h-4 w-4" />
              {dict.common.downloadPdfLong}
            </CtaLink>
          </div>
          <a
            href={externalLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-500 transition hover:text-violet-500 dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            <LinkedInIcon className="h-4 w-4" />
            {t.linkedinCta}
          </a>
        </div>
      </div>
    </section>
  );
}
