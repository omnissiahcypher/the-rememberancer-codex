import { useState, useEffect } from "react";
import EraMap from "../components/EraMap";
import SubFactionPanel, { type SubFaction } from "../components/SubFactionPanel";
import CharacterLibrary from "../components/CharacterLibrary";
import ArtGallery from "../components/ArtGallery";

export default function Home() {
  const [showSubFactions, setShowSubFactions] = useState(false);
  const [showCharacterLibrary, setShowCharacterLibrary] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [subFactions, setSubFactions] = useState<SubFaction[]>([]);

  // Load sub-faction data
  useEffect(() => {
    import("../data/subFactions").then(mod => {
      setSubFactions(mod.allSubFactions);
    });
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#06070c" }}>
      <EraMap
        onOpenSubFactions={() => setShowSubFactions(true)}
        onOpenCharacterLibrary={() => setShowCharacterLibrary(true)}
        onOpenGallery={() => setShowGallery(true)}
      />

      {/* Sub-Faction Panel */}
      <SubFactionPanel
        isOpen={showSubFactions}
        onClose={() => setShowSubFactions(false)}
        subFactions={subFactions}
      />

      {/* Character Library */}
      <CharacterLibrary
        isOpen={showCharacterLibrary}
        onClose={() => setShowCharacterLibrary(false)}
      />

      {/* Art Gallery — The Louvre */}
      <ArtGallery
        isOpen={showGallery}
        onClose={() => setShowGallery(false)}
      />
    </div>
  );
}
