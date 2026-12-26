"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Photo, type PhotoName } from "./Photo";

export interface StripItem {
  href: string;
  title: string;
  text: string;
  color: string;
  photo: PhotoName;
  /** Point de cadrage de la photo. */
  p: string;
}

/** Réalisations : la bande survolée s'ouvre. Au toucher, un premier appui ouvre, le second mène à la réalisation. */
export function CaseStrips({ items }: { items: StripItem[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="strips">
      {items.map((c, i) => (
        <li key={c.href} className={i === open ? "on" : ""} style={{ "--c": c.color, "--p": c.p } as CSSProperties}>
          <Link
            href={c.href}
            className="strip"
            data-gate={i === open ? undefined : "off"}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setOpen(i);
            }}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) setOpen(i);
            }}
            onClick={(e) => {
              if (i === open) return;
              e.preventDefault();
              setOpen(i);
            }}
          >
            <i aria-hidden="true" />
            <Photo name={c.photo} sizes="(min-width: 821px) 50vw, 100vw" />
            <div>
              <h3>{c.title}</h3>
              <p>
                <span>{c.text}</span>
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
