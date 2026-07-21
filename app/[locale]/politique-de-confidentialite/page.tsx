import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import { privacyPolicy } from "@/lib/data/legal";
import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/politique-de-confidentialite">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/politique-de-confidentialite",
    title: dict.legalPages.privacy.metaTitle,
    description: dict.meta.baseDescription,
  });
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
      breadcrumbs={[
        { name: dict.nav.home, href: `/${locale}` },
        { name: dict.legalPages.privacy.title, href: `/${locale}/politique-de-confidentialite` },
      ]}
    />
  );
}
