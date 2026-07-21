import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, externalLinks } from "@/lib/i18n";
import { CtaLink } from "@/components/CtaLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, personJsonLd } from "@/lib/seo";
import { CalendarIcon, DownloadIcon, LinkedInIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/a-propos">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title =
    locale === "fr"
      ? "Steve Chemi — Consultant Data & IA senior, fondateur de CLARIDATA"
      : "Steve Chemi — Senior Data & AI consultant, founder of CLARIDATA";
  const description =
    locale === "fr"
      ? "Steve Chemi, consultant Data & IA senior spécialisé dans le pilotage de programmes complexes, la gouvernance de la donnée, la BI et l'IA appliquée. Fondateur de CLARIDATA."
      : "Steve Chemi, senior Data & AI consultant specialized in steering complex programs, data governance, BI and applied AI. Founder of CLARIDATA.";
  return buildMetadata({ locale, path: "/a-propos", title, description });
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
      <Breadcrumbs
        items={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.footer.founder, href: `/${locale}/a-propos` },
        ]}
      />
      <JsonLd
        data={personJsonLd(locale, {
          linkedin: externalLinks.linkedin,
          github: externalLinks.founderGithub,
          image: externalLinks.founderPhoto,
        })}
      />
      <div className="mx-auto grid max-w-5xl items-start gap-12 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr]">
        <div className="overflow-hidden rounded-3xl shadow-md dark:shadow-navy-950/60">
          <Image
            src={externalLinks.founderPhoto}
            alt={
              locale === "fr"
                ? "Steve Chemi, fondateur de CLARIDATA"
                : "Steve Chemi, founder of CLARIDATA"
            }
            width={800}
            height={1200}
            className="h-auto w-full object-cover"
            priority
          />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-navy-800 sm:text-4xl dark:text-white">
            {t.title}
          </h1>
          <p className="mt-1 text-sm font-medium text-navy-400 dark:text-navy-300">
            Steve Chemi Ngoulou
          </p>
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
