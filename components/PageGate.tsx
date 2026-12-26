"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const COVER = 930; // durée du recouvrement, volets décalés compris

/**
 * Changement de page : quatre volets aux couleurs du logo recouvrent l'écran, la page change, ils s'effacent.
 * Ne concerne que les liens internes suivis d'un clic simple ; tout le reste garde le comportement du navigateur.
 */
export function PageGate() {
  const [state, setState] = useState<"idle" | "in" | "out">("idle");
  const router = useRouter();
  const pathname = usePathname();
  const busy = useRef(false);
  const covered = useRef(false);
  const timers = useRef<number[]>([]);

  const open = () => {
    if (!covered.current) return;
    covered.current = false;
    setState("out");
    timers.current.push(
      window.setTimeout(() => {
        busy.current = false;
        setState("idle");
      }, 480)
    );
  };

  // La nouvelle page est affichée : on découvre
  useEffect(() => {
    const id = requestAnimationFrame(open);
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname) || url.pathname.startsWith("/admin")) return;
      if (a.dataset.gate === "off") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      const to = url.pathname + url.search + url.hash;
      router.prefetch(to);
      setState("in");
      timers.current.push(
        window.setTimeout(() => {
          covered.current = true;
          router.push(to);
          // Réseau très lent ou navigation annulée : l'écran ne reste jamais couvert
          timers.current.push(window.setTimeout(open, 5000));
        }, COVER)
      );
    };
    document.addEventListener("click", onClick, true);
    const pending = timers.current;
    return () => {
      document.removeEventListener("click", onClick, true);
      pending.forEach((t) => window.clearTimeout(t));
    };
  }, [router]);

  return (
    <div className="gate" data-state={state} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}
