import { useState, useMemo } from "react";
import { X, ChevronRight, ChevronDown, Search, Shield, Sword, Target, Users, MapPin, Star, AlertTriangle } from "lucide-react";
import FactionEmblem from "./FactionEmblemReact";

// Types for sub-faction data
export interface Personnel {
  name: string;
  role: string;
  description: string;
}

export interface Battle {
  name: string;
  date: string;
  description: string;
}

export interface SuccessorChapter {
  name: string;
  homeworld: string;
  specialty: string;
  color: string;
  knownFor: string;
  personnel: Personnel[];
  battles: Battle[];
}

export interface SubFaction {
  id: string;
  name: string;
  parentFaction: string;
  type: 'legion' | 'chapter' | 'warband' | 'clan' | 'craftworld' | 'kabal' | 'sept' | 'dynasty' | 'hive_fleet';
  leader?: string;
  primarch?: string;
  legionNumber?: string;
  homeworld?: string;
  baseLocation?: string;
  baseX?: number;
  baseY?: number;
  segmentum?: string;
  combatDoctrine: string;
  knownFor: string;
  description: string;
  color: string;
  loyalty?: string;
  chaosGod?: string | null;
  personnel: Personnel[];
  battles: Battle[];
  strengths: string[];
  weaknesses: string[];
  successorChapters?: SuccessorChapter[];
}

interface SubFactionPanelProps {
  isOpen: boolean;
  onClose: () => void;
  subFactions: SubFaction[];
}

const factionGroups: { id: string; name: string; color: string }[] = [
  { id: "imperium", name: "Adeptus Astartes", color: "#d4a843" },
  { id: "chaos", name: "Chaos", color: "#c73030" },
  { id: "orks", name: "Orks", color: "#4a9e3f" },
  { id: "eldar", name: "Aeldari", color: "#6b8cce" },
  { id: "dark_eldar", name: "Drukhari", color: "#7b2d8b" },
  { id: "tau", name: "T'au Empire", color: "#4fc1e0" },
  { id: "necrons", name: "Necrons", color: "#4a9e5c" },
  { id: "tyranids", name: "Tyranids", color: "#9b30ff" },
  { id: "votann", name: "Leagues of Votann", color: "#c98d3e" },
  { id: "mechanicus", name: "Adeptus Mechanicus", color: "#c74420" },
  { id: "dark_mechanicum", name: "Dark Mechanicum", color: "#8b2252" },
];

