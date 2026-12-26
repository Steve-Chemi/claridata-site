import type { Dictionary } from "@/lib/i18n";
import { externalLinks } from "@/lib/i18n/config";
import { CalendarIcon } from "./icons";
import { Photo } from "./Photo";

/** Prise de rendez-vous sur photo plein cadre, commune à toutes les pages. */
export function BookingPanel({ dict }: { dict: Dictionary }) {
  const t = dict.home.finalCta;
  return (
    <section data-bar="dark" className="rdv">
      <div className="photo-bg" aria-hidden="true">
        <Photo name="foret" />
      </div>
      <div className="wrap relative z-[1] py-24">
        <h2 className="display reveal max-w-[12em] text-[2.1rem] sm:text-5xl xl:text-6xl">{t.title}</h2>
        <p className="mt-6 max-w-lg text-pretty text-xl text-navy-100">{t.text}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
          <a href={externalLinks.booking} target="_blank" rel="noopener noreferrer" className="btn">
            <CalendarIcon />
            {dict.common.bookCallShort}
          </a>
          <a href={externalLinks.presentationPdf} className="lk">
            {dict.common.downloadPdf}
          </a>
        </div>
      </div>
    </section>
  );
}
