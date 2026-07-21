import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { legalNotice } from "@/lib/data/legal";
import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/mentions-legales">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/mentions-legales",
    title: dict.legalPages.legalNotice.metaTitle,
    description: dict.meta.baseDescription,
  });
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
      breadcrumbs={[
        { name: dict.nav.home, href: `/${locale}` },
        { name: dict.legalPages.legalNotice.title, href: `/${locale}/mentions-legales` },
      ]}
    />
  );
}
