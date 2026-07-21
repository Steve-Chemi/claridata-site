import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { cookiesPolicy } from "@/lib/data/legal";
import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/cookies">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/cookies",
    title: dict.legalPages.cookies.metaTitle,
    description: dict.meta.baseDescription,
  });
}

export default async function CookiesPage({
  params,
}: PageProps<"/[locale]/cookies">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <LegalPage
      title={dict.legalPages.cookies.title}
      sections={cookiesPolicy[locale]}
      breadcrumbs={[
        { name: dict.nav.home, href: `/${locale}` },
        { name: dict.legalPages.cookies.title, href: `/${locale}/cookies` },
      ]}
    />
  );
}
