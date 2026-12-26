import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, externalLinks } from "@/lib/i18n";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";
import { CalendarIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title =
    locale === "fr"
      ? "Contact — Planifier un échange avec un consultant Data & IA senior"
      : "Contact — Book a call with a senior Data & AI consultant";
  const description =
    locale === "fr"
      ? "Freelance Data senior disponible pour vos projets de conseil, gouvernance et pilotage Data & IA. Planifiez un échange de 30 minutes ou écrivez à contact@claridata.fr."
      : "Senior freelance Data consultant available for your Data & AI advisory, governance and program leadership needs. Book a 30-minute call or write to contact@claridata.fr.";
  return buildMetadata({ locale, path: "/contact", title, description });
}

export default async function ContactPage({
  params,
}: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const t = dict.contactPage;

  return (
    <>
      <PageHero
        crumbs={[
          { name: dict.nav.home, href: `/${locale}` },
          { name: dict.nav.contact, href: `/${locale}/contact` },
        ]}
        title={t.title}
        text={t.text}
        photo="entretien-direction"
        m={88}
      />
      <div className="wrap grid items-start gap-14 py-20 lg:grid-cols-[1fr_1.35fr] lg:gap-24 lg:py-32">
        <section className="arc-tr bg-navy-800 p-8 text-white sm:p-12 lg:sticky lg:top-28 lg:pt-28">
          <h2 className="display text-3xl sm:text-[2.6rem]">{t.calendarTitle}</h2>
          <p className="mt-4 text-lg text-navy-100">{t.calendarText}</p>
          <a href={externalLinks.booking} target="_blank" rel="noopener noreferrer" className="btn mt-9">
            <CalendarIcon />
            {dict.common.bookCallShort}
          </a>
        </section>

        <section>
          <h2 className="display text-3xl text-navy-800 sm:text-[2.6rem] dark:text-white">{t.formTitle}</h2>
          <a href={`mailto:${externalLinks.email}`} className="lk mt-3 text-navy-800 dark:text-white">
            {externalLinks.email}
          </a>
          <div className="mt-10">
            <ContactForm dict={dict} />
          </div>
        </section>
      </div>
    </>
  );
}
