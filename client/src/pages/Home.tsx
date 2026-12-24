import { useEffect, useState } from "react";
import { useLocation, useParams } from "wouter";
import EraMap from "../components/EraMap";
import SubFactionPanel, { type SubFaction } from "../components/SubFactionPanel";
import CharacterLibrary from "../components/CharacterLibrary";
import ArtGallery from "../components/ArtGallery";
import BattlesCampaigns from "../components/BattlesCampaigns";

const sections = new Set(["battles", "map", "dossiers", "factions", "gallery"]);

export default function CodexSection() {
  const params = useParams<{ section: string }>();
  const [, setLocation] = useLocation();
  const section = params.section ?? "";
  const [subFactions, setSubFactions] = useState<SubFaction[]>([]);
  const [characterFocus, setCharacterFocus] = useState<string | null>(null);
  const [showCharacterLibrary, setShowCharacterLibrary] = useState(false);

  useEffect(() => {
    if (!sections.has(section)) setLocation("/");
  }, [section, setLocation]);

  useEffect(() => {
    if (section !== "factions") return;
    import("../data/subFactions").then(mod => {
      setSubFactions(mod.allSubFactions);
    });
  }, [section]);

  const goHome = () => setLocation("/");

  if (!sections.has(section)) return null;

  return (
    <div className="codex-screen" style={{ background: "#06070c" }}>
      {section === "map" && (
        <EraMap
          onGoHome={goHome}
          onOpenBattles={() => setLocation("/battles")}
          onOpenSubFactions={() => setLocation("/factions")}
          onOpenCharacterLibrary={() => setLocation("/dossiers")}
          onOpenGallery={() => setLocation("/gallery")}
          suspendKeys={false}
        />
      )}

      {section === "battles" && (
        <BattlesCampaigns
          isOpen
          onClose={goHome}
          onOpenCharacter={(id) => { setCharacterFocus(id); setShowCharacterLibrary(true); }}
        />
      )}

      {section === "dossiers" && (
        <CharacterLibrary isOpen onClose={goHome} />
      )}

      {section === "factions" && (
        <SubFactionPanel isOpen onClose={goHome} subFactions={subFactions} />
      )}

      {section === "gallery" && (
        <ArtGallery isOpen onClose={goHome} />
      )}

      {section === "battles" && (
        <CharacterLibrary
          isOpen={showCharacterLibrary}
          initialCharacterId={characterFocus}
          onClose={() => { setShowCharacterLibrary(false); setCharacterFocus(null); }}
        />
      )}
    </div>
  );
}
