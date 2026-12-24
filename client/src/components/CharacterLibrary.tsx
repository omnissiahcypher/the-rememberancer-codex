import { useEffect, useState, useMemo } from "react";
import { X, Search, ChevronRight, ChevronLeft, Swords, Crown, Shield, Eye, Skull, Sparkles, User, Users, BookOpen } from "lucide-react";
import {
  characterLibrary,
  factionDisplayNames,
  searchCharacters,
  type Character,
  type CharacterRelationship,
} from "../data/characterLibrary";
import { getPublicImageUrl } from "../lib/imageUtils";
import FactionEmblem from "./FactionEmblemReact";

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

const categoryIcons: Record<string, typeof Crown> = {
  primarch: Crown,
  chapter_master: Shield,
  hero: Swords,
  champion: Skull,
  warlord: Skull,
  seer: Eye,
  inquisitor: Eye,
  other: Sparkles,
};

const categoryLabels: Record<string, string> = {
  primarch: "Primarch",
  chapter_master: "Chapter Master",
  captain: "Captain",
  librarian: "Librarian",
  chaplain: "Chaplain",
  techmarine: "Techmarine",
  hero: "Hero",
  champion: "Champion",
  warboss: "Warboss",
  farseer: "Farseer",
  ethereal: "Ethereal",
  overlord: "Overlord",
  hive_mind: "Hive Mind",
  archon: "Archon",
  daemon_prince: "Daemon Prince",
  sorcerer: "Sorcerer",
  commissar: "Commissar",
  inquisitor: "Inquisitor",
  general: "General",
  warlord: "Warlord",
  seer: "Seer",
  other: "Notable",
};

const statusColors: Record<string, string> = {
  alive: "#4a9e3f",
  dead: "#c73030",
  daemon: "#9b30ff",
  missing: "#6b8cce",
  entombed: "#d4a843",
  stasis: "#4fc1e0",
  unknown: "#666",
};

interface CharacterLibraryProps {
  isOpen: boolean;
  onClose: () => void;
  /** Opens this dossier when the panel is shown, for example from a battle card. */
  initialCharacterId?: string | null;
}

