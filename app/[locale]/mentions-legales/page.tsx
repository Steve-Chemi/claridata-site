import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { legalNotice } from "@/lib/data/legal";
import { LegalPage } from "@/components/LegalPage";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/mentions-legales">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).legalPages.legalNotice.metaTitle };
}

export default async function LegalNoticePage({
  params,
}: PageProps<"/[locale]/mentions-legales">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <LegalPage
      title={dict.legalPages.legalNotice.title}
      sections={legalNotice[locale]}
    />
  );
}
