/**
 * Marque textuelle du header : couleur unie (navy / blanc en mode sombre),
 * les couleurs vives du logo restent réservées au pictogramme.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display text-xl font-bold tracking-[0.04em] text-navy-800 dark:text-white ${className}`}
    >
      CLARIDATA
    </span>
  );
}
