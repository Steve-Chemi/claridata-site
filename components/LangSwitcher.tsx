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
          {i > 0 && <span className="mx-1 text-navy-200 dark:text-navy-600">/</span>}
          {l === locale ? (
            <span aria-current="true" className="text-blue-500 dark:text-cyan-400">
              {l.toUpperCase()}
            </span>
          ) : (
            <Link
              href={`/${l}${rest}`}
              className="text-navy-400 transition hover:text-blue-500 dark:text-navy-300 dark:hover:text-cyan-400"
            >
              {l.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
