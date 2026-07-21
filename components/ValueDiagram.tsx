import type { Dictionary } from "@/lib/i18n";

/**
 * Schéma de la proposition de valeur :
 * Enjeux métiers → Stratégie → (Data ← CLARIDATA → IA) → Pilotage → Résultats
 */
export function ValueDiagram({ dict }: { dict: Dictionary }) {
  const d = dict.home.value.diagram;

  const Box = ({
    children,
    accent = false,
  }: {
    children: React.ReactNode;
    accent?: boolean;
  }) => (
    <div
      className={
        accent
          ? "gradient-brand rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-violet-500/20"
          : "rounded-xl border border-navy-200 bg-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-navy-700 shadow-sm dark:border-navy-600 dark:bg-navy-900 dark:text-navy-100"
      }
    >
      {children}
    </div>
  );

  const Arrow = () => (
    <svg width="16" height="22" viewBox="0 0 16 22" aria-hidden="true" className="text-navy-300 dark:text-navy-500">
      <path d="M8 1v17m0 0-5-5m5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <div className="flex flex-col items-center gap-2.5" role="img" aria-label={`${d.business} → ${d.strategy} → ${d.data} / ${d.ai} → ${d.steering} → ${d.results}`}>
      <Box>{d.business}</Box>
      <Arrow />
      <Box>{d.strategy}</Box>
      <Arrow />
      <div className="flex items-center gap-3">
        <Box>{d.data}</Box>
        <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true" className="text-navy-300 dark:text-navy-500">
          <path d="M1 8h20M6 3 1 8l5 5M16 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <Box accent>CLARIDATA</Box>
        <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true" className="text-navy-300 dark:text-navy-500">
          <path d="M1 8h20M6 3 1 8l5 5M16 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <Box>{d.ai}</Box>
      </div>
      <Arrow />
      <Box>{d.steering}</Box>
      <Arrow />
      <Box>{d.results}</Box>
    </div>
  );
}
