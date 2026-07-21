import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, externalLinks } from "@/lib/i18n";
import { ContactForm } from "@/components/ContactForm";
import { CalendarIcon } from "@/components/icons";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.contactPage.metaTitle,
    description: dict.contactPage.metaDescription,
  };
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
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display max-w-3xl text-3xl font-bold text-navy-800 sm:text-4xl dark:text-white">
            {t.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-navy-100/90">
            {t.text}
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Prise de rendez-vous */}
          <div>
            <div className="gradient-brand relative overflow-hidden rounded-3xl p-8 text-white sm:p-10">
              <CalendarIcon className="h-8 w-8" />
              <h2 className="font-display mt-4 text-2xl font-bold">
                {t.calendarTitle}
              </h2>
              <p className="mt-3 text-white/90">{t.calendarText}</p>
              <a
                href={externalLinks.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy-800 shadow-lg transition hover:bg-navy-50"
              >
                <CalendarIcon className="h-4 w-4" />
                {dict.common.bookCall}
              </a>
            </div>
            <p className="mt-4 text-xs text-navy-400 dark:text-navy-300">
              {externalLinks.email}
            </p>
          </div>

          {/* Formulaire */}
          <div>
            <h2 className="font-display text-xl font-bold text-navy-800 dark:text-white">
              {t.formTitle}
            </h2>
            <div className="mt-6">
              <ContactForm dict={dict} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
