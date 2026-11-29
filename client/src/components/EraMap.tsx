import { useState, useRef, useCallback, useEffect } from "react";
import { eraStorylines, type StoryEvent, type EraStoryline } from "../data/eraStorylines";
import { planets, factions, factionPresences, getActivePresences, type Planet, type FactionPresence } from "../data/galaxyData";
import { ChevronLeft, ChevronRight, X, Swords, Skull, Flame, Star, Shield, Compass, Bug, Plus, Minus, Users, BookOpen, Palette, House } from "lucide-react";

// Event type to icon + color mapping
function getEventStyle(type: StoryEvent["type"]): { icon: typeof Swords; color: string; bg: string } {
  switch (type) {
    case "battle": return { icon: Swords, color: "#ff6b6b", bg: "rgba(255,107,107,0.15)" };
    case "corruption": return { icon: Flame, color: "#9b30ff", bg: "rgba(155,48,255,0.15)" };
    case "destruction": return { icon: Skull, color: "#ff4040", bg: "rgba(255,64,64,0.15)" };
    case "creation": return { icon: Star, color: "#d4a843", bg: "rgba(212,168,67,0.15)" };
    case "crusade": return { icon: Shield, color: "#d4a843", bg: "rgba(212,168,67,0.15)" };
    case "invasion": return { icon: Bug, color: "#9b30ff", bg: "rgba(155,48,255,0.15)" };
    case "event": default: return { icon: Compass, color: "#6b8cce", bg: "rgba(107,140,206,0.15)" };
  }
}

