import Link from "next/link";
import Image from "next/image";
import type { Dictionary, Locale } from "@/lib/i18n";
import { externalLinks } from "@/lib/i18n/config";
import { LinkedInIcon, DownloadIcon } from "./icons";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-100 bg-navy-50/60 dark:border-navy-800 dark:bg-navy-900/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="inline-block rounded-2xl bg-white p-3 shadow-sm">
              <Image
                src="/claridata-logo.png"
                alt="Logo CLARIDATA"
                width={150}
                height={150}
                className="h-auto w-28"
              />
            </div>
            <p className="mt-4 max-w-xs text-sm text-navy-500 dark:text-navy-200">
              {dict.footer.tagline}
            </p>
            <a
              href={externalLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn CLARIDATA"
              className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy-200 text-navy-500 transition hover:border-blue-500 hover:text-blue-500 dark:border-navy-600 dark:text-navy-200 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>

          <nav aria-label={dict.footer.navigation}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-navy-400 dark:text-navy-300">
              {dict.footer.navigation}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                [`/${locale}/expertises`, dict.nav.expertises],
                [`/${locale}/realisations`, dict.nav.realisations],
                [`/${locale}/technologies`, dict.nav.technologies],
                [`/${locale}/insights`, dict.nav.insights],
                [`/${locale}/contact`, dict.nav.contact],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-navy-600 transition hover:text-blue-500 dark:text-navy-100 dark:hover:text-cyan-400"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={dict.footer.resources}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-navy-400 dark:text-navy-300">
              {dict.footer.resources}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href={`/${locale}/a-propos`}
                  className="text-navy-600 transition hover:text-blue-500 dark:text-navy-100 dark:hover:text-cyan-400"
                >
                  {dict.footer.founder}
                </Link>
              </li>
              <li>
                <a
                  href={externalLinks.presentationPdf}
                  className="inline-flex items-center gap-1.5 text-navy-600 transition hover:text-blue-500 dark:text-navy-100 dark:hover:text-cyan-400"
                >
                  <DownloadIcon className="h-3.5 w-3.5" />
                  {dict.common.downloadPdf}
                </a>
              </li>
              <li>
                <a
                  href={externalLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-600 transition hover:text-blue-500 dark:text-navy-100 dark:hover:text-cyan-400"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label={dict.footer.legal}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-navy-400 dark:text-navy-300">
              {dict.footer.legal}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                [`/${locale}/mentions-legales`, dict.footer.legalNotice],
                [`/${locale}/politique-de-confidentialite`, dict.footer.privacy],
                [`/${locale}/cookies`, dict.footer.cookies],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-navy-600 transition hover:text-blue-500 dark:text-navy-100 dark:hover:text-cyan-400"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-navy-100 pt-6 text-xs text-navy-400 sm:flex-row dark:border-navy-800 dark:text-navy-300">
          <p>
            © {year} CLARIDATA — SASU. {dict.footer.rights}
          </p>
          <a
            href={`mailto:${externalLinks.email}`}
            className="transition hover:text-blue-500 dark:hover:text-cyan-400"
          >
            {externalLinks.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
