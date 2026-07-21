import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export interface Crumb {
  name: string;
  href: string;
}

/** Fil d'Ariane visible + BreadcrumbList structuré correspondant (les deux doivent rester identiques). */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(
          items.map((i) => ({ name: i.name, url: `https://claridata.fr${i.href}` }))
        )}
      />
      <nav aria-label="Fil d'Ariane" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-navy-400 dark:text-navy-300">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1.5">
                {i > 0 && (
                  <span aria-hidden="true" className="text-navy-200 dark:text-navy-600">
                    /
                  </span>
                )}
                {isLast ? (
                  <span aria-current="page" className="font-medium text-navy-600 dark:text-navy-100">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.href} className="transition hover:text-blue-500 dark:hover:text-cyan-400">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