// Faction color map
const factionColors: Record<string, string> = {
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

const factionNames: Record<string, string> = {
  imperium: "Imperium",
  chaos: "Chaos",
  orks: "Orks",
  eldar: "Aeldari",
  tau: "T'au",
  necrons: "Necrons",
  tyranids: "Tyranids",
  dark_eldar: "Drukhari",
  votann: "Votann",
  mechanicus: "Mechanicus",
  dark_mechanicum: "Dark Mechanicum",
};

// ── SVG Faction Emblem Components ──
function FactionEmblemSVG({ factionId, size, color }: { factionId: string; size: number; color: string }) {
  const s = size;
  switch (factionId) {
    case "imperium":
      return (
        <g>
          <path
            d={`M0,${-s*0.1} L${-s*0.5},${-s*0.4} L${-s*0.35},${-s*0.15} L${-s*0.6},${-s*0.25} L${-s*0.3},0 L${-s*0.5},${s*0.1} L${-s*0.15},${s*0.05} L0,${s*0.3} L${s*0.15},${s*0.05} L${s*0.5},${s*0.1} L${s*0.3},0 L${s*0.6},${-s*0.25} L${s*0.35},${-s*0.15} L${s*0.5},${-s*0.4} Z`}
            fill={color}
          />
          <circle cx={0} cy={-s*0.05} r={s*0.08} fill="#1a1a1a" />
          <circle cx={0} cy={-s*0.05} r={s*0.05} fill={color} />
        </g>
      );
    case "chaos":
      return (
        <g>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI) / 4 - Math.PI / 2;
            const x2 = Math.cos(angle) * s * 0.5;
            const y2 = Math.sin(angle) * s * 0.5;
            return <line key={i} x1={0} y1={0} x2={x2} y2={y2} stroke={color} strokeWidth={s * 0.08} />;
          })}
          <circle cx={0} cy={0} r={s * 0.15} fill={color} />
          <circle cx={0} cy={0} r={s * 0.08} fill="#1a0000" />
        </g>
      );
    case "orks":
      return (
        <g>
          <ellipse cx={0} cy={-s*0.05} rx={s*0.28} ry={s*0.32} fill={color} />
          <path d={`M${-s*0.22},${s*0.12} L${-s*0.25},${s*0.35} L${-s*0.08},${s*0.25} L0,${s*0.4} L${s*0.08},${s*0.25} L${s*0.25},${s*0.35} L${s*0.22},${s*0.12} Z`} fill={color} />
          <circle cx={-s*0.1} cy={-s*0.12} r={s*0.06} fill="#1a0a00" />
          <circle cx={s*0.1} cy={-s*0.12} r={s*0.06} fill="#1a0a00" />
        </g>
      );
    case "eldar":
      return (
        <g>
          <path
            d={`M0,${-s*0.5} Q${-s*0.35},${-s*0.1} 0,${s*0.5} Q${s*0.35},${-s*0.1} 0,${-s*0.5}`}
            fill="none" stroke={color} strokeWidth={s*0.06}
          />
          <path d={`M0,${-s*0.22} L${-s*0.12},0 L0,${s*0.22} L${s*0.12},0 Z`} fill={color} />
        </g>
      );
    case "tau":
      return (
        <g>
          <circle cx={0} cy={0} r={s*0.35} fill="none" stroke={color} strokeWidth={s*0.07} />
          <line x1={0} y1={-s*0.2} x2={0} y2={s*0.08} stroke={color} strokeWidth={s*0.07} strokeLinecap="round" />
          <line x1={-s*0.15} y1={-s*0.06} x2={s*0.15} y2={-s*0.06} stroke={color} strokeWidth={s*0.07} strokeLinecap="round" />
          <line x1={0} y1={s*0.08} x2={-s*0.12} y2={s*0.25} stroke={color} strokeWidth={s*0.05} strokeLinecap="round" />
          <line x1={0} y1={s*0.08} x2={s*0.12} y2={s*0.25} stroke={color} strokeWidth={s*0.05} strokeLinecap="round" />
        </g>
      );
    case "necrons":
      return (
        <g>
          <circle cx={0} cy={-s*0.18} r={s*0.15} fill="none" stroke={color} strokeWidth={s*0.06} />
          <line x1={0} y1={-s*0.03} x2={0} y2={s*0.4} stroke={color} strokeWidth={s*0.06} strokeLinecap="round" />
          <line x1={-s*0.15} y1={s*0.12} x2={s*0.15} y2={s*0.12} stroke={color} strokeWidth={s*0.06} strokeLinecap="round" />
          <circle cx={0} cy={-s*0.18} r={s*0.05} fill={color} />
        </g>
      );
    case "tyranids":
      return (
        <g>
          <path d={`M0,${s*0.45} Q${-s*0.08},0 0,${-s*0.45} Q${s*0.08},0 0,${s*0.45}`} fill={color} />
          <path d={`M${-s*0.04},${s*0.15} Q${-s*0.25},${-s*0.08} ${-s*0.35},${-s*0.35} Q${-s*0.15},${-s*0.03} ${-s*0.04},${s*0.15}`} fill={color} />
          <path d={`M${s*0.04},${s*0.15} Q${s*0.25},${-s*0.08} ${s*0.35},${-s*0.35} Q${s*0.15},${-s*0.03} ${s*0.04},${s*0.15}`} fill={color} />
        </g>
      );
    case "dark_eldar":
      return (
        <g>
          <path d={`M0,${-s*0.45} L${-s*0.08},0 L0,${s*0.45} L${s*0.08},0 Z`} fill={color} />
          <line x1={-s*0.08} y1={-s*0.12} x2={-s*0.3} y2={-s*0.3} stroke={color} strokeWidth={s*0.05} strokeLinecap="round" />
          <line x1={s*0.08} y1={-s*0.12} x2={s*0.3} y2={-s*0.3} stroke={color} strokeWidth={s*0.05} strokeLinecap="round" />
          <line x1={-s*0.08} y1={s*0.12} x2={-s*0.3} y2={s*0.3} stroke={color} strokeWidth={s*0.05} strokeLinecap="round" />
          <line x1={s*0.08} y1={s*0.12} x2={s*0.3} y2={s*0.3} stroke={color} strokeWidth={s*0.05} strokeLinecap="round" />
        </g>
      );
    case "mechanicus":
      return (
        <g>
          {/* Cog/gear shape */}
          <circle cx={0} cy={0} r={s*0.25} fill="none" stroke={color} strokeWidth={s*0.06} />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI) / 4;
            const ix = Math.cos(angle) * s * 0.25;
            const iy = Math.sin(angle) * s * 0.25;
            const ox = Math.cos(angle) * s * 0.38;
            const oy = Math.sin(angle) * s * 0.38;
            return <line key={i} x1={ix} y1={iy} x2={ox} y2={oy} stroke={color} strokeWidth={s*0.08} strokeLinecap="round" />;
          })}
          {/* Skull center */}
          <circle cx={0} cy={-s*0.04} r={s*0.12} fill={color} />
          <circle cx={-s*0.04} cy={-s*0.06} r={s*0.03} fill="#1a1a1a" />
          <circle cx={s*0.04} cy={-s*0.06} r={s*0.03} fill="#1a1a1a" />
        </g>
      );
    case "dark_mechanicum":
      return (
        <g>
          {/* Corrupted cog */}
          <circle cx={0} cy={0} r={s*0.25} fill="none" stroke={color} strokeWidth={s*0.05} strokeDasharray={`${s*0.1} ${s*0.06}`} />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI) / 4 + Math.PI / 8;
            const ix = Math.cos(angle) * s * 0.22;
            const iy = Math.sin(angle) * s * 0.22;
            const ox = Math.cos(angle) * s * 0.4;
            const oy = Math.sin(angle) * s * 0.4;
            return <line key={i} x1={ix} y1={iy} x2={ox} y2={oy} stroke={color} strokeWidth={s*0.06} strokeLinecap="round" />;
          })}
          {/* Warp-corrupted skull */}
          <circle cx={0} cy={-s*0.04} r={s*0.13} fill={color} />
          <circle cx={-s*0.04} cy={-s*0.06} r={s*0.035} fill="#1a0010" />
          <circle cx={s*0.04} cy={-s*0.06} r={s*0.035} fill="#1a0010" />
          <line x1={-s*0.02} y1={s*0.02} x2={s*0.02} y2={s*0.04} stroke="#1a0010" strokeWidth={s*0.025} />
        </g>
      );
    default:
      return <circle cx={0} cy={0} r={s*0.3} fill={color} />;
  }
}