export default function CharacterLibrary({ isOpen, onClose, initialCharacterId }: CharacterLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFaction, setSelectedFaction] = useState<string | null>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  const factionOrder = ["imperium", "chaos", "orks", "eldar", "tau", "necrons", "tyranids", "dark_eldar", "votann", "mechanicus", "dark_mechanicum"];

  useEffect(() => {
    if (!isOpen || !initialCharacterId) return;
    const match = characterLibrary.find((c) => c.id === initialCharacterId);
    if (match) setSelectedCharacter(match);
  }, [isOpen, initialCharacterId]);

  const filteredCharacters = useMemo(() => {
    let chars = searchQuery ? searchCharacters(searchQuery) : characterLibrary;
    if (selectedFaction) {
      chars = chars.filter(c => c.factionId === selectedFaction);
    }
    if (selectedCategory) {
      chars = chars.filter(c => c.category === selectedCategory);
    }
    return chars;
  }, [searchQuery, selectedFaction, selectedCategory]);

  // Group by category for display
  const groupedCharacters = useMemo(() => {
    const groups: Record<string, Character[]> = {};
    const order = ["primarch", "chapter_master", "captain", "librarian", "chaplain", "hero", "champion", "daemon_prince", "sorcerer", "warboss", "farseer", "archon", "overlord", "ethereal", "hive_mind", "commissar", "inquisitor", "general", "other"];
    for (const cat of order) {
      const chars = filteredCharacters.filter(c => c.category === cat);
      if (chars.length > 0) groups[cat] = chars;
    }
    return groups;
  }, [filteredCharacters]);

  if (!isOpen) return null;

  const color = selectedCharacter ? factionColors[selectedCharacter.factionId] || "#888" : "#d4a843";

  return (
    <div
      className="fixed inset-0 z-50 flex"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div
        className="ml-auto w-full max-w-lg h-full flex flex-col border-l border-white/10"
        style={{ background: "#0a0c14" }}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 flex-shrink-0">
          {selectedCharacter ? (
            <button
              onClick={() => { setSelectedCharacter(null); setImgError({}); }}
              className="flex items-center gap-1 text-sm hover:opacity-80 transition-opacity"
              style={{ color: "#d4a843", fontFamily: "'Cinzel', serif" }}
              data-testid="character-back"
            >
              <ChevronLeft size={16} />
              Back
            </button>
          ) : (
            <h2
              className="text-sm font-bold tracking-wide"
              style={{ color: "#d4a843", fontFamily: "'Cinzel', serif" }}
            >
              Character Dossiers
            </h2>
          )}
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded transition-colors"
            data-testid="close-character-library"
          >
            <X size={16} color="#666" />
          </button>
        </div>

        {/* ── Detail View ── */}
        {selectedCharacter ? (
          <div className="flex-1 overflow-y-auto">
            {/* Portrait Banner */}
            {selectedCharacter.imageUrl && !imgError[selectedCharacter.id] ? (
              <div className="relative w-full" style={{ maxHeight: "280px", overflow: "hidden" }}>
                <img
                  src={getPublicImageUrl(selectedCharacter.imageUrl!)}
                  alt={selectedCharacter.name}
                  className="w-full object-cover object-top"
                  style={{ maxHeight: "280px" }}
                  onError={() => setImgError(prev => ({ ...prev, [selectedCharacter.id]: true }))}
                  data-testid="character-portrait"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, #0a0c14 0%, transparent 50%)" }}
                />
              </div>
            ) : (
              <div
                className="w-full h-20 flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${color}15 0%, transparent 100%)` }}
              >
                <FactionEmblem factionId={selectedCharacter.factionId} size={40} color={color} className="opacity-40" />
              </div>
            )}

            <div className="px-4 py-4 space-y-5" style={{ marginTop: selectedCharacter.imageUrl && !imgError[selectedCharacter.id] ? "-24px" : "0", position: "relative", zIndex: 1 }}>
              {/* Character Name + Title */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <FactionEmblem factionId={selectedCharacter.factionId} size={22} color={color} />
                  <h3
                    className="text-lg font-bold"
                    style={{ color, fontFamily: "'Cinzel', serif" }}
                    data-testid="character-detail-name"
                  >
                    {selectedCharacter.name}
                  </h3>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{selectedCharacter.title}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full"
                  style={{
                    background: color + "20",
                    color,
                    border: `1px solid ${color}30`,
                  }}
                >
                  {factionDisplayNames[selectedCharacter.factionId]}
                </span>
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full"
                  style={{
                    background: statusColors[selectedCharacter.status] + "20",
                    color: statusColors[selectedCharacter.status],
                    border: `1px solid ${statusColors[selectedCharacter.status]}30`,
                  }}
                >
                  {selectedCharacter.status.charAt(0).toUpperCase() + selectedCharacter.status.slice(1)}
                </span>
                {selectedCharacter.founding && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
                    {selectedCharacter.founding}
                  </span>
                )}
                {selectedCharacter.subfaction && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
                    {selectedCharacter.subfaction}
                  </span>
                )}
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-500 border border-white/10">
                  {categoryLabels[selectedCharacter.category] || selectedCharacter.category}
                </span>
              </div>

              {/* Era */}
              <div>
                <p className="text-[10px] uppercase tracking-wider text-gray-600 mb-1" style={{ fontFamily: "'Cinzel', serif" }}>Era</p>
                <p className="text-xs text-gray-300">{selectedCharacter.era}</p>
              </div>

              {/* Detailed Background */}
              {selectedCharacter.detailedBackground && (
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-600 mb-2" style={{ fontFamily: "'Cinzel', serif" }}>
                    <BookOpen size={10} className="inline mr-1" style={{ verticalAlign: "middle" }} />
                    Dossier
                  </p>
                  <div className="space-y-3">
                    {selectedCharacter.detailedBackground.split('\n').filter(p => p.trim()).map((paragraph, i) => (
                      <p key={i} className="text-xs text-gray-300 leading-relaxed">{paragraph.trim()}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* Notable Deeds */}
              {selectedCharacter.notableDeeds.length > 0 && (
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-600 mb-2" style={{ fontFamily: "'Cinzel', serif" }}>
                    <Swords size={10} className="inline mr-1" style={{ verticalAlign: "middle" }} />
                    Notable Deeds
                  </p>
                  <div className="space-y-1.5">
                    {selectedCharacter.notableDeeds.map((deed, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div
                          className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0"
                          style={{ background: color }}
                        />
                        <p className="text-xs text-gray-400 leading-relaxed">{deed}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Relationships */}
              {selectedCharacter.relationships && selectedCharacter.relationships.length > 0 && (
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-600 mb-2" style={{ fontFamily: "'Cinzel', serif" }}>
                    <Users size={10} className="inline mr-1" style={{ verticalAlign: "middle" }} />
                    Key Relationships
                  </p>
                  <div className="space-y-2">
                    {selectedCharacter.relationships.map((rel: CharacterRelationship, i: number) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-lg border border-white/5"
                        style={{ background: "rgba(255,255,255,0.02)" }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium" style={{ color }}>
                            {rel.characterName}
                          </span>
                          <span
                            className="text-[9px] px-1.5 py-0.5 rounded-full"
                            style={{
                              background: color + "15",
                              color: color,
                              border: `1px solid ${color}20`,
                            }}
                          >
                            {rel.relationship}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 leading-relaxed">{rel.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom padding */}
              <div className="h-4" />
            </div>
          </div>
        ) : (
          <>
            {/* ── Search ── */}
            <div className="px-4 py-3 border-b border-white/5 flex-shrink-0">
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search characters, chapters, foundings..."
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white/5 border border-white/10 rounded focus:outline-none focus:border-white/20 text-gray-300 placeholder:text-gray-600"
                  data-testid="character-search"
                />
              </div>
            </div>

            {/* ── Faction Filters ── */}
            <div className="px-4 py-2 flex gap-1.5 overflow-x-auto border-b border-white/5 flex-shrink-0">
              <button
                onClick={() => { setSelectedFaction(null); setSelectedCategory(null); }}
                className="text-[10px] px-2.5 py-1 rounded-full whitespace-nowrap transition-colors"
                style={{
                  background: !selectedFaction ? "#d4a84320" : "transparent",
                  color: !selectedFaction ? "#d4a843" : "#666",
                  border: `1px solid ${!selectedFaction ? "#d4a84340" : "#ffffff10"}`,
                }}
                data-testid="filter-all"
              >
                All ({characterLibrary.length})
              </button>
              {factionOrder.map(fid => {
                const count = characterLibrary.filter(c => c.factionId === fid).length;
                if (count === 0) return null;
                const clr = factionColors[fid];
                const active = selectedFaction === fid;
                return (
                  <button
                    key={fid}
                    onClick={() => { setSelectedFaction(active ? null : fid); setSelectedCategory(null); }}
                    className="text-[10px] px-2.5 py-1 rounded-full whitespace-nowrap transition-colors inline-flex items-center gap-1"
                    style={{
                      background: active ? clr + "20" : "transparent",
                      color: active ? clr : "#666",
                      border: `1px solid ${active ? clr + "40" : "#ffffff10"}`,
                    }}
                    data-testid={`filter-faction-${fid}`}
                  >
                    <FactionEmblem factionId={fid} size={12} color={active ? clr : "#666"} />
                    {factionDisplayNames[fid]?.split(" ")[0] || fid} ({count})
                  </button>
                );
              })}
            </div>

            {/* ── Category Filters ── */}
            {selectedFaction && (
              <div className="px-4 py-1.5 flex gap-1 overflow-x-auto border-b border-white/5 flex-shrink-0">
                {Object.keys(categoryLabels).map(cat => {
                  const count = filteredCharacters.filter(c => c.category === cat).length;
                  if (count === 0 && selectedCategory !== cat) return null;
                  const active = selectedCategory === cat;
                  const clr = factionColors[selectedFaction] || "#888";
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(active ? null : cat)}
                      className="text-[9px] px-2 py-0.5 rounded-full whitespace-nowrap transition-colors"
                      style={{
                        background: active ? clr + "15" : "transparent",
                        color: active ? clr : "#555",
                        border: `1px solid ${active ? clr + "30" : "#ffffff08"}`,
                      }}
                      data-testid={`filter-category-${cat}`}
                    >
                      {categoryLabels[cat]} ({count})
                    </button>
                  );
                })}
              </div>
            )}

            {/* ── Character List ── */}
            <div className="flex-1 overflow-y-auto px-4 py-2">
              {Object.keys(groupedCharacters).length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-xs text-gray-600">No characters found</p>
                </div>
              ) : (
                Object.entries(groupedCharacters).map(([category, chars]) => (
                  <div key={category} className="mb-4">
                    <div className="flex items-center gap-1.5 mb-2 sticky top-0 py-1" style={{ background: "#0a0c14" }}>
                      {(() => {
                        const Icon = categoryIcons[category] || User;
                        return <Icon size={12} color="#666" />;
                      })()}
                      <h4
                        className="text-[10px] uppercase tracking-wider text-gray-500"
                        style={{ fontFamily: "'Cinzel', serif" }}
                      >
                        {categoryLabels[category] || category} ({chars.length})
                      </h4>
                    </div>
                    <div className="space-y-1">
                      {chars.map(char => {
                        const charColor = factionColors[char.factionId] || "#888";
                        const hasImage = char.imageUrl && !imgError[char.id];
                        return (
                          <button
                            key={char.id}
                            onClick={() => setSelectedCharacter(char)}
                            className="w-full text-left px-3 py-2 rounded border border-transparent hover:border-white/10 hover:bg-white/5 transition-colors group flex items-center gap-3"
                            data-testid={`character-${char.id}`}
                          >
                            {/* Thumbnail */}
                            {hasImage ? (
                              <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 border border-white/10">
                                <img
                                  src={getPublicImageUrl(char.imageUrl!)}
                                  alt={char.name}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                  onError={() => setImgError(prev => ({ ...prev, [char.id]: true }))}
                                />
                              </div>
                            ) : (
                              <div
                                className="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center border border-white/10"
                                style={{ background: charColor + "10" }}
                              >
                                <FactionEmblem factionId={char.factionId} size={18} color={charColor} className="opacity-60" />
                              </div>
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between">
                                <p className="text-xs font-medium truncate" style={{ color: charColor }}>
                                  {char.name}
                                </p>
                                <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
                                  <span
                                    className="w-1.5 h-1.5 rounded-full"
                                    style={{ background: statusColors[char.status] }}
                                    title={char.status}
                                  />
                                  <ChevronRight size={12} className="text-gray-700 group-hover:text-gray-400 transition-colors" />
                                </div>
                              </div>
                              <p className="text-[10px] text-gray-500 truncate">{char.title}</p>
                              {char.founding && (
                                <p className="text-[9px] text-gray-600 mt-0.5 truncate">{char.founding}</p>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* ── Footer count ── */}
            <div className="px-4 py-2 border-t border-white/5 flex-shrink-0">
              <p className="text-[10px] text-gray-600 text-center">
                {filteredCharacters.length} of {characterLibrary.length} characters
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
