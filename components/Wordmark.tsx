/**
 * Marque textuelle du header : couleur du texte environnant,
 * les couleurs vives du logo restent réservées au pictogramme.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display text-xl font-bold tracking-[0.04em] ${className}`}
    >
      CLARIDATA
    </span>
  );
}