// ── Geopoint Bubble ──
function FactionGeopointBubbles({
  planet,
  factionIds,
  svgScale,
}: {
  planet: Planet;
  factionIds: string[];
  svgScale: number;
}) {
  if (factionIds.length === 0) return null;
  const cx = planet.x * 1000;
  const cy = planet.y * 700;
  const bubbleR = 8 / svgScale;
  const emblemSize = 6 / svgScale;
  const spacing = 18 / svgScale;
  const startX = cx - ((factionIds.length - 1) * spacing) / 2;
  const bubbleY = cy - 16 / svgScale;
  const pinY = cy - 6 / svgScale;

  return (
    <g>
      <line
        x1={cx} y1={pinY}
        x2={cx} y2={bubbleY + bubbleR * 0.5}
        stroke="#ffffff20"
        strokeWidth={0.8 / svgScale}
        strokeDasharray={`${2/svgScale} ${2/svgScale}`}
      />
      {factionIds.map((fid, i) => {
        const bx = startX + i * spacing;
        const color = factionColors[fid] || "#888";
        return (
          <g key={fid}>
            <circle
              cx={bx}
              cy={bubbleY}
              r={bubbleR}
              fill="#0a0c14"
              stroke={color}
              strokeWidth={0.8 / svgScale}
              opacity={0.9}
            />
            <g transform={`translate(${bx}, ${bubbleY})`}>
              <FactionEmblemSVG factionId={fid} size={emblemSize} color={color} />
            </g>
          </g>
        );
      })}
    </g>
  );
}

interface EraMapProps {
  onOpenSubFactions: () => void;
  onOpenCharacterLibrary?: () => void;
  onOpenGallery?: () => void;
  onOpenBattles?: () => void;
  onGoHome?: () => void;
  /** Ignore era hotkeys while another panel is open. */
  suspendKeys?: boolean;
}

