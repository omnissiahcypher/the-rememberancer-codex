import { type Planet } from "../data/galaxyData";
import { getActivePresences, getFactionById, factions } from "../data/galaxyData";
import { X } from "lucide-react";

interface PlanetInfoPanelProps {
  planet: Planet;
  currentEra: number;
  onClose: () => void;
}

export default function PlanetInfoPanel({ planet, currentEra, onClose }: PlanetInfoPanelProps) {
  const presences = getActivePresences(currentEra).filter(p => p.planetId === planet.id);

  const typeLabels: Record<string, string> = {
    hive: "Hive World",
    forge: "Forge World",
    death: "Death World",
    shrine: "Shrine World",
    agri: "Agri World",
    feral: "Feral World",
    fortress: "Fortress World",
    maiden: "Maiden World",
    craftworld: "Craftworld",
    daemon: "Daemon World",
    tombworld: "Tomb World",
    other: "Notable World",
  };

  return (
    <div
      className="absolute top-4 right-4 w-72 z-30 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(12,14,20,0.95) 0%, rgba(18,20,30,0.95) 100%)",
        border: "1px solid rgba(212,168,67,0.2)",
        borderRadius: "6px",
        backdropFilter: "blur(12px)",
        fontFamily: "'Cinzel', serif",
      }}
      data-testid="planet-info-panel"
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{
          borderBottom: "1px solid rgba(212,168,67,0.15)",
          background: "linear-gradient(90deg, rgba(212,168,67,0.08) 0%, transparent 100%)",
        }}
      >
        <div>
          <h3 className="text-sm font-bold" style={{ color: "#d4a843" }}>
            {planet.name}
          </h3>
          <span className="text-[10px] uppercase tracking-wider" style={{ color: "#666" }}>
            {typeLabels[planet.type] || planet.type}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-white/10 transition-colors"
          data-testid="close-panel"
        >
          <X size={14} className="text-gray-500" />
        </button>
      </div>

      {/* Body */}
      <div className="px-4 py-3 space-y-3">
        <p className="text-[11px] leading-relaxed" style={{ color: "#8a8a8a" }}>
          {planet.description}
        </p>

        <div className="flex items-center gap-2 text-[10px]" style={{ color: "#555" }}>
          <span className="uppercase tracking-wider">Segmentum</span>
          <span style={{ color: "#888" }}>{planet.segmentum}</span>
        </div>

        {/* Faction presences */}
        {presences.length > 0 && (
          <div>
            <div className="text-[10px] uppercase tracking-wider mb-2" style={{ color: "#555" }}>
              Active Factions
            </div>
            <div className="space-y-1.5">
              {presences.map((p, i) => {
                const faction = getFactionById(p.factionId);
                if (!faction) return null;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-2 py-1.5 rounded"
                    style={{
                      background: `${faction.color}10`,
                      border: `1px solid ${faction.color}20`,
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: faction.color,
                        boxShadow: `0 0 6px ${faction.color}60`,
                      }}
                    />
                    <span className="text-[11px]" style={{ color: faction.color }}>
                      {faction.name}
                    </span>
                    <span
                      className="text-[9px] ml-auto uppercase tracking-wider"
                      style={{
                        color: p.strength === "major" ? "#888" :
                               p.strength === "contested" ? "#c73030" : "#555",
                      }}
                    >
                      {p.strength}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {presences.length === 0 && (
          <div className="text-[10px] italic" style={{ color: "#444" }}>
            No recorded faction presence in this era
          </div>
        )}
      </div>

      {/* Bottom accent */}
      <div
        className="h-0.5"
        style={{
          background: `linear-gradient(90deg, ${planet.color}40, transparent)`,
        }}
      />
    </div>
  );
}
