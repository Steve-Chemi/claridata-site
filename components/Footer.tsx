import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { externalLinks } from "@/lib/i18n/config";
import { Wordmark } from "./Wordmark";
import { LinkedInIcon } from "./icons";

const linkCls = "transition hover:text-cyan-400";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const groups = [
    {
      title: dict.footer.navigation,
      links: [
        [`/${locale}/expertises`, dict.nav.expertises],
        [`/${locale}/realisations`, dict.nav.realisations],
        [`/${locale}/technologies`, dict.nav.technologies],
        [`/${locale}/insights`, dict.nav.insights],
      ],
    },
    {
      title: dict.footer.about,
      links: [
        [`/${locale}/a-propos`, dict.footer.founder],
        [`/${locale}/contact`, dict.nav.contact],
        [externalLinks.presentationPdf, dict.common.downloadPdf],
      ],
    },
    {
      title: dict.footer.legal,
      links: [
        [`/${locale}/mentions-legales`, dict.footer.legalNotice],
        [`/${locale}/politique-de-confidentialite`, dict.footer.privacy],
        [`/${locale}/cookies`, dict.footer.cookies],
      ],
    },
  ];

  return (
    <footer data-bar="dark" className="bg-navy-950 text-navy-100">
      {/* Le filet du logo : un départ, une arrivée */}
      <div className="gradient-brand h-1" aria-hidden="true" />
      <div className="wrap pb-10 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Wordmark className="!text-3xl text-white" />
            <p className="mt-3 max-w-xs">{dict.footer.tagline}</p>
            <div className="mt-6 flex items-center gap-5">
              <a href={`mailto:${externalLinks.email}`} className={`font-semibold ${linkCls}`}>
                {externalLinks.email}
              </a>
              <a
                href={externalLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn CLARIDATA"
                className={linkCls}
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {groups.map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <h2 className="font-semibold text-white">{g.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {g.links.map(([href, label]) => (
                    <li key={href}>
                      {href.endsWith(".pdf") ? (
                        <a href={href} className={linkCls}>
                          {label}
                        </a>
                      ) : (
                        <Link href={href} className={linkCls}>
                          {label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className="mt-14 text-sm text-navy-200">
          © {year} CLARIDATA, SASU. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
