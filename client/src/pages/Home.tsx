import { useState, useCallback } from "react";
import GalaxyMap from "../components/GalaxyMap";
import TimelineSlider from "../components/TimelineSlider";
import PlanetInfoPanel from "../components/PlanetInfoPanel";
import FactionLegend from "../components/FactionLegend";
import { type Planet } from "../data/galaxyData";

export default function Home() {
  const [currentEra, setCurrentEra] = useState(7); // Default to Age of the Imperium
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);

  const handlePlanetSelect = useCallback((planet: Planet | null) => {
    setSelectedPlanet(planet);
  }, []);

  const handleEraChange = useCallback((era: number) => {
    setCurrentEra(era);
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#08090e" }}>
      {/* Galaxy Map - full screen */}
      <div className="absolute inset-0" style={{ bottom: "110px" }}>
        <GalaxyMap
          currentEra={currentEra}
          onPlanetSelect={handlePlanetSelect}
          selectedPlanet={selectedPlanet}
        />
      </div>

      {/* Planet Info Panel */}
      {selectedPlanet && (
        <PlanetInfoPanel
          planet={selectedPlanet}
          currentEra={currentEra}
          onClose={() => setSelectedPlanet(null)}
        />
      )}

      {/* Faction Legend */}
      <FactionLegend />

      {/* Zoom controls hint */}
      <div
        className="absolute top-4 left-4 z-10 text-[9px] uppercase tracking-widest"
        style={{
          color: "#333",
          fontFamily: "'Cinzel', serif",
        }}
      >
        scroll to zoom • drag to pan
      </div>

      {/* Timeline Slider - fixed at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <TimelineSlider
          currentEra={currentEra}
          onEraChange={handleEraChange}
        />
      </div>
    </div>
  );
}
