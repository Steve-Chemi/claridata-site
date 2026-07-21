import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { privacyPolicy } from "@/lib/data/legal";
import { LegalPage } from "@/components/LegalPage";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/politique-de-confidentialite">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).legalPages.privacy.metaTitle };
}

export default async function PrivacyPage({
  params,
}: PageProps<"/[locale]/politique-de-confidentialite">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <LegalPage
      title={dict.legalPages.privacy.title}
      sections={privacyPolicy[locale]}
    />
  );
}
