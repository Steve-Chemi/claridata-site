"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { Photo, type PhotoName } from "./Photo";
import { useScrollTick } from "./useScrollTick";

export interface StageItem {
  href: string;
  label: string;
  text: string;
  color: string;
  photo: PhotoName;
  /** Cadrage horizontal sur mobile, en %. */
  m: number;
}

/** Les sept expertises : le décor change avec celle que l'on traverse ou que l'on survole. */
export function ExpertiseStage({ title, more, items }: { title: string; more: string; items: StageItem[] }) {
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const root = useRef<HTMLElement>(null);
  const hover = useRef(false);

  useScrollTick(() => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // Le premier décor suffit au départ ; les autres arrivent dès le début du défilement
    if (!near && r.top < window.innerHeight * 0.97) setNear(true);
    const travel = r.height - window.innerHeight;
    if (hover.current || travel < window.innerHeight) return;
    const p = Math.min(Math.max(-r.top / travel, 0), 0.999);
    setActive(Math.floor(p * items.length));
  });

  return (
    <section ref={root} data-bar="dark" className="exp sheet">
      <div className="exp-stick">
        {items.map((e, i) => (
          <div
            key={e.href}
            className={`exp-bg ${i === active ? "on" : ""}`}
            style={{ "--m": `${e.m}%` } as CSSProperties}
            aria-hidden="true"
          >
            {(near || i === 0) && <Photo name={e.photo} />}
          </div>
        ))}
        <div className="exp-grid wrap">
          <div>
            <h2>{title}</h2>
            <ul>
              {items.map((e, i) => (
                <li
                  key={e.href}
                  className={i === active ? "on" : ""}
                  style={{ "--c": e.color } as CSSProperties}
                  onPointerEnter={(ev) => {
                    if (ev.pointerType !== "mouse") return;
                    hover.current = true;
                    setActive(i);
                  }}
                  onPointerLeave={() => {
                    hover.current = false;
                  }}
                  onFocus={() => setActive(i)}
                >
                  <Link href={e.href}>{e.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="exp-say">
            {items.map((e, i) => (
              <div key={e.href} className={i === active ? "on" : ""}>
                <p>{e.text}</p>
                <Link href={e.href} className="lk" tabIndex={-1} aria-hidden="true">
                  {more}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
