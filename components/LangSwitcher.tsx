"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";

export function LangSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const rest = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");

  return (
    <nav aria-label={label} className="flex items-center gap-1 text-sm font-medium">
      {locales.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="mx-1 opacity-40" aria-hidden="true">/</span>}
          {l === locale ? (
            <span aria-current="true" className="font-bold">
              {l.toUpperCase()}
            </span>
          ) : (
            <Link
              href={`/${l}${rest}`}
              data-gate="off"
              hrefLang={l}
              className="opacity-80 transition hover:opacity-100 hover:underline hover:decoration-cyan-400 hover:decoration-2 hover:underline-offset-4"
            >
              {l.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
