import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, externalLinks } from "@/lib/i18n";
import { BookingPanel } from "@/components/BookingPanel";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, personJsonLd } from "@/lib/seo";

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
    <>
      <JsonLd
        data={personJsonLd(locale, {
          linkedin: externalLinks.linkedin,
          github: externalLinks.founderGithub,
          image: externalLinks.founderPhoto,
        })}
      />
      <section data-bar="dark" className="bg-navy-950 text-white">
        <div className="wrap grid items-end gap-12 pt-28 lg:min-h-svh lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="pb-4 lg:pb-24">
            <Breadcrumbs
              items={[
                { name: dict.nav.home, href: `/${locale}` },
                { name: dict.footer.founder, href: `/${locale}/a-propos` },
              ]}
            />
            <h1 className="display mt-5 text-[clamp(2.2rem,4.6vw,4.4rem)]">{t.title}</h1>
            <p className="mt-6 text-lg font-semibold">Steve Chemi Ngoulou</p>
            <div className="mt-5 max-w-xl space-y-4 text-pretty text-xl text-navy-100">
              {t.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="tags mt-9 max-w-xl">
              {t.fields.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <a href={externalLinks.linkedin} target="_blank" rel="noopener noreferrer" className="lk mt-8">
              {t.linkedinCta}
            </a>
          </div>
          {/* La photo a un fond blanc : elle se fond dans l'aplat clair */}
          <div className="relative mx-auto aspect-[5/6] w-full max-w-md overflow-hidden rounded-tl-xl rounded-tr-[clamp(90px,16vw,240px)] bg-navy-50 lg:max-h-[78svh] lg:max-w-none">
            <Image
              src={externalLinks.founderPhoto}
              alt={locale === "fr" ? "Steve Chemi, fondateur de CLARIDATA" : "Steve Chemi, founder of CLARIDATA"}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-top mix-blend-multiply"
              preload
            />
          </div>
        </div>
      </section>
      <BookingPanel dict={dict} />
    </>
  );
}
