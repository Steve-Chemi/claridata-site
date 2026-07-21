/**
 * Animation sobre inspirée du logo : barres ascendantes, trajectoire
 * et flux de points reliant les données à la décision.
 * Purement décorative (aria-hidden), animations coupées si reduced-motion.
 */
export function HeroVisual() {
  return (
    <svg
      viewBox="0 0 520 420"
      className="h-auto w-full max-w-lg"
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <linearGradient id="hv-bars" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#1e6ff2" />
          <stop offset="50%" stopColor="#7a3be0" />
          <stop offset="100%" stopColor="#e8318a" />
        </linearGradient>
        <linearGradient id="hv-path" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#22c8f5" />
          <stop offset="45%" stopColor="#7a3be0" />
          <stop offset="100%" stopColor="#f7941d" />
        </linearGradient>
        <linearGradient id="hv-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22c8f5" />
          <stop offset="100%" stopColor="#1e6ff2" />
        </linearGradient>
      </defs>

      {/* Anneau évoquant le « C » du logo */}
      <circle
        cx="250"
        cy="210"
        r="165"
        fill="none"
        stroke="url(#hv-ring)"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray="780 260"
        opacity="0.25"
      />

      {/* Barres de progression */}
      <g>
        <rect x="150" y="270" width="34" height="60" rx="6" fill="url(#hv-bars)" opacity="0.85" />
        <rect x="196" y="240" width="34" height="90" rx="6" fill="url(#hv-bars)" opacity="0.9" />
        <rect x="242" y="200" width="34" height="130" rx="6" fill="url(#hv-bars)" opacity="0.95" />
        <rect x="288" y="150" width="34" height="180" rx="6" fill="url(#hv-bars)" />
      </g>

      {/* Trajectoire données → décision */}
      <path
        id="hv-traj"
        d="M110 330 C 200 320, 300 260, 400 150"
        fill="none"
        stroke="url(#hv-path)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="14 18"
        className="[animation:dash_5s_linear_infinite]"
        style={{ animation: "dash 5s linear infinite" }}
      />

      {/* Point de décision */}
      <circle cx="400" cy="150" r="14" fill="#f7941d">
        <animate
          attributeName="r"
          values="12;15;12"
          dur="3s"
          repeatCount="indefinite"
        />
      </circle>
      <circle cx="400" cy="150" r="26" fill="none" stroke="#f7941d" strokeWidth="2" opacity="0.35">
        <animate attributeName="r" values="20;34" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0" dur="3s" repeatCount="indefinite" />
      </circle>

      {/* Points de données flottants */}
      <g className="animate-float">
        <circle cx="120" cy="150" r="7" fill="#22c8f5" opacity="0.8" />
        <circle cx="170" cy="110" r="5" fill="#7a3be0" opacity="0.7" />
        <circle cx="360" cy="300" r="6" fill="#e8318a" opacity="0.7" />
        <circle cx="90" cy="240" r="4" fill="#1e6ff2" opacity="0.6" />
        <circle cx="420" cy="240" r="5" fill="#f7941d" opacity="0.6" />
      </g>
    </svg>
  );
}