export default function EraMap({ onOpenSubFactions, onOpenCharacterLibrary, onOpenGallery, onOpenBattles, onGoHome, suspendKeys }: EraMapProps) {
  const [currentEraIndex, setCurrentEraIndex] = useState(5);
  const [selectedEvent, setSelectedEvent] = useState<StoryEvent | null>(null);
  const [hoveredEvent, setHoveredEvent] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const mapRef = useRef<HTMLDivElement>(null);

  const era = eraStorylines[currentEraIndex];

  // Get faction presences for current era
  const activePresences = getActivePresences(era.eraId);
  const presencesByPlanet = activePresences.reduce<Record<string, string[]>>((acc, p) => {
    if (!acc[p.planetId]) acc[p.planetId] = [];
    if (!acc[p.planetId].includes(p.factionId)) acc[p.planetId].push(p.factionId);
    return acc;
  }, {});
  const planetsWithPresence = planets.filter(p => presencesByPlanet[p.id]);

  const goToEra = useCallback((index: number) => {
    setCurrentEraIndex(Math.max(0, Math.min(eraStorylines.length - 1, index)));
    setSelectedEvent(null);
  }, []);

  const zoomIn = useCallback(() => {
    setZoomLevel(prev => Math.min(prev * 1.3, 4));
  }, []);

  const zoomOut = useCallback(() => {
    setZoomLevel(prev => {
      const next = prev / 1.3;
      if (next <= 1.05) { setPanOffset({ x: 0, y: 0 }); return 1; }
      return next;
    });
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (zoomLevel <= 1) return;
    setIsPanning(true);
    setPanStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  }, [zoomLevel, panOffset]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isPanning || zoomLevel <= 1) return;
    const maxPan = 300 * (zoomLevel - 1);
    setPanOffset({
      x: Math.max(-maxPan, Math.min(maxPan, e.clientX - panStart.x)),
      y: Math.max(-maxPan, Math.min(maxPan, e.clientY - panStart.y)),
    });
  }, [isPanning, panStart, zoomLevel]);

  const handlePointerUp = useCallback(() => { setIsPanning(false); }, []);

  useEffect(() => {
    if (suspendKeys) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToEra(currentEraIndex - 1);
      else if (e.key === "ArrowRight") goToEra(currentEraIndex + 1);
      else if (e.key === "Escape") setSelectedEvent(null);
      else if (e.key === "+" || e.key === "=") zoomIn();
      else if (e.key === "-") zoomOut();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [suspendKeys, currentEraIndex, goToEra, zoomIn, zoomOut]);

  useEffect(() => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  }, [currentEraIndex]);

  const baseW = 1000, baseH = 700;
  const vbW = baseW / zoomLevel, vbH = baseH / zoomLevel;
  const vbX = (baseW - vbW) / 2 - (panOffset.x / zoomLevel);
  const vbY = (baseH - vbH) / 2 - (panOffset.y / zoomLevel);

  return (
    <div className="relative w-full h-full flex flex-col" style={{ background: "#06070c" }}>
      {/* ── Era Header — Clean, era nav only ── */}
      <div className="flex items-center justify-center px-3 py-2 sm:px-5 sm:py-3 border-b border-white/5 flex-shrink-0 relative">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => goToEra(currentEraIndex - 1)}
            disabled={currentEraIndex === 0}
            className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded disabled:opacity-20 hover:bg-white/10 transition-colors flex-shrink-0"
            style={{ border: `1px solid ${era.color}30` }}
            data-testid="era-prev"
          >
            <ChevronLeft size={16} color={era.color} />
          </button>
          <div className="text-center min-w-0">
            <h1
              className="font-display text-sm sm:text-lg font-bold tracking-wide truncate"
              style={{ color: era.color, fontFamily: "'Cinzel', serif" }}
            >
              {era.name}
            </h1>
            <p className="text-[10px] sm:text-xs opacity-50" style={{ color: era.color }}>{era.year}</p>
          </div>
          <button
            onClick={() => goToEra(currentEraIndex + 1)}
            disabled={currentEraIndex === eraStorylines.length - 1}
            className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded disabled:opacity-20 hover:bg-white/10 transition-colors flex-shrink-0"
            style={{ border: `1px solid ${era.color}30` }}
            data-testid="era-next"
          >
            <ChevronRight size={16} color={era.color} />
          </button>
        </div>
      </div>

      {/* ── Map Area ── */}
      <div
        className="flex-1 relative overflow-hidden"
        ref={mapRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{ cursor: zoomLevel > 1 ? (isPanning ? "grabbing" : "grab") : "default", touchAction: "none" }}
      >
        <div className="absolute inset-0">
          <svg
            viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <radialGradient id="galaxy-core" cx="50%" cy="50%" r="40%">
                <stop offset="0%" stopColor="#3a2a10" stopOpacity="0.5" />
                <stop offset="30%" stopColor="#1a1208" stopOpacity="0.3" />
                <stop offset="70%" stopColor="#0a0a14" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#06070c" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="arm-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2a1a08" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#06070c" stopOpacity="0" />
              </radialGradient>
              <filter id="stars">
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="42" />
                <feColorMatrix type="saturate" values="0" />
                <feComponentTransfer>
                  <feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 0 0 1" />
                </feComponentTransfer>
                <feColorMatrix type="matrix" values="1 0 0 0 0  1 0 0 0 0  0.8 0 0 0 0.1  0 0 0 0.4 0" />
              </filter>
              <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                <path d="M0,0 L8,3 L0,6" fill="currentColor" opacity="0.6" />
              </marker>
            </defs>

            <rect x="-200" y="-200" width="1400" height="1100" filter="url(#stars)" opacity="0.6" />
            <ellipse cx="500" cy="350" rx="380" ry="260" fill="url(#galaxy-core)" />
            <ellipse cx="500" cy="350" rx="300" ry="200" fill="url(#arm-glow)" />
            <ellipse cx="500" cy="350" rx="400" ry="280" fill="none" stroke="#3a3a3a" strokeWidth="0.5" strokeDasharray="4 6" opacity="0.25" />

            <text x="500" y="120" textAnchor="middle" fill="#555" fontSize="10" fontFamily="'Cinzel', serif" opacity="0.4">SEGMENTUM OBSCURUS</text>
            <text x="500" y="600" textAnchor="middle" fill="#555" fontSize="10" fontFamily="'Cinzel', serif" opacity="0.4">SEGMENTUM TEMPESTUS</text>
            <text x="150" y="360" textAnchor="middle" fill="#555" fontSize="10" fontFamily="'Cinzel', serif" opacity="0.4">SEGMENTUM PACIFICUS</text>
            <text x="850" y="360" textAnchor="middle" fill="#555" fontSize="10" fontFamily="'Cinzel', serif" opacity="0.4">SEGMENTUM ULTIMA</text>
            <text x="500" y="360" textAnchor="middle" fill="#555" fontSize="9" fontFamily="'Cinzel', serif" opacity="0.3">SOLAR</text>

            <circle cx="500" cy="364" r="3" fill="#d4a843" opacity="0.6" />
            <text x="500" y="380" textAnchor="middle" fill="#d4a843" fontSize="8" fontFamily="'Cinzel', serif" opacity="0.4">Terra</text>

            {era.zones?.map((zone, i) => (
              <g key={`zone-${i}`}>
                <ellipse cx={zone.x * 1000} cy={zone.y * 700} rx={zone.radiusX * 1000} ry={zone.radiusY * 700} fill={zone.color} opacity={zone.opacity} />
                <ellipse cx={zone.x * 1000} cy={zone.y * 700} rx={zone.radiusX * 1000} ry={zone.radiusY * 700} fill="none" stroke={zone.color} strokeWidth="1" strokeDasharray="4 3" opacity={zone.opacity * 1.5} />
                <text x={zone.x * 1000} y={zone.y * 700 - zone.radiusY * 700 - 6} textAnchor="middle" fill={zone.color} fontSize="9" fontFamily="'Cinzel', serif" opacity="0.5">{zone.label}</text>
              </g>
            ))}

            {era.campaignArrows?.map((arrow, i) => {
              const x1 = arrow.fromX * 1000, y1 = arrow.fromY * 700, x2 = arrow.toX * 1000, y2 = arrow.toY * 700;
              return (
                <g key={`arrow-${i}`}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={arrow.color} strokeWidth="1.5" strokeDasharray="6 4" opacity="0.4" markerEnd="url(#arrowhead)" style={{ color: arrow.color }} />
                  {arrow.label && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 15} textAnchor="middle" fill={arrow.color} fontSize="8" fontFamily="'Cinzel', serif" opacity="0.5">{arrow.label}</text>}
                </g>
              );
            })}

            {planetsWithPresence.map(planet => (
              <FactionGeopointBubbles key={`geopoint-${planet.id}`} planet={planet} factionIds={presencesByPlanet[planet.id]} svgScale={zoomLevel} />
            ))}

            {era.events.map((event) => {
              const cx = event.x * 1000, cy = event.y * 700;
              const style = getEventStyle(event.type);
              const isSelected = selectedEvent?.id === event.id;
              const isHovered = hoveredEvent === event.id;
              const isPrimary = event.importance === "primary";
              const r = isPrimary ? 10 : 7;
              return (
                <g key={event.id} className="cursor-pointer" onClick={() => setSelectedEvent(event)} onMouseEnter={() => setHoveredEvent(event.id)} onMouseLeave={() => setHoveredEvent(null)} data-testid={`event-${event.id}`}>
                  {isPrimary && (
                    <circle cx={cx} cy={cy} r={r + 4} fill="none" stroke={style.color} strokeWidth="1" opacity="0.2">
                      <animate attributeName="r" from={String(r + 2)} to={String(r + 12)} dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.3" to="0" dur="2s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <circle cx={cx} cy={cy} r={r + (isHovered || isSelected ? 4 : 0)} fill={style.color} opacity={isSelected ? 0.25 : isHovered ? 0.18 : 0} />
                  <circle cx={cx} cy={cy} r={r} fill={style.bg} stroke={style.color} strokeWidth={isSelected ? 2 : isPrimary ? 1.5 : 1} opacity={isSelected ? 1 : isHovered ? 0.9 : 0.7} />
                  <circle cx={cx} cy={cy} r={isPrimary ? 3 : 2} fill={style.color} opacity={0.9} />
                  <text x={cx} y={cy + r + 12} textAnchor="middle" fill={isSelected || isHovered ? style.color : "#888"} fontSize={isPrimary ? "9" : "8"} fontFamily="'Cinzel', serif" fontWeight={isPrimary ? "bold" : "normal"} opacity={isSelected ? 1 : isHovered ? 0.9 : isPrimary ? 0.7 : 0.5}>{event.title}</text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* ── Left Side Floating Buttons ── */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
          {onGoHome && (
            <button
              onClick={onGoHome}
              className="w-11 h-11 flex items-center justify-center rounded-lg bg-black/70 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
              data-testid="era-home"
              title="Codex home"
            >
              <House size={18} className="text-[#d4a843]" />
            </button>
          )}
          {onOpenBattles && (
            <button
              onClick={onOpenBattles}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-lg bg-black/70 backdrop-blur-sm border border-[#d4a843]/30 hover:bg-white/10 hover:border-[#d4a843]/50 transition-all group"
              data-testid="open-battles"
              title="Battles & Campaigns"
            >
              <Swords size={18} className="text-[#d4a843] group-hover:text-[#e8c050] transition-colors" />
            </button>
          )}
          {onOpenCharacterLibrary && (
            <button
              onClick={onOpenCharacterLibrary}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-lg bg-black/70 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
              data-testid="open-character-library"
              title="Character Dossiers"
            >
              <Users size={18} className="text-[#d4a843] group-hover:text-[#e8c050] transition-colors" />
            </button>
          )}
          <button
            onClick={onOpenSubFactions}
            className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-lg bg-black/70 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
            data-testid="open-subfactions"
            title="Legions & Factions"
          >
            <BookOpen size={18} className="text-[#d4a843] group-hover:text-[#e8c050] transition-colors" />
          </button>
          {onOpenGallery && (
            <button
              onClick={onOpenGallery}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-lg bg-black/70 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
              data-testid="open-gallery"
              title="The Louvre — Art Gallery"
            >
              <Palette size={18} className="text-[#6b8cce] group-hover:text-[#8aa4e0] transition-colors" />
            </button>
          )}
        </div>

        {/* ── Right Side Zoom Controls ── */}
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex flex-col gap-1 z-10">
          <button onClick={zoomIn} className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded bg-black/60 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors" data-testid="zoom-in" title="Zoom In">
            <Plus size={16} color="#d4a843" />
          </button>
          <button onClick={zoomOut} className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded bg-black/60 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors" data-testid="zoom-out" title="Zoom Out">
            <Minus size={16} color="#d4a843" />
          </button>
          {zoomLevel > 1.05 && (
            <div className="text-[9px] text-center mt-0.5" style={{ color: "#d4a843", opacity: 0.6 }}>{Math.round(zoomLevel * 100)}%</div>
          )}
        </div>

        {/* ── Event Detail Panel ── */}
        {selectedEvent && (
          <div className="absolute bottom-0 left-0 right-0 sm:bottom-4 sm:left-16 sm:right-auto sm:w-[360px] z-20 rounded-t-lg sm:rounded-lg border border-white/10 backdrop-blur-md" style={{ background: "rgba(8,10,18,0.92)" }}>
            <div className="p-3 sm:p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {(() => { const s = getEventStyle(selectedEvent.type); const Icon = s.icon; return <Icon size={16} color={s.color} className="flex-shrink-0" />; })()}
                  <h3 className="text-sm font-bold truncate" style={{ color: getEventStyle(selectedEvent.type).color, fontFamily: "'Cinzel', serif" }}>{selectedEvent.title}</h3>
                </div>
                <button onClick={() => setSelectedEvent(null)} className="p-1 hover:bg-white/10 rounded flex-shrink-0" data-testid="close-detail"><X size={14} color="#666" /></button>
              </div>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">{selectedEvent.description}</p>
              <div className="flex gap-1.5 mt-3 flex-wrap">
                {selectedEvent.factionIds.map(fid => (
                  <span key={fid} className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: factionColors[fid] + "20", color: factionColors[fid], border: `1px solid ${factionColors[fid]}30` }}>{factionNames[fid] || fid}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Era Summary Bar ── */}
      <div className="px-3 py-2 sm:px-5 sm:py-3 border-t border-white/5 flex-shrink-0" style={{ background: "rgba(8,10,18,0.95)" }}>
        <p className="text-[11px] sm:text-xs italic mb-2 truncate" style={{ color: era.color, fontFamily: "'Cinzel', serif" }}>"{era.tagline}"</p>
        <p className="text-[10px] sm:text-xs text-gray-500 leading-relaxed line-clamp-2">{era.summary}</p>
      </div>

      {/* ── Era Timeline Dots ── */}
      <div className="flex items-center justify-center gap-1 px-3 py-2 border-t border-white/5 flex-shrink-0 overflow-x-auto" style={{ background: "rgba(4,5,8,0.95)" }}>
        {eraStorylines.map((e, i) => (
          <button key={e.eraId} onClick={() => goToEra(i)} className="flex-shrink-0 rounded-full transition-all" style={{ width: i === currentEraIndex ? 24 : 8, height: 8, background: i === currentEraIndex ? e.color : e.color + "30", border: i === currentEraIndex ? `1px solid ${e.color}` : "1px solid transparent" }} data-testid={`era-dot-${e.eraId}`} title={e.name} />
        ))}
      </div>
    </div>
  );
}
