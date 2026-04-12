// Shared React SVG faction emblem component
// Used across SubFactionPanel, CharacterLibrary, and anywhere faction icons are needed

interface FactionEmblemProps {
  factionId: string;
  size?: number;
  color?: string;
  className?: string;
}

const defaultFactionColors: Record<string, string> = {
  imperium: "#d4a843",
  chaos: "#c73030",
  orks: "#4a9e3f",
  eldar: "#6b8cce",
  tau: "#4fc1e0",
  necrons: "#4a9e5c",
  tyranids: "#9b30ff",
  dark_eldar: "#7b2d8b",
  votann: "#c98d3e",
  mechanicus: "#c74420",
  dark_mechanicum: "#8b2252",
};

export default function FactionEmblem({ factionId, size = 20, color, className }: FactionEmblemProps) {
  const c = color || defaultFactionColors[factionId] || "#888";
  const s = size * 0.5; // half-size for coordinate math (center at 0,0)

  return (
    <svg
      width={size}
      height={size}
      viewBox={`${-s} ${-s} ${size} ${size}`}
      className={className}
      aria-label={`${factionId} emblem`}
    >
      <EmblemShape factionId={factionId} s={s} color={c} />
    </svg>
  );
}

function EmblemShape({ factionId, s, color: c }: { factionId: string; s: number; color: string }) {
  switch (factionId) {
    // ═══ IMPERIUM — Imperial Aquila ═══
    case "imperium":
      return (
        <g>
          <path
            d={`M0,${-s*0.1} L${-s*0.5},${-s*0.4} L${-s*0.35},${-s*0.15} L${-s*0.6},${-s*0.25} L${-s*0.3},0 L${-s*0.5},${s*0.1} L${-s*0.15},${s*0.05} L0,${s*0.3} L${s*0.15},${s*0.05} L${s*0.5},${s*0.1} L${s*0.3},0 L${s*0.6},${-s*0.25} L${s*0.35},${-s*0.15} L${s*0.5},${-s*0.4} Z`}
            fill={c}
          />
          <circle cx={0} cy={-s*0.05} r={s*0.08} fill="#1a1a1a" />
          <circle cx={0} cy={-s*0.05} r={s*0.05} fill={c} />
        </g>
      );

    // ═══ CHAOS — Eight-pointed Star ═══
    case "chaos":
      return (
        <g>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI) / 4 - Math.PI / 2;
            const x2 = Math.cos(angle) * s * 0.5;
            const y2 = Math.sin(angle) * s * 0.5;
            return <line key={i} x1={0} y1={0} x2={x2} y2={y2} stroke={c} strokeWidth={s * 0.1} />;
          })}
          <circle cx={0} cy={0} r={s * 0.16} fill={c} />
          <circle cx={0} cy={0} r={s * 0.08} fill="#1a0000" />
        </g>
      );

    // ═══ ORKS — Skull Glyph ═══
    case "orks":
      return (
        <g>
          <ellipse cx={0} cy={-s*0.05} rx={s*0.3} ry={s*0.34} fill={c} />
          <path d={`M${-s*0.22},${s*0.14} L${-s*0.26},${s*0.38} L${-s*0.08},${s*0.27} L0,${s*0.42} L${s*0.08},${s*0.27} L${s*0.26},${s*0.38} L${s*0.22},${s*0.14} Z`} fill={c} />
          <circle cx={-s*0.1} cy={-s*0.12} r={s*0.07} fill="#1a0a00" />
          <circle cx={s*0.1} cy={-s*0.12} r={s*0.07} fill="#1a0a00" />
        </g>
      );

    // ═══ AELDARI — Spirit Stone Rune ═══
    case "eldar":
      return (
        <g>
          <path
            d={`M0,${-s*0.5} Q${-s*0.38},${-s*0.1} 0,${s*0.5} Q${s*0.38},${-s*0.1} 0,${-s*0.5}`}
            fill="none" stroke={c} strokeWidth={s*0.08}
          />
          <path d={`M0,${-s*0.24} L${-s*0.14},0 L0,${s*0.24} L${s*0.14},0 Z`} fill={c} />
        </g>
      );

    // ═══ TAU — Tau Symbol ═══
    case "tau":
      return (
        <g>
          <circle cx={0} cy={0} r={s*0.38} fill="none" stroke={c} strokeWidth={s*0.08} />
          <line x1={0} y1={-s*0.22} x2={0} y2={s*0.08} stroke={c} strokeWidth={s*0.08} strokeLinecap="round" />
          <line x1={-s*0.16} y1={-s*0.07} x2={s*0.16} y2={-s*0.07} stroke={c} strokeWidth={s*0.08} strokeLinecap="round" />
          <line x1={0} y1={s*0.08} x2={-s*0.12} y2={s*0.26} stroke={c} strokeWidth={s*0.06} strokeLinecap="round" />
          <line x1={0} y1={s*0.08} x2={s*0.12} y2={s*0.26} stroke={c} strokeWidth={s*0.06} strokeLinecap="round" />
        </g>
      );

    // ═══ NECRONS — Necron Ankh ═══
    case "necrons":
      return (
        <g>
          <circle cx={0} cy={-s*0.2} r={s*0.16} fill="none" stroke={c} strokeWidth={s*0.07} />
          <line x1={0} y1={-s*0.04} x2={0} y2={s*0.42} stroke={c} strokeWidth={s*0.07} strokeLinecap="round" />
          <line x1={-s*0.17} y1={s*0.14} x2={s*0.17} y2={s*0.14} stroke={c} strokeWidth={s*0.07} strokeLinecap="round" />
          <circle cx={0} cy={-s*0.2} r={s*0.06} fill={c} />
        </g>
      );

    // ═══ TYRANIDS — Triple Talon ═══
    case "tyranids":
      return (
        <g>
          <path d={`M0,${s*0.45} Q${-s*0.09},0 0,${-s*0.45} Q${s*0.09},0 0,${s*0.45}`} fill={c} />
          <path d={`M${-s*0.04},${s*0.16} Q${-s*0.26},${-s*0.08} ${-s*0.36},${-s*0.36} Q${-s*0.16},${-s*0.03} ${-s*0.04},${s*0.16}`} fill={c} />
          <path d={`M${s*0.04},${s*0.16} Q${s*0.26},${-s*0.08} ${s*0.36},${-s*0.36} Q${s*0.16},${-s*0.03} ${s*0.04},${s*0.16}`} fill={c} />
        </g>
      );

    // ═══ DRUKHARI — Barbed Blade ═══
    case "dark_eldar":
      return (
        <g>
          <path d={`M0,${-s*0.46} L${-s*0.09},0 L0,${s*0.46} L${s*0.09},0 Z`} fill={c} />
          <line x1={-s*0.09} y1={-s*0.13} x2={-s*0.32} y2={-s*0.32} stroke={c} strokeWidth={s*0.06} strokeLinecap="round" />
          <line x1={s*0.09} y1={-s*0.13} x2={s*0.32} y2={-s*0.32} stroke={c} strokeWidth={s*0.06} strokeLinecap="round" />
          <line x1={-s*0.09} y1={s*0.13} x2={-s*0.32} y2={s*0.32} stroke={c} strokeWidth={s*0.06} strokeLinecap="round" />
          <line x1={s*0.09} y1={s*0.13} x2={s*0.32} y2={s*0.32} stroke={c} strokeWidth={s*0.06} strokeLinecap="round" />
        </g>
      );

    // ═══ LEAGUES OF VOTANN — Ancestor Core ═══
    case "votann":
      return (
        <g>
          {/* Outer hexagonal frame */}
          <polygon
            points={Array.from({ length: 6 }).map((_, i) => {
              const a = (i * Math.PI) / 3 - Math.PI / 6;
              return `${Math.cos(a) * s * 0.44},${Math.sin(a) * s * 0.44}`;
            }).join(" ")}
            fill="none" stroke={c} strokeWidth={s * 0.07} strokeLinejoin="round"
          />
          {/* Inner vertical bar — ancestor core */}
          <line x1={0} y1={-s*0.22} x2={0} y2={s*0.22} stroke={c} strokeWidth={s*0.1} strokeLinecap="round" />
          {/* Horizontal notches */}
          <line x1={-s*0.14} y1={-s*0.06} x2={s*0.14} y2={-s*0.06} stroke={c} strokeWidth={s*0.07} strokeLinecap="round" />
          <line x1={-s*0.1} y1={s*0.1} x2={s*0.1} y2={s*0.1} stroke={c} strokeWidth={s*0.06} strokeLinecap="round" />
        </g>
      );

    // ═══ ADEPTUS MECHANICUS — Cog & Skull ═══
    case "mechanicus":
      return (
        <g>
          <circle cx={0} cy={0} r={s*0.26} fill="none" stroke={c} strokeWidth={s*0.06} />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI) / 4;
            const ix = Math.cos(angle) * s * 0.26;
            const iy = Math.sin(angle) * s * 0.26;
            const ox = Math.cos(angle) * s * 0.4;
            const oy = Math.sin(angle) * s * 0.4;
            return <line key={i} x1={ix} y1={iy} x2={ox} y2={oy} stroke={c} strokeWidth={s*0.09} strokeLinecap="round" />;
          })}
          <circle cx={0} cy={-s*0.04} r={s*0.13} fill={c} />
          <circle cx={-s*0.045} cy={-s*0.065} r={s*0.035} fill="#1a1a1a" />
          <circle cx={s*0.045} cy={-s*0.065} r={s*0.035} fill="#1a1a1a" />
        </g>
      );

    // ═══ DARK MECHANICUM — Corrupted Cog ═══
    case "dark_mechanicum":
      return (
        <g>
          <circle cx={0} cy={0} r={s*0.26} fill="none" stroke={c} strokeWidth={s*0.05} strokeDasharray={`${s*0.11} ${s*0.07}`} />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI) / 4 + Math.PI / 8;
            const ix = Math.cos(angle) * s * 0.23;
            const iy = Math.sin(angle) * s * 0.23;
            const ox = Math.cos(angle) * s * 0.42;
            const oy = Math.sin(angle) * s * 0.42;
            return <line key={i} x1={ix} y1={iy} x2={ox} y2={oy} stroke={c} strokeWidth={s*0.07} strokeLinecap="round" />;
          })}
          <circle cx={0} cy={-s*0.04} r={s*0.14} fill={c} />
          <circle cx={-s*0.045} cy={-s*0.065} r={s*0.04} fill="#1a0010" />
          <circle cx={s*0.045} cy={-s*0.065} r={s*0.04} fill="#1a0010" />
          <line x1={-s*0.02} y1={s*0.02} x2={s*0.02} y2={s*0.045} stroke="#1a0010" strokeWidth={s*0.03} />
        </g>
      );

    // ═══ DEFAULT — simple circle ═══
    default:
      return <circle cx={0} cy={0} r={s*0.32} fill={c} />;
  }
}
