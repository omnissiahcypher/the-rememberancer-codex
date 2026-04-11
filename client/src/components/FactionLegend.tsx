import { useState } from "react";
import { factions } from "../data/galaxyData";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FactionLegend() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="absolute bottom-[120px] left-3 z-20"
      style={{
        fontFamily: "'Cinzel', serif",
      }}
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded text-[10px] uppercase tracking-wider transition-all"
        style={{
          background: "rgba(12,14,20,0.85)",
          border: "1px solid rgba(212,168,67,0.15)",
          color: "#d4a843",
          backdropFilter: "blur(8px)",
        }}
        data-testid="toggle-legend"
      >
        Factions
        {isExpanded ? <ChevronDown size={10} /> : <ChevronUp size={10} />}
      </button>

      {isExpanded && (
        <div
          className="mt-1 rounded overflow-hidden"
          style={{
            background: "rgba(12,14,20,0.92)",
            border: "1px solid rgba(212,168,67,0.12)",
            backdropFilter: "blur(12px)",
          }}
        >
          {factions.map((faction) => (
            <div
              key={faction.id}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-white/5 transition-colors cursor-default"
            >
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{
                  backgroundColor: faction.color,
                  boxShadow: `0 0 4px ${faction.color}50`,
                }}
              />
              <span className="text-[10px]" style={{ color: faction.color }}>
                {faction.name}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
