import { useEffect, useMemo, useState } from "react";
import { X, Search } from "lucide-react";
import GalaxyMap, { type MapArc, type MapMarker } from "./GalaxyMap";
import TimelineSlider from "./TimelineSlider";
import {
  battleEras,
  battles,
  campaigns,
  campaignPath,
  galaxyEraFor,
  getCampaignById,
  getEra,
  orderedBattles,
  outcomeColors,
  outcomeLabels,
  type Battle,
  type BattleEraId,
} from "../data/battles";
import { factions } from "../data/galaxyData";
import { characterLibrary, type Character } from "../data/characterLibrary";

function normalize(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’`]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

const characterByName = new Map<string, Character>();
for (const character of characterLibrary) {
  const key = normalize(character.name);
  if (!characterByName.has(key)) characterByName.set(key, character);
}

function dossierFor(name: string): Character | undefined {
  return characterByName.get(normalize(name));
}

const factionById = new Map(factions.map((f) => [f.id, f]));

interface BattlesCampaignsProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCharacter: (characterId: string) => void;
}

export default function BattlesCampaigns({ isOpen, onClose, onOpenCharacter }: BattlesCampaignsProps) {
  const [search, setSearch] = useState("");
  const [factionId, setFactionId] = useState("");
  const [campaignId, setCampaignId] = useState("");
  const [eraId, setEraId] = useState<BattleEraId | "">("");
  const [colorMode, setColorMode] = useState<"era" | "outcome">("era");
  const [cursor, setCursor] = useState(10000);
  const [playing, setPlaying] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focus, setFocus] = useState<{ x: number; y: number; token: number } | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orderedBattles(battles).filter((battle) => {
      if (eraId && battle.eraId !== eraId) return false;
      if (factionId && !battle.factions.includes(factionId)) return false;
      if (campaignId && battle.campaignId !== campaignId) return false;
      if (!q) return true;
      const campaign = battle.campaignId ? getCampaignById(battle.campaignId) : undefined;
      const haystack = [
        battle.name,
        battle.location,
        battle.dateLabel,
        battle.segmentum,
        battle.source,
        campaign?.name ?? "",
        ...battle.commanders.map((c) => c.name),
      ].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }, [search, factionId, campaignId, eraId]);

  const filterKey = `${search}|${factionId}|${campaignId}|${eraId}`;
  useEffect(() => {
    setCursor(Math.max(0, filtered.length - 1));
    setPlaying(false);
  }, [filterKey, filtered.length]);

  useEffect(() => {
    if (selectedId && !filtered.some((b) => b.id === selectedId)) setSelectedId(null);
  }, [filtered, selectedId]);

  useEffect(() => {
    if (!playing) return;
    if (filtered.length === 0) {
      setPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      setCursor((current) => {
        if (current >= filtered.length - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, 1400);
    return () => window.clearInterval(id);
  }, [playing, filtered.length]);

  useEffect(() => {
    if (!playing) return;
    const battle = filtered[cursor];
    if (battle) setSelectedId(battle.id);
  }, [playing, cursor, filtered]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (event.key === "ArrowRight") {
        setPlaying(false);
        setCursor((current) => Math.min(filtered.length - 1, current + 1));
      } else if (event.key === "ArrowLeft") {
        setPlaying(false);
        setCursor((current) => Math.max(0, current - 1));
      } else if (event.key === " ") {
        event.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!isOpen) return null;

  const safeCursor = filtered.length === 0 ? 0 : Math.min(cursor, filtered.length - 1);
  const revealed = filtered.slice(0, safeCursor + 1);
  const visibleIds = new Set(revealed.map((b) => b.id));
  const playhead = filtered[safeCursor] ?? null;
  const selected = filtered.find((b) => b.id === selectedId) ?? null;
  const activeEraIndex = playhead ? battleEras.findIndex((e) => e.id === playhead.eraId) : 0;

  const arcCampaignIds = campaignId
    ? [campaignId]
    : campaigns.map((c) => c.id);

  const arcs: MapArc[] = arcCampaignIds.flatMap((id) => {
    const path = campaignPath(id, visibleIds);
    if (path.length < 2) return [];
    const campaign = getCampaignById(id);
    const labeled = id === campaignId || id === selected?.campaignId;
    return [{
      id,
      color: campaign?.color ?? "#d4a843",
      points: path.map((b) => ({ x: b.x, y: b.y })),
      label: labeled ? campaign?.name : undefined,
    }];
  });

  const markers: MapMarker[] = revealed.map((battle) => ({
    id: battle.id,
    x: battle.x,
    y: battle.y,
    color: colorMode === "outcome" ? outcomeColors[battle.outcome] : getEra(battle.eraId).color,
    size: battle.significance,
    label: battle.name,
    pulse: playhead?.id === battle.id && playing,
    selected: battle.id === selectedId,
    badge: campaignId && battle.campaignId === campaignId && battle.campaignOrder
      ? String(battle.campaignOrder)
      : undefined,
  }));

  function togglePlay() {
    if (filtered.length === 0) return;
    setPlaying((current) => {
      if (!current && safeCursor >= filtered.length - 1) setCursor(0);
      return !current;
    });
  }

  function jumpToEra(index: number) {
    let last = -1;
    filtered.forEach((battle, i) => {
      const eraIndex = battleEras.findIndex((e) => e.id === battle.eraId);
      if (eraIndex <= index) last = i;
    });
    setCursor(last < 0 ? 0 : last);
    setPlaying(false);
  }

  function selectBattle(battle: Battle) {
    setSelectedId(battle.id);
    setFocus({ x: battle.x, y: battle.y, token: Date.now() });
    const index = filtered.findIndex((b) => b.id === battle.id);
    if (index >= 0) setCursor(index);
    setPlaying(false);
  }

  const usedFactions = factions.filter((f) => battles.some((b) => b.factions.includes(f.id)));

  return (
    <div
      className="relative z-40 flex h-full w-full flex-col"
      style={{ background: "#06070c" }}
      data-testid="battles-panel"
    >
      <header className="flex-shrink-0 border-b border-white/10 px-3 py-2 sm:px-4 sm:py-3">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <h2
              className="text-sm sm:text-base font-bold tracking-wide truncate"
              style={{ color: "#d4a843", fontFamily: "'Cinzel', serif" }}
            >
              Battles & Campaigns
            </h2>
            <p className="text-[10px] text-gray-500 truncate">
              {revealed.length} of {filtered.length} shown
              {filtered.length !== battles.length ? ` · ${battles.length} in the codex` : ""}
              {" · "}markers sit by segmentum, not on a survey chart
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded hover:bg-white/10"
            data-testid="close-battles"
            title="Codex home"
            aria-label="Back to Codex home"
          >
            <X size={18} color="#d4a843" />
          </button>
        </div>

        <div className="mt-2 flex flex-col gap-2 lg:flex-row lg:items-center">
          <label className="relative flex-1 min-w-0">
            <Search size={13} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search battles, commanders, worlds"
              className="w-full bg-black/40 border border-white/10 rounded pl-7 pr-2 py-1.5 text-xs text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-[#d4a843]/40"
              id="battles-search-input"
              name="q"
              data-testid="battles-search"
              aria-label="Search battles"
            />
          </label>
          <div className="flex gap-2 flex-wrap">
            <select
              value={factionId}
              onChange={(e) => setFactionId(e.target.value)}
              className="bg-black/40 border border-white/10 rounded px-2 py-1.5 text-[11px] text-gray-200"
              id="faction-filter"
              name="faction"
              data-testid="faction-filter"
              aria-label="Filter by faction"
            >
              <option value="">All factions</option>
              {usedFactions.map((f) => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
            <select
              value={campaignId}
              onChange={(e) => setCampaignId(e.target.value)}
              className="bg-black/40 border border-white/10 rounded px-2 py-1.5 text-[11px] text-gray-200 max-w-[220px]"
              id="campaign-filter"
              name="campaign"
              data-testid="campaign-filter"
              aria-label="Filter by campaign"
            >
              <option value="">All campaigns</option>
              {campaigns.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setColorMode((m) => (m === "era" ? "outcome" : "era"))}
              className="bg-black/40 border border-white/10 rounded px-2 py-1.5 text-[11px] text-[#d4a843]"
              data-testid="color-mode"
            >
              Color: {colorMode === "era" ? "era" : "outcome"}
            </button>
          </div>
        </div>

        <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setEraId("")}
            className="flex-shrink-0 text-[10px] px-2 py-1 rounded-full border"
            style={{
              color: eraId === "" ? "#d4a843" : "#777",
              borderColor: eraId === "" ? "#d4a84366" : "#ffffff14",
              fontFamily: "'Cinzel', serif",
            }}
            data-testid="era-filter-all"
          >
            All eras
          </button>
          {battleEras.map((era) => (
            <button
              key={era.id}
              type="button"
              onClick={() => setEraId(era.id)}
              className="flex-shrink-0 text-[10px] px-2 py-1 rounded-full border"
              style={{
                color: eraId === era.id ? era.color : "#777",
                borderColor: eraId === era.id ? era.color : "#ffffff14",
                fontFamily: "'Cinzel', serif",
              }}
              data-testid={`era-filter-${era.id}`}
            >
              {era.name}
            </button>
          ))}
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="relative h-[34vh] sm:h-[42vh] lg:h-auto lg:flex-1 min-h-0">
          <GalaxyMap
            currentEra={playhead ? galaxyEraFor(playhead) : 4}
            onPlanetSelect={() => {}}
            selectedPlanet={null}
            onOpenSubFactions={() => {}}
            battleMarkers={markers}
            campaignArcs={arcs}
            onMarkerSelect={(id) => {
              const battle = filtered.find((b) => b.id === id);
              if (battle) selectBattle(battle);
            }}
            showPlanets={false}
            showFactionEmblems={false}
            eraLabelOverride={null}
            focusRequest={focus}
          />
          <div className="absolute top-2 left-2 z-10 max-w-[220px] pointer-events-none rounded border border-white/10 bg-black/55 px-2 py-1.5 backdrop-blur-sm hidden sm:block">
            <p className="text-[9px] uppercase tracking-[0.16em] text-[#d4a843]/80" style={{ fontFamily: "'Cinzel', serif" }}>
              {colorMode === "era" ? "Era colors" : "Outcome colors"}
            </p>
            <div className="mt-1 flex flex-wrap gap-x-2 gap-y-0.5">
              {(colorMode === "era" ? battleEras.map((e) => ({ id: e.id, name: e.name, color: e.color })) : (
                Object.entries(outcomeLabels).map(([id, name]) => ({ id, name, color: outcomeColors[id as keyof typeof outcomeColors] }))
              )).map((item) => (
                <span key={item.id} className="text-[8px] text-gray-400 flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: item.color }} />
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {selected && (
          <div className="absolute inset-x-0 bottom-0 z-30 max-h-[72%] overflow-y-auto border-t border-[#d4a843]/30 bg-[#080a12] shadow-[0_-16px_40px_rgba(0,0,0,0.65)] lg:hidden">
            <BattleCard
              battle={selected}
              onOpenCharacter={onOpenCharacter}
              onCampaign={(id) => { setCampaignId(id); setEraId(""); }}
              onClose={() => setSelectedId(null)}
            />
          </div>
        )}

        <aside className={`${selected ? "hidden lg:flex" : "flex"} min-h-0 w-full flex-1 flex-col border-t border-white/10 bg-[#080a12] lg:w-[380px] lg:flex-none lg:border-l lg:border-t-0`}>
          {selected ? (
            <div className="hidden lg:block">
              <BattleCard
                battle={selected}
                onOpenCharacter={onOpenCharacter}
                onCampaign={(id) => { setCampaignId(id); setEraId(""); }}
                onClose={() => setSelectedId(null)}
              />
            </div>
          ) : (
            <div className="border-b border-white/10 px-3 py-3 text-[11px] leading-relaxed text-gray-500">
              Select a battle on the map or in the list. Campaigns draw as paths through the battles revealed so far.
            </div>
          )}
          <div className={`flex-1 min-h-0 overflow-y-auto ${selected ? "hidden lg:block" : ""}`} data-testid="battle-list">
            {filtered.length === 0 && (
              <p className="px-3 py-6 text-xs text-gray-500">No battles match these filters.</p>
            )}
            {revealed.map((battle) => {
              const era = getEra(battle.eraId);
              const active = battle.id === selectedId;
              const atPlayhead = battle.id === playhead?.id;
              return (
                <button
                  key={battle.id}
                  type="button"
                  onClick={() => selectBattle(battle)}
                  className="min-h-11 w-full border-b border-white/5 px-3 py-3 text-left hover:bg-white/5"
                  style={{ background: active ? "rgba(212,168,67,0.08)" : undefined }}
                  data-testid={`battle-item-${battle.id}`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs truncate" style={{ color: active || atPlayhead ? era.color : "#ddd", fontFamily: "'Cinzel', serif" }}>
                      {battle.name}
                    </span>
                    <span className="text-[9px] text-gray-500 flex-shrink-0">{battle.dateLabel}</span>
                  </div>
                  <p className="text-[10px] text-gray-500 truncate">{battle.location} · {outcomeLabels[battle.outcome]}</p>
                </button>
              );
            })}
            {revealed.length < filtered.length && (
              <p className="px-3 py-2 text-[10px] text-gray-600">
                {filtered.length - revealed.length} later battles are still ahead of the playhead.
              </p>
            )}
          </div>
        </aside>
      </div>

      <footer className="flex-shrink-0 border-t border-white/10 bg-[#08090e]">
        <div className="flex items-center gap-3 px-3 pt-2">
          <input
            type="range"
            min={0}
            max={Math.max(0, filtered.length - 1)}
            value={safeCursor}
            onChange={(e) => { setCursor(Number(e.target.value)); setPlaying(false); }}
            className="codex-scrub flex-1"
            id="battle-scrubber"
            name="playhead"
            data-testid="battle-scrubber"
            aria-label="Reveal battles in chronological order"
            disabled={filtered.length === 0}
          />
          <span className="text-[10px] text-gray-400 w-[140px] truncate text-right" style={{ fontFamily: "'Cinzel', serif" }}>
            {playhead ? playhead.dateLabel : "—"}
          </span>
        </div>
        <TimelineSlider
          eras={battleEras.map((era, index) => ({ id: index, name: era.name, year: era.year, color: era.color }))}
          currentEra={Math.max(0, activeEraIndex)}
          onEraChange={jumpToEra}
          label="Battle timeline"
          playing={playing}
          onTogglePlay={togglePlay}
          followCurrent
          tickWidth={128}
          compact
        />
      </footer>
    </div>
  );
}

function BattleCard({
  battle,
  onOpenCharacter,
  onCampaign,
  onClose,
}: {
  battle: Battle;
  onOpenCharacter: (characterId: string) => void;
  onCampaign: (campaignId: string) => void;
  onClose: () => void;
}) {
  const era = getEra(battle.eraId);
  const campaign = battle.campaignId ? getCampaignById(battle.campaignId) : undefined;
  return (
    <article className="border-b border-white/10 px-3 py-3 lg:max-h-[52vh] lg:overflow-y-auto" data-testid="battle-card">
      <div className="sticky top-0 z-10 -mx-3 flex items-start justify-between gap-2 bg-[#080a12] px-3 py-1">
        <h3 className="text-sm font-bold leading-snug" style={{ color: era.color, fontFamily: "'Cinzel', serif" }}>
          {battle.name}
        </h3>
        <button type="button" onClick={onClose} className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded hover:bg-white/10" data-testid="close-battle-card" title="Close card" aria-label="Close battle card">
          <X size={18} color="#d4a843" />
        </button>
      </div>
      <p className="text-[11px] text-[#d4a843] mt-1">{battle.dateLabel}</p>
      <p className="text-[11px] text-gray-400 mt-0.5">{battle.location} · Segmentum {battle.segmentum}</p>
      {battle.positionApproximate && (
        <p className="text-[10px] text-gray-500 mt-1">Segmentum placement is uncertain in the sources. The marker is regional.</p>
      )}

      <div className="flex flex-wrap gap-1 mt-2">
        <span className="text-[10px] px-2 py-0.5 rounded-full border" style={{ color: era.color, borderColor: era.color + "55" }}>{era.name}</span>
        <span className="text-[10px] px-2 py-0.5 rounded-full border" style={{ color: outcomeColors[battle.outcome], borderColor: outcomeColors[battle.outcome] + "55" }}>
          {outcomeLabels[battle.outcome]}
        </span>
        {battle.factions.map((id) => {
          const faction = factionById.get(id);
          const color = faction?.color ?? "#888";
          return (
            <span key={id} className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: color + "22", color }}>
              {faction?.name ?? id}
            </span>
          );
        })}
      </div>

      {campaign && (
        <button
          type="button"
          onClick={() => onCampaign(campaign.id)}
          className="mt-2 text-left text-[11px] hover:underline"
          style={{ color: campaign.color }}
          data-testid="battle-campaign-link"
        >
          Campaign: {campaign.name}
        </button>
      )}

      <div className="mt-2">
        <p className="text-[9px] uppercase tracking-[0.16em] text-gray-500" style={{ fontFamily: "'Cinzel', serif" }}>Commanders</p>
        {battle.commanders.length === 0 && <p className="text-[11px] text-gray-500 mt-0.5">No single commander is named in the sources used here.</p>}
        <ul className="mt-1 space-y-0.5">
          {battle.commanders.map((commander) => {
            const dossier = dossierFor(commander.name);
            return (
              <li key={commander.name} className="text-[11px] text-gray-300">
                {dossier ? (
                  <button
                    type="button"
                    className="text-[#d4a843] hover:underline"
                    onClick={() => onOpenCharacter(dossier.id)}
                    data-testid={`commander-link-${dossier.id}`}
                  >
                    {commander.name}
                  </button>
                ) : (
                  <span>{commander.name}</span>
                )}
                {commander.role ? <span className="text-gray-500"> — {commander.role}</span> : null}
              </li>
            );
          })}
        </ul>
      </div>

      <p className="text-[12px] text-gray-300 mt-2 leading-relaxed">{battle.significanceText}</p>
      {battle.chronologyNote && (
        <p className="text-[10px] text-amber-200/80 mt-2 leading-relaxed border-l border-amber-200/30 pl-2">{battle.chronologyNote}</p>
      )}
      <p className="text-[10px] text-gray-500 mt-2 italic">Source: {battle.source}</p>
    </article>
  );
}
