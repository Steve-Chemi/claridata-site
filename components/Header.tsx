"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { externalLinks } from "@/lib/i18n/config";
import { Wordmark } from "./Wordmark";
import { LangSwitcher } from "./LangSwitcher";
import { useScrollTick } from "./useScrollTick";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  // Le menu est ouvert pour une page donnée : changer de page le referme
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn !== null && openOn === pathname;
  const [light, setLight] = useState(false);

  // L'en-tête prend les couleurs de la dernière section passée sous lui
  const measure = () => {
    let zone: HTMLElement | null = null;
    for (const s of document.querySelectorAll<HTMLElement>("[data-bar]")) {
      const r = s.getBoundingClientRect();
      if (r.top <= 38 && r.bottom > 38) zone = s;
    }
    setLight(zone?.dataset.bar !== "dark");
  };
  useScrollTick(measure);
  useEffect(() => {
    const id = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // Menu ouvert : la page derrière ne défile plus et sort de la navigation au clavier
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("#main, footer");
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOn(null);
    };
    const wide = window.matchMedia("(min-width: 1280px)");
    const onWide = () => wide.matches && setOpenOn(null);
    behind.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", close);
    wide.addEventListener("change", onWide);
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      document.removeEventListener("keydown", close);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const links = [
    { href: `/${locale}/expertises`, label: dict.nav.expertises },
    { href: `/${locale}/realisations`, label: dict.nav.realisations },
    { href: `/${locale}/technologies`, label: dict.nav.technologies },
    { href: `/${locale}/insights`, label: dict.nav.insights },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];
  const current = (href: string) => {
    if (pathname === href) return "page" as const;
    return href !== `/${locale}` && pathname?.startsWith(`${href}/`) ? ("true" as const) : undefined;
  };

  return (
    <header>
      <div className={`bar ${light && !open ? "on-light" : ""} ${open ? "!bg-transparent" : ""}`}>
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <Link
            href={`/${locale}`}
            aria-label={`CLARIDATA — ${dict.nav.home}`}
            className="flex shrink-0 items-center gap-2.5"
          >
            <Image src="/claridata-icon.png" alt="" width={96} height={78} className="h-10 w-auto shrink-0" loading="eager" />
            <span className="flex flex-col leading-none">
              <Wordmark />
              <span className="mt-1 text-xs opacity-75">{locale === "fr" ? "Data & IA" : "Data & AI"}</span>
            </span>
          </Link>

          <nav aria-label={dict.common.mainNav} className="hidden items-center gap-8 text-[15px] font-medium xl:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)} className="bar-link">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 xl:flex">
            <LangSwitcher locale={locale} label={dict.common.languageSwitch} />
            <a href={externalLinks.booking} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
              {dict.common.bookCallShort}
            </a>
          </div>

          <div className="flex items-center gap-1 xl:hidden">
            <button
              type="button"
              onClick={() => setOpenOn(open ? null : pathname)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? dict.common.closeMenu : dict.common.openMenu}
              className="-mr-2.5 flex h-11 w-11 cursor-pointer items-center justify-center"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d={open ? "M6 6l12 12M18 6L6 18" : "M3 8h18M9 16h12"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          data-bar="dark"
          aria-label={dict.common.mainNav}
          className="menu fixed inset-0 z-40 overflow-y-auto bg-navy-800 text-white xl:hidden dark:bg-black"
        >
          <div className="wrap flex min-h-full flex-col justify-between gap-8 pb-10 pt-28">
            <ul className="space-y-1">
              {[{ href: `/${locale}`, label: dict.nav.home }, ...links].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => l.href === pathname && setOpenOn(null)}
                    aria-current={current(l.href)}
                    className="display inline-block py-2 text-[clamp(1.7rem,5.4svh,2.6rem)] aria-[current]:text-cyan-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href={externalLinks.booking} target="_blank" rel="noopener noreferrer" className="btn">
                {dict.common.bookCallShort}
              </a>
              <LangSwitcher locale={locale} label={dict.common.languageSwitch} />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
