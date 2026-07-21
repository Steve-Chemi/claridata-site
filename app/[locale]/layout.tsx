import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import "../globals.css";
import { getDictionary, isLocale, locales, externalLinks } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL("https://claridata.fr"),
    title: {
      default: dict.meta.baseTitle,
      template: `%s | CLARIDATA`,
    },
    description: dict.meta.baseDescription,
    openGraph: {
      siteName: "CLARIDATA",
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      title: dict.meta.baseTitle,
      description: dict.meta.baseDescription,
      images: ["/claridata-logo.png"],
    },
  };
}

// Applique le thème avant le premier rendu pour éviter tout flash
const themeInitScript = `
try {
  var t = localStorage.getItem("claridata-theme");
  if (t === "dark") document.documentElement.classList.add("dark");
} catch (e) {}
`;

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);

  return (
    <html lang={locale} className={`${inter.variable} ${sora.variable}`}>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <JsonLd
          data={organizationJsonLd({
            description: dict.meta.baseDescription,
            linkedin: externalLinks.linkedin,
          })}
        />
        <JsonLd data={websiteJsonLd(locale as Locale)} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-blue-500 focus:px-4 focus:py-2 focus:text-white"
        >
          {dict.common.skipToContent}
        </a>
        <Header locale={locale as Locale} dict={dict} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale as Locale} dict={dict} />
      </body>
    </html>
  );
}
