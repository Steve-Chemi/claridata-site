import type { LegalSection } from "@/lib/data/legal";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function LegalPage({
  title,
  sections,
  breadcrumbs,
}: {
  title: string;
  sections: LegalSection[];
  breadcrumbs: Crumb[];
}) {
  return (
    <section className="py-16 md:py-20">
      <Breadcrumbs items={breadcrumbs} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="font-display text-3xl font-bold text-navy-800 sm:text-4xl dark:text-white">
          {title}
        </h1>
        <div className="mt-10 space-y-10">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-xl font-semibold text-navy-800 dark:text-white">
                {s.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-navy-600 dark:text-navy-100/85">
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
