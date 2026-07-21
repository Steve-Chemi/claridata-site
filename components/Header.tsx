"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { externalLinks } from "@/lib/i18n/config";
import { Wordmark } from "./Wordmark";
import { ThemeToggle } from "./ThemeToggle";
import { LangSwitcher } from "./LangSwitcher";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Ferme le menu mobile à chaque navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = [
    { href: `/${locale}`, label: dict.nav.home, exact: true },
    { href: `/${locale}/expertises`, label: dict.nav.expertises },
    { href: `/${locale}/realisations`, label: dict.nav.realisations },
    { href: `/${locale}/technologies`, label: dict.nav.technologies },
    { href: `/${locale}/insights`, label: dict.nav.insights },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  function isActive(href: string, exact?: boolean) {
    if (!pathname) return false;
    return exact ? pathname === href : pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-navy-100/70 bg-white/85 backdrop-blur-md dark:border-navy-800 dark:bg-navy-950/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={`/${locale}`}
          aria-label="CLARIDATA — Accueil"
          className="flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-navy-100 dark:ring-navy-700">
            <Image
              src="/claridata-icon.png"
              alt=""
              width={64}
              height={53}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <Wordmark />
            <span className="mt-1 text-xs font-normal text-gray-400 dark:text-gray-400">
              {locale === "fr" ? "Data & IA" : "Data & AI"}
            </span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href, l.exact) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                isActive(l.href, l.exact)
                  ? "text-blue-500 dark:text-cyan-400"
                  : "text-navy-600 hover:text-blue-500 dark:text-navy-100 dark:hover:text-cyan-400"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LangSwitcher locale={locale} label={dict.common.languageSwitch} />
          <ThemeToggle label={dict.common.themeToggle} />
          <a
            href={externalLinks.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-brand rounded-full px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:opacity-90"
          >
            {dict.common.bookCallShort}
          </a>
        </div>

        {/* Contrôles mobiles */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle label={dict.common.themeToggle} />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.common.closeMenu : dict.common.openMenu}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-100 text-navy-700 dark:border-navy-700 dark:text-navy-100"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Navigation mobile"
          className="border-t border-navy-100 bg-white px-4 pb-6 pt-2 lg:hidden dark:border-navy-800 dark:bg-navy-950"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href, l.exact) ? "page" : undefined}
                  className={`block rounded-lg px-3 py-3 text-base font-medium ${
                    isActive(l.href, l.exact)
                      ? "text-blue-500 dark:text-cyan-400"
                      : "text-navy-700 dark:text-navy-100"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-4">
            <LangSwitcher locale={locale} label={dict.common.languageSwitch} />
            <a
              href={externalLinks.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-brand flex-1 rounded-full px-4 py-3 text-center text-sm font-semibold text-white"
            >
              {dict.common.bookCall}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
