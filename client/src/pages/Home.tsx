import { useState, useEffect } from "react";
import EraMap from "../components/EraMap";
import SubFactionPanel, { type SubFaction } from "../components/SubFactionPanel";
import CharacterLibrary from "../components/CharacterLibrary";
import ArtGallery from "../components/ArtGallery";
import BattlesCampaigns from "../components/BattlesCampaigns";

export default function Home() {
  const [showSubFactions, setShowSubFactions] = useState(false);
  const [showCharacterLibrary, setShowCharacterLibrary] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showBattles, setShowBattles] = useState(false);
  const [characterFocus, setCharacterFocus] = useState<string | null>(null);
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
        onOpenBattles={() => setShowBattles(true)}
        suspendKeys={showBattles || showCharacterLibrary || showGallery || showSubFactions}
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
        initialCharacterId={characterFocus}
        onClose={() => { setShowCharacterLibrary(false); setCharacterFocus(null); }}
      />

      <BattlesCampaigns
        isOpen={showBattles}
        onClose={() => setShowBattles(false)}
        onOpenCharacter={(id) => { setCharacterFocus(id); setShowCharacterLibrary(true); }}
      />

      {/* Art Gallery — The Louvre */}
      <ArtGallery
        isOpen={showGallery}
        onClose={() => setShowGallery(false)}
      />
    </div>
  );
}
