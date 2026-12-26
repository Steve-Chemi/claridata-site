"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Photo, type PhotoName } from "./Photo";

const T = 5200;
const scenes: { photo: PhotoName; color: string; m: number }[] = [
  { photo: "maquette-urbaine", color: "#22c8f5", m: 100 },
  { photo: "equipe-table", color: "#8a55e8", m: 92 },
  { photo: "entretien-direction", color: "#e8318a", m: 88 },
  { photo: "ingenieur-terrain", color: "#f7941d", m: 100 },
];

/** Accueil : quatre scènes plein écran, une par étape de la méthode, reliées par un volet courbe. */
export function Hero({
  steps,
  methodLabel,
  pauseLabel,
  playLabel,
  children,
}: {
  steps: { title: string; text: string }[];
  methodLabel: string;
  pauseLabel: string;
  playLabel: string;
  children: ReactNode;
}) {
  const [{ cur, prev }, setScene] = useState({ cur: 0, prev: -1 });
  const [paused, setPaused] = useState(false);
  // La barre de progression démarre avec le minuteur
  const [live, setLive] = useState(false);
  // Les scènes suivantes ne sont chargées qu'une fois la page prête
  const [ready, setReady] = useState(false);

  const show = (i: number) => setScene((s) => (s.cur === i ? s : { cur: i, prev: s.cur }));

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => {
      setReady(true);
      if (calm) setPaused(true);
    }, 600);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (paused) return;
    let id = 0;
    const start = requestAnimationFrame(() => setLive(true));
    const next = () => {
      // Inutile d'animer une ouverture que le visiteur a dépassée
      if (window.scrollY > window.innerHeight || document.hidden) id = window.setTimeout(next, 1000);
      else setScene((s) => ({ cur: (s.cur + 1) % scenes.length, prev: s.cur }));
    };
    id = window.setTimeout(next, T);
    return () => {
      cancelAnimationFrame(start);
      window.clearTimeout(id);
    };
  }, [cur, paused]);

  return (
    <section data-bar="dark" className={`hero ${paused ? "paused" : ""}`}>
      {scenes.map((s, i) => (
        <div key={s.photo} className="contents" aria-hidden="true">
          <div className={`flash ${i === cur && prev >= 0 ? "in" : ""}`} style={{ "--c": s.color } as CSSProperties} />
          <div
            className={`slide ${i === cur ? "now" : ""} ${i === cur && prev >= 0 ? "in" : ""} ${i === prev ? "was" : ""}`}
            style={{ "--m": `${s.m}%` } as CSSProperties}
          >
            {(i === 0 || ready) && <Photo name={s.photo} eager={i === 0} />}
          </div>
        </div>
      ))}
      <svg key={cur} className="hero-mark" viewBox="300 180 680 550" aria-hidden="true">
        <path pathLength="1" d="M730 240A265 265 0 0 0 447 683V598A188 188 0 0 1 660 296Z" />
        <path pathLength="1" d="M660 324H744A166 193.5 0 0 1 744 711H640L730 656H742A102 138.5 0 0 0 742 379H660Z" />
        <path pathLength="1" d="M476 708C640 730 860 600 935 420" />
        <circle cx="945" cy="395" r="17" fill={scenes[cur].color} />
      </svg>
      <div className="hero-copy">
        <div className="wrap">{children}</div>
      </div>
      <div className="rail">
        <div className="rail-row wrap">
          <ol aria-label={methodLabel}>
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={i === cur ? `on ${live ? "live" : ""}` : ""}
                style={{ "--c": scenes[i].color, "--t": `${T}ms` } as CSSProperties}
              >
                <button type="button" onClick={() => show(i)} aria-current={i === cur ? "step" : undefined}>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
          <button
            type="button"
            className="pause"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? playLabel : pauseLabel}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M3 1l10 6-10 6z" : "M2 1h3.4v12H2zM8.6 1H12v12H8.6z"} />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
