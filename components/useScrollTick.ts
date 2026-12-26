"use client";

import { useEffect, useRef } from "react";

/** Exécute une mesure au montage, puis à chaque défilement ou redimensionnement, au plus une fois par image. */
export function useScrollTick(measure: () => void) {
  const latest = useRef(measure);
  useEffect(() => {
    latest.current = measure;
  });
  useEffect(() => {
    let queued = 0;
    const run = () => {
      queued = 0;
      latest.current();
    };
    const ask = () => {
      if (!queued) queued = requestAnimationFrame(run);
    };
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);
}