function PersonnelSection({ personnel }: { personnel: Personnel[] }) {
  if (!personnel.length) return null;
  return (
    <div className="mt-3">
      <div className="flex items-center gap-1.5 mb-2">
        <Users size={11} className="text-[#d4a843]" />
        <span className="text-[10px] uppercase tracking-wider text-[#888]">Key Personnel</span>
      </div>
      <div className="space-y-1.5">
        {personnel.map((p, i) => (
          <div key={i} className="pl-3 border-l border-[#ffffff08]">
            <div className="text-[11px] text-[#c0b080] font-semibold">{p.name}</div>
            <div className="text-[9px] text-[#666] uppercase tracking-wider">{p.role}</div>
            <div className="text-[11px] text-[#888] mt-0.5 leading-relaxed break-words">{p.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BattlesSection({ battles }: { battles: Battle[] }) {
  if (!battles.length) return null;
  return (
    <div className="mt-3">
      <div className="flex items-center gap-1.5 mb-2">
        <Sword size={11} className="text-[#c73030]" />
        <span className="text-[10px] uppercase tracking-wider text-[#888]">Notable Battles</span>
      </div>
      <div className="space-y-1.5">
        {battles.map((b, i) => (
          <div key={i} className="pl-3 border-l border-[#ffffff08]">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-[#c08080]">{b.name}</span>
              <span className="text-[8px] text-[#555]">{b.date}</span>
            </div>
            <div className="text-[11px] text-[#888] leading-relaxed break-words">{b.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StrengthsWeaknesses({ strengths, weaknesses }: { strengths: string[]; weaknesses: string[] }) {
  return (
    <div className="mt-3 grid grid-cols-2 gap-3">
      {strengths.length > 0 && (
        <div>
          <div className="flex items-center gap-1 mb-1.5">
            <Shield size={10} className="text-green-500" />
            <span className="text-[9px] uppercase tracking-wider text-[#666]">Strengths</span>
          </div>
          <ul className="space-y-0.5">
            {strengths.map((s, i) => (
              <li key={i} className="text-[10px] text-[#7a9a7a] pl-2 relative before:content-['›'] before:absolute before:left-0 before:text-[#4a6a4a]">{s}</li>
            ))}
          </ul>
        </div>
      )}
      {weaknesses.length > 0 && (
        <div>
          <div className="flex items-center gap-1 mb-1.5">
            <AlertTriangle size={10} className="text-red-400" />
            <span className="text-[9px] uppercase tracking-wider text-[#666]">Weaknesses</span>
          </div>
          <ul className="space-y-0.5">
            {weaknesses.map((w, i) => (
              <li key={i} className="text-[10px] text-[#9a7a7a] pl-2 relative before:content-['›'] before:absolute before:left-0 before:text-[#6a4a4a]">{w}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function SubFactionCard({ sf, isExpanded, onToggle }: { sf: SubFaction; isExpanded: boolean; onToggle: () => void }) {
  const [showSuccessors, setShowSuccessors] = useState(false);
  const [expandedSuccessor, setExpandedSuccessor] = useState<string | null>(null);

  return (
    <div
      className="border border-[#ffffff08] rounded overflow-hidden mb-2 min-w-0"
      style={{ background: isExpanded ? "#0e1018" : "#0a0c12" }}
      data-testid={`subfaction-${sf.id}`}
    >
      {/* Header */}
      <button
        className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-[#ffffff05] transition-colors"
        onClick={onToggle}
      >
        <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
          <FactionEmblem factionId={sf.parentFaction} size={18} color={sf.color} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[12px] font-semibold truncate" style={{ color: sf.color, fontFamily: "'Cinzel', serif" }}>
            {sf.legionNumber ? `${sf.legionNumber} - ` : ""}{sf.name}
          </div>
          <div className="text-[9px] text-[#555] truncate overflow-hidden">
            {sf.primarch ? `Primarch: ${sf.primarch}` : sf.leader ? `Leader: ${sf.leader}` : sf.knownFor}
          </div>
        </div>
        {sf.loyalty === "traitor" && (
          <span className="text-[8px] px-1.5 py-0.5 rounded bg-red-900/30 text-red-400 uppercase tracking-wider flex-shrink-0">Traitor</span>
        )}
        {isExpanded ? <ChevronDown size={12} className="text-[#555] flex-shrink-0" /> : <ChevronRight size={12} className="text-[#555] flex-shrink-0" />}
      </button>

      {/* Expanded content */}
      {isExpanded && (
        <div className="pl-3 pr-4 pb-3 border-t border-[#ffffff06] overflow-hidden" style={{ wordBreak: 'break-word' }}>
          {/* Description */}
          <p className="text-[11px] text-[#999] leading-relaxed mt-2 break-words">{sf.description}</p>

          {/* Quick facts */}
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {sf.homeworld && (
              <div className="flex items-center gap-1">
                <MapPin size={9} className="text-[#666]" />
                <span className="text-[9px] text-[#888]">{sf.homeworld}</span>
              </div>
            )}
            {sf.segmentum && (
              <div className="flex items-center gap-1">
                <Star size={9} className="text-[#666]" />
                <span className="text-[9px] text-[#888]">Segmentum {sf.segmentum}</span>
              </div>
            )}
            {sf.chaosGod && (
              <div className="flex items-center gap-1">
                <Target size={9} className="text-[#666]" />
                <span className="text-[9px] text-[#888]">{sf.chaosGod}</span>
              </div>
            )}
          </div>

          {/* Combat Doctrine */}
          <div className="mt-2">
            <span className="text-[9px] uppercase tracking-wider text-[#666]">Combat Doctrine: </span>
            <span className="text-[11px] text-[#aaa] break-words">{sf.combatDoctrine}</span>
          </div>

          <PersonnelSection personnel={sf.personnel} />
          <BattlesSection battles={sf.battles} />
          <StrengthsWeaknesses strengths={sf.strengths} weaknesses={sf.weaknesses} />

          {/* Successor Chapters */}
          {sf.successorChapters && sf.successorChapters.length > 0 && (
            <div className="mt-3">
              <button
                className="flex items-center gap-1.5 w-full text-left"
                onClick={() => setShowSuccessors(!showSuccessors)}
              >
                <Shield size={11} className="text-[#d4a843]" />
                <span className="text-[10px] uppercase tracking-wider text-[#888]">
                  Successor Chapters ({sf.successorChapters.length})
                </span>
                {showSuccessors ? <ChevronDown size={10} className="text-[#555]" /> : <ChevronRight size={10} className="text-[#555]" />}
              </button>

              {showSuccessors && (
                <div className="mt-2 space-y-1.5 pl-2 border-l border-[#ffffff08]">
                  {sf.successorChapters.map((ch, i) => (
                    <div key={i} className="rounded bg-[#0c0e16] p-2">
                      <button
                        className="w-full flex items-center gap-2 text-left"
                        onClick={() => setExpandedSuccessor(expandedSuccessor === ch.name ? null : ch.name)}
                      >
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ch.color }} />
                        <span className="text-[10px] font-semibold" style={{ color: ch.color, fontFamily: "'Cinzel', serif" }}>{ch.name}</span>
                        <span className="text-[8px] text-[#555] ml-auto">{ch.homeworld}</span>
                        {expandedSuccessor === ch.name ? <ChevronDown size={9} className="text-[#444]" /> : <ChevronRight size={9} className="text-[#444]" />}
                      </button>
                      {expandedSuccessor === ch.name && (
                        <div className="mt-1.5 pl-4">
                          <div className="text-[9px] text-[#888]">{ch.knownFor}</div>
                          <div className="text-[9px] text-[#666] mt-0.5">Specialty: {ch.specialty}</div>
                          {ch.personnel.length > 0 && <PersonnelSection personnel={ch.personnel} />}
                          {ch.battles.length > 0 && <BattlesSection battles={ch.battles} />}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SubFactionPanel({ isOpen, onClose, subFactions }: SubFactionPanelProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>("imperium");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredFactions = useMemo(() => {
    let filtered = subFactions.filter(sf => sf.parentFaction === selectedGroup);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = subFactions.filter(sf =>
        sf.name.toLowerCase().includes(q) ||
        sf.knownFor.toLowerCase().includes(q) ||
        sf.description.toLowerCase().includes(q) ||
        (sf.primarch && sf.primarch.toLowerCase().includes(q)) ||
        (sf.leader && sf.leader.toLowerCase().includes(q)) ||
        sf.personnel.some(p => p.name.toLowerCase().includes(q)) ||
        sf.battles.some(b => b.name.toLowerCase().includes(q)) ||
        (sf.successorChapters && sf.successorChapters.some(sc => sc.name.toLowerCase().includes(q)))
      );
    }
    return filtered;
  }, [subFactions, selectedGroup, searchQuery]);

  if (!isOpen) return null;

  return (
    <div
      className="relative h-full w-full z-30 flex flex-col overflow-hidden"
      style={{
        background: "rgba(8,10,16,0.97)",
        borderLeft: "1px solid rgba(212,168,67,0.12)",
        fontFamily: "'Cinzel', serif",
        backdropFilter: "blur(20px)",
      }}
      data-testid="subfaction-panel"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#ffffff0a]" style={{ background: "linear-gradient(90deg, rgba(212,168,67,0.06) 0%, transparent 100%)" }}>
        <h2 className="text-[13px] font-bold text-[#d4a843]">Sub-Factions & Legions</h2>
        <button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded hover:bg-white/5" data-testid="close-subfactions" aria-label="Back to Codex home">
          <X size={14} className="text-[#666]" />
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-2 border-b border-[#ffffff06]">
        <div className="relative">
          <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#444]" />
          <input
            type="text"
            placeholder="Search factions, personnel, battles..."
            className="w-full pl-8 pr-3 py-1.5 bg-[#0c0e16] border border-[#ffffff08] rounded text-[10px] text-[#ccc] placeholder:text-[#444] focus:outline-none focus:border-[#d4a84330]"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            data-testid="search-subfactions"
          />
        </div>
      </div>

      {/* Faction group tabs */}
      <div className="px-2 py-1.5 border-b border-[#ffffff06] flex flex-wrap gap-1">
        {factionGroups.map(fg => (
          <button
            key={fg.id}
            onClick={() => { setSelectedGroup(fg.id); setExpandedId(null); setSearchQuery(""); }}
            className="px-2 py-1 rounded text-[8px] uppercase tracking-wider transition-all"
            style={{
              background: selectedGroup === fg.id ? fg.color + "20" : "transparent",
              color: selectedGroup === fg.id ? fg.color : "#555",
              border: `1px solid ${selectedGroup === fg.id ? fg.color + "30" : "transparent"}`,
            }}
            data-testid={`tab-${fg.id}`}
          >
            <span className="inline-flex items-center gap-1">
              <FactionEmblem factionId={fg.id} size={12} color={selectedGroup === fg.id ? fg.color : "#555"} />
              {fg.name}
            </span>
          </button>
        ))}
      </div>

      {/* Count */}
      <div className="px-4 py-1.5 text-[9px] text-[#444]">
        {filteredFactions.length} {searchQuery ? "results" : "sub-factions"}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#333 transparent' }}>
        <div className="py-1">
          {filteredFactions.length === 0 && (
            <div className="text-center py-8 text-[10px] text-[#444]">
              {searchQuery ? "No results found" : "No sub-factions in this category"}
            </div>
          )}
          {filteredFactions.map(sf => (
            <SubFactionCard
              key={sf.id}
              sf={sf}
              isExpanded={expandedId === sf.id}
              onToggle={() => setExpandedId(expandedId === sf.id ? null : sf.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
