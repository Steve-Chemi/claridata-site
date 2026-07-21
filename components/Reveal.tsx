"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Fait apparaître son contenu au scroll (respecte prefers-reduced-motion via CSS). */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let called = false;
    const observer = new IntersectionObserver(
      (entries) => {
        called = true;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    // Un observer sain émet toujours un premier callback immédiat.
    // S'il reste muet (environnement dégradé), on affiche le contenu.
    const fallback = setTimeout(() => {
      if (!called) el.classList.add("is-visible");
    }, 800);
    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
