import { useState, useCallback, useEffect } from "react";
import GalaxyMap from "../components/GalaxyMap";
import TimelineSlider from "../components/TimelineSlider";
import PlanetInfoPanel from "../components/PlanetInfoPanel";
import FactionLegend from "../components/FactionLegend";
import SubFactionPanel, { type SubFaction } from "../components/SubFactionPanel";
import { type Planet } from "../data/galaxyData";
import { BookOpen } from "lucide-react";

export default function Home() {
  const [currentEra, setCurrentEra] = useState(7);
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);
  const [showSubFactions, setShowSubFactions] = useState(false);
  const [subFactions, setSubFactions] = useState<SubFaction[]>([]);

  // Load sub-faction data
  useEffect(() => {
    import("../data/subFactions").then(mod => {
      setSubFactions(mod.allSubFactions);
    });
  }, []);

  const handlePlanetSelect = useCallback((planet: Planet | null) => {
    setSelectedPlanet(planet);
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#06070c" }}>
      {/* Galaxy Map */}
      <div className="absolute inset-0" style={{ bottom: "110px" }}>
        <GalaxyMap
          currentEra={currentEra}
          onPlanetSelect={handlePlanetSelect}
          selectedPlanet={selectedPlanet}
          onOpenSubFactions={() => setShowSubFactions(true)}
        />
      </div>

      {/* Planet Info Panel */}
      {selectedPlanet && !showSubFactions && (
        <PlanetInfoPanel
          planet={selectedPlanet}
          currentEra={currentEra}
          onClose={() => setSelectedPlanet(null)}
        />
      )}

      {/* Sub-Faction Panel */}
      <SubFactionPanel
        isOpen={showSubFactions}
        onClose={() => setShowSubFactions(false)}
        subFactions={subFactions}
      />

      {/* Faction Legend */}
      <FactionLegend />

      {/* Controls */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        <span className="text-[8px] uppercase tracking-widest text-[#333]" style={{ fontFamily: "'Cinzel', serif" }}>
          scroll to zoom · drag to pan
        </span>
      </div>

      {/* Sub-Factions button */}
      <button
        onClick={() => setShowSubFactions(!showSubFactions)}
        className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded transition-all"
        style={{
          background: showSubFactions ? "rgba(212,168,67,0.15)" : "rgba(12,14,20,0.85)",
          border: `1px solid ${showSubFactions ? "rgba(212,168,67,0.3)" : "rgba(212,168,67,0.12)"}`,
          color: showSubFactions ? "#d4a843" : "#888",
          fontFamily: "'Cinzel', serif",
          backdropFilter: "blur(8px)",
        }}
        data-testid="toggle-subfactions"
      >
        <BookOpen size={12} />
        <span className="text-[9px] uppercase tracking-wider">Legions & Factions</span>
      </button>

      {/* Timeline */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <TimelineSlider currentEra={currentEra} onEraChange={setCurrentEra} />
      </div>
    </div>
  );
}
