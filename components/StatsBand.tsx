import { stats } from "@/lib/data/stats";
import type { Locale } from "@/lib/i18n";
import { CountUp } from "./CountUp";
import { Photo } from "./Photo";

/** Chiffres clés sur photo d'architecture. */
export function StatsBand({ title, locale }: { title: string; locale: Locale }) {
  return (
    <section data-bar="dark" className="relative overflow-hidden bg-navy-950 text-white">
      <div className="photo-bg" aria-hidden="true">
        <Photo name="atrium" />
      </div>
      <div className="absolute inset-0 bg-navy-950/55" aria-hidden="true" />
      <div className="wrap relative py-28 lg:py-48">
        <h2 className="display reveal text-[2rem] sm:text-5xl xl:text-6xl">{title}</h2>
        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:mt-20 lg:grid-cols-3 lg:gap-y-20">
          {stats.map((s) => (
            <div key={s.label.fr} className="flex flex-col">
              <dt className="order-last mt-3 text-lg text-navy-100">{s.label[locale]}</dt>
              <dd className="display text-6xl tabular-nums sm:text-8xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
