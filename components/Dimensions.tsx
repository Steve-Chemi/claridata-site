"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useScrollTick } from "./useScrollTick";

const looks = [
  { c: "#155ad1", f: "#fff", d: "M244 244H122A122 122 0 1 1 244 122Z" },
  { c: "#6428c4", f: "#fff", d: "M256 244V122A122 122 0 1 1 378 244Z" },
  { c: "#c9226f", f: "#fff", d: "M244 256V378A122 122 0 1 1 122 256Z" },
  { c: "#f7941d", f: "#141d4c", d: "M256 256H378A122 122 0 1 1 256 378Z" },
];

/** Quatre dimensions : le titre reste en place, chaque carte traversée allume son pétale. */
export function Dimensions({ title, pillars }: { title: string; pillars: { title: string; text: string }[] }) {
  const [lit, setLit] = useState(0);
  const cards = useRef<(HTMLLIElement | null)[]>([]);

  useScrollTick(() => {
    const line = window.innerHeight * 0.62;
    setLit(cards.current.filter((c) => c && c.getBoundingClientRect().top < line).length);
  });

  return (
    <section
      data-bar="light"
      className="sheet z-[11] bg-white dark:bg-navy-950"
      style={{ marginTop: "calc(-1 * var(--arc))" }}
    >
      <div className="wrap grid gap-10 py-24 lg:grid-cols-2 lg:gap-24 lg:py-44">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="display reveal text-[2rem] text-navy-800 sm:text-5xl xl:text-6xl dark:text-white">{title}</h2>
          <svg viewBox="0 0 500 500" className="mt-10 w-60 lg:w-full lg:max-w-[26rem]" aria-hidden="true">
            {looks.map((l, i) => (
              <path key={l.c} d={l.d} className={`petal ${i < lit ? "on" : ""}`} style={{ "--c": l.c } as CSSProperties} />
            ))}
            <circle cx="250" cy="250" r="78" className="fill-white dark:fill-navy-950" />
            <image href="/claridata-icon.png" x="198" y="208" width="104" height="84" />
          </svg>
        </div>
        <ul className="space-y-4">
          {pillars.map((p, i) => (
            <li
              key={p.title}
              ref={(el) => {
                cards.current[i] = el;
              }}
              className={`dim-card ${i < lit ? "on" : ""}`}
              style={{ "--c": looks[i].c, "--f": looks[i].f } as CSSProperties}
            >
              <h3 className="display text-3xl sm:text-[2.6rem]">{p.title}</h3>
              <p className="mt-3 text-xl">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
