import type { CSSProperties, ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Photo, type PhotoName } from "./Photo";

/** Ouverture commune des pages intérieures : une photo plein cadre, un titre. Sans photo, un bandeau nuit. */
export function PageHero({
  crumbs,
  title,
  text,
  photo,
  m = 92,
  media,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  text?: string;
  photo?: PhotoName;
  /** Cadrage horizontal de la photo sur mobile, en %. */
  m?: number;
  /** Remplace la photo (image fournie par le CMS). */
  media?: ReactNode;
  children?: ReactNode;
}) {
  const plain = !photo && !media;
  return (
    <section data-bar="dark" className={`top ${plain ? "top-plain" : ""}`} style={{ "--m": `${m}%` } as CSSProperties}>
      {media ?? (photo && <Photo name={photo} eager />)}
      <div className={`wrap relative z-[1] ${plain ? "pb-14 pt-32" : "pb-12 pt-64 lg:pb-16 lg:pt-32"}`}>
        <Breadcrumbs items={crumbs} />
        <h1 className="display mt-5 max-w-[15em] text-[clamp(2.2rem,4.6vw,4.4rem)]">{title}</h1>
        {text && <p className="mt-5 max-w-xl text-pretty text-xl text-navy-100">{text}</p>}
        {children}
      </div>
    </section>
  );
}
