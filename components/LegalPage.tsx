import type { LegalSection } from "@/lib/data/legal";
import type { Crumb } from "./Breadcrumbs";
import { PageHero } from "./PageHero";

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
    <>
      <PageHero crumbs={breadcrumbs} title={title} />
      <div className="wrap space-y-12 py-20">
        {sections.map((s) => (
          <section key={s.heading} className="grid gap-3 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
            <h2 className="font-display text-xl font-semibold text-navy-800 dark:text-white">{s.heading}</h2>
            <div className="max-w-2xl space-y-3 leading-relaxed text-navy-600 dark:text-navy-100">
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
